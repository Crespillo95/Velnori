import { Button } from "@/components/ui/button";
import { ctaLabels } from "@/lib/marketing/cta";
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
  quoteLabel = ctaLabels.quote,
  quoteVariant = "primary",
  showWhatsApp = true,
  whatsAppLabel,
  quoteClassName,
  whatsAppClassName
}: ProposalCtaGroupProps) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", className)}>
      <Button className={quoteClassName} data-cta="primary-next-step" href={quoteHref} variant={quoteVariant}>
        {quoteLabel}
      </Button>
      {showWhatsApp ? <WhatsAppButton className={whatsAppClassName} label={whatsAppLabel} /> : null}
    </div>
  );
}
