"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

import { cn } from "@/lib/utils";

const navigation = [
  { href: "/services", label: "Servicios" },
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
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 20);
  });

  return (
    <motion.header
      animate={{ opacity: 1, y: 0, paddingTop: scrolled ? 10 : 18 }}
      className="sticky top-0 z-50"
      initial={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container-shell">
        <motion.div
          animate={{
            boxShadow: scrolled ? "0 26px 80px rgba(2,8,17,0.34)" : "0 18px 44px rgba(2,8,17,0.22)",
            y: scrolled ? 0 : 2
          }}
          className={cn(
            "relative overflow-hidden rounded-[28px] border backdrop-blur-2xl",
            scrolled
              ? "border-white/10 bg-[rgba(6,16,28,0.9)]"
              : "border-white/8 bg-[rgba(7,18,30,0.74)]"
          )}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_top,rgba(111,200,218,0.12),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(63,112,183,0.14),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_26%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.34),transparent)]" />

          <div className="relative px-4 py-3 sm:px-5 sm:py-3.5 lg:px-7 lg:py-4">
            <div className="flex items-center gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-8">
              <Link className="min-w-0" href="/">
                <div className="min-w-0">
                  <p className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.34em] text-white sm:text-[0.92rem] lg:text-[0.98rem] xl:text-[1rem]">
                    <span className="sm:hidden">VELNORI</span>
                    <span className="hidden sm:inline lg:hidden">VELNORI-WEB</span>
                    <span className="hidden lg:inline">VELNORI-WEB</span>
                  </p>
                  <p className="mt-1 hidden max-w-[25rem] text-[10px] font-medium uppercase tracking-[0.24em] text-white/42 sm:block lg:text-[10.5px]">
                    Diseño y desarrollo web premium
                  </p>
                </div>
              </Link>

              <nav className="hidden items-center justify-center gap-1 lg:flex">
                {navigation.map((item) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <Link
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative inline-flex h-11 items-center rounded-full px-4 text-[13px] font-medium tracking-[0.01em] transition duration-300",
                        active
                          ? "bg-white/[0.06] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                          : "text-white/58 hover:bg-white/[0.04] hover:text-white"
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
                <Link
                  className="hidden h-11 items-center rounded-full border border-white/10 bg-white/[0.03] px-4.5 text-[13px] font-medium text-white/72 transition duration-300 hover:border-white/16 hover:bg-white/[0.06] hover:text-white lg:inline-flex"
                  href="/catalogo"
                >
                  Ver catálogo
                </Link>
                <Link
                  className="inline-flex h-10 items-center rounded-full border border-white/20 bg-[linear-gradient(180deg,#edf6ff,#dbeaf6)] px-4 text-[12px] font-semibold text-[#07131f] shadow-[0_16px_40px_rgba(2,8,17,0.22)] transition duration-300 hover:-translate-y-0.5 hover:brightness-[1.02] sm:h-11 sm:px-5 sm:text-[13px]"
                  href="/quote"
                >
                  Pedir propuesta
                </Link>
              </div>
            </div>

            <div className="relative mt-3 border-t border-white/8 pt-2.5 lg:hidden">
              <nav className="mobile-scroll-row flex gap-1.5 overflow-x-auto pb-0.5">
                {navigation.map((item) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <Link
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "shrink-0 rounded-full border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition duration-300",
                        active
                          ? "border-white/14 bg-white/[0.08] text-white"
                          : "border-transparent bg-transparent text-white/52 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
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
        </motion.div>
      </div>
    </motion.header>
  );
}
