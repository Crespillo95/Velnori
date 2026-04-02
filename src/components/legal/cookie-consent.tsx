"use client";

import type { ReactNode } from "react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import Link from "next/link";
import { Settings2, ShieldCheck, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  cookieConsentStorage,
  defaultCookiePreferences,
  getCookieCategoryCopy,
  legalRoutes,
  type CookieConsentCategory,
  type CookiePreferences
} from "@/lib/legal/config";
import { useLocale } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

type StoredCookieConsent = {
  preferences: CookiePreferences;
  updatedAt: string;
  version: string;
};

type CookieConsentContextValue = {
  hasMadeChoice: boolean;
  isReady: boolean;
  isPanelOpen: boolean;
  preferences: CookiePreferences;
  acceptAll: () => void;
  closePanel: () => void;
  hasConsentFor: (category: Exclude<CookieConsentCategory, "necessary">) => boolean;
  openPanel: () => void;
  rejectAll: () => void;
  savePreferences: (preferences: CookiePreferences) => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

function parseCookieConsent(): StoredCookieConsent | null {
  if (typeof document === "undefined") {
    return null;
  }

  const cookieEntry = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${cookieConsentStorage.cookieName}=`));

  if (!cookieEntry) {
    return null;
  }

  try {
    const encodedValue = cookieEntry.slice(cookieEntry.indexOf("=") + 1);
    const parsed = JSON.parse(decodeURIComponent(encodedValue)) as StoredCookieConsent;

    if (
      !parsed ||
      parsed.version !== cookieConsentStorage.version ||
      typeof parsed.updatedAt !== "string" ||
      typeof parsed.preferences?.preferences !== "boolean" ||
      typeof parsed.preferences?.analytics !== "boolean" ||
      typeof parsed.preferences?.marketing !== "boolean"
    ) {
      return null;
    }

    return {
      preferences: {
        necessary: true,
        preferences: parsed.preferences.preferences,
        analytics: parsed.preferences.analytics,
        marketing: parsed.preferences.marketing
      },
      updatedAt: parsed.updatedAt,
      version: parsed.version
    };
  } catch {
    return null;
  }
}

function persistCookieConsent(preferences: CookiePreferences) {
  const record: StoredCookieConsent = {
    preferences,
    updatedAt: new Date().toISOString(),
    version: cookieConsentStorage.version
  };
  const maxAgeSeconds = cookieConsentStorage.maxAgeDays * 24 * 60 * 60;
  const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";

  document.cookie = [
    `${cookieConsentStorage.cookieName}=${encodeURIComponent(JSON.stringify(record))}`,
    "Path=/",
    `Max-Age=${maxAgeSeconds}`,
    "SameSite=Lax",
    secureFlag
  ]
    .filter(Boolean)
    .join("; ");
}

function CookiePreferencesPanel({
  hasMadeChoice,
  isOpen,
  onAcceptAll,
  onClose,
  onRejectAll,
  onSave,
  preferences
}: {
  hasMadeChoice: boolean;
  isOpen: boolean;
  onAcceptAll: () => void;
  onClose: () => void;
  onRejectAll: () => void;
  onSave: (preferences: CookiePreferences) => void;
  preferences: CookiePreferences;
}) {
  const { locale } = useLocale();
  const [draft, setDraft] = useState<CookiePreferences>(preferences);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastActiveElementRef = useRef<HTMLElement | null>(null);
  const cookieCategoryCopy = getCookieCategoryCopy(locale);

  useEffect(() => {
    setDraft(preferences);
  }, [preferences]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    lastActiveElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
      lastActiveElementRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-[#03111dcc]/80 px-4 py-4 backdrop-blur-sm sm:items-center sm:px-6">
      <div
        aria-describedby="cookie-panel-description"
        aria-labelledby="cookie-panel-title"
        aria-modal="true"
        className="w-full max-w-3xl rounded-[30px] border border-white/12 bg-[linear-gradient(180deg,rgba(7,18,31,0.98),rgba(8,18,30,0.94))] p-5 text-white shadow-[0_30px_120px_rgba(2,8,17,0.52)] sm:p-7"
        role="dialog"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">
              {locale === "en" ? "Cookie preferences" : "Preferencias de cookies"}
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.96] tracking-[-0.04em]"
              id="cookie-panel-title"
            >
              {locale === "en" ? "Choose by category, without tricks." : "Decide por categorías, sin trampas."}
            </h2>
            <p
              className="mt-4 max-w-2xl text-sm leading-7 text-white/68"
              id="cookie-panel-description"
            >
              {locale === "en"
                ? "Technical cookies stay active because they are necessary for security, navigation, and storing your preference. Everything else remains disabled until you explicitly accept it."
                : "Las cookies técnicas permanecen activas porque son necesarias para seguridad, navegación y conservación de tu preferencia. El resto está desactivado hasta que lo aceptes expresamente."}
            </p>
          </div>
          <button
            aria-label={locale === "en" ? "Close cookie preferences" : "Cerrar preferencias de cookies"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white/70 transition hover:border-white/24 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a3bf]/36"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid gap-3">
          {(Object.keys(cookieCategoryCopy) as CookieConsentCategory[]).map((category) => {
            const categoryCopy = cookieCategoryCopy[category];
            const isRequired = category === "necessary";

            return (
              <div
                className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-4 sm:px-5"
                key={category}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">{categoryCopy.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-white/66">
                      {categoryCopy.description}
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-3 text-sm text-white/76">
                    <span className="sr-only">{categoryCopy.title}</span>
                    <input
                      checked={isRequired ? true : draft[category]}
                      className="consent-checkbox"
                      disabled={isRequired}
                      onChange={(event) => {
                        if (isRequired) {
                          return;
                        }

                        setDraft((current) => ({
                          ...current,
                          [category]: event.target.checked
                        }));
                      }}
                      type="checkbox"
                    />
                    <span>
                      {isRequired
                        ? locale === "en"
                          ? "Always active"
                          : "Siempre activa"
                        : draft[category]
                          ? locale === "en"
                            ? "Active"
                            : "Activa"
                          : locale === "en"
                            ? "Inactive"
                            : "Desactivada"}
                    </span>
                  </label>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap">
          <Button onClick={() => onSave(draft)} type="button">
            {locale === "en" ? "Save preferences" : "Guardar preferencias"}
          </Button>
          <Button onClick={onAcceptAll} type="button" variant="secondary">
            {locale === "en" ? "Accept all" : "Aceptar todas"}
          </Button>
          <Button onClick={onRejectAll} type="button" variant="ghost">
            {locale === "en" ? "Reject non-essential" : "Rechazar no necesarias"}
          </Button>
          <button
            className="text-left text-sm text-white/62 underline underline-offset-4 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a3bf]/36 sm:ml-auto sm:text-right"
            onClick={onClose}
            type="button"
          >
            {hasMadeChoice
              ? locale === "en"
                ? "Close panel"
                : "Cerrar panel"
              : locale === "en"
                ? "Back to banner"
                : "Volver al banner"}
          </button>
        </div>

        <p className="mt-4 text-xs leading-6 text-white/48">
          {locale === "en" ? "You can review this decision later from the footer or in the " : "Puedes revisar esta decisión después desde el footer o en la "}
          <Link
            className="text-[#9fe4ee] underline underline-offset-4"
            href={legalRoutes.cookies}
          >
            {locale === "en" ? "Cookie Policy" : "Política de Cookies"}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

function CookieConsentBanner({
  onAcceptAll,
  onConfigure,
  onRejectAll
}: {
  onAcceptAll: () => void;
  onConfigure: () => void;
  onRejectAll: () => void;
}) {
  const { locale } = useLocale();
  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto max-w-5xl rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(7,18,31,0.98),rgba(8,18,30,0.94))] p-5 text-white shadow-[0_24px_90px_rgba(2,8,17,0.5)] backdrop-blur-2xl sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">
              {locale === "en" ? "Cookies and privacy" : "Cookies y privacidad"}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,2.5vw,2.6rem)] leading-[0.98] tracking-[-0.04em] text-white">
              {locale === "en" ? "We only activate non-essential cookies if you choose to." : "Solo activamos lo no necesario si lo decides."}
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/68">
              {locale === "en"
                ? "This site uses necessary technical cookies for operation, security, and storage of your choice. Preference, analytics, and marketing categories stay disabled until explicit consent is given."
                : "Este sitio utiliza cookies técnicas necesarias para funcionamiento, seguridad y conservación de tu elección. Las categorías de preferencias, analítica o marketing permanecen desactivadas hasta consentimiento expreso."}
            </p>
            <p className="mt-3 text-sm leading-7 text-white/54">
              {locale === "en" ? "Read the " : "Consulta la "}
              <Link
                className="text-[#9fe4ee] underline underline-offset-4"
                href={legalRoutes.cookies}
              >
                {locale === "en" ? "Cookie Policy" : "Política de Cookies"}
              </Link>{" "}
              {locale === "en" ? "and the " : "y la "}
              <Link
                className="text-[#9fe4ee] underline underline-offset-4"
                href={legalRoutes.privacy}
              >
                {locale === "en" ? "Privacy Policy" : "Política de Privacidad"}
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:max-w-[24rem] lg:justify-end">
            <Button onClick={onAcceptAll} type="button">
              {locale === "en" ? "Accept" : "Aceptar"}
            </Button>
            <Button onClick={onRejectAll} type="button" variant="secondary">
              {locale === "en" ? "Reject" : "Rechazar"}
            </Button>
            <Button onClick={onConfigure} type="button" variant="ghost">
              {locale === "en" ? "Configure" : "Configurar"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultCookiePreferences);
  const [hasMadeChoice, setHasMadeChoice] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  useEffect(() => {
    const storedConsent = parseCookieConsent();

    if (storedConsent) {
      setPreferences(storedConsent.preferences);
      setHasMadeChoice(true);
    }

    setIsReady(true);
  }, []);

  const contextValue = useMemo<CookieConsentContextValue>(
    () => ({
      hasMadeChoice,
      isReady,
      isPanelOpen,
      preferences,
      acceptAll: () => {
        const nextPreferences: CookiePreferences = {
          necessary: true,
          preferences: true,
          analytics: true,
          marketing: true
        };

        persistCookieConsent(nextPreferences);
        setPreferences(nextPreferences);
        setHasMadeChoice(true);
        setIsPanelOpen(false);
      },
      closePanel: () => {
        setIsPanelOpen(false);
      },
      hasConsentFor: (category) => preferences[category],
      openPanel: () => {
        setIsPanelOpen(true);
      },
      rejectAll: () => {
        const nextPreferences = defaultCookiePreferences;

        persistCookieConsent(nextPreferences);
        setPreferences(nextPreferences);
        setHasMadeChoice(true);
        setIsPanelOpen(false);
      },
      savePreferences: (nextPreferences) => {
        const normalized: CookiePreferences = {
          necessary: true,
          preferences: nextPreferences.preferences,
          analytics: nextPreferences.analytics,
          marketing: nextPreferences.marketing
        };

        persistCookieConsent(normalized);
        setPreferences(normalized);
        setHasMadeChoice(true);
        setIsPanelOpen(false);
      }
    }),
    [hasMadeChoice, isPanelOpen, isReady, preferences]
  );

  return (
    <CookieConsentContext.Provider value={contextValue}>
      {children}
      {isReady && !hasMadeChoice ? (
        <CookieConsentBanner
          onAcceptAll={contextValue.acceptAll}
          onConfigure={contextValue.openPanel}
          onRejectAll={contextValue.rejectAll}
        />
      ) : null}
      <CookiePreferencesPanel
        hasMadeChoice={hasMadeChoice}
        isOpen={isPanelOpen}
        onAcceptAll={contextValue.acceptAll}
        onClose={contextValue.closePanel}
        onRejectAll={contextValue.rejectAll}
        onSave={contextValue.savePreferences}
        preferences={preferences}
      />
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);

  if (!context) {
    throw new Error("useCookieConsent must be used within CookieConsentProvider.");
  }

  return context;
}

export function CookiePreferencesButton({
  className,
  label = "Cambiar configuración de cookies"
}: {
  className?: string;
  label?: string;
}) {
  const { openPanel } = useCookieConsent();

  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 text-left text-sm text-white/72 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a3bf]/36",
        className
      )}
      onClick={openPanel}
      type="button"
    >
      <Settings2 className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}

export function ConsentGate({
  category,
  children,
  fallback = null
}: {
  category: Exclude<CookieConsentCategory, "necessary">;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const { hasConsentFor, isReady } = useCookieConsent();

  if (!isReady || !hasConsentFor(category)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

export function CookieConsentStatusBadge({
  className
}: {
  className?: string;
}) {
  const { locale } = useLocale();
  const { hasMadeChoice, preferences } = useCookieConsent();
  const label = !hasMadeChoice
    ? locale === "en"
      ? "Consent pending"
      : "Consentimiento pendiente"
    : preferences.analytics || preferences.marketing || preferences.preferences
      ? locale === "en"
        ? "Custom consent"
        : "Consentimiento personalizado"
      : locale === "en"
        ? "Necessary only"
        : "Solo necesarias";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62",
        className
      )}
    >
      <ShieldCheck className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}
