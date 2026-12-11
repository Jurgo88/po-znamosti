"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

type State = "idle" | "saving" | "done" | "error";

export function ResetForm({ token }: { token: string }) {
  const [password, setPassword] = useState("");
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("saving");
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    setState(error ? "error" : "done");
  }

  if (state === "done") {
    return (
      <div className="space-y-4">
        <div className="rounded-ui border border-brand-200 bg-brand-50 p-4">
          <p className="font-bold text-brand">Heslo je zmenené.</p>
          <p className="mt-1 text-sm text-muted">
            Z bezpečnosti sme ťa odhlásili na všetkých zariadeniach. Prihlás sa novým heslom.
          </p>
        </div>
        <Link href="/prihlasenie" className="btn w-full">
          Prihlásiť sa
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="newPassword" className="label">
          Nové heslo
        </label>
        <input
          id="newPassword"
          type="password"
          required
          minLength={8}
          maxLength={128}
          autoComplete="new-password"
          className="input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p className="mt-1 text-xs text-muted">Aspoň 8 znakov.</p>
      </div>
      {state === "error" && (
        <p className="text-sm text-red-700">
          Heslo sa nepodarilo zmeniť. Odkaz mohol vypršať,{" "}
          <Link href="/zabudnute-heslo" className="underline">
            požiadaj o nový
          </Link>
          .
        </p>
      )}
      <button type="submit" className="btn w-full" disabled={state === "saving"}>
        {state === "saving" ? "Ukladám…" : "Uložiť heslo"}
      </button>
    </form>
  );
}
