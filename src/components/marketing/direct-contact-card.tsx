import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getPublicPhone, siteConfig } from "@/lib/constants/site";

export function DirectContactCard({
  eyebrow = "Contacto directo",
  title,
  description,
  note,
  buttonHref = "/catalogo",
  buttonLabel = "Ver catálogo",
  buttonVariant = "secondary"
}: {
  eyebrow?: string;
  title: string;
  description: string;
  note?: string;
  buttonHref?: string;
  buttonLabel?: string;
  buttonVariant?: "primary" | "secondary" | "ghost" | "inverted";
}) {
  const phone = getPublicPhone();

  return (
    <Card className="border-[#6fc8da]/18 bg-[linear-gradient(180deg,rgba(12,27,43,0.96),rgba(8,18,30,0.88))]" variant="dark">
      <p className="subtle-kicker">{eyebrow}</p>
      <p className="mt-4 font-display text-[clamp(2.35rem,3.6vw,3.5rem)] leading-[0.94] tracking-[-0.05em] text-white">
        {title}
      </p>
      <p className="mt-4 max-w-[42rem] text-sm leading-7 text-white/74">{description}</p>
      <div className="mt-6 grid gap-3">
        <a
          className="rounded-[20px] border border-white/10 bg-white/6 px-5 py-4 text-sm text-white/82 transition hover:border-white/18 hover:bg-white/10"
          href={`mailto:${siteConfig.email}`}
        >
          {siteConfig.email}
        </a>
        {phone ? (
          <a
            className="rounded-[20px] border border-white/10 bg-white/6 px-5 py-4 text-sm text-white/82 transition hover:border-white/18 hover:bg-white/10"
            href={`tel:${phone.replace(/\s+/g, "")}`}
          >
            {phone}
          </a>
        ) : null}
      </div>
      {note ? <p className="mt-5 text-sm leading-7 text-white/68">{note}</p> : null}
      <div className="mt-6">
        <Button href={buttonHref} variant={buttonVariant}>
          {buttonLabel}
        </Button>
      </div>
    </Card>
  );
}
