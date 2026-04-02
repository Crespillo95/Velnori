export function PortalEmptyState({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="app-panel rounded-[28px] p-6 sm:p-8">
      <p className="app-eyebrow">Sin contenido</p>
      <h2 className="app-section-title mt-3">{title}</h2>
      <p className="app-copy mt-3 max-w-2xl text-sm">{description}</p>
    </div>
  );
}
