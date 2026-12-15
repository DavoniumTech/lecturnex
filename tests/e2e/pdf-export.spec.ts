import { expect, test } from "@playwright/test";

test("the browser PDF renderer produces visible, non-empty A4 pages", async ({ page }) => {
  await page.goto("/");
  await page.addScriptTag({ path: "node_modules/html2pdf.js/dist/html2pdf.bundle.min.js" });

  const result = await page.evaluate(async () => {
    const createPdf = (window as unknown as { html2pdf?: () => any }).html2pdf;
    if (!createPdf) throw new Error("The PDF renderer did not load.");

    const root = document.createElement("div");
    root.id = "pdf-export-test-root";
    root.style.cssText = "display:block;position:relative;width:190mm;min-height:1123px;overflow:visible;pointer-events:none;background:#eaf0f6;margin:0 auto;visibility:hidden;";
    const sheet = document.createElement("main");
    sheet.style.cssText = "width:100%;background:#fff;padding:48px 60px;color:#182b40;font:16px/1.6 Arial,Helvetica,sans-serif;";
    const heading = document.createElement("h1");
    heading.textContent = "LECTURENEX PDF handout verification";
    heading.style.cssText = "font-size:30px;margin:0 0 24px;color:#182b40;";
    sheet.append(heading);

    for (let index = 1; index <= 75; index += 1) {
      const paragraph = document.createElement("p");
      paragraph.textContent = `Page content check ${index}: This sample paragraph confirms that the PDF renderer captures real academic text, headings and multiple pages instead of producing an empty document.`;
      paragraph.style.cssText = "margin:0 0 14px;color:#182b40;";
      sheet.append(paragraph);
    }

    root.append(sheet);
    document.body.append(root);
    try {
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      root.style.height = `${Math.max(1123, sheet.scrollHeight, sheet.offsetHeight)}px`;
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      const worker = createPdf()
        .set({
          margin: [10, 10, 12, 10],
          image: { type: "jpeg", quality: 0.94 },
          html2canvas: {
            scale: 1.5,
            useCORS: true,
            backgroundColor: "#eaf0f6",
            windowWidth: 794,
            windowHeight: Math.max(1123, root.scrollHeight),
            scrollX: 0,
            scrollY: 0,
            logging: false,
            onclone: (clonedDocument: Document) => {
              const clonedRoot = clonedDocument.getElementById("pdf-export-test-root");
              if (clonedRoot) clonedRoot.style.visibility = "visible";
            },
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
      return { width: canvas.width, height: canvas.height, inkPixels, size: blob.size, header, pages };
    } finally {
      root.remove();
    }
  });

  expect(result.width).toBeGreaterThan(100);
  expect(result.height).toBeGreaterThan(100);
  expect(result.inkPixels).toBeGreaterThanOrEqual(30);
  expect(result.header).toBe("%PDF-");
  expect(result.size).toBeGreaterThan(1500);
  expect(result.pages).toBeGreaterThan(1);
});
