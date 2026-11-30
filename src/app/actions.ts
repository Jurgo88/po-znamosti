"use server";

import { and, eq, gt, isNull } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { DISTRICTS } from "@/data/districts";
import { getAuth } from "@/lib/auth";
import { orderPair } from "@/lib/connections";
import { hasPassword } from "@/lib/password";
import { requireProfile, requireUser } from "@/lib/session";

const INVITE_DAYS = 30;

function safeNext(next: unknown) {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//")
    ? next
    : "/siet";
}

/* ---------- Profil ---------- */

const profileSchema = z.object({
  name: z.string().trim().min(2, "Zadaj meno a priezvisko.").max(80),
  district: z.enum(DISTRICTS as [string, ...string[]], { message: "Vyber okres." }),
  bio: z.string().trim().max(500).optional(),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+0-9 ()/-]*$/, "Telefón môže obsahovať len čísla, medzery a +.")
    .optional(),
  phoneVisible: z.boolean(),
});

export type FormState = { error?: string; ok?: boolean; token?: string };

export async function saveProfile(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("/profil");
  const parsed = profileSchema.safeParse({
    name: form.get("name"),
    district: form.get("district"),
    bio: form.get("bio") || undefined,
    phone: form.get("phone") || undefined,
    phoneVisible: form.get("phoneVisible") === "on",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Skontroluj údaje." };

  const { name, district, bio, phone, phoneVisible } = parsed.data;
  await getDb()
    .update(schema.user)
    .set({
      name,
      district,
      bio: bio ?? null,
      phone: phone ?? null,
      phoneVisible: Boolean(phone) && phoneVisible,
      updatedAt: new Date(),
    })
    .where(eq(schema.user.id, user.id));

  const next = form.get("next");
  if (next) redirect(safeNext(next));
  revalidatePath("/profil");
  return { ok: true };
}

/** Zmaže účet aj všetko naviazané (FK s ON DELETE CASCADE). */
export async function deleteAccount(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("/profil");
  if (String(form.get("confirm") ?? "").trim().toUpperCase() !== "ZMAZAŤ")
    return { error: "Pre potvrdenie napíš ZMAZAŤ." };
  const db = getDb();
  await db.batch([
    // Prijaté pozvánky po zmazaní stratia accepted_by (SET NULL); nech sa nedajú použiť znova.
    db
      .update(schema.invite)
      .set({ expiresAt: new Date() })
      .where(eq(schema.invite.acceptedBy, user.id)),
    db.delete(schema.session).where(eq(schema.session.userId, user.id)),
    db.delete(schema.user).where(eq(schema.user.id, user.id)),
  ]);
  redirect("/?zmazane=1");
}

export async function signOut() {
  await getAuth().api.signOut({ headers: await headers() });
  redirect("/");
}

/* ---------- Pozvánky ---------- */

function newToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(18));
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export async function createInvite(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireProfile("/siet");
  const inviteeName = String(form.get("inviteeName") ?? "").trim().slice(0, 80) || null;
  const categoryId = Number(form.get("categoryId")) || null;
  const note = String(form.get("note") ?? "").trim().slice(0, 300) || null;
  if (categoryId && !inviteeName) return { error: "Napíš, koho odporúčaš." };
  const db = getDb();
  if (categoryId && !(await db.query.category.findFirst({ where: eq(schema.category.id, categoryId) })))
    return { error: "Vyber službu." };
  const token = newToken();
  await db.insert(schema.invite).values({
    token,
    fromUserId: user.id,
    inviteeName,
    categoryId,
    note: categoryId ? note : null,
    expiresAt: new Date(Date.now() + INVITE_DAYS * 24 * 60 * 60 * 1000),
  });
  revalidatePath("/siet");
  return { ok: true, token };
}

export async function cancelInvite(form: FormData) {
  const user = await requireUser("/siet");
  const token = String(form.get("token") ?? "");
  await getDb()
    .delete(schema.invite)
    .where(
      and(
        eq(schema.invite.token, token),
        eq(schema.invite.fromUserId, user.id),
        isNull(schema.invite.acceptedBy),
      ),
    );
  revalidatePath("/siet");
}

/** Prijatie pozvánky: vznikne známosť, a ak pozvánka nesie odporúčanie, aj zaručenie. */
export async function acceptInvite(form: FormData) {
  const token = String(form.get("token") ?? "");
  const user = await requireProfile(`/pozvanka/${token}`);
  const db = getDb();

  const inv = await db.query.invite.findFirst({
    where: and(
      eq(schema.invite.token, token),
      isNull(schema.invite.acceptedBy),
      gt(schema.invite.expiresAt, new Date()),
    ),
  });
  if (!inv) redirect(`/pozvanka/${token}`);
  if (inv.fromUserId === user.id) redirect("/siet");

  const [userA, userB] = orderPair(inv.fromUserId, user.id);
  const statements: BatchItem<"sqlite">[] = [
    db
      .update(schema.invite)
      .set({ acceptedBy: user.id, acceptedAt: new Date() })
      .where(and(eq(schema.invite.token, token), isNull(schema.invite.acceptedBy))),
    db
      .insert(schema.connection)
      .values({ userA, userB, status: "confirmed" })
      .onConflictDoUpdate({
        target: [schema.connection.userA, schema.connection.userB],
        set: { status: "confirmed" },
      }),
  ];
  if (inv.categoryId) {
    statements.push(
      db
        .insert(schema.vouch)
        .values({
          fromUserId: inv.fromUserId,
          forUserId: user.id,
          categoryId: inv.categoryId,
          note: inv.note,
        })
        .onConflictDoNothing(),
      // Služba čaká na potvrdenie poskytovateľom (active = false)
      db
        .insert(schema.providerService)
        .values({ userId: user.id, categoryId: inv.categoryId, district: user.district })
        .onConflictDoNothing(),
    );
  }
  await db.batch(statements as [BatchItem<"sqlite">, ...BatchItem<"sqlite">[]]);

  redirect(inv.categoryId ? "/profil?sluzby=1#sluzby" : "/siet?novy=1");
}

/* ---------- Známosti ---------- */

export async function removeConnection(form: FormData) {
  const user = await requireUser("/siet");
  const otherId = String(form.get("userId") ?? "");
  const [userA, userB] = orderPair(user.id, otherId);
  await getDb()
    .delete(schema.connection)
    .where(and(eq(schema.connection.userA, userA), eq(schema.connection.userB, userB)));
  revalidatePath("/siet");
}

/* ---------- Heslo ---------- */

export async function savePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("/profil");
  const newPassword = String(form.get("newPassword") ?? "");
  if (newPassword.length < 8) return { error: "Heslo musí mať aspoň 8 znakov." };
  if (newPassword.length > 128) return { error: "Heslo môže mať najviac 128 znakov." };
  const auth = getAuth();
  const h = await headers();
  try {
    if (await hasPassword(user.id)) {
      await auth.api.changePassword({
        body: { currentPassword: String(form.get("currentPassword") ?? ""), newPassword },
        headers: h,
      });
    } else {
      await auth.api.setPassword({ body: { newPassword }, headers: h });
    }
  } catch {
    return { error: "Heslo sa nepodarilo zmeniť. Skontroluj súčasné heslo." };
  }
  revalidatePath("/profil");
  return { ok: true };
}
