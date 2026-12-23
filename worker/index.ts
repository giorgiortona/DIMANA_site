/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";

/**
 * INTERRUTTORE DI OSCURAMENTO.
 *
 * Con `true` il sito è oscurato: qualunque richiesta (pagine, robots.txt,
 * sitemap.xml, asset) riceve una schermata nera con stato 503, e nessun
 * contenuto reale viene più servito. Il sito sotto `app/` non è toccato:
 * resta tutto al suo posto, semplicemente non viene raggiunto.
 *
 * Per rimettere il sito online: `false` e nuovo deploy.
 */
const SITE_OFFLINE = false;

/** Schermata nera servita mentre il sito è oscurato. */
const OFFLINE_PAGE = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Non disponibile</title>
<style>
  html, body { height: 100%; margin: 0; background: #000; }
</style>
</head>
<body></body>
</html>
`;

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // Prima di ogni altra cosa: se il sito è oscurato non serve nulla.
    if (SITE_OFFLINE) {
      return new Response(OFFLINE_PAGE, {
        status: 503,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store, must-revalidate",
          "x-robots-tag": "noindex, nofollow",
          "retry-after": "86400",
        },
      });
    }

    const url = new URL(request.url);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
