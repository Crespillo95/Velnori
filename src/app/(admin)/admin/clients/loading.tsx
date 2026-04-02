import { Card } from "@/components/ui/card";

export default function AdminClientsLoading() {
  return (
    <div className="min-h-screen bg-[#F7F5F1]">
      <div className="container-shell grid min-h-screen gap-6 py-6 lg:admin-grid">
        <aside className="glass-panel h-fit animate-pulse p-6" />
        <main className="space-y-6">
          <div className="glass-panel animate-pulse p-8" />
          <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
            <Card className="min-h-[520px] animate-pulse bg-white/70">
              <div />
            </Card>
            <div className="grid gap-6">
              <Card className="min-h-[200px] animate-pulse bg-white/70">
                <div />
              </Card>
              <Card className="min-h-[220px] animate-pulse bg-white/70">
                <div />
              </Card>
              <Card className="min-h-[440px] animate-pulse bg-white/70">
                <div />
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
