import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/marketing/whatsapp-button";

export function ContractingStickyCta({
  description,
  eyebrow,
  primaryHref,
  primaryLabel,
  secondaryLabel,
  whatsappLabel
}: {
  description: string;
  eyebrow: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryLabel: string;
  whatsappLabel: string;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4 md:hidden">
      <div className="pointer-events-auto mx-auto max-w-[34rem] rounded-[26px] border border-white/12 bg-[rgba(7,18,30,0.9)] p-3 shadow-[0_26px_70px_rgba(2,8,17,0.42)] backdrop-blur-2xl">
        <div className="mb-3 px-2">
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/38">{eyebrow}</p>
          <p className="mt-1 text-sm text-white/70">{secondaryLabel}</p>
          <p className="mt-1 text-xs text-white/46">{description}</p>
        </div>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <Button className="min-h-11 w-full" href={primaryHref}>
            {primaryLabel}
          </Button>
          <WhatsAppButton className="min-h-11 px-4" label={whatsappLabel} />
        </div>
      </div>
    </div>
  );
}
