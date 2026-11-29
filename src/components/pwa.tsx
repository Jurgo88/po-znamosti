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

const DISMISS_KEY = "pz-install-dismissed";

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIos() {
  const ua = navigator.userAgent;
  // iPadOS sa hlási ako Mac, odlíšime ho podľa dotykovej obrazovky.
  return /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
}

function wasDismissed() {
  try {
    return localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

/** Ikona „Zdieľať“ zo Safari, aby sa dala na iPhone ľahko nájsť. */
function ShareIcon() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className="inline -mt-1">
      <path d="M12 3v12M8 7l4-4 4 4" />
      <path d="M6 11H5v10h14V11h-1" />
    </svg>
  );
}

/**
 * Nenápadná karta na mobile s ponukou pridať aplikáciu na plochu.
 * Android/Chrome: tlačidlo spustí systémovú inštaláciu. iPhone/iPad: krátky návod pre Safari.
 */
export function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (isStandalone() || wasDismissed()) return;
    if (isIos()) {
      setIos(true);
      setHidden(false);
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setHidden(false);
    };
    const onInstalled = () => setHidden(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (hidden || (!ios && !deferred)) return null;

  const dismiss = () => {
    setHidden(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice.catch(() => null);
    setDeferred(null);
    setHidden(true);
  };

  return (
    <aside
      aria-label="Pridať aplikáciu na plochu"
      className="mb-6 flex items-start gap-3 rounded-ui border border-brand-200 bg-white p-4 shadow-card sm:hidden"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/icon-192.png" alt="" width={40} height={40} className="size-10 shrink-0 rounded-ui" />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-medium">Pridajte si Po známosti na plochu</p>
        {ios ? (
          <p className="mt-1 text-muted">
            V Safari ťuknite na <ShareIcon /> <span className="font-medium text-ink">Zdieľať</span> a potom na{" "}
            <span className="font-medium text-ink">Pridať na plochu</span>.
          </p>
        ) : (
          <p className="mt-1 text-muted">Otvoríte ju jedným ťuknutím ako bežnú aplikáciu.</p>
        )}
        <div className="mt-3 flex items-center gap-2">
          {!ios && (
            <button type="button" onClick={install} className="btn min-h-10 px-4 text-sm">
              Pridať na plochu
            </button>
          )}
          <button type="button" onClick={dismiss} className="btn-ghost">
            {ios ? "Rozumiem" : "Teraz nie"}
          </button>
        </div>
      </div>
    </aside>
  );
}
