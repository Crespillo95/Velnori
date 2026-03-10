"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/services", label: "Servicios" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/process", label: "Proceso" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contacto" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  return (
    <motion.header
      animate={{ paddingTop: scrolled ? 10 : 18 }}
      className="sticky top-0 z-50"
      initial={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="container-shell">
        <motion.div
          animate={{
            boxShadow: scrolled ? "0 28px 80px rgba(5,11,22,0.24)" : "0 14px 36px rgba(5,11,22,0.12)",
            y: scrolled ? 0 : 2
          }}
          className={cn(
            "relative overflow-hidden rounded-[30px] border px-3 py-3.5 backdrop-blur-2xl sm:px-4 lg:px-5",
            scrolled
              ? "border-white/10 bg-[rgba(6,16,30,0.9)]"
              : "border-white/12 bg-[rgba(7,19,31,0.72)]"
          )}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(123,201,223,0.14),transparent_42%,rgba(63,112,183,0.16)_100%)]" />
          <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.38),transparent)]" />

          <div className="relative flex items-center justify-between gap-4">
            <Link className="flex min-w-0 items-center gap-4" href="/">
              <motion.div
                animate={{ rotate: scrolled ? 2 : 0, scale: scrolled ? 0.98 : 1 }}
                className="flex min-w-0 items-center gap-4"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="min-w-0">
                  <div className="relative h-10 w-[156px] sm:h-11 sm:w-[172px] lg:h-12 lg:w-[188px]">
                    <Image
                      alt="VELNORI logo"
                      className="object-contain object-left"
                      fill
                      priority
                      sizes="(min-width: 1024px) 188px, (min-width: 640px) 172px, 156px"
                      src="/logo.png"
                    />
                  </div>
                  <p className="mt-1 truncate text-[10px] uppercase tracking-[0.3em] text-white/54 lg:text-[10.5px]">
                    VELNORI-WEB · Diseño y desarrollo web premium
                  </p>
                </div>
              </motion.div>
            </Link>

            <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/6 px-2.5 py-2.5 backdrop-blur xl:flex">
              {navigation.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <motion.div key={item.href} whileHover={{ y: -1 }}>
                    <Link
                      className={cn(
                        "group relative flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm transition duration-300",
                        active
                          ? "bg-[linear-gradient(135deg,#0f6ea4,#159db0)] text-white shadow-[0_12px_28px_rgba(7,19,31,0.24)]"
                          : "text-white/68 hover:bg-white/10 hover:text-white"
                      )}
                      href={item.href}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition duration-300",
                          active ? "bg-white/80" : "bg-white/18 group-hover:bg-[#7bc9df]"
                        )}
                      />
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <Link
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/12 bg-white/8 px-5 text-sm text-white/78 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-[#7bc9df]/30 hover:bg-white/12 hover:text-white"
                href="/catalogo"
              >
                Ver catálogo
                <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Button className="min-h-12 px-5.5 shadow-[0_18px_40px_rgba(16,20,24,0.18)]" href="/quote">
                Pedir propuesta
              </Button>
            </div>

            <div className="lg:hidden">
              <Button className="h-10 px-4 text-xs" href="/quote">
                Propuesta
              </Button>
            </div>
          </div>

          <div className="relative mt-3 flex items-center justify-between gap-3 border-t border-white/8 pt-3 xl:hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-white/8" />
            <div className="mobile-scroll-row flex gap-2 overflow-x-auto pb-1">
              {navigation.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition",
                      active
                        ? "border-white/16 bg-[linear-gradient(135deg,#0f6ea4,#159db0)] text-white"
                        : "border-white/10 bg-white/8 text-white/66 hover:bg-white/12 hover:text-white"
                    )}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <Link
              className="shrink-0 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white/72 transition hover:bg-white/12 hover:text-white"
              href="/catalogo"
            >
              Catálogo
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
