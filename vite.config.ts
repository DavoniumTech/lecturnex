import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const environment = (globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> };
}).process?.env ?? {};

const releaseCommit = environment.CF_PAGES_COMMIT_SHA || environment.GITHUB_SHA || "local";

export default defineConfig({
  // Relative asset paths allow the same build to work on a custom
  // domain and under a GitHub Pages repository path.
  base: "./",
  plugins: [{
    name: "lecturenex-release-manifest",
    closeBundle() {
      if (releaseCommit === "local") return;
      writeFileSync(
        resolve("dist/release.json"),
        JSON.stringify({
          product: "LECTURENEX",
          releaseId: releaseCommit,
          commit: releaseCommit,
          builtAt: new Date().toISOString(),
        }, null, 2),
      );
    },
  }],
  build: {
    target: "es2022",
    sourcemap: false,
    assetsInlineLimit: 4096,
  },
});
