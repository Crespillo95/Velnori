import fs from "node:fs/promises";
import path from "node:path";
import ts from "typescript";

const workspaceRoot = process.cwd();
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("OPENAI_API_KEY is required.");
}

const targetPaths = [
  "src/lib/demo",
  "src/lib/data/demo-content.ts",
  "src/app/demos/[sector]/[slug]/page.tsx",
  "src/components/demo"
];

const outputPath = path.join(workspaceRoot, "src/lib/i18n/demo-translation-map.ts");

const BATCH_SIZE = 200;
const MODEL = "gpt-5.4-mini";
const TRANSLATION_LIMIT = Number.parseInt(process.env.TRANSLATION_LIMIT ?? "", 10);
const COLLECT_ONLY = process.env.COLLECT_ONLY === "1";
const PRINT_SAMPLE = process.env.PRINT_SAMPLE === "1";

const likelySpanishMarkers = [
  "acceso",
  "catalogo",
  "catálogo",
  "contacto",
  "demo",
  "empresa",
  "formulario",
  "galeria",
  "galería",
  "llamada",
  "marca",
  "negocio",
  "presupuesto",
  "proceso",
  "propuesta",
  "reservar",
  "reseñas",
  "resenas",
  "restaurante",
  "servicio",
  "servicios",
  "tienda",
  "ubicacion",
  "ubicación",
  "volver"
];

const englishMarkerPattern =
  /\b(about|after|average|barber|before|book|booking|brand|business|call|catalog|collection|contact|demo|design|editorial|gallery|home|hours|interior|launch|library|location|portfolio|premium|product|project|proposal|quote|request|result|review|reviews|service|services|shop|story|studio|view|website|with|your)\b/i;

const shortLabelAllowlist = new Set([
  "About",
  "Acceso",
  "Addons / extras",
  "After",
  "Antes",
  "Booking",
  "Catálogo",
  "Catalog",
  "Catalogo",
  "Clima",
  "Cobertura",
  "Contacto",
  "Electricidad",
  "Email",
  "Fontanería",
  "Fontaneria",
  "Gallery",
  "Home",
  "Horario",
  "Iluminación",
  "Iluminacion",
  "Llamar",
  "Marca",
  "Menu",
  "Paginas o secciones incluidas",
  "Phone",
  "Proceso",
  "Product",
  "Proposal",
  "Reforma",
  "Reservar",
  "Reserva",
  "Resultado",
  "Reviews",
  "Seguridad",
  "Servicios",
  "Services",
  "Shop",
  "Story",
  "Tienda",
  "Ubicación y horarios",
  "Ubicacion y horarios",
  "View",
  "Volver",
  "Volver al catalogo",
  "Volver al catálogo",
  "WhatsApp"
]);

function normalizeWhitespace(value) {
  return value.replace(/\s+/g, " ").trim();
}

function isLikelyUtilityClass(value) {
  const tokens = value.split(/\s+/).filter(Boolean);

  if (tokens.length < 2) {
    return false;
  }

  const utilityLikeTokens = tokens.filter((token) => /^[!@[\]()%.,/A-Za-z0-9:_-]+$/.test(token));
  return utilityLikeTokens.length === tokens.length && tokens.some((token) => token.includes("-") || token.includes(":"));
}

function shouldSkipString(value) {
  if (!value) {
    return true;
  }

  if (value.length < 3) {
    return true;
  }

  if (/^(https?:\/\/|\/[A-Za-z0-9/_#?&=%.-]+|#[A-Za-z0-9_-]+)$/.test(value)) {
    return true;
  }

  if (/^[A-Za-z0-9._:-]+$/.test(value) && !/\s/.test(value) && !shortLabelAllowlist.has(value)) {
    return true;
  }

  if (
    value.includes("rgba(") ||
    value.includes("linear-gradient") ||
    value.includes("radial-gradient") ||
    value.includes("auto=format") ||
    value.includes("Unsplash")
  ) {
    return true;
  }

  if (/^[A-Z0-9 _/-]+$/.test(value) && !/[ÁÉÍÓÚáéíóúñÑ]/.test(value) && !shortLabelAllowlist.has(value)) {
    return true;
  }

  if (isLikelyUtilityClass(value)) {
    return true;
  }

  return false;
}

function isLikelySpanish(value) {
  if (/[ÁÉÍÓÚáéíóúñÑ¿¡]/.test(value)) {
    return true;
  }

  if (!value.includes(" ") && !shortLabelAllowlist.has(value)) {
    return false;
  }

  const lower = value.toLowerCase();
  return likelySpanishMarkers.some((marker) => lower.includes(marker));
}

function isLikelyEnglish(value) {
  if (/[ÁÉÍÓÚáéíóúñÑ¿¡]/.test(value)) {
    return false;
  }

  if (!value.includes(" ") && !shortLabelAllowlist.has(value)) {
    return false;
  }

  return englishMarkerPattern.test(value);
}

function isLikelyUiString(value) {
  return isLikelySpanish(value) || isLikelyEnglish(value);
}

async function listFiles(target) {
  const absoluteTarget = path.join(workspaceRoot, target);
  const stats = await fs.stat(absoluteTarget);

  if (stats.isFile()) {
    return [absoluteTarget];
  }

  const entries = await fs.readdir(absoluteTarget, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(absoluteTarget, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await listFiles(path.relative(workspaceRoot, entryPath))));
      continue;
    }

    if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
      files.push(entryPath);
    }
  }

  return files;
}

