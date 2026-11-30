"use client";
import { useActionState, useEffect, useRef } from "react";
import { savePassword, type FormState } from "@/app/actions";

/** Nastavenie alebo zmena hesla na prihlasovanie. */
export function PasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(savePassword, {});
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <section className="space-y-3">
      <div>
        <h2 className="section-title">Heslo</h2>
        <p className="mt-1 text-sm text-muted">
          {hasPassword
            ? "Heslom sa prihlásiš na každom zariadení."
            : "Zatiaľ nemáš heslo. Nastav si ho, aby si sa vedel prihlásiť aj na inom zariadení."}
        </p>
      </div>
      <form ref={formRef} action={action} className="card space-y-4">
        {hasPassword && (
          <div>
            <label htmlFor="currentPassword" className="label">
              Súčasné heslo
            </label>
            <input
              id="currentPassword"
              name="currentPassword"
              type="password"
              required
              autoComplete="current-password"
              className="input"
            />
          </div>
        )}
        <div>
          <label htmlFor="newPassword" className="label">
            {hasPassword ? "Nové heslo" : "Heslo"}
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            required
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
            className="input"
          />
          <p className="mt-1 text-xs text-muted">Aspoň 8 znakov.</p>
        </div>
        {state.error && <p className="text-sm text-red-700">{state.error}</p>}
        {state.ok && <p className="text-sm text-brand">Heslo je uložené.</p>}
        <button className="btn" disabled={pending}>
          {pending ? "Ukladám…" : hasPassword ? "Zmeniť heslo" : "Nastaviť heslo"}
        </button>
      </form>
    </section>
  );
}
