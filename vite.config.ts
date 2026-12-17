import { execSync } from "node:child_process";
import { defineConfig, type Plugin } from "vite";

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
    this.emitFile({
      type: "asset",
      fileName: "release.json",
      source: JSON.stringify({ releaseId: commit, commit }),
    });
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
