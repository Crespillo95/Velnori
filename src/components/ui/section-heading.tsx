import { SectionIntro } from "@/components/motion/section-intro";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return <SectionIntro align={align} description={description} eyebrow={eyebrow} title={title} />;
}
