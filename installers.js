/**
 * Certified Installers & Tesla Insights integration module (window.GPP_INSTALLERS).
 * Supports both HTTP fetch and file:// embedded *-data.js bundles.
 */
(function () {
  const SYNC_STORAGE_KEY = "tesla-energy-gpp-ci-sync-v1";
  const INSIGHTS_OVERRIDE_KEY = "tesla-energy-gpp-ci-insights-override-v1";
  const WEEKLY_MS = 7 * 24 * 60 * 60 * 1000;

  let bundledInsightsSnapshot = null;

  function cfg() {
    return (typeof window !== "undefined" && window.GPP_CONFIG) || {};
  }

  function normKey(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function idKey(row) {
    const id = String(row?.accountMasterId || row?.installerCode || row?.teslaId || "")
      .trim()
      .toLowerCase();
    if (id) return "id:" + id;
    const mcs = String(row?.mcsInstallerId || "").trim().toLowerCase();
    if (mcs) return "mcs:" + mcs;
    const nm = normKey(row?.name);
    return nm ? "name:" + nm : "";
  }

  function parseVolumeValue(raw) {
    if (raw == null || raw === "") return "";
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : "";
    const s = String(raw).trim().replace(/,/g, "");
    if (!s || s === "-" || s === "—" || /^n\/?a$/i.test(s)) return "";
    const n = Number(s);
    return Number.isFinite(n) ? n : "";
  }

  function isPremiumFlag(val) {
    if (val === true || val === 1) return true;
    const s = String(val || "").trim().toLowerCase();
    return s === "yes" || s === "y" || s === "true" || s === "1" || s === "premium";
  }

  function isCertifiedInstaller(a) {
    if (!a) return false;
    if (a.companyType === "Certified Installer") return true;
    if (a.segment === "Certified Installer") return true;
    if (a.installerCertification === "certified") return true;
    return false;
  }

  function isMcsProspectRow(a) {
    if (!a) return false;
    if (a.installerCertification === "non-certified") return true;
    if (a.mcsInstallerId && a.companyType === "Prospect Company") return true;
    return false;
  }

  function getMasterListUrl() {
    return cfg().certifiedInstallerMasterListUrl || "#";
  }

  function getInstallerDataUrl() {
    return cfg().certifiedInstallerDataUrl || "./data/uk-certified-installers.json";
  }

  function getInsightsAllsitesUrl() {
    return cfg().teslaInsightsAllsitesUrl || "https://tesla-insights.tesla.com/allsites";
  }

  function defaultSyncState() {
    return {
      lastCheckAt: "",
      lastCheckSource: "",
      lastCheckNote: "",
      dismissedUntil: "",
      knownKeys: [],
      newThisWeek: [],
    };
  }

  function loadInstallerSync() {
    try {
      const raw = localStorage.getItem(SYNC_STORAGE_KEY);
      if (!raw) return defaultSyncState();
      const parsed = JSON.parse(raw);
      return { ...defaultSyncState(), ...(parsed || {}) };
    } catch {
      return defaultSyncState();
    }
  }

  function saveInstallerSync(next) {
    try {
      localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore storage quota */
    }
  }

  function isWeeklyCheckDue(syncState) {
    const s = syncState || loadInstallerSync();
    const now = Date.now();
    if (s.dismissedUntil) {
      const until = Date.parse(s.dismissedUntil);
      if (Number.isFinite(until) && until > now) return false;
    }
    if (!s.lastCheckAt) return false;
    const last = Date.parse(s.lastCheckAt);
    if (!Number.isFinite(last)) return false;
    return now - last >= WEEKLY_MS;
  }

  function dismissCheckDueForDays(days) {
    const s = loadInstallerSync();
    const ms = Math.max(1, Number(days) || 1) * 24 * 60 * 60 * 1000;
    s.dismissedUntil = new Date(Date.now() + ms).toISOString();
    saveInstallerSync(s);
  }

  function markCheckCompleteWithoutImport() {
    const s = loadInstallerSync();
    s.lastCheckAt = new Date().toISOString();
    s.lastCheckNote = "Marked reviewed manually";
    s.dismissedUntil = "";
    saveInstallerSync(s);
  }

  function seedKnownKeysFromAccounts(accounts) {
    if (!Array.isArray(accounts) || !accounts.length) return;
    const s = loadInstallerSync();
    const set = new Set(Array.isArray(s.knownKeys) ? s.knownKeys : []);
    let changed = false;
    for (const a of accounts) {
      if (!isCertifiedInstaller(a)) continue;
      const k = idKey(a);
      if (k && !set.has(k)) {
        set.add(k);
        changed = true;
      }
    }
    if (changed || !s.lastCheckAt) {
      s.knownKeys = [...set].slice(0, 6000);
      if (!s.lastCheckAt && set.size > 0) {
        s.lastCheckAt = new Date().toISOString();
        s.lastCheckSource = "uk-certified-installers-data.js";
        s.lastCheckNote = `Seeded ${set.size} certified installers`;
      }
      saveInstallerSync(s);
    }
  }

  function parseCsvLine(line) {
    const out = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cur += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function parseCsvObjects(text) {
    const lines = String(text || "")
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)
      .filter((l) => l.trim().length > 0);
    if (lines.length < 2) return [];
    const headers = parseCsvLine(lines[0]);
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      const vals = parseCsvLine(lines[i]);
      const obj = {};
      headers.forEach((h, idx) => {
        if (h) obj[h] = vals[idx] ?? "";
      });
      rows.push(obj);
    }
    return rows;
  }

  function pick(obj, keys) {
    for (const k of keys) {
      if (obj[k] !== undefined && obj[k] !== null && String(obj[k]).trim() !== "") {
        return obj[k];
      }
    }
    // Case-insensitive fallback
    const lowerMap = {};
    for (const k of Object.keys(obj)) lowerMap[k.toLowerCase().trim()] = obj[k];
    for (const k of keys) {
      const v = lowerMap[k.toLowerCase()];
      if (v !== undefined && v !== null && String(v).trim() !== "") return v;
    }
    return "";
  }

  function normalizeInstallerRow(raw) {
    if (!raw || typeof raw !== "object") return null;
    const name = String(
      pick(raw, ["name", "Company Name", "Installer Name", "Account Name", "company"])
    ).trim();
    if (!name) return null;

    const masterId = String(
      pick(raw, ["accountMasterId", "Account Master ID", "AX ID", "Tesla ID", "installerCode", "teslaId"])
    ).trim();

    const v23 = parseVolumeValue(raw.volume2023 ?? pick(raw, ["2023 Total", "Volume 2023"]));
    const v24 = parseVolumeValue(raw.volume2024 ?? pick(raw, ["2024 totals", "2024 Total", "Volume 2024"]));
    const v25 = parseVolumeValue(raw.volume2025 ?? pick(raw, ["2025 Total", "Volume 2025"]));
    const latestVol = v25 !== "" ? v25 : v24 !== "" ? v24 : v23 !== "" ? v23 : parseVolumeValue(raw.volume);
    const prem = pick(raw, ["premiumInstaller", "Premium Installer", "Premium"]);
    const isPrem = isPremiumFlag(prem) || raw.tier === "Premium";

    return {
      ...raw,
      name,
      accountMasterId: masterId,
      installerCode: masterId || String(raw.installerCode || "").trim(),
      accountManager: String(pick(raw, ["accountManager", "Account Manager", "AM", "owner"])).trim(),
      owner: String(pick(raw, ["owner", "accountManager", "Account Manager", "AM"])).trim(),
      region: String(pick(raw, ["region", "Region", "UK Region"])).trim() || "UK",
      postcode: String(pick(raw, ["postcode", "registeredPostcode", "Postcode", "Registered Postcode"])).trim(),
      registeredPostcode: String(pick(raw, ["registeredPostcode", "postcode", "Registered Postcode", "Postcode"])).trim(),
      email: String(pick(raw, ["email", "Email", "Primary Email"])).trim(),
      phone: String(pick(raw, ["phone", "Phone", "Telephone"])).trim(),
      website: String(pick(raw, ["website", "Website", "URL"])).trim(),
      premiumInstaller: isPrem ? "Yes" : String(prem || "").trim(),
      companyType: "Certified Installer",
      segment: "Certified Installer",
      tier: isPrem ? "Premium" : raw.tier || "Certified",
      certificationStatus: String(raw.certificationStatus || raw.status || "Certified").trim(),
      installerCertification: "certified",
      products: Array.isArray(raw.products) && raw.products.length
        ? raw.products
        : ["Powerwall", "Wall Connector", "Tesla Electric"],
      volume2023: v23,
      volume2024: v24,
      volume2025: v25,
      volume: latestVol,
      volumeUnit: latestVol !== "" ? "installs/year" : raw.volumeUnit || "",
    };
  }

  function parseInstallerPayload(text, filename) {
    const str = String(text || "").trim();
    if (!str) return [];
    let rawList = [];
    if (str.startsWith("{") || str.startsWith("[")) {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) rawList = parsed;
      else if (Array.isArray(parsed?.installers)) rawList = parsed.installers;
      else if (Array.isArray(parsed?.rows)) rawList = parsed.rows;
      else if (Array.isArray(parsed?.data)) rawList = parsed.data;
    } else {
      rawList = parseCsvObjects(str);
    }
    return rawList.map(normalizeInstallerRow).filter(Boolean);
  }

  function prospectAccountFromRow(row, existing) {
    const id =
      existing?.id ||
      row.id ||
      (row.mcsInstallerId ? `mcs-p-${row.mcsInstallerId}` : `mcs-p-${normKey(row.name).replace(/\s+/g, "-")}`);
    return {
      ...(existing || {}),
      ...row,
      id,
      companyType: "Prospect Company",
      segment: row.segment || "Installer / Channel",
      tier: "Prospect",
      installerCertification: "non-certified",
      certificationStatus: row.certificationStatus || "Not certified",
      products:
        Array.isArray(row.products) && row.products.length
          ? row.products
          : ["Powerwall", "Wall Connector", "Tesla Electric"],
      routeId: row.routeId || "rtm-mcs",
    };
  }

  function mergeInstallerRows(rows, data, opts = {}) {
    if (!data || !Array.isArray(data.accounts)) {
      return { added: [], updated: 0, total: 0 };
    }
    const { recordAsNew = false, addOnly = false, source = "" } = opts;

    const byMaster = new Map();
    const byName = new Map();
    data.accounts.forEach((a, idx) => {
      const mid = String(a.accountMasterId || a.installerCode || "").trim().toLowerCase();
      if (mid) byMaster.set(mid, idx);
      const nk = normKey(a.name);
      if (nk && !byName.has(nk)) byName.set(nk, idx);
    });

    const added = [];
    let updated = 0;

    for (const raw of rows || []) {
      const row = normalizeInstallerRow(raw);
      if (!row) continue;

      const mid = String(row.accountMasterId || row.installerCode || "").trim().toLowerCase();
      const nk = normKey(row.name);
      let existingIdx = mid && byMaster.has(mid) ? byMaster.get(mid) : undefined;
      if (existingIdx === undefined && nk && byName.has(nk)) existingIdx = byName.get(nk);

      if (existingIdx !== undefined) {
        if (addOnly) continue;
        const cur = data.accounts[existingIdx];
        const merged = {
          ...cur,
          ...row,
          id: cur.id,
          // Preserve user-edited CRM arrays & notes when present
          contacts: Array.isArray(cur.contacts) && cur.contacts.length ? cur.contacts : row.contacts || [],
          opportunities: Array.isArray(cur.opportunities) && cur.opportunities.length ? cur.opportunities : row.opportunities || [],
          boltSubmissions: Array.isArray(cur.boltSubmissions) && cur.boltSubmissions.length ? cur.boltSubmissions : row.boltSubmissions || [],
          linkedInstallers: Array.isArray(cur.linkedInstallers) && cur.linkedInstallers.length ? cur.linkedInstallers : row.linkedInstallers || [],
          notes: cur.notes || row.notes || "",
          createdAt: cur.createdAt || row.createdAt || new Date().toISOString().slice(0, 10),
        };
        data.accounts[existingIdx] = merged;
        updated++;
      } else {
        const id =
          row.id ||
          (mid ? `ci-${mid}` : `ci-${nk.replace(/\s+/g, "-")}-${Math.random().toString(36).slice(2, 7)}`);
        const created = {
          ...row,
          id,
          contacts: Array.isArray(row.contacts) ? row.contacts : [],
          opportunities: Array.isArray(row.opportunities) ? row.opportunities : [],
          boltSubmissions: Array.isArray(row.boltSubmissions) ? row.boltSubmissions : [],
          linkedInstallers: Array.isArray(row.linkedInstallers) ? row.linkedInstallers : [],
          routeId: row.routeId || "rtm-mcs",
          createdAt: row.createdAt || new Date().toISOString().slice(0, 10),
        };
        const newIdx = data.accounts.length;
        data.accounts.push(created);
        if (mid) byMaster.set(mid, newIdx);
        if (nk) byName.set(nk, newIdx);
        added.push(created);
      }
    }

    const sync = loadInstallerSync();
    const known = new Set(Array.isArray(sync.knownKeys) ? sync.knownKeys : []);
    const nowIso = new Date().toISOString();
    const newlyDetected = [];
    for (const a of added) {
      const k = idKey(a);
      if (recordAsNew && k && !known.has(k)) {
        newlyDetected.push({
          id: a.id,
          name: a.name,
          installerCode: a.accountMasterId || a.installerCode || "",
          region: a.region || "UK",
          detectedAt: nowIso,
        });
      }
      if (k) known.add(k);
    }
    sync.lastCheckAt = nowIso;
    sync.lastCheckSource = source || sync.lastCheckSource || "master list";
    sync.lastCheckNote = `${added.length} added, ${updated} updated`;
    sync.knownKeys = [...known].slice(0, 6000);
    if (recordAsNew && newlyDetected.length) {
      const prev = Array.isArray(sync.newThisWeek) ? sync.newThisWeek : [];
      const seenIds = new Set(newlyDetected.map((x) => x.id));
      sync.newThisWeek = [...newlyDetected, ...prev.filter((x) => !seenIds.has(x.id))].slice(0, 100);
    }
    saveInstallerSync(sync);

    return { added, updated, total: (rows || []).length };
  }

  function mergeMcsProspectRows(rows, data) {
    if (!data || !Array.isArray(data.accounts)) return { added: 0 };
    const existingIds = new Set(data.accounts.map((a) => a.id));
    let added = 0;
    for (const row of rows || []) {
      const acct = prospectAccountFromRow(row, null);
      if (!acct.id || existingIds.has(acct.id)) continue;
      data.accounts.push(acct);
      existingIds.add(acct.id);
      added++;
    }
    return { added };
  }

  async function runWeeklyInstallerCheck(data, opts = {}) {
    const { force = false, quiet = false } = opts;
    const sync = loadInstallerSync();
    if (!force && !isWeeklyCheckDue(sync)) {
      return { status: "ok", message: "Weekly installer check is up to date" };
    }
    if (window.GPP_CI_MASTER) {
      const list = Array.isArray(window.GPP_CI_MASTER)
        ? window.GPP_CI_MASTER
        : window.GPP_CI_MASTER.installers || [];
      const res = mergeInstallerRows(list, data, {
        recordAsNew: true,
        addOnly: true,
        source: "uk-certified-installers-data.js",
      });
      return {
        status: "synced",
        ...res,
        message: `Checked master bundle: ${res.added.length} new installer(s)`,
      };
    }
    const url = getInstallerDataUrl();
    if (window.location.protocol !== "file:" && url) {
      try {
        const resp = await fetch(url, { cache: "no-store" });
        if (resp.ok) {
          const text = await resp.text();
          const rows = parseInstallerPayload(text, url);
          const res = mergeInstallerRows(rows, data, {
            recordAsNew: true,
            addOnly: true,
            source: url,
          });
          return {
            status: "synced",
            ...res,
            message: `Synced from ${url}: ${res.added.length} new installer(s)`,
          };
        }
      } catch (err) {
        if (!quiet) console.warn("Weekly installer fetch failed", err);
      }
    }
    return {
      status: "manual",
      message: "Import the latest UK Certified Installer Master List CSV/JSON to complete the weekly check",
    };
  }

  /* ---------- Tesla Insights UK site metrics ---------- */

  function activeInsightsBundle() {
    if (typeof window !== "undefined" && window.GPP_CI_INSIGHTS) {
      if (!bundledInsightsSnapshot) bundledInsightsSnapshot = window.GPP_CI_INSIGHTS;
      return window.GPP_CI_INSIGHTS;
    }
    try {
      const raw = localStorage.getItem(INSIGHTS_OVERRIDE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof window !== "undefined") window.GPP_CI_INSIGHTS = parsed;
        return parsed;
      }
    } catch {
      /* ignore */
    }
    return null;
  }

  function getInstallerInsights(account) {
    if (!account) return null;
    const bundle = activeInsightsBundle();
    const byId = bundle?.byMasterId;
    if (!byId || typeof byId !== "object") return null;

    const candidates = [
      account.accountMasterId,
      account.installerCode,
      account.teslaId,
    ]
      .map((x) => String(x || "").trim())
      .filter(Boolean);

    for (const id of candidates) {
      if (byId[id]) return byId[id];
      const lower = id.toLowerCase();
      if (byId[lower]) return byId[lower];
    }
    return null;
  }

  function insightsBundleMeta() {
    const bundle = activeInsightsBundle();
    const count = bundle?.byMasterId ? Object.keys(bundle.byMasterId).length : 0;
    return {
      hasData: count > 0,
      count,
      siteRowCount: Number(bundle?.siteRowCount || 0) || 0,
      updatedAt: bundle?.updatedAt || "",
      source: bundle?.source || "",
    };
  }

  function parseInsightsPayload(text, filename) {
    const str = String(text || "").trim();
    if (!str) return { byMasterId: {}, count: 0 };
    if (str.startsWith("{")) {
      const parsed = JSON.parse(str);
      if (parsed && parsed.byMasterId && typeof parsed.byMasterId === "object") {
        return parsed;
      }
    }
    // CSV fallback: aggregate by Account Master ID / AccountId
    const rows = parseCsvObjects(str);
    const byMasterId = {};
    let siteRowCount = 0;
    for (const r of rows) {
      const id = String(
        pick(r, ["AccountId", "Account Master ID", "accountMasterId", "AX ID", "Partner Account ID"])
      )
        .trim()
        .toLowerCase();
      if (!id) continue;
      const sites = Number(pick(r, ["Installations", "Sites", "siteCount"])) || 1;
      const batteries = Number(pick(r, ["Batteries", "Battery Count", "PW Count"])) || 0;
      const kw = Number(pick(r, ["Inverter kW", "InverterKw", "kW"])) || 0;
      siteRowCount += sites;
      if (!byMasterId[id]) {
        byMasterId[id] = {
          accountMasterId: id,
          installerName: String(pick(r, ["Partner Name", "Installer Name", "Account Name", "name"])).trim(),
          insightsSites: {
            source: filename || "csv-import",
            updatedAt: new Date().toISOString(),
            totals: { sites: 0, batteries: 0, inverterKw: 0 },
            byYear: [],
            avgBatteriesPerSite: 0,
            avgInverterKwPerSite: 0,
          },
        };
      }
      const tot = byMasterId[id].insightsSites.totals;
      tot.sites += sites;
      tot.batteries += batteries;
      tot.inverterKw += kw;
    }
    return {
      version: 1,
      source: filename || "insights-import",
      updatedAt: new Date().toISOString(),
      count: Object.keys(byMasterId).length,
      siteRowCount,
      byMasterId,
    };
  }

  function setCiInsightsBundle(payload, opts = {}) {
    if (!payload) return;
    if (typeof window !== "undefined") {
      if (!bundledInsightsSnapshot && window.GPP_CI_INSIGHTS) {
        bundledInsightsSnapshot = window.GPP_CI_INSIGHTS;
      }
      window.GPP_CI_INSIGHTS = payload;
    }
    if (opts.persist) {
      try {
        localStorage.setItem(INSIGHTS_OVERRIDE_KEY, JSON.stringify(payload));
      } catch {
        /* ignore quota */
      }
    }
  }

  function resetCiInsightsBundle() {
    try {
      localStorage.removeItem(INSIGHTS_OVERRIDE_KEY);
    } catch {
      /* ignore */
    }
    if (typeof window !== "undefined" && bundledInsightsSnapshot) {
      window.GPP_CI_INSIGHTS = bundledInsightsSnapshot;
    }
    return true;
  }

  window.GPP_INSTALLERS = {
    getMasterListUrl,
    getInstallerDataUrl,
    getInsightsAllsitesUrl,
    isCertifiedInstaller,
    isMcsProspectRow,
    isPremiumFlag,
    parseVolumeValue,
    loadInstallerSync,
    isWeeklyCheckDue,
    dismissCheckDueForDays,
    markCheckCompleteWithoutImport,
    seedKnownKeysFromAccounts,
    parseInstallerPayload,
    mergeInstallerRows,
    mergeMcsProspectRows,
    prospectAccountFromRow,
    runWeeklyInstallerCheck,
    getInstallerInsights,
    insightsBundleMeta,
    parseInsightsPayload,
    setCiInsightsBundle,
    resetCiInsightsBundle,
    clearInsightsOverride: resetCiInsightsBundle,
  };
})();
