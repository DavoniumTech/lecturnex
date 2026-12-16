import pptxgen from "pptxgenjs";
import { escapeHtml, markdownToHtml } from "./format";

export interface AcademicExportMetadata {
  title: string;
  content: string;
  documentType?: string;
  lecturerName?: string;
  institutionName?: string;
  courseTitle?: string;
  includeBranding?: boolean;
  includeLecturerIdentity?: boolean;
  audience?: "student" | "lecturer";
}

interface ContentBlock {
  kind: "paragraph" | "list" | "table";
  text: string;
}

function safeFilename(value: string): string {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9-_ ]/gi, "").trim().replace(/\s+/g, "-").slice(0, 90) || "lecturenex-academic-work";
}

function cleanMarkdown(value: string): string {
  return value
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
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map((cell) => cleanMarkdown(cell.replace(/\\\|/g, "|")));
}

function parseBlocks(markdown: string): Array<{ heading?: string; blocks: ContentBlock[] }> {
  const sections: Array<{ heading?: string; blocks: ContentBlock[] }> = [];
  let current: { heading?: string; blocks: ContentBlock[] } = { blocks: [] };
  const lines = String(markdown || "").replace(/\r\n?/g, "\n").split("\n");
  let paragraph: string[] = [];
  let list: string[] = [];

  const pushSection = () => {
    if (paragraph.length) {
      current.blocks.push({ kind: "paragraph", text: cleanMarkdown(paragraph.join(" ")) });
      paragraph = [];
    }
    if (list.length) {
      current.blocks.push({ kind: "list", text: list.map((item) => "• " + cleanMarkdown(item)).join("\n") });
      list = [];
    }
  };
  const flush = () => {
    pushSection();
    if (current.heading || current.blocks.length) sections.push(current);
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const heading = line.match(/^\s{0,3}#{1,3}\s+(.+?)\s*#*$/);
    if (heading) {
      flush();
      current = { heading: cleanMarkdown(heading[1]), blocks: [] };
      continue;
    }
    if (!line.trim()) {
      pushSection();
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
      pushSection();
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        const cells = splitTableRow(lines[i]);
        rows.push(headers.map((header, index) => header + ": " + (cells[index] || "")).join("  ·  "));
        i += 1;
      }
      i -= 1;
      current.blocks.push({ kind: "table", text: rows.join("\n") || headers.join("  ·  ") });
      continue;
    }
    const bullet = line.match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.+)$/);
    if (bullet) {
      if (paragraph.length) pushSection();
      list.push(bullet[1]);
      continue;
    }
    if (list.length) pushSection();
    paragraph.push(line.trim());
  }
  flush();

  // Split very long paragraphs into readable chunks without dropping source text.
  return sections.map((section) => ({
    ...section,
    blocks: section.blocks.flatMap((block) => {
      if (block.kind !== "paragraph" || block.text.length <= 180 || /^presenter notes?:/i.test(block.text)) return [block];
      const sentences = block.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [block.text];
      const pieces: string[] = [];
      let piece = "";
      for (const sentence of sentences) {
        if (piece && (piece + " " + sentence).length > 165) {
          pieces.push(piece.trim());
          piece = sentence;
        } else piece += (piece ? " " : "") + sentence;
      }
      if (piece.trim()) pieces.push(piece.trim());
      return pieces.map((text) => ({ kind: "paragraph" as const, text }));
    }),
  }));
}

function makeSlideGroups(markdown: string, preserveHeadings = false): Array<{ title: string; blocks: ContentBlock[]; notes?: string }> {
  const sections = parseBlocks(markdown);
  const groups: Array<{ title: string; blocks: ContentBlock[]; notes?: string }> = [];
  for (const section of sections) {
    const title = section.heading || "Key ideas";
    let batch: ContentBlock[] = [];
    let chars = 0;
    let notes = "";
    const flush = () => {
      if (batch.length) groups.push({ title, blocks: batch, ...(notes ? { notes } : {}) });
      batch = [];
      chars = 0;
      notes = "";
    };
    for (const block of section.blocks) {
      const noteMatch = block.text.match(/^presenter notes?:\s*([\s\S]*)$/i);
      if (noteMatch) { notes = [notes, noteMatch[1]].filter(Boolean).join("\n\n"); continue; }
      const items = block.kind === "list" ? block.text.split("\n").map((text) => ({ kind: "paragraph" as const, text })) : [block];
      for (const item of items) {
        if (!preserveHeadings && (batch.length >= 4 || (chars > 0 && chars + item.text.length > 520))) flush();
        batch.push(item);
        chars += item.text.length;
      }
    }
    flush();
  }
  if (!groups.length) groups.push({ title: "Learning overview", blocks: [{ kind: "paragraph", text: "This document contains no body text yet." }] });
  return groups;
}

