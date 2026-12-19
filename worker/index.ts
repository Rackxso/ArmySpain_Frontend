/**
 * Worker del front. Cloudflare sirve los archivos estáticos de la web
 * directamente; este código solo se ejecuta para /api/* (ver
 * "run_worker_first" en wrangler.jsonc) y reenvía la petición al Worker de la
 * API por un service binding: misma URL para el navegador y sin CORS.
 */
interface Env {
  API: { fetch(request: Request): Promise<Response> };
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api' || pathname.startsWith('/api/')) {
      return env.API.fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};
