import fs from "node:fs/promises";
import path from "node:path";
import ts from "typescript";

const workspaceRoot = process.cwd();
const demoRoot = path.join(workspaceRoot, "src/components/demo");

async function listPageFiles(target) {
  const entries = await fs.readdir(target, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(target, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await listPageFiles(entryPath)));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith("-page.tsx")) {
      files.push(entryPath);
    }
  }

  return files;
}

function updateNamedImport(sourceText, moduleSpecifier, importedName) {
  const sourceFile = ts.createSourceFile("file.tsx", sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const importDeclaration = sourceFile.statements.find(
    (statement) =>
      ts.isImportDeclaration(statement) &&
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === moduleSpecifier
  );

  if (!importDeclaration) {
    const lastImport = [...sourceFile.statements].reverse().find((statement) => ts.isImportDeclaration(statement));

    if (!lastImport) {
      return `import { ${importedName} } from "${moduleSpecifier}";\n${sourceText}`;
    }

    const insertPosition = lastImport.end;
    return `${sourceText.slice(0, insertPosition)}\nimport { ${importedName} } from "${moduleSpecifier}";${sourceText.slice(insertPosition)}`;
  }

  const clause = importDeclaration.importClause;

  if (!clause?.namedBindings || !ts.isNamedImports(clause.namedBindings)) {
    return sourceText;
  }

  const existingImports = clause.namedBindings.elements.map((element) => element.getText(sourceFile));

  if (existingImports.some((element) => element === importedName || element.startsWith(`${importedName} as `))) {
    return sourceText;
  }

  const sortedImports = [...existingImports, importedName].sort((left, right) => left.localeCompare(right));
  const replacement = `{ ${sortedImports.join(", ")} }`;

  return `${sourceText.slice(0, clause.namedBindings.pos)} ${replacement}${sourceText.slice(clause.namedBindings.end)}`;
}

function patchExportedFunction(sourceText) {
  const sourceFile = ts.createSourceFile("file.tsx", sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const exportedFunction = sourceFile.statements.find(
    (statement) =>
      ts.isFunctionDeclaration(statement) &&
      statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) &&
      statement.body
  );

  if (!exportedFunction || !exportedFunction.body) {
    return sourceText;
  }

  const body = exportedFunction.body;
  const topLevelReturn = [...body.statements]
    .reverse()
    .find((statement) => ts.isReturnStatement(statement) && statement.expression);

  if (!topLevelReturn || !topLevelReturn.expression) {
    return sourceText;
  }

  let nextText = sourceText;
  const hookStatement = '  const { locale: demoLocale } = useLocale();\n';

  if (!body.getText(sourceFile).includes("demoLocale")) {
    const insertPosition = body.statements.length > 0 ? body.statements[0].getStart(sourceFile) : body.end - 1;
    nextText = `${nextText.slice(0, insertPosition)}${hookStatement}${nextText.slice(insertPosition)}`;
  }

  const refreshedSourceFile = ts.createSourceFile("file.tsx", nextText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const refreshedFunction = refreshedSourceFile.statements.find(
    (statement) =>
      ts.isFunctionDeclaration(statement) &&
      statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) &&
      statement.body
  );

  if (!refreshedFunction || !refreshedFunction.body) {
    return nextText;
  }

  const refreshedReturn = [...refreshedFunction.body.statements]
    .reverse()
    .find((statement) => ts.isReturnStatement(statement) && statement.expression);

  if (!refreshedReturn || !refreshedReturn.expression) {
    return nextText;
  }

  const expressionText = nextText.slice(refreshedReturn.expression.pos, refreshedReturn.expression.end);

  if (expressionText.includes("localizeDemoNode(")) {
    return nextText;
  }

  const wrappedExpression = `localizeDemoNode(${expressionText}, { locale: demoLocale })`;
  return `${nextText.slice(0, refreshedReturn.expression.pos)}${wrappedExpression}${nextText.slice(refreshedReturn.expression.end)}`;
}

async function main() {
  const files = await listPageFiles(demoRoot);

  for (const filePath of files) {
    const sourceText = await fs.readFile(filePath, "utf8");

    if (sourceText.includes("localizeDemoNode(")) {
      continue;
    }

    let nextText = updateNamedImport(
      sourceText,
      "@/components/i18n/locale-provider",
      "useLocale"
    );
    nextText = updateNamedImport(
      nextText,
      "@/lib/i18n/demo-translations",
      "localizeDemoNode"
    );
    nextText = patchExportedFunction(nextText);

    if (nextText !== sourceText) {
      await fs.writeFile(filePath, nextText, "utf8");
      console.log(path.relative(workspaceRoot, filePath));
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
