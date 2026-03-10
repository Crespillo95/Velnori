import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveDemoPageAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminDemosPage() {
  const { catalogModels, demoPages } = await getAdminCollections();

  return (
    <AdminShell
      title="Demos"
      description="Crea demos aisladas que simulan una web real del cliente y enlázalas a cada modelo."
    >
      <FormCard
        title="Nueva demo"
        description="Cada demo queda aislada del sitio principal y puede usarse como pieza comercial real."
      >
        <form action={saveDemoPageAction} className="grid gap-4">
          <select className="input-base" name="modelId" required>
            {catalogModels
              .filter((model) => !model.demoPage)
              .map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
          </select>
          <div className="grid gap-4 lg:grid-cols-2">
            <input className="input-base" name="title" placeholder="Título interno" required />
            <input className="input-base" name="slug" placeholder="slug-demo" required />
          </div>
          <input className="input-base" name="businessName" placeholder="Nombre negocio demo" required />
          <div className="grid gap-4 lg:grid-cols-2">
            <input className="input-base" name="sector" placeholder="Sector" required />
            <input className="input-base" name="styleVariant" placeholder="Style variant" required />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <select className="input-base" name="layoutArchetype" required>
              <option value="editorial-luxury">editorial-luxury</option>
              <option value="local-conversion">local-conversion</option>
              <option value="professional-trust">professional-trust</option>
              <option value="visual-showcase">visual-showcase</option>
              <option value="premium-service">premium-service</option>
            </select>
            <input className="input-base" name="interactionProfile" placeholder="Interaction profile" required />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <input className="input-base" name="ctaMode" placeholder="CTA mode" required />
            <input className="input-base" name="navigationMode" placeholder="Navigation mode" required />
          </div>
          <input className="input-base" name="tagline" placeholder="Tagline" required />
          <textarea className="textarea-base" name="intro" placeholder="Intro" required />
          <div className="grid gap-4 lg:grid-cols-2">
            <input className="input-base" name="heroImage" placeholder="Hero image" required />
            <input className="input-base" name="theme" placeholder="Theme key" required />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <input className="input-base" name="primaryCta" placeholder="CTA principal" required />
            <input className="input-base" name="secondaryCta" placeholder="CTA secundario" />
          </div>
          <textarea
            className="textarea-base"
            name="sections"
            placeholder='[{"type":"trust-bar","items":["Reserva online","Carta digital","Eventos privados"]},{"type":"gallery-masonry","title":"Espacio","images":[{"src":"https://...","caption":"Sala principal"}]}]'
            required
          />
          <input className="input-base max-w-[180px]" name="sortOrder" placeholder="Orden" type="number" />
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Guardar demo
          </button>
        </form>
      </FormCard>

      <DataTable
        columns={["Demo", "Slug", "Modelo", "Sector"]}
        rows={demoPages.map((demo) => [
          demo.businessName,
          demo.slug,
          demo.model?.name ?? "-",
          demo.sector ?? "-"
        ])}
        title="Demos publicadas"
      />
    </AdminShell>
  );
}
