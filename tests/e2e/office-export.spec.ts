import { expect, test } from "@playwright/test";

test("DOCX, XLSX and CSV exports are valid, editable and respect student/lecturer editions", async ({ page }) => {
  await page.goto("http://127.0.0.1:4174/");
  const result = await page.evaluate(async () => {
    const office = await import("/src/lib/officeExport.ts");
    const metadata = {
      title: "Assessment and Marking Pack",
      courseTitle: "CSC 204 — Software Engineering",
      documentType: "exam_questions",
      audience: "student" as const,
      includeBranding: true,
      includeLecturerIdentity: false,
      lecturerName: "Private Lecturer Name",
      institutionName: "Private Institution",
      content: [
        "# Examination Paper",
        "Answer all required questions.",
        "",
        "## Question 1",
        "Explain the software development lifecycle.",
        "",
        "## Assessment Table",
        "| Criterion | Maximum marks |",
        "| --- | ---: |",
        "| Concepts | 5 |",
        "| Application | 10 |",
        "",
        "## Answer Key",
        "SECRET_MODEL_ANSWER — lecturer-only content must not appear in the student edition.",
      ].join("\n"),
    };
    const docx = office.createWordDocumentBlob(metadata);
    const xlsx = office.createAcademicWorkbookBlob(metadata);
    const csv = office.createAcademicCsvBlob(metadata);
    const decode = async (blob: Blob) => new TextDecoder().decode(await blob.arrayBuffer());
    const [docxBytes, xlsxBytes, csvText] = await Promise.all([
      docx.arrayBuffer(), xlsx.arrayBuffer(), decode(csv),
    ]);
    const docxView = new DataView(docxBytes);
    const xlsxView = new DataView(xlsxBytes);
    const docxText = new TextDecoder().decode(docxBytes);
    const xlsxText = new TextDecoder().decode(xlsxBytes);
    const lecturerDocx = office.createWordDocumentBlob({ ...metadata, audience: "lecturer" });
    const lecturerDocxText = await decode(lecturerDocx);
    return {
      docxType: docx.type,
      xlsxType: xlsx.type,
      csvType: csv.type,
      docxSize: docx.size,
      xlsxSize: xlsx.size,
      docxSignature: docxView.getUint32(0, true),
      xlsxSignature: xlsxView.getUint32(0, true),
      docxHasDocumentPart: docxText.includes("word/document.xml"),
      docxHasPrivateAnswer: docxText.includes("SECRET_MODEL_ANSWER"),
      xlsxHasWorkbookPart: xlsxText.includes("xl/workbook.xml"),
      xlsxHasTableData: xlsxText.includes("Concepts") && xlsxText.includes("Application"),
      xlsxHasPrivateAnswer: xlsxText.includes("SECRET_MODEL_ANSWER"),
      csvHasTableData: csvText.includes("Concepts | 5") && csvText.includes("Application | 10"),
      csvHasPrivateAnswer: csvText.includes("SECRET_MODEL_ANSWER"),
      lecturerEditionKeepsAnswer: lecturerDocxText.includes("SECRET_MODEL_ANSWER"),
    };
  });

  expect(result.docxType).toContain("wordprocessingml.document");
  expect(result.xlsxType).toContain("spreadsheetml.sheet");
  expect(result.csvType).toContain("text/csv");
  expect(result.docxSize).toBeGreaterThan(500);
  expect(result.xlsxSize).toBeGreaterThan(500);
  expect(result.docxSignature).toBe(0x04034b50);
  expect(result.xlsxSignature).toBe(0x04034b50);
  expect(result.docxHasDocumentPart).toBe(true);
  expect(result.docxHasPrivateAnswer).toBe(false);
  expect(result.xlsxHasWorkbookPart).toBe(true);
  expect(result.xlsxHasTableData).toBe(true);
  expect(result.xlsxHasPrivateAnswer).toBe(false);
  expect(result.csvHasTableData).toBe(true);
  expect(result.csvHasPrivateAnswer).toBe(false);
  expect(result.lecturerEditionKeepsAnswer).toBe(true);
});


test("the shared export dialog exposes Office formats without removing PDF or PowerPoint", async () => {
  const { readFileSync } = await import("node:fs");
  const application = readFileSync("src/main.ts", "utf8");
  const translations = readFileSync("src/lib/i18n.ts", "utf8");
  expect(application).toContain('data-action="export-slides"');
  expect(application).toContain('data-action="export-pdf"');
  expect(application).toContain('data-action="export-word"');
  expect(application).toContain('data-action="export-workbook"');
  expect(application).toContain('data-action="export-csv"');
  expect(application).toContain('downloadWordDocument');
  expect(application).toContain('downloadAcademicWorkbook');
  expect(application).toContain('downloadAcademicCsv');
  expect(translations).toContain("academicExportTranslations");
  const officeActionStart = application.indexOf('action === "export-word"');
  const officeActionEnd = application.indexOf('action === "dismiss-notice"', officeActionStart);
  expect(application.slice(officeActionStart, officeActionEnd)).not.toContain("accountUsage.planKey");
});
