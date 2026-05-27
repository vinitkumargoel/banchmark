import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { findAgent, resolveOutputDir, safeJoin } from "@/lib/agent-fs";

export const dynamic = "force-dynamic";

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".map": "application/json",
  ".txt": "text/plain; charset=utf-8",
};

interface Ctx {
  params: Promise<{ id: string; path?: string[] }>;
}

function notFoundHtml(message: string): Response {
  const body = `<!doctype html><html><head><meta charset="utf-8"><title>${message}</title>
    <style>html,body{margin:0;height:100%}body{display:grid;place-items:center;
    font:14px ui-sans-serif,system-ui,sans-serif;color:#525969;background:#f6f7f9}
    .b{padding:18px 26px;border:1px solid #dadee5;border-radius:9px;background:#fff;
    box-shadow:0 1px 2px rgba(20,24,33,.05);text-align:center}</style></head>
    <body><div class="b"><strong>${message}</strong><br><small>This model has no built output to preview.</small></div></body></html>`;
  return new Response(body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export async function GET(_req: NextRequest, ctx: Ctx): Promise<Response> {
  const { id, path: parts } = await ctx.params;
  const agent = findAgent(id);
  if (!agent) return notFoundHtml("Unknown model");

  const outDir = resolveOutputDir(agent);
  if (!outDir) return notFoundHtml("No output captured for this model");

  const distDir = path.join(outDir, "dist");
  let rel = (parts ?? []).join("/");
  if (!rel) rel = "index.html";

  const full = safeJoin(distDir, rel);
  if (!full) return new Response("Forbidden", { status: 403 });

  let data: Buffer;
  try {
    data = await fs.readFile(full);
  } catch {
    try {
      data = await fs.readFile(path.join(distDir, "index.html"));
      rel = "index.html";
    } catch {
      return notFoundHtml("No built output (dist/ missing)");
    }
  }

  const ext = path.extname(rel).toLowerCase();
  const ct = MIME[ext] ?? "application/octet-stream";

  if (ext === ".html") {
    const prefix = `/agent-build/${encodeURIComponent(id)}/`;
    const prefixNoSlash = prefix.replace(/\/$/, "");
    let html = data.toString("utf8");
    html = html.replace(/((?:href|src)=")\/(?!\/)/g, `$1${prefix}`);

    // Inline shim: lets BrowserRouter inside the iframe see "/" instead of
    // "/agent-build/<id>". Strips the prefix from the initial pathname, then
    // monkey-patches history methods so subsequent pushState calls stay
    // visually clean while still keeping us inside the iframe.
    const shim = `(function(){var P=${JSON.stringify(prefixNoSlash)};try{var p=location.pathname;if(p===P||p.indexOf(P+"/")===0){var s=p.slice(P.length)||"/";history.replaceState(history.state,"",s+location.search+location.hash);}var ps=History.prototype.pushState,rs=History.prototype.replaceState;function strip(u){if(typeof u!=="string")return u;if(u.indexOf(P+"/")===0)return u.slice(P.length)||"/";if(u===P)return "/";return u;}History.prototype.pushState=function(s,t,u){return ps.call(this,s,t,u!=null?strip(u):u);};History.prototype.replaceState=function(s,t,u){return rs.call(this,s,t,u!=null?strip(u):u);};}catch(e){}})();`;
    html = html.replace(
      /<head([^>]*)>/i,
      `<head$1><script>${shim}</script>`,
    );

    return new Response(html, {
      headers: { "content-type": ct, "cache-control": "no-store" },
    });
  }
  return new Response(new Uint8Array(data), {
    headers: { "content-type": ct, "cache-control": "public, max-age=60" },
  });
}
