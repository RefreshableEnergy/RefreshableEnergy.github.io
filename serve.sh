#!/usr/bin/env bash
# Zero-dependency LAN server for the Tesla Energy UK Growth & Partnerships Portal
# Usage: ./serve.sh [port]   (default port: 8080)

set -euo pipefail

PORT="${1:-8080}"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

detect_lan_ip() {
  local ip=""
  if command -v ipconfig >/dev/null 2>&1; then
    # macOS
    ip="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || true)"
  fi
  if [[ -z "$ip" ]] && command -v ip >/dev/null 2>&1; then
    # Linux
    ip="$(ip -4 route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src"){print $(i+1); exit}}' || true)"
  fi
  if [[ -z "$ip" ]] && command -v hostname >/dev/null 2>&1; then
    ip="$(hostname -I 2>/dev/null | awk '{print $1}' || true)"
  fi
  if [[ -z "$ip" ]]; then
    ip="$(python3 -c 'import socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
try:
    s.connect(("8.8.8.8", 80))
    print(s.getsockname()[0])
except Exception:
    pass
finally:
    s.close()' 2>/dev/null || true)"
  fi
  echo "${ip:-127.0.0.1}"
}

LAN_IP="$(detect_lan_ip)"

echo "============================================================"
echo " Tesla Energy UK — Growth & Partnerships Portal"
echo "============================================================"
echo " Serving directory : $DIR"
echo " Local URL         : http://localhost:${PORT}/"
echo " Network (LAN) URL : http://${LAN_IP}:${PORT}/"
echo "------------------------------------------------------------"
echo " Share the Network URL with colleagues on the same Wi-Fi/LAN."
echo " Press Ctrl+C to stop the server."
echo "============================================================"
echo ""

cd "$DIR"

# python -m http.server listens with a backlog of 5, so a page that
# requests many scripts at once drops connections and app.js never loads.
serve_python() {
  exec "$1" -c '
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
class Server(ThreadingHTTPServer):
    request_queue_size = 128
import sys
Server(("0.0.0.0", int(sys.argv[1])), SimpleHTTPRequestHandler).serve_forever()
' "$PORT"
}

if command -v python3 >/dev/null 2>&1; then
  serve_python python3
elif command -v python >/dev/null 2>&1; then
  serve_python python
elif command -v node >/dev/null 2>&1; then
  exec node -e '
const http = require("http");
const fs = require("fs");
const path = require("path");
const root = process.cwd();
const port = Number(process.argv[1]) || 8080;
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8",
  ".pem": "application/x-pem-file"
};
http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  let filePath = path.join(root, urlPath === "/" ? "index.html" : urlPath);
  if (!filePath.startsWith(root)) { res.writeHead(403); return res.end("Forbidden"); }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, "index.html");
  if (!fs.existsSync(filePath)) { res.writeHead(404); return res.end("Not found"); }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}).listen(port, "0.0.0.0");
' "$PORT"
else
  echo "Error: Neither Python 3 nor Node.js was found in PATH." >&2
  echo "You can still open index.html directly in your browser (file:// mode)," >&2
  echo "or install Python 3 (https://www.python.org/downloads/) to serve over LAN." >&2
  exit 1
fi
