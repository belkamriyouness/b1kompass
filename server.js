const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "site");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
};
const protection = fs
  .readFileSync(path.join(root, "_headers"), "utf8")
  .split(/\r?\n/)
  .filter(
    (line) =>
      line.startsWith("  ") && !line.includes("Strict-Transport-Security:"),
  )
  .map((line) =>
    line
      .trim()
      .split(/: (.*)/)
      .slice(0, 2),
  );
const server = http.createServer((req, res) => {
  for (const [key, value] of protection) res.setHeader(key, value);
  if (!["HEAD", "GET"].includes(req.method)) {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  if (
    !/^(?:localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(req.headers.host || "")
  ) {
    res.writeHead(403).end();
    return;
  }
  let name;
  try {
    name = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (/[\x00-\x1f\\:]|\/[._]/.test(name) || !name.startsWith("/")) {
    res.writeHead(400).end();
    return;
  }
  const file = path.resolve(root, "." + (name === "/" ? "/index.html" : name));
  if (!file.startsWith(root + path.sep)) {
    res.writeHead(403).end();
    return;
  }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404).end("Nicht gefunden");
      return;
    }
    const headers = {
      "Content-Type":
        { ".svg": "image/svg+xml", ".ico": "image/x-icon" }[
          path.extname(file)
        ] ||
        types[path.extname(file)] ||
        "application/octet-stream",
      "Content-Length": stat.size,
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": "bytes",
    };
    let start = 0,
      end = stat.size - 1,
      status = 200;
    if (req.headers.range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      if (!match || (!match[1] && !match[2])) {
        res.writeHead(416, { "Content-Range": `bytes */${stat.size}` }).end();
        return;
      }
      if (!match[1]) start = Math.max(0, stat.size - Number(match[2]));
      else {
        start = Number(match[1]);
        if (match[2]) end = Math.min(end, Number(match[2]));
      }
      if (
        !Number.isSafeInteger(start) ||
        !Number.isSafeInteger(end) ||
        start > end ||
        start >= stat.size
      ) {
        res.writeHead(416, { "Content-Range": `bytes */${stat.size}` }).end();
        return;
      }
      status = 206;
      headers["Content-Range"] = `bytes ${start}-${end}/${stat.size}`;
      headers["Content-Length"] = end - start + 1;
    }
    res.writeHead(status, headers);
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    if (stat.size === 0) {
      res.end();
      return;
    }
    const stream = fs.createReadStream(file, { start, end });
    stream.on("error", () => res.destroy());
    stream.pipe(res);
  });
});
if (require.main === module)
  server.listen(8317, "127.0.0.1", () =>
    console.log("B1 Kompass · http://127.0.0.1:8317"),
  );
module.exports = server;
