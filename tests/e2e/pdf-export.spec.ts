import { expect, test } from "@playwright/test";

test("the browser PDF renderer produces visible, non-empty A4 pages", async ({ page }) => {
  await page.goto("/");
  await page.addScriptTag({ path: "node_modules/html2pdf.js/dist/html2pdf.bundle.min.js" });

  const result = await page.evaluate(async () => {
    const createPdf = (window as unknown as { html2pdf?: () => any }).html2pdf;
    if (!createPdf) throw new Error("The PDF renderer did not load.");

    const root = document.createElement("div");
    root.id = "pdf-export-test-root";
    root.style.cssText = "display:block;position:relative;width:186mm;min-height:1123px;overflow:visible;pointer-events:none;background:#fff;margin:0 auto;";
    const sheet = document.createElement("main");
    sheet.style.cssText = "width:100%;background:#fff;padding:48px 60px;color:#182b40;font:16px/1.6 Arial,Helvetica,sans-serif;";
    const heading = document.createElement("h1");
    heading.textContent = "LECTURENEX PDF handout verification";
    heading.style.cssText = "font-size:30px;margin:0 0 24px;color:#182b40;";
    sheet.append(heading);

    const table = document.createElement("table");
    table.style.cssText = "width:100%;table-layout:fixed;border-collapse:collapse;margin:20px 0;";
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    for (const label of ["No.", "Topic", "Academic explanation"]) {
      const cell = document.createElement("th");
      cell.textContent = label;
      cell.style.cssText = "padding:8px;border:1px solid #dce5ee;background:#eaf2fa;text-align:left;";
      headRow.append(cell);
    }
    head.append(headRow);
    table.append(head);
    const body = document.createElement("tbody");
    for (let index = 1; index <= 48; index += 1) {
      const row = document.createElement("tr");
      for (const value of [String(index), "Academic topic " + index, "A complete table cell with enough academic explanation to test wrapping, pagination and the preservation of content across consecutive A4 pages."]) {
        const cell = document.createElement("td");
        cell.textContent = value;
        cell.style.cssText = "padding:8px;border:1px solid #dce5ee;overflow-wrap:anywhere;vertical-align:top;";
        row.append(cell);
      }
      row.style.breakInside = "avoid";
      body.append(row);
    }
    table.append(body);
    sheet.append(table);

    for (let index = 1; index <= 75; index += 1) {
      const paragraph = document.createElement("p");
      paragraph.textContent = `Page content check ${index}: This sample paragraph confirms that the PDF renderer captures real academic text, headings and multiple pages instead of producing an empty document.`;
      paragraph.style.cssText = "margin:0 0 14px;color:#182b40;";
      sheet.append(paragraph);
    }

    const finalLines = document.createElement("p");
    finalLines.textContent = "FINAL CONTENT CHECK — the last academic lines must remain in the exported handout. This block represents the lecturer's final three lines and must not disappear at the bottom of the final A4 page.";
    finalLines.style.cssText = "margin:0 0 28px;padding:12px;border:1px solid #dce5ee;color:#182b40;font-weight:700;";
    sheet.append(finalLines);

    root.append(sheet);
    document.body.append(root);
    try {
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      root.style.height = `${Math.max(1123, sheet.scrollHeight, sheet.offsetHeight)}px`;
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      const worker = createPdf()
        .set({
          margin: [13, 12, 18, 12],
          pagebreak: { mode: ["css", "legacy"], avoid: ["tr", "img", "figure", "blockquote", "pre", ".keep-together"] },
          image: { type: "jpeg", quality: 0.94 },
          html2canvas: {
            scale: 1.35,
            useCORS: true,
            backgroundColor: "#fff",
            windowWidth: 794,
            windowHeight: Math.max(1123, root.scrollHeight),
            scrollX: 0,
            scrollY: 0,
            logging: false,
          },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(root);

      await worker.toCanvas();
      const canvas = await worker.get("canvas") as HTMLCanvasElement;
      if (!canvas || canvas.width < 100 || canvas.height < 100) {
        throw new Error(`PDF canvas is ${canvas?.width ?? 0}×${canvas?.height ?? 0}; render root is ${root.getBoundingClientRect().width}×${root.getBoundingClientRect().height}, sheet is ${sheet.offsetWidth}×${sheet.offsetHeight}.`);
      }
      const context = canvas.getContext("2d", { willReadFrequently: true });
      const pixels = context?.getImageData(0, 0, canvas.width, canvas.height).data;
      let inkPixels = 0;
      if (pixels) {
        for (let index = 0; index < pixels.length; index += 32) {
          if (pixels[index + 3] > 0 && pixels[index] < 175 && pixels[index + 1] < 185 && pixels[index + 2] < 195) {
            inkPixels += 1;
            if (inkPixels >= 30) break;
          }
        }
      }

      await worker.toPdf();
      const blob = await worker.outputPdf("blob") as Blob;
      const header = await blob.slice(0, 5).text();
      const preview = await blob.slice(0, Math.min(blob.size, 2_000_000)).text();
      const pages = (preview.match(new RegExp("/Type\\s*/Page\\b", "g")) || []).length;
      let lastInkY = 0;
      if (pixels) {
        for (let y = Math.max(0, canvas.height - 320); y < canvas.height; y += 1) {
          let rowHasInk = false;
          for (let x = 0; x < canvas.width; x += 2) {
            const index = (y * canvas.width + x) * 4;
            if (pixels[index + 3] > 0 && pixels[index] < 175 && pixels[index + 1] < 185 && pixels[index + 2] < 195) {
              rowHasInk = true;
              break;
            }
          }
          if (rowHasInk) lastInkY = y;
        }
      }
      const rootRect = root.getBoundingClientRect();
      const finalRect = finalLines.getBoundingClientRect();
      const scaleX = canvas.width / Math.max(1, rootRect.width);
      const scaleY = canvas.height / Math.max(1, rootRect.height);
      const finalTop = Math.max(0, Math.floor((finalRect.top - rootRect.top) * scaleY));
      const finalBottom = Math.min(canvas.height, Math.ceil((finalRect.bottom - rootRect.top) * scaleY));
      let finalBlockInkPixels = 0;
      if (pixels) {
        for (let y = finalTop; y < finalBottom; y += 2) {
          for (let x = 0; x < canvas.width; x += 2) {
            const index = (y * canvas.width + x) * 4;
            if (pixels[index + 3] > 0 && pixels[index] < 175 && pixels[index + 1] < 185 && pixels[index + 2] < 195) finalBlockInkPixels += 1;
          }
        }
      }
      return { width: canvas.width, height: canvas.height, inkPixels, lastInkY, finalBlockInkPixels, size: blob.size, header, pages };
    } finally {
      root.remove();
    }
  });

  expect(result.width).toBeGreaterThan(100);
  expect(result.height).toBeGreaterThan(100);
  expect(result.inkPixels).toBeGreaterThanOrEqual(30);
  expect(result.lastInkY).toBeGreaterThan(result.height - 260);
  expect(result.finalBlockInkPixels).toBeGreaterThan(25);
  expect(result.header).toBe("%PDF-");
  expect(result.size).toBeGreaterThan(1500);
  expect(result.pages).toBeGreaterThan(1);
});