export async function createPowerPointBlob(metadata: AcademicExportMetadata): Promise<Blob> {
  const themeMatch = metadata.content.match(/^\s*<!--LECTURENEX_THEME:(classic|minimal|vibrant)-->\s*/i);
  const slideContent = themeMatch ? metadata.content.replace(themeMatch[0], "") : metadata.content;
  const theme = themeMatch?.[1] || "classic";
  const palette = theme === "minimal"
    ? { cover: "FFFFFF", coverText: "172B3A", coverMuted: "5E6E80", badgeFill: "EAF2FA", badgeText: "176FC0", ink: "172B3A", canvas: "FFFFFF", accent: "176FC0", teal: "159A98", card: "F5F8FB", text: "33465A", muted: "738197" }
    : theme === "vibrant"
      ? { cover: "10243A", coverText: "FFFFFF", coverMuted: "D4E1EC", badgeFill: "FFFFFF", badgeText: "FFFFFF", ink: "15283D", canvas: "F4F8FC", accent: "176FC0", teal: "18A7A0", card: "FFFFFF", text: "33465A", muted: "738197" }
      : { cover: "10243A", coverText: "FFFFFF", coverMuted: "D4E1EC", badgeFill: "FFFFFF", badgeText: "FFFFFF", ink: "15283D", canvas: "F7F9FC", accent: "176FC0", teal: "27A7A1", card: "FFFFFF", text: "33465A", muted: "738197" };
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = metadata.includeLecturerIdentity ? (metadata.lecturerName || "LECTURENEX") : "LECTURENEX";
  pptx.company = "Davonium Technologies";
  pptx.subject = metadata.documentType || "Academic teaching material";
  pptx.title = metadata.title;
  pptx.theme = {
    headFontFace: "Aptos Display",
    bodyFontFace: "Aptos",
  };
  pptx.defineSlideMaster({
    title: "LECTURENEX_BODY",
    background: { color: palette.canvas },
    objects: [
      { rect: { x: 0, y: 0, w: 13.333, h: 0.13, line: { color: palette.accent, transparency: 100 }, fill: { color: palette.accent } } },
    ],
    slideNumber: { x: 12.3, y: 7.12, w: 0.45, h: 0.18, color: "738197", fontFace: "Aptos", fontSize: 8, align: "right" },
  });

  const brand = metadata.includeBranding !== false;
  const cover = pptx.addSlide();
  cover.background = { color: palette.cover };
  cover.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.18, h: 7.5, line: { color: palette.teal, transparency: 100 }, fill: { color: palette.teal } });
  cover.addShape(pptx.ShapeType.ellipse, { x: 9.55, y: -1.55, w: 5.1, h: 5.1, line: { color: "1E4564", transparency: 100 }, fill: { color: "1E4564", transparency: 12 } });
  cover.addShape(pptx.ShapeType.ellipse, { x: 10.7, y: 4.75, w: 3.4, h: 3.4, line: { color: "27A7A1", transparency: 100 }, fill: { color: "27A7A1", transparency: 72 } });
  cover.addText((metadata.documentType || "ACADEMIC TEACHING MATERIAL").replaceAll("_", " ").toUpperCase() + "  ·  " + (metadata.audience === "lecturer" ? "LECTURER EDITION" : "STUDENT EDITION"), {
    x: 0.9, y: 1.1, w: 8.8, h: 0.32, fontFace: "Aptos", fontSize: 11, bold: true, charSpacing: 2.1, color: "70D4CD", margin: 0,
  });
  cover.addText(metadata.title, {
    x: 0.88, y: 1.75, w: 10.7, h: 1.65, fontFace: "Aptos Display", fontSize: 32, bold: true, color: palette.coverText, breakLine: false, margin: 0.02, valign: "middle", fit: "shrink",
  });
  const details = [metadata.courseTitle, ...(metadata.includeLecturerIdentity ? [metadata.institutionName, metadata.lecturerName] : [])].filter(Boolean);
  if (details.length) cover.addText(details.join("  ·  "), {
    x: 0.92, y: 3.75, w: 10.6, h: 0.55, fontFace: "Aptos", fontSize: 13, color: palette.coverMuted, margin: 0, breakLine: false, fit: "shrink",
  });
  cover.addShape(pptx.ShapeType.roundRect, { x: 0.9, y: 5.45, w: 3.25, h: 0.62, rectRadius: 0.08, line: { color: palette.accent, transparency: 72 }, fill: { color: palette.badgeFill, transparency: 0 } });
  cover.addText("MORE TIME FOR TEACHING", { x: 1.12, y: 5.65, w: 2.8, h: 0.18, fontFace: "Aptos", fontSize: 9, bold: true, charSpacing: 1.1, color: palette.badgeText, align: "center", margin: 0 });
  if (brand) cover.addText("LECTURENEX", { x: 0.92, y: 6.88, w: 2.4, h: 0.22, fontFace: "Aptos", fontSize: 9, bold: true, charSpacing: 1.7, color: palette.coverMuted, margin: 0 });
  cover.addText("Academic material prepared for teaching and learning", { x: 7.15, y: 6.88, w: 5.15, h: 0.22, fontFace: "Aptos", fontSize: 8, color: palette.coverMuted, align: "right", margin: 0 });

  const audienceContent = prepareAudienceMarkdown(slideContent, metadata.audience || "student");
  const groups = makeSlideGroups(audienceContent, metadata.documentType === "presentation_deck");
  for (let index = 0; index < groups.length; index += 1) {
    const group = groups[index];
    const slide = pptx.addSlide("LECTURENEX_BODY");
    if (group.notes) slide.addNotes(group.notes);
    slide.addText((metadata.documentType || "LECTURE NOTES").replaceAll("_", " ").toUpperCase(), {
      x: 0.72, y: 0.43, w: 5.8, h: 0.2, fontFace: "Aptos", fontSize: 8, bold: true, charSpacing: 1.4, color: "2879C8", margin: 0,
    });
    slide.addText(group.title, {
      x: 0.72, y: 0.78, w: 11.9, h: 0.62, fontFace: "Aptos Display", fontSize: 25, bold: true, color: palette.ink, margin: 0, fit: "shrink",
    });
    slide.addShape(pptx.ShapeType.rect, { x: 0.72, y: 1.48, w: 0.72, h: 0.055, line: { color: "27A7A1", transparency: 100 }, fill: { color: "27A7A1" } });

    const columns = group.blocks.length > 2 ? 2 : 1;
    const rows = Math.ceil(group.blocks.length / columns);
    const gapX = 0.22;
    const cardW = columns === 2 ? 5.82 : 11.9;
    const cardGapY = 0.16;
    const cardH = Math.min(2.2, Math.max(1.2, (4.95 - (rows - 1) * cardGapY) / rows));
    group.blocks.forEach((block, itemIndex) => {
      const col = columns === 2 ? itemIndex % 2 : 0;
      const row = Math.floor(itemIndex / columns);
      const x = 0.72 + col * (cardW + gapX);
      const y = 1.78 + row * (cardH + cardGapY);
      slide.addShape(pptx.ShapeType.roundRect, {
        x, y, w: cardW, h: cardH,
        rectRadius: 0.08,
        line: { color: "E2E8F0", width: 0.8 },
        fill: { color: palette.card },
        shadow: { type: "outer", color: "19324B", opacity: 0.07, blur: 1.5, angle: 45 },
      });
      slide.addShape(pptx.ShapeType.rect, {
        x: x + 0.16, y: y + 0.2, w: 0.055, h: cardH - 0.4,
        line: { color: index % 2 ? "27A7A1" : "2879C8", transparency: 100 },
        fill: { color: index % 2 ? "27A7A1" : "2879C8" },
      });
      slide.addText(block.text, {
        x: x + 0.36, y: y + 0.15, w: cardW - 0.58, h: cardH - 0.3,
        fontFace: "Aptos", fontSize: block.text.length > 165 ? 17 : 18,
        color: palette.text, breakLine: false, valign: "middle", margin: 0.04, paraSpaceAfter: 7, fit: "shrink",
        bullet: false,
      });
    });
    if (brand) slide.addText("LECTURENEX  ·  Academic workspace", {
      x: 0.72, y: 7.1, w: 4.6, h: 0.17, fontFace: "Aptos", fontSize: 7.5, bold: true, charSpacing: 0.7, color: "8291A3", margin: 0,
    });
  }

  const generated = await pptx.write({ outputType: "blob" }) as Blob;
  return new Blob([generated], { type: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
}

export async function downloadPowerPoint(metadata: AcademicExportMetadata): Promise<File> {
  const blob = await createPowerPointBlob({ ...metadata, includeBranding: metadata.includeBranding !== false });
  const filename = safeFilename(metadata.title) + ".pptx";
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

function prepareAudienceMarkdown(markdown: string, audience: "student" | "lecturer" = "student"): string {
  const source = String(markdown || "").replace(/^\s*<!--LECTURENEX_THEME:(classic|minimal|vibrant)-->\s*/i, "");
  if (audience === "lecturer") return source;
  const output: string[] = [];
  let skippedHeadingLevel = 0;
  let skippingPresenterNotes = false;
  for (const line of source.split(/\r?\n/)) {
    const heading = line.match(/^\s*(#{1,6})\s+(.+?)\s*#*$/);
    if (heading) {
      const level = heading[1].length;
      if (skippedHeadingLevel && level <= skippedHeadingLevel) skippedHeadingLevel = 0;
      if (skippedHeadingLevel) continue;
      if (/^(?:lecturer|instructor|presenter)\s+(?:notes?|guidance)|^(?:marking|grading)\s+(?:guide|rubric)|^(?:model\s+answers?|answer\s+key|solutions?)\b/i.test(heading[2].trim())) {
        skippedHeadingLevel = level;
        skippingPresenterNotes = false;
        continue;
      }
      skippingPresenterNotes = false;
    }
    if (skippedHeadingLevel) continue;
    if (/^\s*(?:\*\*)?presenter notes?(?:\*\*)?:/i.test(line)) {
      skippingPresenterNotes = true;
      continue;
    }
    if (skippingPresenterNotes) {
      if (!line.trim()) { skippingPresenterNotes = false; continue; }
      if (/^\s*#{1,6}\s/.test(line)) skippingPresenterNotes = false;
      else continue;
    }
    output.push(line);
  }
  return output.join("\n");
}

export function buildHandoutHtml(metadata: AcademicExportMetadata): string {
  const brand = metadata.includeBranding !== false;
  const safeTitle = metadata.title.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[character] || character));
  const details = [metadata.courseTitle, ...(metadata.includeLecturerIdentity ? [metadata.institutionName, metadata.lecturerName] : [])].filter(Boolean).join(" · ");
  const editionLabel = metadata.audience === "lecturer" ? "LECTURER EDITION" : "STUDENT EDITION";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safeTitle}</title><style>
    :root{color-scheme:light;--ink:#182b40;--muted:#5e6e80;--blue:#176fc0;--teal:#159a98;--line:#dce5ee;--paper:#fff;--soft:#f3f7fb}
    *{box-sizing:border-box}body{margin:0;background:#eaf0f6;color:var(--ink);font:16px/1.7 Arial,Helvetica,sans-serif}
    .sheet{width:min(900px,calc(100% - 36px));margin:32px auto;background:var(--paper);padding:64px 72px;box-shadow:0 14px 45px rgba(19,43,68,.12);border:1px solid #e1e8ef}
    .cover{min-height:260px;padding:32px 0 36px;border-bottom:4px solid var(--teal);margin-bottom:34px}
    .eyebrow{font-size:11px;font-weight:800;letter-spacing:2px;color:var(--blue);text-transform:uppercase}
    h1{font-size:36px;line-height:1.18;letter-spacing:-1.2px;margin:20px 0;color:var(--ink)}
    .meta{font-size:14px;color:var(--muted)}.brand{font-size:10px;letter-spacing:2px;font-weight:800;color:#7d8b9b;margin-top:48px}
    .content{font-size:15px}.content h1,.content h2,.content h3{color:var(--ink);line-height:1.3;margin:1.8em 0 .6em;break-after:avoid}
    .content h1{font-size:26px}.content h2{font-size:21px}.content h3{font-size:17px}
    .content p{margin:.75em 0}.content ul,.content ol{padding-left:1.5em}.content li{margin:.35em 0}
    .content blockquote{margin:1em 0;padding:12px 18px;border-left:4px solid var(--teal);background:var(--soft)}
    .content table{width:100%;max-width:100%;border-collapse:collapse;table-layout:fixed;margin:1.2em 0;font-size:12px;break-inside:auto}
    .content thead{display:table-header-group}.content tfoot{display:table-footer-group}
    .content tr{break-inside:avoid;page-break-inside:avoid}
    .content th{background:#eaf2fa;color:var(--ink);text-align:left}.content th,.content td{border:1px solid var(--line);padding:8px 9px;vertical-align:top;overflow-wrap:anywhere;word-break:normal}
    .content .markdown-table-wrap{width:100%;max-width:100%;overflow:visible;border:0;border-radius:0;background:transparent}
    .content .markdown-table{width:100%;min-width:0;table-layout:fixed;border-collapse:collapse}
    .content .markdown-table th,.content .markdown-table td{padding:7px 8px;font-size:11px;overflow-wrap:anywhere}
    /* Keep each paragraph/list item together so html2pdf never slices the final lines at a page boundary. */
    .content p,.content li{orphans:2;widows:2;break-inside:avoid;page-break-inside:avoid;overflow-wrap:anywhere}
    .content h1,.content h2,.content h3{break-after:avoid;page-break-after:avoid}
    .content img,.content figure,.content blockquote,.content pre,.keep-together{max-width:100%;break-inside:avoid;page-break-inside:avoid}
    .content img{height:auto}
    .content{padding-bottom:24px}
    .footer{break-inside:avoid;page-break-inside:avoid}
    .content code{background:var(--soft);padding:2px 5px;border-radius:4px;overflow-wrap:anywhere}
    .footer{border-top:1px solid var(--line);margin-top:28px;padding-top:10px;color:#8291a3;font-size:9px;display:flex;justify-content:space-between}
    @page{size:A4;margin:14mm} @media print{html,body{width:100%;height:auto;background:#fff}.sheet{width:auto;max-width:none;margin:0;padding:0;border:0;box-shadow:none}.cover{min-height:0;padding:16px 0 24px;margin-bottom:22px;page-break-after:avoid}.footer{position:static;background:#fff}a{color:inherit;text-decoration:none}}
    @media(max-width:640px){.sheet{padding:28px 24px;margin:12px auto;width:calc(100% - 24px)}h1{font-size:29px}}
  </style></head><body><main class="sheet"><header class="cover"><div class="eyebrow">${escapeHtml((metadata.documentType || "Academic teaching material").replaceAll("_", " "))} · ${editionLabel}</div><h1>${safeTitle}</h1><div class="meta">${details.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[character] || character))}</div>${brand ? '<div class="brand">LECTURENEX · ACADEMIC WORKSPACE</div>' : ""}</header><article class="content">${markdownToHtml(prepareAudienceMarkdown(metadata.content, metadata.audience || "student"))}</article><footer class="footer"><span>${brand ? "Prepared with LECTURENEX" : "Academic teaching material"}</span><span>Review content before distribution</span></footer></main></body></html>`;
}

/**
 * Build a branded PDF handout locally in the browser. The document is never
 * uploaded to Supabase or sent to a remote PDF conversion service.
 */
export async function downloadHandoutPdf(metadata: AcademicExportMetadata): Promise<File> {
  const { default: html2pdf } = await import("html2pdf.js");
  const filename = safeFilename(metadata.title) + "-handout.pdf";
  const parsed = new DOMParser().parseFromString(buildHandoutHtml(metadata), "text/html");
  const sourceSheet = parsed.querySelector<HTMLElement>(".sheet");
  if (!sourceSheet) throw new Error("The handout could not be prepared for PDF export.");

  // Keep the handout inside the browser's visible layout viewport. Rendering
  // a node at a large negative left offset can make html2canvas capture a
  // blank canvas on mobile browsers, even though the HTML itself is correct.
  const addedStyles: HTMLStyleElement[] = [];
  parsed.querySelectorAll("style").forEach((source) => {
    const style = document.createElement("style");
    style.textContent = source.textContent || "";
    style.setAttribute("data-lecturenex-pdf-styles", "true");
    document.head.append(style);
    addedStyles.push(style);
  });

  const renderRoot = document.createElement("div");
  renderRoot.id = "lecturenex-pdf-render-root";
  renderRoot.setAttribute("aria-hidden", "true");
  renderRoot.style.cssText = "display:block;position:relative;width:186mm;min-height:1123px;overflow:visible;pointer-events:none;background:#ffffff;margin:0 auto;";
  const sheet = document.importNode(sourceSheet, true) as HTMLElement;
  sheet.style.width = "100%";
  sheet.style.maxWidth = "none";
  sheet.style.margin = "0";
  sheet.style.boxShadow = "none";
  sheet.style.paddingBottom = "180px";
  renderRoot.append(sheet);
  document.body.append(renderRoot);

  try {
    // Wait for the browser to apply the handout styles before capturing it.
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    if (document.fonts?.ready) await document.fonts.ready;
    // Leave a lower safety area so the final line box is not placed on the canvas edge.
    renderRoot.style.height = `${Math.max(1123, sheet.scrollHeight, sheet.offsetHeight) + 180}px`;
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

    const worker = (html2pdf() as any)
      .set({
        margin: [13, 12, 18, 12],
        pagebreak: {
          mode: ["css", "legacy"],
          // Keep short academic units intact; longer blocks can flow onto the next page.
          // Prevent short text blocks from being split between A4 pages.
          // This is especially important for the final lines of lesson plans.
          avoid: ["p", "li", "h1", "h2", "h3", "tr", "img", "figure", "blockquote", "pre", ".keep-together"],
        },
        filename,
        image: { type: "jpeg", quality: 0.94 },
        html2canvas: {
          scale: 1.35,
          useCORS: true,
          backgroundColor: "#ffffff",
          windowWidth: 794,
          windowHeight: Math.max(1123, renderRoot.scrollHeight + 180),
          scrollX: 0,
          scrollY: 0,
          logging: false,
          // Keep html2canvas away from unrelated app styles. Its CSS parser
          // does not support color-mix(); this handout has its own full theme.
          onclone: (clonedDocument: Document) => {
            clonedDocument.querySelectorAll('style:not([data-lecturenex-pdf-styles]), link[rel="stylesheet"]').forEach((node) => node.remove());
          },
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .from(renderRoot);

    // Refuse to deliver a blank handout. This catches rendering failures
    // before an empty PDF can be downloaded or shared to students.
    await worker.toCanvas();
    const canvas = await worker.get("canvas") as HTMLCanvasElement;
    if (!canvas || canvas.width < 100 || canvas.height < 100) {
      throw new Error("The PDF pages could not be rendered. Please try again.");
    }
    const context = canvas.getContext("2d", { willReadFrequently: true });
    const pixels = context?.getImageData(0, 0, canvas.width, canvas.height).data;
    let visibleInkPixels = 0;
    if (pixels) {
      for (let index = 0; index < pixels.length; index += 32) {
        if (pixels[index + 3] > 0 && pixels[index] < 175 && pixels[index + 1] < 185 && pixels[index + 2] < 195) {
          visibleInkPixels += 1;
          if (visibleInkPixels >= 30) break;
        }
      }
    }
    if (visibleInkPixels < 30) {
      throw new Error("The PDF preview appears blank, so LECTURENEX did not create or share an empty file. Please try again.");
    }

    await worker.toPdf();
    const blob = await worker.outputPdf("blob") as Blob;
    const header = await blob.slice(0, 5).text();
    const pdfPreview = await blob.slice(0, Math.min(blob.size, 2_000_000)).text();
    const pageCount = (pdfPreview.match(/\/Type\s*\/Page\b/g) || []).length;
    if (header !== "%PDF-" || blob.size < 1500 || pageCount < 1) {
      throw new Error("The PDF file did not pass its integrity check. Please try again.");
    }

    const file = new File([blob], filename, { type: "application/pdf" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 120000);
    return file;
  } finally {
    renderRoot.remove();
    addedStyles.forEach((style) => style.remove());
  }
}
