import Link from "next/link";
import { IconMail } from "@/components/icons";
import { ResetForm } from "./reset-form";

export default async function NewPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>;
}) {
  const { token, error } = await searchParams;
  const valid = Boolean(token) && !error;
  return (
    <div className="mx-auto max-w-md py-4 sm:py-10">
      <div className="card space-y-6 p-6 sm:p-8">
        <div className="space-y-3">
          <span className="icon-tile size-12">
            <IconMail size={22} />
          </span>
          <h1 className="text-[26px] leading-tight font-bold tracking-tight">Nové heslo</h1>
          {valid && <p className="text-muted">Zvoľ si nové heslo na prihlasovanie.</p>}
        </div>
        {valid ? (
          <ResetForm token={token!} />
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-red-700">
              Odkaz je neplatný alebo mu vypršala platnosť. Požiadaj o nový.
            </p>
            <Link href="/zabudnute-heslo" className="btn w-full">
              Poslať nový odkaz
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
