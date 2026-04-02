import { LocalizedLink } from "@/components/i18n/localized-link";
import { Card } from "@/components/ui/card";
import type { Locale } from "@/lib/i18n/config";
import { getAuthUiCopy } from "@/lib/auth/ui-copy";

export function AuthShell({
  title,
  description,
  children,
  footer,
  locale
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
  locale: Locale;
}) {
  const copy = getAuthUiCopy(locale);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(22,163,191,0.16),transparent_34%),linear-gradient(180deg,#f7fbfd_0%,#eef4f7_100%)] px-5 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[1.1fr_minmax(0,520px)]">
        <section className="rounded-[32px] border border-[#0f5f8e]/10 bg-[linear-gradient(180deg,rgba(8,22,34,0.96),rgba(9,31,45,0.9))] px-6 py-8 text-white shadow-[0_30px_100px_rgba(3,8,15,0.22)] sm:px-8 sm:py-10">
          <LocalizedLink className="text-xs uppercase tracking-[0.28em] text-[#8bdbea]" href="/">
            {copy.shell.brandLabel}
          </LocalizedLink>
          <h1 className="mt-6 max-w-[12ch] font-display text-[clamp(3rem,7vw,5.4rem)] leading-[0.88] tracking-[-0.05em]">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/72 sm:text-lg">
            {description}
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
              <p className="text-sm font-medium text-white">{copy.shell.protectedAccessTitle}</p>
              <p className="mt-2 text-sm leading-7 text-white/64">
                {copy.shell.protectedAccessBody}
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
              <p className="text-sm font-medium text-white">{copy.shell.scaleTitle}</p>
              <p className="mt-2 text-sm leading-7 text-white/64">
                {copy.shell.scaleBody}
              </p>
            </div>
          </div>
        </section>

        <Card className="self-center">
          {children}
          <div className="mt-8 border-t border-black/8 pt-6 text-sm text-black/62">{footer}</div>
        </Card>
      </div>
    </main>
  );
}
