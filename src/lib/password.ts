import { and, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";

/** Má používateľ nastavené heslo na prihlasovanie? */
export async function hasPassword(userId: string) {
  const acc = await getDb().query.account.findFirst({
    where: and(eq(schema.account.userId, userId), eq(schema.account.providerId, "credential")),
    columns: { password: true },
  });
  return Boolean(acc?.password);
}
