"use client";

import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/i18n/locale-provider";
import { getCtaLabels } from "@/lib/marketing/cta";
import { cn } from "@/lib/utils";

import { WhatsAppButton } from "./whatsapp-button";

type ProposalCtaGroupProps = {
  className?: string;
  quoteHref?: string;
  quoteLabel?: string;
  quoteVariant?: "primary" | "secondary" | "ghost" | "inverted";
  showWhatsApp?: boolean;
  whatsAppLabel?: string;
  quoteClassName?: string;
  whatsAppClassName?: string;
};

export function ProposalCtaGroup({
  className,
  quoteHref = "/quote",
  quoteLabel,
  quoteVariant = "primary",
  showWhatsApp = true,
  whatsAppLabel,
  quoteClassName,
  whatsAppClassName
}: ProposalCtaGroupProps) {
  const { locale } = useLocale();
  const ctaLabels = getCtaLabels(locale);

  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", className)}>
      <Button className={quoteClassName} data-cta="primary-next-step" href={quoteHref} variant={quoteVariant}>
        {quoteLabel ?? ctaLabels.quote}
      </Button>
      {showWhatsApp ? <WhatsAppButton className={whatsAppClassName} label={whatsAppLabel} /> : null}
    </div>
  );
}
