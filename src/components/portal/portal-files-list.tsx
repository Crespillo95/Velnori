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
          className="app-subtle-panel flex flex-col gap-4 rounded-[24px] p-5 sm:flex-row sm:items-center sm:justify-between"
          key={file.id}
        >
          <div className="space-y-2">
            <p className="app-eyebrow">
              {projectFileTypeLabels[file.type]}
            </p>
            <h3 className="text-lg font-semibold text-[--app-ink]">{file.name}</h3>
            <p className="text-sm text-[--app-copy]">
              {file.project ? `${file.project.name} · ` : ""}
              Disponible desde {formatDate(file.createdAt)}
            </p>
          </div>

          {isSafeHttpUrl(file.url, { allowRelative: true }) ? (
            <a
              className="portal-action"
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
