@echo off
setlocal enabledelayedexpansion

REM Zero-dependency LAN server for the Tesla Energy UK Growth & Partnerships Portal
REM Usage: serve.bat [port]   (default port: 8080)

set "PORT=%~1"
if "%PORT%"=="" set "PORT=8080"

cd /d "%~dp0"

set "LAN_IP="
for /f "tokens=2 delims=:" %%A in ('ipconfig ^| findstr /R /C:"IPv4 Address"') do (
  for /f "tokens=* delims= " %%B in ("%%A") do (
    if "!LAN_IP!"=="" set "LAN_IP=%%B"
  )
)
if "%LAN_IP%"=="" set "LAN_IP=127.0.0.1"

echo ============================================================
echo  Tesla Energy UK - Growth ^& Partnerships Portal
echo ============================================================
echo  Serving directory : %CD%
echo  Local URL         : http://localhost:%PORT%/
echo  Network (LAN) URL : http://%LAN_IP%:%PORT%/
echo ------------------------------------------------------------
echo  Share the Network URL with colleagues on the same Wi-Fi/LAN.
echo  If Windows Firewall prompts, allow Private network access.
echo  Press Ctrl+C to stop the server.
echo ============================================================
echo.

REM python -m http.server listens with a backlog of 5, so parallel script
REM loads get reset and app.js never loads. Queue 128 instead.
set "PYCODE=import sys; from http.server import ThreadingHTTPServer as T, SimpleHTTPRequestHandler as H; S=type('S',(T,),{'request_queue_size':128}); S(('0.0.0.0', int(sys.argv[1])), H).serve_forever()"

where py >nul 2>nul
if %ERRORLEVEL%==0 (
  py -3 -c "!PYCODE!" %PORT%
  goto :eof
)

where python >nul 2>nul
if %ERRORLEVEL%==0 (
  python -c "!PYCODE!" %PORT%
  goto :eof
)

where python3 >nul 2>nul
if %ERRORLEVEL%==0 (
  python3 -c "!PYCODE!" %PORT%
  goto :eof
)

where node >nul 2>nul
if %ERRORLEVEL%==0 (
  node -e "const http=require('http'),fs=require('fs'),path=require('path'),root=process.cwd(),port=Number(process.argv[1])||8080,mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.md':'text/markdown; charset=utf-8'};http.createServer((req,res)=>{const u=decodeURIComponent((req.url||'/').split('?')[0]);let f=path.join(root,u==='/'?'index.html':u);if(!f.startsWith(root)){res.writeHead(403);return res.end('Forbidden');}if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');if(!fs.existsSync(f)){res.writeHead(404);return res.end('Not found');}const ext=path.extname(f).toLowerCase();res.writeHead(200,{'Content-Type':mime[ext]||'application/octet-stream'});fs.createReadStream(f).pipe(res);}).listen(port,'0.0.0.0');" %PORT%
  goto :eof
)

echo Error: Neither Python 3 nor Node.js was found in PATH.
echo You can still double-click index.html to open the portal locally (file:// mode),
echo or install Python 3 from https://www.python.org/downloads/ to serve over LAN.
pause
