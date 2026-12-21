import type { AcademicExportMetadata } from "./export";
import { prepareAudienceMarkdown } from "./export";

interface AcademicTable {
  title: string;
  rows: string[][];
}

interface AcademicParagraph {
  section: string;
  text: string;
  kind: "paragraph" | "bullet";
}

interface AcademicBlock {
  kind: "heading" | "paragraph" | "bullet" | "table";
  section: string;
  text?: string;
  rows?: string[][];
}

interface ParsedAcademicContent {
  paragraphs: AcademicParagraph[];
  tables: AcademicTable[];
  blocks: AcademicBlock[];
}

const encoder = new TextEncoder();

function xml(value: string): string {
  return String(value || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cleanMarkdown(value: string): string {
  return String(value || "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/~~(.*?)~~/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function splitTableRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cleanMarkdown(cell.replace(/\\\|/g, "|")));
}

function parseAcademicContent(markdown: string): ParsedAcademicContent {
  const paragraphs: AcademicParagraph[] = [];
  const tables: AcademicTable[] = [];
  const blocks: AcademicBlock[] = [];
  const lines = String(markdown || "").replace(/\r\n?/g, "\n").split("\n");
  let section = "Academic content";
  let pending: string[] = [];

  const flush = () => {
    const text = cleanMarkdown(pending.join(" "));
    if (text) {
      paragraphs.push({ section, text, kind: "paragraph" });
      blocks.push({ section, text, kind: "paragraph" });
    }
    pending = [];
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const heading = line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*$/);
    if (heading) {
      flush();
      section = cleanMarkdown(heading[2]) || section;
      paragraphs.push({ section, text: section, kind: "paragraph" });
      blocks.push({ section, text: section, kind: "heading" });
      continue;
    }

    if (line.includes("|") && index + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[index + 1])) {
      flush();
      const headers = splitTableRow(line);
      index += 2;
      const rows: string[][] = [headers];
      while (index < lines.length && lines[index].trim() && lines[index].includes("|")) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      index -= 1;
      tables.push({ title: section, rows });
      blocks.push({ section, rows, kind: "table" });
      continue;
    }

    const bullet = line.match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.+)$/);
    if (bullet) {
      flush();
      const text = cleanMarkdown(bullet[1]);
      if (text) {
        paragraphs.push({ section, text, kind: "bullet" });
        blocks.push({ section, text, kind: "bullet" });
      }
      continue;
    }

    if (!line.trim()) {
      flush();
      continue;
    }
    pending.push(line.trim());
  }
  flush();

  return { paragraphs, tables, blocks };
}

function safeFilename(value: string, suffix: string): string {
  const base = String(value || "lecturenex-academic-work")
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9-_ ]/gi, "").trim().replace(/\s+/g, "-")
    .slice(0, 90) || "lecturenex-academic-work";
  return base + suffix;
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  const size = parts.reduce((total, part) => total + part.length, 0);
  const result = new Uint8Array(size);
  let offset = 0;
  for (const part of parts) {
    result.set(part, offset);
    offset += part.length;
  }
  return result;
}

/** Minimal standards-compliant ZIP writer using stored entries; no third-party runtime dependency. */
function createStoredZip(files: Array<{ name: string; content: string }>, mimeType: string): Blob {
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let localOffset = 0;

  for (const file of files) {
    const name = encoder.encode(file.name);
    const data = encoder.encode(file.content);
    const checksum = crc32(data);
    const local = new Uint8Array(30 + name.length);
    const localView = new DataView(local.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0x0800, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, 0, true);
    localView.setUint16(12, 0x0021, true);
    localView.setUint32(14, checksum, true);
    localView.setUint32(18, data.length, true);
    localView.setUint32(22, data.length, true);
    localView.setUint16(26, name.length, true);
    localView.setUint16(28, 0, true);
    local.set(name, 30);
    localParts.push(local, data);

    const central = new Uint8Array(46 + name.length);
    const centralView = new DataView(central.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0x0800, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, 0, true);
    centralView.setUint16(14, 0x0021, true);
    centralView.setUint32(16, checksum, true);
    centralView.setUint32(20, data.length, true);
    centralView.setUint32(24, data.length, true);
    centralView.setUint16(28, name.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, localOffset, true);
    central.set(name, 46);
    centralParts.push(central);

    localOffset += local.length + data.length;
  }

  const centralDirectory = concatBytes(centralParts);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(4, 0, true);
  endView.setUint16(6, 0, true);
  endView.setUint16(8, files.length, true);
  endView.setUint16(10, files.length, true);
  endView.setUint32(12, centralDirectory.length, true);
  endView.setUint32(16, localOffset, true);
  endView.setUint16(20, 0, true);

  const archive = concatBytes([...localParts, centralDirectory, end]);
  return new Blob([archive.buffer as ArrayBuffer], { type: mimeType });
}

function downloadBlob(blob: Blob, filename: string): File {
  const file = new File([blob], filename, { type: blob.type });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 120000);
  return file;
}

