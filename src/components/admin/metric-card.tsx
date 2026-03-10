import { Card } from "@/components/ui/card";

export function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-xs uppercase tracking-[0.24em] text-black/45">{label}</p>
      <p className="mt-4 font-display text-5xl leading-none">{value}</p>
    </Card>
  );
}
