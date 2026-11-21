/**
 * LECTURNEX static application Worker.
 *
 * Cloudflare serves the Vite production build from ./dist.
 * The application backend remains Supabase:
 * Auth, PostgreSQL, Storage and the lecturnex-ai Edge Function.
 */

interface AssetBinding {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetBinding;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        success: true,
        application: "LECTURNEX",
        delivery: "Cloudflare Workers static assets",
        backend: "Supabase",
      });
    }

    return env.ASSETS.fetch(request);
  },
};
