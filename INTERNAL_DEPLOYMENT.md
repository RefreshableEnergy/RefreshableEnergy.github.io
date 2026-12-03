# Internal Deployment & Team Sync Guide

This portal is a static HTML/CSS/JS application — no backend server or build step is required.

## 1. Local Network (LAN) Hosting

- **Mac / Linux**: run `./serve.sh` (or `./serve.sh 9000` for a custom port).
- **Windows**: double-click `serve.bat` (or run `serve.bat 9000` in Command Prompt).

Both scripts bind to `0.0.0.0` so anyone on the same office Wi-Fi / LAN can open the printed `http://<LAN-IP>:8080/` URL in their browser.

## 2. Offline / File Mode

You can also open `index.html` directly from your file explorer (`file://`). All core data bundles have `data/*-data.js` counterparts so the portal works without an HTTP server. Note that browser `localStorage` is scoped per origin (and per browser profile).

## 3. Sharing Portfolio Data Across a Team

Edit `config.js` to configure shared team sync:

- **`teamDataUrl`** — URL to a hosted `team-portfolio.json` (e.g. an internal web server, SharePoint raw link, or GitHub Pages). The portal loads this on startup when served over `http://` or `https://`.
- **`sharedSyncUrl`** — Optional HTTP endpoint that supports `GET` and `PUT` of the portfolio JSON for live multi-user sync.
- **`syncToken`** — Optional bearer/header token if your sync endpoint requires authentication.
- **`googleMapsApiKey`** — Optional Google Maps JavaScript API key to enable Google Maps on the Certified Installers Map tab (Leaflet OpenStreetMap and the built-in Offline UK SVG map work out of the box with no API key).

Without a backend sync endpoint, team members can use **Data → Export JSON** and **Data → Import JSON** (or **Share / Team sync** in the top bar) to exchange snapshots.
