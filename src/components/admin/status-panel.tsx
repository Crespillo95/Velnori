import { Card } from "@/components/ui/card";

export function StatusPanel({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <Card className="border border-dashed border-black/15 bg-transparent shadow-none">
      <h3 className="font-display text-3xl">{title}</h3>
      <p className="mt-3 max-w-xl text-sm leading-7 text-black/60">{description}</p>
    </Card>
  );
}
