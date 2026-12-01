import assert from "node:assert/strict";
import ExcelJS from "exceljs";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const privateDir = join(root, "private", "research");

const sources = [
  {
    input: "source-januar.xlsx",
    output: "januar.xlsx",
    sheet: "Sheet1",
    omittedHeaders: new Set([
      "Timestamp",
      "Glavni razlozi što ne koristite AI asistente: ",
      "Šta bi bilo potrebno da se promeni da biste počeli da koristite AI?",
      "Ukoliko imate nešto da dodate ili smatrate da je važno, slobodno ostavite komentar.",
    ]),
    expectedRows: 131,
  },
  {
    input: "source-drugi-talas.xlsx",
    output: "drugi-talas.xlsx",
    sheet: "Form Responses 1",
    omittedHeaders: new Set([
      "Timestamp",
      "Glavni razlozi što ne koristite AI asistente: ",
      "Šta bi bilo potrebno da se promeni da biste počeli da koristite AI?",
      "Ukoliko imate nešto da dodate ili smatrate da je važno, slobodno ostavite komentar.",
    ]),
    expectedRows: 101,
  },
];

await mkdir(privateDir, { recursive: true });

for (const source of sources) {
  const input = new ExcelJS.Workbook();
  await input.xlsx.readFile(join(privateDir, source.input));
  const sheet = input.getWorksheet(source.sheet);
  assert.ok(sheet, `Missing worksheet: ${source.sheet}`);

  const includedColumns = [];
  sheet.getRow(1).eachCell((cell, column) => {
    if (!source.omittedHeaders.has(cell.text)) includedColumns.push(column);
  });

  const rows = [];
  for (let row = 2; row <= sheet.rowCount; row++) {
    // Every response includes years of experience in source column B. This
    // excludes chart-support cells below the cleaned first-wave response table.
    if (!sheet.getRow(row).getCell(2).text.trim()) continue;
    const values = includedColumns.map((column) =>
      sheet.getRow(row).getCell(column).text.trim(),
    );
    if (values.some(Boolean)) rows.push(values);
  }
  assert.equal(rows.length, source.expectedRows, `${source.input}: row count`);

  const output = new ExcelJS.Workbook();
  const outputSheet = output.addWorksheet("Responses");
  outputSheet.addRow(
    includedColumns.map((column) => sheet.getRow(1).getCell(column).text),
  );
  outputSheet.addRows(rows);
  await output.xlsx.writeFile(join(privateDir, source.output));

  console.log(`${source.output}: ${rows.length} anonymized responses`);
}
