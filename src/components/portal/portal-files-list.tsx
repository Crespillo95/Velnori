import { ArrowDownToLine } from "lucide-react";

import { projectFileTypeLabels } from "@/lib/portal/constants";
import { isSafeHttpUrl } from "@/lib/security/url";
import { formatDate } from "@/lib/utils";

export function PortalFilesList({
  files
}: {
  files: Array<{
    id: string;
    name: string;
    url: string;
    type: keyof typeof projectFileTypeLabels;
    createdAt: Date;
    project?: {
      id: string;
      name: string;
      slug: string;
    };
  }>;
}) {
  return (
    <div className="grid gap-4">
      {files.map((file) => (
        <div
          className="glass-panel flex flex-col gap-4 rounded-[24px] p-5 sm:flex-row sm:items-center sm:justify-between"
          key={file.id}
        >
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.26em] text-black/42">
              {projectFileTypeLabels[file.type]}
            </p>
            <h3 className="text-lg font-semibold text-black">{file.name}</h3>
            <p className="text-sm leading-7 text-black/58">
              {file.project ? `${file.project.name} · ` : ""}
              Disponible desde {formatDate(file.createdAt)}
            </p>
          </div>

          {isSafeHttpUrl(file.url, { allowRelative: true }) ? (
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#0f5f8e]/12 bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] px-5 text-sm font-medium text-white shadow-[0_18px_38px_rgba(2,8,17,0.18)] transition hover:-translate-y-0.5"
              download
              href={file.url}
              target="_blank"
              rel="noreferrer"
            >
              <ArrowDownToLine className="h-4 w-4" />
              Descargar
            </a>
          ) : null}
        </div>
      ))}
    </div>
  );
}
