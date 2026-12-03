/**
 * Certified Installer UK map helpers (window.GPP_INSTALLER_MAP).
 * Supports Google Maps, Leaflet Street Map, and built-in offline UK SVG outline.
 */
(function () {
  const AM_PALETTE = [
    "#e10600",
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#a855f7",
    "#06b6d4",
    "#f97316",
    "#ec4899",
    "#84cc16",
    "#14b8a6",
    "#6366f1",
    "#eab308",
  ];

  const UNASSIGNED_COLOR = "#64748b";

  // Canonical UK region centres (lat, lng)
  const REGION_CENTERS = {
    Scotland: { lat: 56.49, lng: -4.2 },
    "North East": { lat: 54.97, lng: -1.61 },
    "North West": { lat: 53.65, lng: -2.55 },
    "Yorkshire and the Humber": { lat: 53.95, lng: -1.08 },
    "East Midlands": { lat: 52.85, lng: -0.95 },
    "West Midlands": { lat: 52.48, lng: -1.9 },
    Wales: { lat: 52.3, lng: -3.78 },
    "East of England": { lat: 52.24, lng: 0.55 },
    "East England": { lat: 52.24, lng: 0.55 },
    "Greater London": { lat: 51.51, lng: -0.12 },
    London: { lat: 51.51, lng: -0.12 },
    "South East": { lat: 51.25, lng: -0.65 },
    "South West": { lat: 50.85, lng: -3.45 },
    "Northern Ireland": { lat: 54.65, lng: -6.7 },
    "Isle of Man": { lat: 54.23, lng: -4.55 },
    "Channel Islands": { lat: 49.35, lng: -2.25 },
    UK: { lat: 53.5, lng: -2.2 },
  };

  // Common UK postcode area prefixes -> approx lat/lng fallback
  const POSTCODE_AREA_COORDS = {
    AB: [57.15, -2.11], AL: [51.75, -0.34], B: [52.48, -1.9], BA: [51.38, -2.36],
    BB: [53.75, -2.48], BD: [53.79, -1.75], BH: [50.72, -1.88], BL: [53.58, -2.43],
    BN: [50.83, -0.14], BR: [51.4, 0.02], BS: [51.45, -2.59], BT: [54.6, -5.93],
    CA: [54.89, -2.93], CB: [52.2, 0.12], CF: [51.48, -3.18], CH: [53.19, -2.89],
    CM: [51.74, 0.47], CO: [51.89, 0.9], CR: [51.37, -0.1], CT: [51.28, 1.08],
    CV: [52.41, -1.51], CW: [53.1, -2.44], DA: [51.44, 0.22], DD: [56.46, -2.97],
    DE: [52.92, -1.47], DG: [55.07, -3.61], DH: [54.78, -1.58], DL: [54.52, -1.55],
    DN: [53.52, -1.13], DT: [50.71, -2.44], DY: [52.51, -2.08], E: [51.54, -0.02],
    EC: [51.52, -0.09], EH: [55.95, -3.19], EN: [51.65, -0.08], EX: [50.72, -3.53],
    FK: [56.0, -3.78], FY: [53.82, -3.05], G: [55.86, -4.25], GL: [51.86, -2.24],
    GU: [51.24, -0.57], GY: [49.46, -2.54], HA: [51.58, -0.34], HD: [53.65, -1.78],
    HG: [53.99, -1.54], HP: [51.75, -0.75], HR: [52.06, -2.72], HS: [58.21, -6.38],
    HU: [53.74, -0.34], HX: [53.72, -1.86], IG: [51.56, 0.07], IM: [54.15, -4.48],
    IP: [52.06, 1.15], IV: [57.48, -4.22], JE: [49.21, -2.13], KA: [55.61, -4.5],
    KT: [51.41, -0.3], KW: [58.44, -3.09], KY: [56.11, -3.16], L: [53.41, -2.98],
    LA: [54.05, -2.8], LD: [52.24, -3.38], LE: [52.64, -1.13], LL: [53.15, -3.8],
    LN: [53.23, -0.54], LS: [53.8, -1.55], LU: [51.88, -0.42], M: [53.48, -2.24],
    ME: [51.39, 0.51], MK: [52.04, -0.76], ML: [55.78, -3.99], N: [51.58, -0.11],
    NE: [54.98, -1.61], NG: [52.95, -1.15], NN: [52.24, -0.9], NP: [51.59, -3.0],
    NR: [52.63, 1.3], NW: [51.55, -0.2], OL: [53.54, -2.12], OX: [51.75, -1.26],
    PA: [55.84, -4.43], PE: [52.57, -0.24], PH: [56.4, -3.43], PL: [50.37, -4.14],
    PO: [50.8, -1.09], PR: [53.76, -2.7], RG: [51.45, -0.97], RH: [51.12, -0.19],
    RM: [51.58, 0.18], S: [53.38, -1.47], SA: [51.62, -3.94], SE: [51.48, -0.05],
    SG: [51.9, -0.2], SK: [53.41, -2.16], SL: [51.51, -0.59], SM: [51.36, -0.19],
    SN: [51.56, -1.78], SO: [50.91, -1.4], SP: [51.07, -1.8], SR: [54.91, -1.38],
    SS: [51.54, 0.71], ST: [53.0, -2.18], SW: [51.46, -0.17], SY: [52.71, -2.75],
    TA: [51.01, -3.1], TD: [55.6, -2.78], TF: [52.68, -2.45], TN: [51.13, 0.26],
    TQ: [50.46, -3.53], TR: [50.26, -5.05], TS: [54.57, -1.23], TW: [51.45, -0.34],
    UB: [51.53, -0.45], W: [51.51, -0.22], WA: [53.39, -2.59], WC: [51.52, -0.12],
    WD: [51.66, -0.4], WF: [53.68, -1.5], WN: [53.54, -2.63], WR: [52.19, -2.22],
    WS: [52.59, -1.98], WV: [52.59, -2.13], YO: [53.96, -1.08], ZE: [60.15, -1.15],
  };

  function canonicalRegion(raw) {
    const s = String(raw || "").trim();
    if (!s || s === "#N/A") return "UK";
    if (s === "South-West") return "South West";
    if (s === "London") return "Greater London";
    if (s === "East England") return "East of England";
    return s;
  }

  function hashOffset(str) {
    let h = 2166136261;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const a = ((h & 0xffff) / 65535 - 0.5) * 0.28;
    const b = (((h >>> 16) & 0xffff) / 65535 - 0.5) * 0.34;
    return { dLat: a, dLng: b };
  }

  function accountManagerLabel(account) {
    const am = String(account?.accountManager || account?.owner || "").trim();
    return am || "Unassigned";
  }

  function buildAmColorMap(list) {
    const counts = new Map();
    for (const a of list || []) {
      const label = accountManagerLabel(a);
      counts.set(label, (counts.get(label) || 0) + 1);
    }
    const sorted = [...counts.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
    );
    const out = {};
    let colorIdx = 0;
    for (const [label, count] of sorted) {
      const color =
        label === "Unassigned"
          ? UNASSIGNED_COLOR
          : AM_PALETTE[colorIdx++ % AM_PALETTE.length];
      out[label] = { label, count, color };
    }
    return out;
  }

  function colorForAccount(account, amMap) {
    const label = accountManagerLabel(account);
    if (amMap && amMap[label]) return amMap[label].color;
    return UNASSIGNED_COLOR;
  }

  function positionForInstaller(a) {
    if (!a) return null;
    const lat = Number(a.lat ?? a.latitude);
    const lng = Number(a.lng ?? a.lon ?? a.longitude);
    if (Number.isFinite(lat) && Number.isFinite(lng) && lat > 48 && lat < 62 && lng > -11 && lng < 3) {
      return { lat, lng, exact: true };
    }
    const pc = String(a.registeredPostcode || a.postcode || "").trim().toUpperCase();
    const areaMatch = pc.match(/^([A-Z]{1,2})\d/);
    const jitter = hashOffset(a.id || a.name || pc);
    if (areaMatch && POSTCODE_AREA_COORDS[areaMatch[1]]) {
      const [baseLat, baseLng] = POSTCODE_AREA_COORDS[areaMatch[1]];
      return {
        lat: baseLat + jitter.dLat * 0.35,
        lng: baseLng + jitter.dLng * 0.35,
        exact: false,
      };
    }
    const reg = canonicalRegion(a.region);
    const center = REGION_CENTERS[reg] || REGION_CENTERS.UK;
    return {
      lat: center.lat + jitter.dLat,
      lng: center.lng + jitter.dLng,
      exact: false,
    };
  }

  function regionCounts(list) {
    const counts = {};
    for (const a of list || []) {
      const r = canonicalRegion(a.region);
      counts[r] = (counts[r] || 0) + 1;
    }
    return counts;
  }

  function regionLabelEntries(list) {
    const counts = regionCounts(list);
    return Object.entries(counts)
      .filter(([id, count]) => count > 0 && id !== "UK")
      .map(([id, count]) => {
        const c = REGION_CENTERS[id] || REGION_CENTERS.UK;
        return { id, count, lat: c.lat, lng: c.lng };
      })
      .sort((a, b) => b.count - a.count);
  }

  // Project UK lat/lng onto SVG viewBox 0 0 560 700
  function projectUk(lat, lng) {
    const minLng = -8.6;
    const maxLng = 2.2;
    const minLat = 49.4;
    const maxLat = 59.6;
    const x = 40 + ((lng - minLng) / (maxLng - minLng)) * 480;
    const y = 665 - ((lat - minLat) / (maxLat - minLat)) * 625;
    return {
      x: Math.max(20, Math.min(540, Math.round(x * 10) / 10)),
      y: Math.max(20, Math.min(680, Math.round(y * 10) / 10)),
    };
  }

  function escapeAttr(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function buildOfflineMapSvg(list, opts = {}) {
    const all = Array.isArray(list) ? list : [];
    const maxPins = opts.maxPins || 600;
    const amMap = opts.amMap || buildAmColorMap(all);
    const sampled = all.length > maxPins;
    const step = sampled ? Math.ceil(all.length / maxPins) : 1;
    const subset = sampled ? all.filter((_, i) => i % step === 0).slice(0, maxPins) : all;

    const regions = regionLabelEntries(all);
    const regionBlobs = regions
      .map((r) => {
        const pt = projectUk(r.lat, r.lng);
        const rad = Math.min(34, Math.max(14, 10 + Math.sqrt(r.count) * 1.4));
        return `
          <circle class="uk-region-blob" data-region="${escapeAttr(r.id)}" cx="${pt.x}" cy="${pt.y}" r="${rad.toFixed(1)}" />
          <g class="uk-region-label" data-region="${escapeAttr(r.id)}" transform="translate(${pt.x}, ${pt.y})">
            <text y="-2" text-anchor="middle" font-size="10" font-weight="600">${escapeAttr(r.id.length > 14 ? r.id.slice(0, 13) + "…" : r.id)}</text>
            <text y="11" text-anchor="middle" font-size="11" font-weight="700">${r.count}</text>
          </g>`;
      })
      .join("");

    let plotted = 0;
    const pins = subset
      .map((a) => {
        const pos = positionForInstaller(a);
        if (!pos) return "";
        const pt = projectUk(pos.lat, pos.lng);
        const color = colorForAccount(a, amMap);
        plotted++;
        return `<circle class="uk-pin" data-id="${escapeAttr(a.id)}" cx="${pt.x}" cy="${pt.y}" r="4.2" fill="${escapeAttr(color)}" stroke="#ecfdf5" stroke-width="1"><title>${escapeAttr(a.name)}</title></circle>`;
      })
      .join("");

    const html = `
      <div class="uk-offline-map-wrap">
        <svg class="uk-offline-svg" viewBox="0 0 560 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="UK Certified Installers offline map">
          <rect width="560" height="700" rx="12" fill="#0d131d"/>
          <!-- Simplified GB + NI silhouette -->
          <path fill="#172131" stroke="#2d3c52" stroke-width="1.5" d="M250,70 L290,78 L315,120 L345,150 L320,210 L350,270 L395,330 L420,400 L465,445 L478,510 L440,565 L370,580 L300,600 L225,632 L185,620 L215,570 L265,535 L250,490 L215,465 L220,415 L260,385 L268,325 L245,275 L225,220 L210,165 L225,115 Z"/>
          <path fill="#172131" stroke="#2d3c52" stroke-width="1.5" d="M120,315 L175,305 L195,345 L175,385 L125,380 L108,345 Z"/>
          <g class="uk-offline-regions">${regionBlobs}</g>
          <g class="uk-offline-pins">${pins}</g>
        </svg>
      </div>`;

    return { html, plotted, total: all.length, sampled };
  }

  window.GPP_INSTALLER_MAP = {
    accountManagerLabel,
    buildAmColorMap,
    colorForAccount,
    positionForInstaller,
    regionCounts,
    regionLabelEntries,
    buildOfflineMapSvg,
  };
})();
