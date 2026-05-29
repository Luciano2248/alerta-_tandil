/* =========================================================================
   ALERTA TANDIL — Servidor estático sin dependencias
   Uso:  node server.js   →   http://localhost:3000
   ========================================================================= */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js":   "text/javascript; charset=utf-8",
  ".css":  "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg":  "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png":  "image/png",
  ".gif":  "image/gif",
  ".svg":  "image/svg+xml",
  ".ico":  "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2":"font/woff2",
  ".txt":  "text/plain; charset=utf-8",
};

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent(req.url.split("?")[0].split("#")[0]);
    if (urlPath === "/") urlPath = "/index.html";

    // Evitar path traversal
    const safePath = path.normalize(path.join(ROOT, urlPath));
    if (!safePath.startsWith(ROOT)) {
      res.writeHead(403); return res.end("403 Forbidden");
    }

    fs.stat(safePath, (err, stat) => {
      let filePath = safePath;
      if (!err && stat.isDirectory()) filePath = path.join(safePath, "index.html");

      fs.readFile(filePath, (e, data) => {
        if (e) {
          res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          return res.end("<h1>404</h1><p>No encontrado. <a href='/'>Volver a la portada</a></p>");
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
        res.end(data);
      });
    });
  } catch (err) {
    res.writeHead(500); res.end("500 Internal Server Error");
  }
});

server.listen(PORT, () => {
  console.log("\n  ╔══════════════════════════════════════════════╗");
  console.log("  ║   ALERTA TANDIL — Diario Digital               ║");
  console.log("  ╚══════════════════════════════════════════════╝");
  console.log(`\n  ▶ Servidor en marcha:  http://localhost:${PORT}\n`);
  console.log("  Detené el servidor con Ctrl + C\n");
});
