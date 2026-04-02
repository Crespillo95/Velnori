import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { assertPathInsideProjectsRoot } from "@/lib/projects/workspace";

const PROJECT_WEB_BUILD_DIR = ["build", "site"] as const;
const PROJECT_WEB_ENTRY_FILE = "index.html";
const PROJECT_WEB_STYLES_FILE = "styles.css";
const PROJECT_WEB_METADATA_COLUMNS = ["webCreatedAt", "webEntryPath", "webAccessPath"] as const;

let projectWebMetadataColumnsPromise: Promise<boolean> | null = null;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function buildProjectWebAccessPath(projectSlug: string) {
  return `/web/${encodeURIComponent(projectSlug)}/site`;
}

export function buildProjectWebStylesPath(projectSlug: string) {
  return `${buildProjectWebAccessPath(projectSlug)}/styles`;
}

export function normalizeProjectWebAccessReference(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return null;
  }

  if (trimmed.startsWith("/web/")) {
    return trimmed.replace(/\/site\/?$/, "");
  }

  try {
    const parsed = new URL(trimmed);

    if (parsed.pathname.startsWith("/web/")) {
      const normalizedPath = parsed.pathname.replace(/\/site\/?$/, "");
      return `${normalizedPath}${parsed.search}${parsed.hash}`;
    }
  } catch {
    return trimmed;
  }

  return trimmed;
}

export function resolveProjectWebPaths(workspacePath: string) {
  const safeWorkspacePath = assertPathInsideProjectsRoot(workspacePath);
  const webDirectory = path.join(safeWorkspacePath, ...PROJECT_WEB_BUILD_DIR);
  const entryPath = path.join(webDirectory, PROJECT_WEB_ENTRY_FILE);
  const stylesPath = path.join(webDirectory, PROJECT_WEB_STYLES_FILE);

  return {
    workspacePath: safeWorkspacePath,
    webDirectory,
    entryPath,
    stylesPath
  };
}

function renderProjectWebHtml({
  projectName,
  projectSlug
}: {
  projectName: string;
  projectSlug: string;
}) {
  const safeProjectName = escapeHtml(projectName);
  const stylesHref = buildProjectWebStylesPath(projectSlug);

  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Web en creación | ${safeProjectName}</title>
    <meta name="robots" content="noindex,nofollow" />
    <link rel="stylesheet" href="${stylesHref}" />
  </head>
  <body>
    <main class="construction-shell">
      <section class="construction-card" aria-labelledby="construction-title">
        <p class="construction-eyebrow">Proyecto en curso</p>
        <h1 class="construction-title" id="construction-title">Web en creación</h1>
        <p class="construction-copy">
          Estamos preparando la base de <strong>${safeProjectName}</strong>. Esta URL ya está
          reservada para tu proyecto y se irá actualizando conforme avance el desarrollo.
        </p>
      </section>
    </main>
  </body>
</html>
`;
}

function renderProjectWebStyles() {
  return `:root {
  color-scheme: light;
  --bg-top: #f8fbff;
  --bg-bottom: #e5edf5;
  --panel: rgba(255, 255, 255, 0.88);
  --panel-border: rgba(16, 38, 59, 0.1);
  --text-main: #15314b;
  --text-body: #526b83;
  --accent: #0f5f8e;
  --accent-soft: rgba(15, 95, 142, 0.1);
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  min-height: 100%;
  font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  background:
    radial-gradient(circle at top, rgba(255, 255, 255, 0.88), transparent 42%),
    linear-gradient(180deg, var(--bg-top), var(--bg-bottom));
  color: var(--text-main);
}

body {
  min-height: 100vh;
}

.construction-shell {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 32px 20px;
}

.construction-card {
  width: min(680px, 100%);
  border: 1px solid var(--panel-border);
  border-radius: 28px;
  background: var(--panel);
  box-shadow: 0 28px 80px rgba(15, 35, 55, 0.12);
  padding: 40px 32px;
  text-align: center;
  backdrop-filter: blur(16px);
}

.construction-eyebrow {
  margin: 0;
  font-size: 0.74rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--accent);
}

.construction-title {
  margin: 18px 0 0;
  font-size: clamp(2.4rem, 7vw, 4.5rem);
  line-height: 0.94;
  letter-spacing: -0.05em;
}

.construction-copy {
  margin: 20px auto 0;
  max-width: 46ch;
  font-size: 1rem;
  line-height: 1.8;
  color: var(--text-body);
}

strong {
  color: var(--text-main);
}

@media (max-width: 640px) {
  .construction-card {
    padding: 32px 24px;
    border-radius: 24px;
  }

  .construction-copy {
    font-size: 0.96rem;
    line-height: 1.7;
  }
}
`;
}

export async function ensureProjectWebScaffold({
  workspacePath,
  projectSlug,
  projectName
}: {
  workspacePath: string;
  projectSlug: string;
  projectName: string;
}) {
  const paths = resolveProjectWebPaths(workspacePath);
  let created = false;

  await mkdir(paths.webDirectory, { recursive: true });

  try {
    await stat(paths.entryPath);
  } catch {
    await writeFile(
      paths.entryPath,
      renderProjectWebHtml({
        projectName,
        projectSlug
      }),
      "utf8"
    );
    created = true;
  }

  try {
    await stat(paths.stylesPath);
  } catch {
    await writeFile(paths.stylesPath, renderProjectWebStyles(), "utf8");
    created = true;
  }

  return {
    ...paths,
    accessPath: buildProjectWebAccessPath(projectSlug),
    accessUrl: buildProjectWebAccessPath(projectSlug),
    created
  };
}

export async function readProjectWebFile(filePath: string) {
  const safePath = assertPathInsideProjectsRoot(filePath);
  return readFile(safePath, "utf8");
}

export async function hasProjectWebMetadataColumns() {
  if (!projectWebMetadataColumnsPromise) {
    projectWebMetadataColumnsPromise = prisma
      .$queryRaw<Array<{ column_name: string }>>(Prisma.sql`
        SELECT column_name
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'projects'
          AND column_name IN (${Prisma.join(PROJECT_WEB_METADATA_COLUMNS)})
      `)
      .then(
        (rows) =>
          PROJECT_WEB_METADATA_COLUMNS.every((column) =>
            rows.some((row) => row.column_name === column)
          ),
        () => false
      );
  }

  return projectWebMetadataColumnsPromise;
}
