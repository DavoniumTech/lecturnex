import { defineConfig, type Plugin } from "vite";

const releaseManifest: Plugin = {
  name: "lecturenex-release-manifest",
  generateBundle() {
    const env = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env;
    const commit = env?.CF_PAGES_COMMIT_SHA || env?.GITHUB_SHA || "";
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
