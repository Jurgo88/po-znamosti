"use client";
import { useEffect, useState } from "react";

/** Zaregistruje service worker (len v produkcii, aby pri vývoji nič necachoval). */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const register = () => navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);
  return null;
}

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};
type PzWindow = Window & { __pzInstall?: BeforeInstallPromptEvent | null };

/**
 * Chrome posiela `beforeinstallprompt` často ešte pred načítaním Reactu,
 * preto ho zachytí tento skript hneď na začiatku stránky a odloží si ho.
 */
export const INSTALL_CAPTURE_SCRIPT = `window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__pzInstall=e;window.dispatchEvent(new Event("pz-installable"))});`;

const DISMISS_KEY = "pz-install-dismissed";
type Platform = "ios" | "ios-chrome" | "ios-inapp" | "android" | "desktop";

function detect(): { platform: Platform; standalone: boolean } {
  const ua = navigator.userAgent;
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  // iPadOS sa hlási ako Mac, odlíšime ho podľa dotykovej obrazovky.
  const ios = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const android = /android/i.test(ua);
  // Chrome, Edge a Firefox na iPhone vedia „Pridať na plochu“ cez Zdieľať (iOS 16.4+).
  const iosOther = /crios|edgios|fxios/i.test(ua);
  // Prehliadače vnútri aplikácií (Messenger, Instagram, Gmail…) pridanie na plochu nepodporujú.
  const inApp = /fban|fbav|instagram|line\/|gsa\/|micromessenger/i.test(ua);
  const platform: Platform = ios
    ? inApp
      ? "ios-inapp"
      : iosOther
        ? "ios-chrome"
        : "ios"
    : android
      ? "android"
      : "desktop";
  return { platform, standalone };
}

/** Spoločný stav: platforma, či už beží ako aplikácia a odložená systémová ponuka inštalácie. */
function useInstall() {
  const [state, setState] = useState<{ platform: Platform; standalone: boolean } | null>(null);
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    setState(detect());
    const w = window as PzWindow;
    if (w.__pzInstall) setDeferred(w.__pzInstall);
    const onReady = () => setDeferred(w.__pzInstall ?? null);
    const onInstalled = () => {
      w.__pzInstall = null;
      setDeferred(null);
      setInstalled(true);
    };
    window.addEventListener("pz-installable", onReady);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("pz-installable", onReady);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice.catch(() => null);
    (window as PzWindow).__pzInstall = null;
    setDeferred(null);
    if (choice?.outcome === "accepted") setInstalled(true);
  };

  return { state, deferred, installed, install };
}

function ShareIcon() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className="-mt-1 inline">
      <path d="M12 3v12M8 7l4-4 4 4" />
      <path d="M6 11H5v10h14V11h-1" />
    </svg>
  );
}

const B = ({ children }: { children: React.ReactNode }) => <span className="font-medium text-ink">{children}</span>;

/** Krátky návod podľa platformy, keď systémová ponuka nie je k dispozícii. */
function Steps({ platform }: { platform: Platform }) {
  if (platform === "ios")
    return (
      <>
        V Safari ťuknite na <ShareIcon /> <B>Zdieľať</B> a potom na <B>Pridať na plochu</B>.
      </>
    );
  if (platform === "ios-chrome")
    return (
      <>
        Ťuknite na <ShareIcon /> <B>Zdieľať</B> vpravo v paneli s adresou a potom na <B>Pridať na plochu</B>. Ak túto
        možnosť nevidíte, otvorte stránku v Safari.
      </>
    );
  if (platform === "ios-inapp")
    return (
      <>
        Otvorte túto stránku v <B>Safari</B>, potom ťuknite na <ShareIcon /> <B>Zdieľať</B> a <B>Pridať na plochu</B>.
      </>
    );
  if (platform === "android")
    return (
      <>
        V Chrome ťuknite vpravo hore na <B>⋮</B> a potom na <B>Pridať na plochu</B> (alebo <B>Inštalovať aplikáciu</B>).
      </>
    );
  return (
    <>
      Otvorte túto stránku v telefóne. V počítači ju v Chrome alebo Edge nainštalujete ikonou v pravej časti adresného
      riadka.
    </>
  );
}

/**
 * Nenápadná karta na mobile s ponukou pridať aplikáciu na plochu.
 * Android: tlačidlo, ak Chrome ponúka inštaláciu, inak návod. iPhone/iPad: návod pre Safari.
 */
export function InstallPrompt() {
  const { state, deferred, installed, install } = useInstall();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      setDismissed(false);
    }
  }, []);

  if (!state || state.standalone || installed || dismissed || state.platform === "desktop") return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  return (
    <aside
      aria-label="Pridať aplikáciu na plochu"
      className="mb-6 flex items-start gap-3 rounded-ui border border-brand-200 bg-white p-4 shadow-card"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/icon-192.png" alt="" width={40} height={40} className="size-10 shrink-0 rounded-ui" />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-medium">Pridajte si Po známosti na plochu</p>
        <p className="mt-1 text-muted">
          {deferred ? "Otvoríte ju jedným ťuknutím ako bežnú aplikáciu." : <Steps platform={state.platform} />}
        </p>
        <div className="mt-3 flex items-center gap-2">
          {deferred && (
            <button type="button" onClick={install} className="btn min-h-10 px-4 text-sm">
              Pridať na plochu
            </button>
          )}
          <button type="button" onClick={dismiss} className="btn-ghost">
            {deferred ? "Teraz nie" : "Rozumiem"}
          </button>
        </div>
      </div>
    </aside>
  );
}

/** Trvalá sekcia v profile: funguje aj po zavretí karty a aj v počítači. */
export function InstallSection() {
  const { state, deferred, installed, install } = useInstall();
  if (!state) return null;
  const done = state.standalone || installed;
  return (
    <section className="card flex items-start gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/icon-192.png" alt="" width={44} height={44} className="size-11 shrink-0 rounded-ui" />
      <div className="min-w-0 flex-1 text-sm">
        <h2 className="text-base font-bold">Aplikácia na ploche</h2>
        <p className="mt-1 text-muted">
          {done ? (
            "Po známosti máte nainštalovanú. Otvoríte ju ikonou na ploche."
          ) : deferred ? (
            "Pridajte si Po známosti na plochu a otvárajte ju jedným ťuknutím."
          ) : (
            <Steps platform={state.platform} />
          )}
        </p>
        {!done && deferred && (
          <button type="button" onClick={install} className="btn mt-3 min-h-10 px-4 text-sm">
            Pridať na plochu
          </button>
        )}
      </div>
    </section>
  );
}
