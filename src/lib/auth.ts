import { getCloudflareContext } from "@opennextjs/cloudflare";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { magicLink } from "better-auth/plugins";
import { getDb, schema } from "@/db";
import { sendEmail } from "@/lib/email";

/**
 * Better Auth inštancia. D1 binding existuje len počas požiadavky,
 * preto sa auth vytvára pri každej požiadavke (je to lacné).
 */
type AuthOptions = {
  /** Ak je zadané, prihlasovací odkaz sa neposiela e-mailom, ale odovzdá sa sem. */
  captureMagicLink?: (url: string) => void;
  /**
   * Adresa aplikácie pre volania auth.api zo servera (server actions), kde
   * Better Auth nemá požiadavku, z ktorej by ju zistil.
   */
  baseURL?: string;
};

export function getAuth(options: AuthOptions = {}) {
  const { env } = getCloudflareContext();
  return betterAuth({
    secret: env.BETTER_AUTH_SECRET,
    // Bez BETTER_AUTH_URL si Better Auth adresu zistí z požiadavky.
    baseURL: env.BETTER_AUTH_URL || options.baseURL || undefined,
    database: drizzleAdapter(getDb(), {
      provider: "sqlite",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
      },
    }),
    // Prihlásenie e-mailom a heslom, s obnovou zabudnutého hesla e-mailom.
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      resetPasswordTokenExpiresIn: 60 * 60, // 1 hodina
      // Po zmene hesla odhlási všetky zariadenia (napr. keď niekto heslo poznal).
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        await sendEmail({
          to: user.email,
          subject: "Nové heslo do Po známosti",
          text: `Ahoj,\n\nnové heslo si nastavíš cez tento odkaz (platí 1 hodinu):\n${url}\n\nAk si o zmenu hesla nežiadal, správu ignoruj. Tvoje heslo ostáva bez zmeny.\n\nPo známosti`,
          html: `<p>Ahoj,</p><p>nové heslo si nastavíš cez tento odkaz (platí 1 hodinu):</p><p><a href="${url}">Nastaviť nové heslo</a></p><p>Ak si o zmenu hesla nežiadal, správu ignoruj. Tvoje heslo ostáva bez zmeny.</p>`,
        });
      },
    },
    // Verejná registrácia je vypnutá: účet vznikne len cez pozvánku (route
    // /pozvanka/[token]/pridat volá auth.api.signUpEmail priamo zo servera).
    disabledPaths: ["/sign-up/email"],
    session: {
      expiresIn: 60 * 60 * 24 * 60, // 60 dní
      updateAge: 60 * 60 * 24,
    },
    plugins: [
      magicLink({
        expiresIn: 60 * 15,
        sendMagicLink: async ({ email, url }) => {
          if (options.captureMagicLink) {
            options.captureMagicLink(url);
            return;
          }
          await sendEmail({
            to: email,
            subject: "Prihlásenie do Po známosti",
            text: `Ahoj,\n\nprihlásiš sa kliknutím na tento odkaz (platí 15 minút):\n${url}\n\nAk si o prihlásenie nežiadal, správu ignoruj.\n\nPo známosti`,
            html: `<p>Ahoj,</p><p>prihlásiš sa kliknutím na tento odkaz (platí 15 minút):</p><p><a href="${url}">Prihlásiť sa do Po známosti</a></p><p>Ak si o prihlásenie nežiadal, správu ignoruj.</p>`,
          });
        },
      }),
    ],
  });
}
