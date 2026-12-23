// Runs only for the media files (via the asset binding). Workers static assets ignore Range requests,
// but seeking in the demo player and any playback in Safari need them. The files are under 2 MB, so slice in memory.
export default {
  async fetch(request, env) {
    const range = request.headers.get("Range");
    const headers = new Headers(request.headers);
    headers.delete("Range");
    const asset = await env.ASSETS.fetch(new Request(request, { headers }));
    if (asset.status !== 200) return asset;
    const out = new Headers(asset.headers);
    out.set("Accept-Ranges", "bytes");
    const m = /^bytes=(\d*)-(\d*)$/.exec(range ?? "");
    if (request.method !== "GET" || !m || (!m[1] && !m[2]))
      return new Response(asset.body, { status: 200, headers: out });
    const body = await asset.arrayBuffer();
    const size = body.byteLength;
    const start = m[1] ? +m[1] : Math.max(0, size - +m[2]);
    const end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
    if (start >= size || start > end) {
      out.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers: out });
    }
    out.set("Content-Range", `bytes ${start}-${end}/${size}`);
    out.set("Content-Length", String(end - start + 1));
    return new Response(body.slice(start, end + 1), { status: 206, headers: out });
  },
};
