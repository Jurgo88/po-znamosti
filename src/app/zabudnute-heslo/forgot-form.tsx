"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

type State = "idle" | "sending" | "sent" | "error";

export function ForgotForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const { error } = await authClient.requestPasswordReset({ email, redirectTo: "/nove-heslo" });
    setState(error ? "error" : "sent");
  }

  if (state === "sent") {
    return (
      <div className="rounded-ui border border-brand-200 bg-brand-50 p-4">
        <p className="font-bold text-brand">Skontroluj si e-mail.</p>
        <p className="mt-1 text-sm text-muted">
          Ak má {email} u nás účet, prišiel naň odkaz na nové heslo. Platí 1 hodinu.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="label">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      {state === "error" && (
        <p className="text-sm text-red-700">Odkaz sa nepodarilo poslať. Skús to o chvíľu znova.</p>
      )}
      <button type="submit" className="btn w-full" disabled={state === "sending"}>
        {state === "sending" ? "Posielam…" : "Poslať odkaz"}
      </button>
      <p className="text-center text-sm">
        <Link href="/prihlasenie" className="text-muted underline">
          Späť na prihlásenie
        </Link>
      </p>
    </form>
  );
}
