import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { IconMail } from "@/components/icons";
import { ForgotForm } from "./forgot-form";

export default async function ForgotPasswordPage() {
  if (await getCurrentUser()) redirect("/profil");
  return (
    <div className="mx-auto max-w-md py-4 sm:py-10">
      <div className="card space-y-6 p-6 sm:p-8">
        <div className="space-y-3">
          <span className="icon-tile size-12">
            <IconMail size={22} />
          </span>
          <h1 className="text-[26px] leading-tight font-bold tracking-tight">Zabudnuté heslo</h1>
          <p className="text-muted">
            Zadaj e-mail, s ktorým sa prihlasuješ. Pošleme ti odkaz na nastavenie nového hesla.
          </p>
        </div>
        <ForgotForm />
      </div>
    </div>
  );
}
