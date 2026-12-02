import { readFile } from "node:fs/promises";

export const inject = ["connection"];

// Connection serves the same fixed assets over the desktop IPC bridge and
// the authenticated web API. Registrations belong to this plugin's scope.
export function apply(ctx) {
  for (const [endpoint, filename, mime] of [
    ["loop", "poker-queen-loop.mp4", "video/mp4"],
    ["poster", "poster.jpg", "image/jpeg"],
  ]) {
    const url = new URL(`./assets/${filename}`, import.meta.url);
    ctx.connection.fetch.register({
      path: `/api/dsh-video-skin.${endpoint}`,
      methods: ["GET"],
      requestBody: "buffered",
      async fetch(request) {
        const data = await readFile(url, { signal: request.signal });
        return new Response(data, {
          headers: { "content-type": mime, "cache-control": "private, no-store" },
        });
      },
    });
  }
}
