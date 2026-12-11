"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

type Mode = "password" | "link";
type State = "idle" | "sending" | "sent" | "error";

export function LoginForm({ next }: { next: string }) {
  const [mode, setMode] = useState<Mode>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    if (mode === "password") {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) return setState("error");
      // Celé načítanie stránky, aby sa hlavička a navigácia zobrazili už prihlásené.
      window.location.assign(next);
      return;
    }
    const { error } = await authClient.signIn.magicLink({
      email,
      callbackURL: next,
      newUserCallbackURL: `/profil?next=${encodeURIComponent(next)}`,
    });
    setState(error ? "error" : "sent");
  }

  function switchMode(m: Mode) {
    setMode(m);
    setState("idle");
  }

  if (state === "sent") {
    return (
      <div className="rounded-ui border border-brand-200 bg-brand-50 p-4">
        <p className="font-bold text-brand">Skontroluj si e-mail.</p>
        <p className="mt-1 text-sm text-muted">
          Na adresu {email} sme poslali odkaz na prihlásenie. Platí 15 minút.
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
      {mode === "password" && (
        <div>
          <label htmlFor="password" className="label">
            Heslo
          </label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className="mt-1 text-right text-sm">
            <Link href="/zabudnute-heslo" className="text-muted underline">
              Zabudnuté heslo?
            </Link>
          </p>
        </div>
      )}
      {state === "error" &&
        (mode === "password" ? (
          <p className="text-sm text-red-700">
            Nesprávny e-mail alebo heslo. Ak si heslo zabudol alebo ho ešte nemáš, nastav si nové
            cez „Zabudnuté heslo“.
          </p>
        ) : (
          <p className="text-sm text-red-700">
            Odkaz sa nepodarilo poslať. Skús to o chvíľu znova alebo sa prihlás heslom.
          </p>
        ))}
      <button type="submit" className="btn w-full" disabled={state === "sending"}>
        {state === "sending"
          ? mode === "password"
            ? "Prihlasujem…"
            : "Posielam…"
          : mode === "password"
            ? "Prihlásiť sa"
            : "Poslať odkaz"}
      </button>
      <p className="text-center text-sm">
        {mode === "password" ? (
          <button type="button" className="text-muted underline" onClick={() => switchMode("link")}>
            Prihlásiť sa odkazom na e-mail
          </button>
        ) : (
          <button
            type="button"
            className="text-muted underline"
            onClick={() => switchMode("password")}
          >
            Prihlásiť sa heslom
          </button>
        )}
      </p>
      <p className="text-center text-xs text-muted">
        Pokračovaním súhlasíš s{" "}
        <Link href="/podmienky" className="underline">
          podmienkami
        </Link>{" "}
        a berieš na vedomie{" "}
        <Link href="/sukromie" className="underline">
          ochranu súkromia
        </Link>
        .
      </p>
    </form>
  );
}
