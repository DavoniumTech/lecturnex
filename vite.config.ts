import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";

let releaseCommitForWorker = "";

const releaseManifest: Plugin = {
  name: "lecturenex-release-manifest",
  generateBundle() {
    const env = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env;
    let gitCommit = "";
    try {
      gitCommit = execSync("git rev-parse HEAD", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    } catch {
      // Cloudflare's commit variable remains the preferred source when git metadata is unavailable.
    }
    const commit = env?.CF_PAGES_COMMIT_SHA || env?.GITHUB_SHA || gitCommit;
    if (!/^[0-9a-f]{40}$/i.test(commit)) {
      throw new Error("LECTURENEX release manifest cannot be built without the exact 40-character deployment commit.");
    }
    releaseCommitForWorker = commit;
    this.emitFile({
      type: "asset",
      fileName: "release.json",
      source: JSON.stringify({ releaseId: commit, commit }),
    });
  },
  writeBundle(outputOptions) {
    if (!releaseCommitForWorker) throw new Error("LECTURENEX service worker cannot be versioned without the release commit.");
    const outputDir = outputOptions.dir || "dist";
    const serviceWorkerPath = join(outputDir, "sw.js");
    const serviceWorker = readFileSync(serviceWorkerPath, "utf8");
    const versionedWorker = serviceWorker.replace(
      /const CACHE_NAME = "lecturnex-shell-[^"]+";/,
      `const CACHE_NAME = "lecturnex-shell-${releaseCommitForWorker}";`,
    );
    if (versionedWorker === serviceWorker) throw new Error("LECTURENEX service worker cache version marker was not found.");
    writeFileSync(serviceWorkerPath, versionedWorker, "utf8");
  },
};

export default defineConfig({
  // Relative asset paths allow the same build to work on a custom
  // domain and under a GitHub Pages repository path.
  base: "./",
  plugins: [releaseManifest],
  build: {
    target: "es2022",
    sourcemap: false,
    assetsInlineLimit: 4096,
  },
});
