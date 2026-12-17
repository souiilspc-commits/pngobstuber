
const http = require("http");
const fs = require("fs");
const path = require("path");
const { WebSocketServer, WebSocket } = require("ws");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8080);

const server = http.createServer((req, res) => {
  let pathname;

  try {
    pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname
    );
  } catch {
    res.writeHead(400);
    res.end("Bad request");
    return;
  }

  let file;

  if (pathname === "/" || pathname === "/pc") {
    file = "pc.html";
  } else if (pathname === "/phone") {
    file = "phone.html";
  } else {
    file = pathname.replace(/^\/+/, "");
  }

  const full = path.resolve(ROOT, file);

  if (
    !full.startsWith(ROOT + path.sep) ||
    !fs.existsSync(full) ||
    !fs.statSync(full).isFile()
  ) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  const ext = path.extname(full).toLowerCase();

  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript",
    ".css": "text/css",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml"
  };

  res.writeHead(200, {
    "Content-Type": types[ext] || "application/octet-stream",
    "Cache-Control": "no-store"
  });

  fs.createReadStream(full).pipe(res);
});

const wss = new WebSocketServer({ noServer: true });

server.on("upgrade", (req, socket, head) => {
  if (req.url !== "/ws") {
    socket.destroy();
    return;
  }

  wss.handleUpgrade(req, socket, head, ws => {
    wss.emit("connection", ws, req);
  });
});

wss.on("connection", ws => {
  ws.on("message", data => {
    let msg;

    try {
      msg = JSON.parse(data.toString());
    } catch {
      return;
    }

    if (msg.type !== "mic-level") return;

    for (const client of wss.clients) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(msg));
      }
    }
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`PNGTuber server running on port ${PORT}`);
  console.log("PC: /pc");
  console.log("Phone: /phone");
});
