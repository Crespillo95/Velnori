"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useLocale } from "@/components/i18n/locale-provider";
import { WhatsAppButton } from "@/components/marketing/whatsapp-button";
import { cn } from "@/lib/utils";

const navigation = {
  en: [
    { href: "/contratar", label: "Hire" },
    { href: "/catalogo", label: "Catalog" },
    { href: "/process", label: "Process" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" }
  ],
  es: [
    { href: "/contratar", label: "Contratar" },
    { href: "/catalogo", label: "Catálogo" },
    { href: "/process", label: "Proceso" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contacto" }
  ]
} as const;

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, localizeHref } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const copy =
    locale === "en"
      ? {
          access: "Client login",
          brandSubtitle: "Premium web design and development",
          proposal: "Request proposal"
        }
      : {
          access: "Acceso clientes",
          brandSubtitle: "Diseño y desarrollo web premium",
          proposal: "Pedir propuesta"
        };

  useEffect(() => {
    function syncScrollState() {
      setScrolled(window.scrollY > 20);
    }

    syncScrollState();
    window.addEventListener("scroll", syncScrollState, { passive: true });

    return () => window.removeEventListener("scroll", syncScrollState);
  }, []);

  return (
    <header className={cn("sticky top-0 z-50 transition-[padding] duration-300", scrolled ? "pt-2.5" : "pt-4")}>
      <div className="container-shell">
        <div
          className={cn(
            "relative overflow-hidden rounded-[28px] border backdrop-blur-2xl transition-all duration-300",
            scrolled
              ? "border-white/12 bg-[rgba(6,16,28,0.92)] shadow-[0_30px_90px_rgba(2,8,17,0.38)]"
              : "translate-y-[2px] border-white/10 bg-[rgba(7,18,30,0.82)] shadow-[0_18px_52px_rgba(2,8,17,0.24)]"
          )}
        >
          <div className="premium-orb absolute left-[-10%] top-[-120%] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,rgba(111,200,218,0.12),transparent_68%)]" />
          <div className="premium-orb absolute right-[-8%] top-[-100%] h-[16rem] w-[16rem] rounded-full bg-[radial-gradient(circle,rgba(63,112,183,0.12),transparent_68%)] [animation-duration:22s]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_top,rgba(111,200,218,0.12),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(63,112,183,0.14),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_26%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.34),transparent)]" />

          <div className="relative px-4 py-3 sm:px-5 sm:py-3.5 lg:px-7 lg:py-4">
            <div className="flex items-center gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-8">
              <LocalizedLink
                className="min-w-0 rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ee8f4]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07121d]"
                href="/"
              >
                <div className="min-w-0">
                  <p className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.34em] text-white sm:text-[0.92rem] lg:text-[0.98rem] xl:text-[1rem]">
                    <span className="sm:hidden">VELNORI</span>
                    <span className="hidden sm:inline lg:hidden">VELNORI-WEB</span>
                    <span className="hidden lg:inline">VELNORI-WEB</span>
                  </p>
                  <p className="mt-1 hidden max-w-[25rem] text-[11px] font-medium uppercase tracking-[0.2em] text-white/68 sm:block lg:text-[11.5px]">
                    {copy.brandSubtitle}
                  </p>
                </div>
              </LocalizedLink>

              <nav aria-label="Navegacion principal" className="hidden items-center justify-center gap-1 lg:flex">
                {navigation[locale].map((item) => {
                  const localizedHref = localizeHref(item.href);
                  const active = isActivePath(pathname, localizedHref);

                  return (
                    <LocalizedLink
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "motion-pill group relative inline-flex h-11 items-center rounded-full px-4 text-[14px] font-medium tracking-[0.01em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ee8f4]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07121d]",
                        active
                          ? "bg-white/[0.06] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_18px_38px_rgba(2,8,17,0.18)]"
                          : "text-white/78 hover:bg-white/[0.04] hover:text-white"
                      )}
                      href={item.href}
                      key={item.href}
                    >
                      <span className="relative z-[1]">{item.label}</span>
                      <span
                        className={cn(
                          "absolute inset-x-4 bottom-[0.58rem] h-px origin-left bg-[linear-gradient(90deg,#6fc8da,transparent)] transition duration-300",
                          active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-65"
                        )}
                      />
                    </LocalizedLink>
                  );
                })}
              </nav>

              <div className="ml-auto flex items-center gap-2 sm:gap-2.5 lg:ml-0 lg:justify-self-end">
                <LanguageSwitcher className="hidden lg:inline-flex" compact />
                <WhatsAppButton className="hidden h-11 min-h-11 px-4.5 text-[13px] lg:inline-flex" />
                <LocalizedLink
                  className="motion-pill hidden h-11 items-center rounded-full border border-white/12 px-4 text-[13px] font-medium text-white/72 transition duration-300 hover:border-white/20 hover:bg-white/[0.04] hover:text-white lg:inline-flex"
                  href="/login"
                >
                  {copy.access}
                </LocalizedLink>
                <LocalizedLink
                  className="motion-pill inline-flex h-10 items-center rounded-full border border-white/20 bg-[linear-gradient(180deg,#edf6ff,#dbeaf6)] px-4 text-[12px] font-semibold text-[#07131f] shadow-[0_20px_48px_rgba(2,8,17,0.22)] transition duration-300 hover:brightness-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ee8f4]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07121d] sm:h-11 sm:px-5 sm:text-[13px]"
                  data-cta="primary-next-step"
                  href="/quote"
                >
                  {copy.proposal}
                </LocalizedLink>
              </div>
            </div>

            <div className="relative mt-3 border-t border-white/8 pt-2.5 lg:hidden">
              <nav aria-label="Navegacion principal en movil" className="mobile-scroll-row flex gap-1.5 overflow-x-auto pb-0.5">
                {[...navigation[locale], { href: "/login", label: copy.access }].map((item) => {
                  const localizedHref = localizeHref(item.href);
                  const active = isActivePath(pathname, localizedHref);

                  return (
                    <LocalizedLink
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "motion-pill shrink-0 rounded-full border px-3.5 py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ee8f4]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07121d]",
                        active
                          ? "border-white/14 bg-white/[0.08] text-white"
                          : "border-transparent bg-transparent text-white/74 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                      )}
                      href={item.href}
                      key={item.href}
                    >
                      {item.label}
                    </LocalizedLink>
                  );
                })}
              </nav>
              <LanguageSwitcher className="mt-3 inline-flex lg:hidden" compact />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
