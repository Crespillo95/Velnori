"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { WhatsAppButton } from "@/components/marketing/whatsapp-button";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/process", label: "Proceso" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contacto" }
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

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
              ? "border-white/12 bg-[rgba(6,16,28,0.92)] shadow-[0_26px_80px_rgba(2,8,17,0.34)]"
              : "translate-y-[2px] border-white/10 bg-[rgba(7,18,30,0.82)] shadow-[0_18px_44px_rgba(2,8,17,0.22)]"
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_top,rgba(111,200,218,0.12),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(63,112,183,0.14),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_26%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.34),transparent)]" />

          <div className="relative px-4 py-3 sm:px-5 sm:py-3.5 lg:px-7 lg:py-4">
            <div className="flex items-center gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-8">
              <Link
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
                    Diseño y desarrollo web premium
                  </p>
                </div>
              </Link>

              <nav aria-label="Navegacion principal" className="hidden items-center justify-center gap-1 lg:flex">
                {navigation.map((item) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <Link
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative inline-flex h-11 items-center rounded-full px-4 text-[14px] font-medium tracking-[0.01em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ee8f4]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07121d]",
                        active
                          ? "bg-white/[0.06] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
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
                    </Link>
                  );
                })}
              </nav>

              <div className="ml-auto flex items-center gap-2 sm:gap-2.5 lg:ml-0 lg:justify-self-end">
                <WhatsAppButton className="hidden h-11 min-h-11 px-4.5 text-[13px] lg:inline-flex" />
                <Link
                  className="hidden h-11 items-center rounded-full border border-white/12 px-4 text-[13px] font-medium text-white/72 transition duration-300 hover:border-white/20 hover:bg-white/[0.04] hover:text-white lg:inline-flex"
                  href="/login"
                >
                  Acceso
                </Link>
                <Link
                  className="inline-flex h-10 items-center rounded-full border border-white/20 bg-[linear-gradient(180deg,#edf6ff,#dbeaf6)] px-4 text-[12px] font-semibold text-[#07131f] shadow-[0_16px_40px_rgba(2,8,17,0.22)] transition duration-300 hover:-translate-y-0.5 hover:brightness-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ee8f4]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07121d] sm:h-11 sm:px-5 sm:text-[13px]"
                  data-cta="primary-next-step"
                  href="/quote"
                >
                  Pedir propuesta
                </Link>
              </div>
            </div>

            <div className="relative mt-3 border-t border-white/8 pt-2.5 lg:hidden">
              <nav aria-label="Navegacion principal en movil" className="mobile-scroll-row flex gap-1.5 overflow-x-auto pb-0.5">
                {[...navigation, { href: "/login", label: "Acceso" }].map((item) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <Link
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "shrink-0 rounded-full border px-3.5 py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ee8f4]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07121d]",
                        active
                          ? "border-white/14 bg-white/[0.08] text-white"
                          : "border-transparent bg-transparent text-white/74 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                      )}
                      href={item.href}
                      key={item.href}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
