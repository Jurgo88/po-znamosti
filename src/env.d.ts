/// <reference types="@cloudflare/workers-types" />

declare global {
  interface CloudflareEnv {
    DB: D1Database;
    ASSETS: Fetcher;
    BETTER_AUTH_SECRET: string;
    BETTER_AUTH_URL?: string;
    RESEND_API_KEY?: string;
    EMAIL_FROM?: string;
    /** "1" = nový človek sa môže zaregistrovať priamo cez pozvánku, bez e-mailu. */
    INVITE_LOGIN?: string;
    /** OAuth klient z Google Cloud; keď sú oba nastavené, zobrazí sa „Prihlásiť cez Google“. */
    GOOGLE_CLIENT_ID?: string;
    GOOGLE_CLIENT_SECRET?: string;
  }
}

export {};
