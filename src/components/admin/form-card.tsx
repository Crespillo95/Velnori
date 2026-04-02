import { Card } from "@/components/ui/card";

export function FormCard({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <h3 className="font-display text-3xl">{title}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[#36506a]">{description}</p>
      <div className="mt-6">{children}</div>
    </Card>
  );
}
