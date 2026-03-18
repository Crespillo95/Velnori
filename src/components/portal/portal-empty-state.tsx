export function PortalEmptyState({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="glass-panel p-6 sm:p-8">
      <p className="text-xs uppercase tracking-[0.28em] text-black/42">Sin contenido</p>
      <h2 className="mt-3 font-display text-3xl text-black">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-black/62">{description}</p>
    </div>
  );
}
