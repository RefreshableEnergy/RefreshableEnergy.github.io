# Tesla Energy — UK Growth & Partnerships Portal

Static dashboard and CRM portal for UK Growth & Partnerships (Powerwall, Wall Connector, Tesla Electric, VPP, Motors, and Certified Installer network). Runs with **zero build steps and zero dependencies** over your local network or directly from `index.html`.

## Run on Your Local Network (LAN)

### Mac / Linux
1. Open **Terminal** in this folder.
2. Run:
   ```bash
   ./serve.sh
   ```
   *(Pass an optional port number, e.g. `./serve.sh 9000`. Default is `8080`.)*
3. Open the **Local URL** (`http://localhost:8080/`) on your machine, or share the printed **Network (LAN) URL** (`http://<your-ip>:8080/`) with colleagues on the same Wi-Fi/network.

### Windows
1. Double-click **`serve.bat`** (or open Command Prompt in this folder and run `serve.bat` / `serve.bat 9000`).
2. If Windows Defender Firewall prompts, allow access on **Private networks**.
3. Open `http://localhost:8080/` on your PC, or share the printed **Network (LAN) URL** (`http://<your-ip>:8080/`) with colleagues on the same Wi-Fi/network.

> Both `serve.sh` and `serve.bat` automatically use **Python 3** if installed, or fall back to **Node.js**.

### Direct File Mode (No Server)
You can also double-click `index.html` to open the portal directly via `file://`. Every core dataset ships with a `data/*-data.js` bundle so data loads offline without CORS issues.

## Configuration & Optional Assets

- **`config.js`** — Configure `teamDataUrl`, `sharedSyncUrl`, `syncToken`, or an optional `googleMapsApiKey` (OpenStreetMap via bundled Leaflet and the offline UK SVG map work with no API key). See `INTERNAL_DEPLOYMENT.md` for details.
- **`assets/`** — Brand header wordmark (`assets/tesla-energy-banner.svg`) and square app icon/favicon (`assets/tesla-t-icon.svg`). To use PNG logos instead, drop them in `assets/` and update the `<link rel="icon">` and `.brand-banner` `src` in `index.html`.
- **`data/`** — Contains the portfolio, UK actual sales, Certified Installers master list, pacing, Insights sites, 2026 deliveries, reported quarters, volume, MCS prospects, and Aug 2026 pricing data (both `.json` and `*-data.js` files).