function wordParagraph(text: string, style?: "Title" | "Subtitle" | "Heading1" | "Heading2", bullet = false): string {
  const styleXml = style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : bullet
    ? '<w:pPr><w:ind w:left="360" w:hanging="180"/></w:pPr>' : "";
  const prefix = bullet ? "• " : "";
  return `<w:p>${styleXml}<w:r><w:t xml:space="preserve">${xml(prefix + text)}</w:t></w:r></w:p>`;
}

function wordTable(rows: string[][]): string {
  if (!rows.length) return "";
  const columnCount = Math.max(1, ...rows.map((row) => row.length));
  const grid = Array.from({ length: columnCount }, () => '<w:gridCol w:w="2400"/>').join("");
  const body = rows.map((row, rowIndex) => {
    const cells = Array.from({ length: columnCount }, (_, columnIndex) => {
      const text = row[columnIndex] || "";
      const fill = rowIndex === 0 ? '<w:shd w:fill="EAF2FA"/>' : "";
      const bold = rowIndex === 0 ? "<w:b/>" : "";
      return `<w:tc><w:tcPr><w:tcW w:w="2400" w:type="dxa"/>${fill}</w:tcPr><w:p><w:r><w:rPr>${bold}</w:rPr><w:t xml:space="preserve">${xml(text)}</w:t></w:r></w:p></w:tc>`;
    }).join("");
    return `<w:tr>${cells}</w:tr>`;
  }).join("");
  return `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:top w:val="single" w:sz="4" w:color="DCE5EE"/><w:left w:val="single" w:sz="4" w:color="DCE5EE"/><w:bottom w:val="single" w:sz="4" w:color="DCE5EE"/><w:right w:val="single" w:sz="4" w:color="DCE5EE"/><w:insideH w:val="single" w:sz="4" w:color="DCE5EE"/><w:insideV w:val="single" w:sz="4" w:color="DCE5EE"/></w:tblBorders></w:tblPr><w:tblGrid>${grid}</w:tblGrid>${body}</w:tbl>`;
}