function collectStringsFromNode(node, bucket) {
  if (ts.isStringLiteralLike(node)) {
    bucket.add(normalizeWhitespace(node.text));
  } else if (ts.isTemplateExpression(node)) {
    bucket.add(normalizeWhitespace(node.head.text));
    for (const span of node.templateSpans) {
      bucket.add(normalizeWhitespace(span.literal.text));
    }
  }

  ts.forEachChild(node, (child) => collectStringsFromNode(child, bucket));
}

async function collectSourceStrings() {
  const files = [];

  for (const target of targetPaths) {
    files.push(...(await listFiles(target)));
  }

  const collected = new Set();

  for (const filePath of files) {
    const sourceText = await fs.readFile(filePath, "utf8");
    const sourceFile = ts.createSourceFile(
      filePath,
      sourceText,
      ts.ScriptTarget.Latest,
      true,
      filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    );
    collectStringsFromNode(sourceFile, collected);
  }

  return [...collected]
    .map((value) => normalizeWhitespace(value))
    .filter((value) => !shouldSkipString(value))
    .filter((value) => isLikelyUiString(value))
    .sort((left, right) => left.localeCompare(right, "es"));
}

async function translateBatch(batch) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: MODEL,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You localize premium website copy into natural Spanish for Spain and natural commercial English. Detect the source language of each string. Preserve brand names, URLs, emails, route slugs, and technical identifiers when appropriate. Return only valid JSON."
        },
        {
          role: "user",
          content: JSON.stringify({
            task:
              "For each source string, return Spanish from Spain in `es` and English in `en`. If the source is already in one of those languages, keep that locale fluent and consistent with the source meaning instead of translating literally. Return JSON with a single key named translations whose value is an array of {source, es, en}.",
            strings: batch
          })
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status} ${await response.text()}`);
  }

  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content;

  if (typeof content !== "string") {
    throw new Error("Unexpected API response format.");
  }

  const parsed = JSON.parse(content);
  const translations = parsed.translations;

  if (!Array.isArray(translations)) {
    throw new Error("Missing translations array in API response.");
  }

  return translations;
}

function toMapFileContent(entries) {
  const englishBody = entries
    .map(([source, target]) => `  [${JSON.stringify(source)}, ${JSON.stringify(target.en)}],`)
    .join("\n");
  const spanishBody = entries
    .map(([source, target]) => `  [${JSON.stringify(source)}, ${JSON.stringify(target.es)}],`)
    .join("\n");

  return `export const demoEnglishTranslationMap = new Map<string, string>([\n${englishBody}\n]);\n\nexport const demoSpanishTranslationMap = new Map<string, string>([\n${spanishBody}\n]);\n`;
}

async function main() {
  const collectedStrings = await collectSourceStrings();
  const strings =
    Number.isFinite(TRANSLATION_LIMIT) && TRANSLATION_LIMIT > 0
      ? collectedStrings.slice(0, TRANSLATION_LIMIT)
      : collectedStrings;

  if (!strings.length) {
    throw new Error("No candidate demo strings found.");
  }

  console.log(`Collected ${collectedStrings.length} candidate strings.`);

  if (PRINT_SAMPLE) {
    console.log(strings.slice(0, 80).join("\n"));
  }

  if (strings.length !== collectedStrings.length) {
    console.log(`Applying translation limit: ${strings.length} strings.`);
  }

  if (COLLECT_ONLY) {
    return;
  }

  const translationEntries = new Map();
  const totalBatches = Math.ceil(strings.length / BATCH_SIZE);

  for (let index = 0; index < strings.length; index += BATCH_SIZE) {
    const batch = strings.slice(index, index + BATCH_SIZE);
    const batchNumber = Math.floor(index / BATCH_SIZE) + 1;

    console.log(`Translating batch ${batchNumber}/${totalBatches} (${batch.length} strings)...`);
    const translated = await translateBatch(batch);

    for (const item of translated) {
      if (
        item &&
        typeof item.source === "string" &&
        typeof item.es === "string" &&
        typeof item.en === "string" &&
        item.source.trim() &&
        item.es.trim() &&
        item.en.trim()
      ) {
        translationEntries.set(normalizeWhitespace(item.source), {
          es: normalizeWhitespace(item.es),
          en: normalizeWhitespace(item.en)
        });
      }
    }

    console.log(`Finished batch ${batchNumber}/${totalBatches}.`);
  }

  await fs.writeFile(
    outputPath,
    toMapFileContent(
      [...translationEntries.entries()].sort(([left], [right]) => left.localeCompare(right, "es"))
    ),
    "utf8"
  );

  console.log(`Wrote ${translationEntries.size} localized strings to ${path.relative(workspaceRoot, outputPath)}.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
