import { MessageCircleMore } from "lucide-react";

import { Button } from "@/components/ui/button";
import { whatsappButtonClassName, whatsappCta } from "@/lib/marketing/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  className?: string;
  label?: string;
};

export function WhatsAppButton({ className, label = whatsappCta.label }: WhatsAppButtonProps) {
  return (
    <Button
      aria-label={whatsappCta.ariaLabel}
      className={cn(whatsappButtonClassName, className)}
      data-cta="secondary-whatsapp"
      href={whatsappCta.href}
      rel="noopener noreferrer"
      target="_blank"
      variant="secondary"
    >
      <MessageCircleMore className="h-[1.15rem] w-[1.15rem] shrink-0 sm:h-5 sm:w-5" />
      {label}
    </Button>
  );
}

export function WhatsAppLink({
  className,
  label = whatsappCta.label
}: WhatsAppButtonProps) {
  return (
    <a
      aria-label={whatsappCta.ariaLabel}
      className={cn(
        "inline-flex items-center gap-2 text-sm text-white/64 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a3bf]/28",
        className
      )}
      data-cta="secondary-whatsapp"
      href={whatsappCta.href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <MessageCircleMore className="h-4 w-4 shrink-0" />
      {label}
    </a>
  );
}