function wordDocumentXml(metadata: AcademicExportMetadata, parsed: ParsedAcademicContent): string {
  const edition = metadata.audience === "lecturer" ? "LECTURER EDITION" : "STUDENT EDITION";
  const details = [
    metadata.courseTitle,
    ...(metadata.includeLecturerIdentity ? [metadata.institutionName, metadata.lecturerName] : []),
  ].filter(Boolean).join(" · ");
  const blocks: string[] = [
    wordParagraph(metadata.title, "Title"),
    wordParagraph(edition, "Subtitle"),
  ];
  if (details) blocks.push(wordParagraph(details));
  if (metadata.includeBranding !== false) blocks.push(wordParagraph("LECTURENEX · Academic workspace"));
  for (const block of parsed.blocks) {
    if (block.kind === "heading") {
      blocks.push(wordParagraph(block.text || block.section, "Heading1"));
    } else if (block.kind === "table") {
      blocks.push(wordTable(block.rows || []));
    } else {
      blocks.push(wordParagraph(block.text || "", undefined, block.kind === "bullet"));
    }
  }
  if (!parsed.paragraphs.length && !parsed.tables.length) blocks.push(wordParagraph("No academic content was supplied."));
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${blocks.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080" w:header="480" w:footer="480" w:gutter="0"/></w:sectPr></w:body></w:document>`;
}

/** Create a genuine editable Office Open XML Word document. */
export function createWordDocumentBlob(metadata: AcademicExportMetadata): Blob {
  const audience = metadata.audience || "student";
  const markdown = prepareAudienceMarkdown(metadata.content, audience);
  const parsed = parseAcademicContent(markdown);
  const files = [
    {
      name: "[Content_Types].xml",
      content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>',
    },
    {
      name: "_rels/.rels",
      content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>',
    },
    {
      name: "word/document.xml",
      content: wordDocumentXml({ ...metadata, audience }, parsed),
    },
    {
      name: "word/_rels/document.xml.rels",
      content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
    },
    {
      name: "word/styles.xml",
      content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:rFonts w:ascii="Aptos" w:hAnsi="Aptos"/><w:sz w:val="22"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:rPr><w:b/><w:sz w:val="36"/><w:color w:val="17324A"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle"/><w:rPr><w:b/><w:sz w:val="16"/><w:color w:val="176FC0"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:rPr><w:b/><w:sz w:val="28"/><w:color w:val="17324A"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:rPr><w:b/><w:sz w:val="24"/><w:color w:val="176FC0"/></w:rPr></w:style></w:styles>',
    },
    {
      name: "docProps/core.xml",
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${xml(metadata.title)}</dc:title><dc:creator>${xml(metadata.includeLecturerIdentity ? metadata.lecturerName || "LECTURENEX" : "LECTURENEX")}</dc:creator><cp:keywords>Academic document, LECTURENEX</cp:keywords></cp:coreProperties>`,
    },
  ];
  return createStoredZip(files, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
}

export function downloadWordDocument(metadata: AcademicExportMetadata): File {
  return downloadBlob(createWordDocumentBlob(metadata), safeFilename(metadata.title, ".docx"));
}

function columnName(index: number): string {
  let value = index + 1;
  let result = "";
  while (value > 0) {
    const remainder = (value - 1) % 26;
    result = String.fromCharCode(65 + remainder) + result;
    value = Math.floor((value - 1) / 26);
  }
  return result;
}

function worksheetXml(rows: string[][]): string {
  const rowXml = rows.map((row, rowIndex) => {
    const cells = row.map((value, columnIndex) => {
      const reference = columnName(columnIndex) + (rowIndex + 1);
      return `<c r="${reference}" t="inlineStr"><is><t xml:space="preserve">${xml(value)}</t></is></c>`;
    }).join("");
    return `<row r="${rowIndex + 1}">${cells}</row>`;
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="18"/><sheetData>${rowXml}</sheetData></worksheet>`;
}

function safeSheetName(value: string, index: number): string {
  const cleaned = String(value || "").replace(/[\\/?*:[\]]/g, " ").trim().slice(0, 25);
  return cleaned || "Table " + index;
}

/** Create an editable XLSX workbook with an overview and one worksheet per detected Markdown table. */
export function createAcademicWorkbookBlob(metadata: AcademicExportMetadata): Blob {
  const audience = metadata.audience || "student";
  const markdown = prepareAudienceMarkdown(metadata.content, audience);
  const parsed = parseAcademicContent(markdown);
  const details = [
    ["LECTURENEX Academic Work", metadata.title],
    ["Edition", audience === "lecturer" ? "Lecturer" : "Student"],
    ...(metadata.courseTitle ? [["Course", metadata.courseTitle]] : []),
    ...(metadata.includeLecturerIdentity && metadata.institutionName ? [["Institution", metadata.institutionName]] : []),
    ...(metadata.includeLecturerIdentity && metadata.lecturerName ? [["Lecturer", metadata.lecturerName]] : []),
    ["Section", "Content"],
    ...parsed.paragraphs.map((item) => [item.section, item.text]),
  ];
  const sheets: Array<{ name: string; rows: string[][] }> = [{ name: "Overview", rows: details }];
  parsed.tables.forEach((table, index) => {
    sheets.push({ name: safeSheetName(table.title + " " + (index + 1), index + 1), rows: table.rows });
  });
  const sheetEntries = sheets.map((sheet, index) => ({
    name: `xl/worksheets/sheet${index + 1}.xml`,
    content: worksheetXml(sheet.rows),
  }));
  const workbookSheets = sheets.map((sheet, index) =>
    `<sheet name="${xml(safeSheetName(sheet.name, index + 1))}" sheetId="${index + 1}" r:id="rId${index + 1}"/>`).join("");
  const workbookRelationships = [
    ...sheets.map((_, index) => `<Relationship Id="rId${index + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${index + 1}.xml"/>`),
    `<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`,
  ].join("");
  const overrides = sheets.map((_, index) =>
    `<Override PartName="/xl/worksheets/sheet${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("");
  const files = [
    {
      name: "[Content_Types].xml",
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${overrides}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`,
    },
    {
      name: "_rels/.rels",
      content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>',
    },
    {
      name: "xl/workbook.xml",
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${workbookSheets}</sheets></workbook>`,
    },
    {
      name: "xl/_rels/workbook.xml.rels",
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${workbookRelationships}</Relationships>`,
    },
    {
      name: "xl/styles.xml",
      content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="1"><font><sz val="11"/><name val="Aptos"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs></styleSheet>',
    },
    ...sheetEntries,
    {
      name: "docProps/core.xml",
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${xml(metadata.title)}</dc:title><dc:creator>LECTURENEX</dc:creator></cp:coreProperties>`,
    },
  ];
  return createStoredZip(files, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
}

export function downloadAcademicWorkbook(metadata: AcademicExportMetadata): File {
  return downloadBlob(createAcademicWorkbookBlob(metadata), safeFilename(metadata.title, ".xlsx"));
}

/** CSV is a lightweight, portable export for spreadsheet and data-processing tools. */
export function createAcademicCsvBlob(metadata: AcademicExportMetadata): Blob {
  const markdown = prepareAudienceMarkdown(metadata.content, metadata.audience || "student");
  const parsed = parseAcademicContent(markdown);
  const rows: string[][] = [["Section", "Content"]];
  rows.push(["Title", metadata.title]);
  if (metadata.courseTitle) rows.push(["Course", metadata.courseTitle]);
  for (const paragraph of parsed.paragraphs) rows.push([paragraph.section, paragraph.text]);
  for (const table of parsed.tables) {
    rows.push([table.title, ""]);
    for (const row of table.rows) rows.push([table.title, row.join(" | ")]);
  }
  const csv = rows.map((row) => row.map((value) => '"' + String(value || "").replace(/"/g, '""') + '"').join(",")).join("\r\n");
  return new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
}

export function downloadAcademicCsv(metadata: AcademicExportMetadata): File {
  return downloadBlob(createAcademicCsvBlob(metadata), safeFilename(metadata.title, ".csv"));
}
