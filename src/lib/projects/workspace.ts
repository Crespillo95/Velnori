import { mkdir, stat } from "node:fs/promises";
import path from "node:path";

import { slugifyRouteSegment } from "@/lib/seo/demo-routes";

const DEFAULT_DEVELOPMENT_WORKSPACE_ROOT =
  "/Users/ricardocrespilloromero/Documents/Pagina_web/Web_catalogo_web/trabajos";

const DEFAULT_PROJECT_WORKSPACE_DIRS = ["brief", "assets", "delivery", "notes", "build"] as const;

function normalizeAbsolutePath(input: string) {
  return path.resolve(input.replace(/\/+$/, ""));
}

export function getProjectsWorkspaceRoot() {
  const configuredRoot = process.env.PROJECTS_WORKSPACE_ROOT?.trim();

  if (configuredRoot) {
    return normalizeAbsolutePath(configuredRoot);
  }

  if (process.env.NODE_ENV !== "production") {
    return normalizeAbsolutePath(DEFAULT_DEVELOPMENT_WORKSPACE_ROOT);
  }

  throw new Error(
    "PROJECTS_WORKSPACE_ROOT no está configurada. Define una ruta válida para el workspace de proyectos."
  );
}

export function getProjectsWorkspaceDefaultRoot() {
  return DEFAULT_DEVELOPMENT_WORKSPACE_ROOT;
}

export function assertPathInsideProjectsRoot(targetPath: string) {
  const root = getProjectsWorkspaceRoot();
  const normalizedTarget = normalizeAbsolutePath(targetPath);
  const relative = path.relative(root, normalizedTarget);

  if (relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative))) {
    return normalizedTarget;
  }

  throw new Error("La ruta del workspace queda fuera del directorio raíz permitido.");
}

export function buildProjectWorkspaceBaseName({
  clientName,
  projectName,
  createdAt
}: {
  clientName: string;
  projectName: string;
  createdAt?: Date | null;
}) {
  const safeClient = slugifyRouteSegment(clientName).slice(0, 32);
  const safeProject = slugifyRouteSegment(projectName).slice(0, 48);
  const date = createdAt ?? new Date();
  const prefix = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;

  return `${prefix}-${safeClient}-${safeProject}`.replace(/-{2,}/g, "-").slice(0, 96);
}

export async function ensureProjectsWorkspaceRoot() {
  const root = getProjectsWorkspaceRoot();
  await mkdir(root, { recursive: true });
  return root;
}

export async function pathExists(targetPath: string) {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

export async function createProjectWorkspaceStructure(workspacePath: string) {
  const safeWorkspacePath = assertPathInsideProjectsRoot(workspacePath);

  await mkdir(safeWorkspacePath, { recursive: true });

  await Promise.all(
    DEFAULT_PROJECT_WORKSPACE_DIRS.map((directory) =>
      mkdir(path.join(safeWorkspacePath, directory), { recursive: true })
    )
  );

  return safeWorkspacePath;
}

export function buildWorkspaceSummary(workspacePath: string | null | undefined) {
  if (!workspacePath) {
    return null;
  }

  const safePath = assertPathInsideProjectsRoot(workspacePath);
  const root = getProjectsWorkspaceRoot();

  return {
    absolutePath: safePath,
    relativePath: path.relative(root, safePath) || path.basename(safePath),
    root
  };
}
