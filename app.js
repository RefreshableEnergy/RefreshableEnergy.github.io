/**
 * Tesla Energy Growth & Partnerships Portal
 * Client-side PM tool for Energy, VPP, Motors, and Full Ecosystem key accounts.
 */

const STORAGE_KEY = "tesla-energy-gpp-v1";
const CI_ACCOUNTS_KEY = "tesla-energy-gpp-ci-accounts-v1";
const MCS_PROSPECT_EDITS_KEY = "tesla-energy-gpp-mcs-prospect-edits-v1";
const MCS_PROSPECT_HIDDEN_KEY = "tesla-energy-gpp-mcs-prospect-hidden-v1";
const TEAM_URL_KEY = "tesla-energy-gpp-team-url";
const HAS_LOCAL_EDITS_KEY = "tesla-energy-gpp-has-local";
const ROUTES_MAP_KEY = "tesla-energy-gpp-routes-map-v1";
const MARKET_DATA_KEY = "tesla-energy-gpp-market-data-v1";
const CI_MASTER_LOADED_KEY = "tesla-energy-gpp-ci-master-loaded-v1";
const MCS_PROSPECTS_LOADED_KEY = "tesla-energy-gpp-mcs-prospects-loaded-v1";
const LIST_LAYOUT_KEY = "tesla-energy-gpp-list-layout-v1";
const TARGET_TIER_OVERRIDES_KEY = "tesla-energy-gpp-target-tiers-v1";
/** One-time: restore Barratt Redrow seed opp from Lost → Engage without re-opening user-closed deals later. */
const BARRATT_ENGAGE_RESTORED_KEY = "tesla-energy-gpp-barratt-engage-restored-v1";
const BARRATT_OPP_SEED_ID = "d9c2deba-2172-426c-a31d-559e0b449ed3";

const PIPELINE_STAGES = [
  "Identify",
  "Engage",
  "Propose",
  "Negotiate",
  "Commit",
  "Launch",
  "Scale",
];

const CLOSED_STAGES = ["On Hold", "Won", "Lost"];

/** Opportunity stages align with project pipeline so they appear on Projects / Pipeline. */
const OPPORTUNITY_STAGES = [...PIPELINE_STAGES, ...CLOSED_STAGES];

const PRODUCTS = [
  "Powerwall",
  "Wall Connector",
  "Tesla Electric",
  "VPP",
  "Motors",
  "Full Ecosystem",
];

const PRODUCT_CLASS = {
  Powerwall: "pw",
  "Wall Connector": "wc",
  "Tesla Electric": "te",
  VPP: "vpp",
  Motors: "motors",
  "Full Ecosystem": "eco",
};

const PRODUCT_LABEL = {
  Powerwall: "Powerwall",
  "Wall Connector": "Wall Connector",
  "Tesla Electric": "Tesla Electric",
  VPP: "VPP",
  Motors: "Motors",
  "Full Ecosystem": "Full Ecosystem (PW + WC + TE + Motors)",
};

/** Sidebar market categories — key account / project classification */
const MARKET_CATEGORIES = [
  {
    id: "new-build",
    label: "New Build",
    blurb: "Housebuilders, developers, and new-construction attach programmes",
  },
  {
    id: "social-housing",
    label: "Social Housing",
    blurb: "Housing associations, councils, and social landlord stock upgrades",
  },
  {
    id: "retailers",
    label: "Retailers",
    blurb: "Retail, multifamily, and consumer channel partners",
  },
  {
    id: "energy-providers",
    label: "Energy Providers",
    blurb: "Utilities, suppliers, and energy retailers (see DNO for network operators)",
  },
  {
    id: "telecoms",
    label: "Telecoms",
    blurb: "MNOs, fixed broadband, towercos, and digital infrastructure partners",
  },
  {
    id: "motors-b2b",
    label: "Motors B2B",
    blurb: "Fleet, commercial, and B2B vehicle / mobility partnerships",
  },
  {
    id: "distributors",
    label: "Distributors",
    blurb: "Electrical wholesale, merchants, and trade distribution partners",
  },
  {
    id: "dnos",
    label: "DNO",
    blurb: "UK Distribution Network Operators — licence areas, DER connections, flexibility",
  },
  {
    id: "warmer-homes",
    label: "Warmer Homes Plan",
    blurb: "Warm Homes Loan Scheme lenders — first-tranche finance partners named by GOV.UK",
  },
];

const MARKET_CATEGORY_IDS = MARKET_CATEGORIES.map((c) => c.id);

/** Infer market categories from legacy segment / route when none saved */
const SEGMENT_TO_MARKET = {
  "Residential Builder": ["new-build"],
  "Social Housing": ["social-housing"],
  "Retail / Multifamily": ["retailers"],
  Retailer: ["retailers"],
  Distributor: ["distributors"],
  "Trade / Wholesale": ["distributors"],
  "Utility / Grid": ["energy-providers", "dnos"],
  "Energy Provider": ["energy-providers"],
  DNO: ["dnos"],
  "Distribution Network Operator": ["dnos"],
  "Network Operator": ["dnos"],
  Telecoms: ["telecoms"],
  "Telecom / Connectivity": ["telecoms"],
  "Fleet / Mobility": ["motors-b2b"],
  Lender: ["warmer-homes"],
};

const DEFAULT_CURRENCY = "GBP";

/** Display locale + label for each supported ISO 4217 code */
const CURRENCIES = {
  GBP: { locale: "en-GB", label: "UK Sterling", symbol: "£" },
  USD: { locale: "en-US", label: "US Dollar", symbol: "$" },
  EUR: { locale: "en-GB", label: "Euro", symbol: "€" },
  CAD: { locale: "en-CA", label: "Canadian Dollar", symbol: "$" },
  AUD: { locale: "en-AU", label: "Australian Dollar", symbol: "$" },
  CHF: { locale: "de-CH", label: "Swiss Franc", symbol: "CHF" },
  JPY: { locale: "ja-JP", label: "Japanese Yen", symbol: "¥" },
  NOK: { locale: "nb-NO", label: "Norwegian Krone", symbol: "kr" },
  SEK: { locale: "sv-SE", label: "Swedish Krona", symbol: "kr" },
  DKK: { locale: "da-DK", label: "Danish Krone", symbol: "kr" },
};

function getConfig() {
  return {
    appName: "Tesla Energy Growth & Partnerships Portal",
    teamDataUrl: "./data/team-portfolio.json",
    autoLoadTeamData: true,
    supportUrl: "",
    docsUrl: "",
    ownerHint: "Energy · Key Account Growth & Partnerships",
    meetingLogFormUrl:
      "https://grid.tesla.com/forms/serialNumber/SalesActivityResiPowerwallChannel/new?formid=a4926d5a-87cf-40a7-812c-c671eae07837",
    ...(window.GPP_CONFIG || {}),
  };
}

function getMeetingLogFormUrl() {
  return (
    getConfig().meetingLogFormUrl ||
    "https://grid.tesla.com/forms/serialNumber/SalesActivityResiPowerwallChannel/new?formid=a4926d5a-87cf-40a7-812c-c671eae07837"
  );
}

function getBoltFormUrl() {
  return getConfig().boltFormUrl || getMeetingLogFormUrl();
}

function getBoltFormLabel() {
  return getConfig().boltFormLabel || "Sales Activity — Resi Powerwall Channel";
}

const state = {
  view: "dashboard",
  search: "",
  products: new Set(PRODUCTS),
  projectFilter: { stage: "all", type: "all" },
  editingProjectId: null,
  editingAccountId: null,
  editingMilestoneId: null,
  editingTaskId: null,
  installerFilter: "all", // all | new | tasks | premium
  installerRegion: "all",
  installerAm: "all", // all | Unassigned | specific AM name
  installerSearch: "",
  installerCertSection: "certified", // certified | non-certified
  installerSubTab: "list", // list | map | top
  installerTopBasis: "reported", // reported | installed
  installerTopRankMode: "combined", // 2023 | 2024 | 2025 | 2026 | combined
  /** Certified-installer volume year. Session only. Default all years. */
  installerVolumeYear: "all",
  /** Dashboard sales year. Session only. Default 2026. */
  dashboardSalesYear: 2026,
  /** Dashboard PW3 / PW3X expand. Session only. Default collapsed. */
  dashboardSalesProducts: false,
  installerMapInstance: null,
  installerMapEngine: null, // google | leaflet | offline
  installerSearchTimer: null,
  /** How many installer list rows to paint (grows via Show more). */
  installerListLimit: 50,
  /** Combined Companies & Prospects directory */
  companiesTypeFilter: "all", // all | company | prospect
  companiesSearch: "",
  companiesVisible: 50,
  companiesSearchTimer: null,
  /** Active market category when view === "market" */
  marketCategory: "new-build",
  /** Market list sub-view: targets | accounts | projects | account */
  marketNewBuildTab: "targets",
  /** When set, market view shows Company workspace (in-page, not modal) */
  marketAccountId: null, // null | "new" | account id
  marketAccountPresets: null,
  marketAccountReturnTab: "accounts",
  /** Shared filters for UK market target lists (housebuilders, social housing, energy, retail) */
  housebuilderSearch: "",
  housebuilderTier: "all", // all | 1 | 2 | 3
  housebuilderSegment: "all",
  hbSearchTimer: null,
  marketTargetSearch: "",
  marketTargetTier: "all",
  marketTargetSegment: "all",
  marketTargetSearchTimer: null,
  dnoMapInstance: null,
  dnoMapFocus: null,
  dnoMapFocusId: null,
  /** street (Esri basemap) | simple (offline SVG) */
  dnoMapStyle: "street",
  /** Account / installer list presentation: tile | line | details */
  listLayout: loadListLayout(),
  /** When set, after saving a new account reopen the meeting log with that company selected */
  resumeMeetingAfterAccount: null,
  /**
   * In-page workspace tab (replaces modal popups for CRM actions).
   * { kind, title, subtitle, returnView, returnMarketCategory }
   */
  workspace: null,
  /** When set, meeting form locks company to this account (from company/prospect tab) */
  meetingLockedAccountId: null,
  /** After meeting close/submit, reopen this company tab */
  meetingReturnToAccountId: null,
  teamStatus: "",
  selectedRouteId: null,
  routesEditMode: false,
  editingRouteNodeId: null,
  routesSubTab: "mindmap", // mindmap | market-data
  marketDataKindFilter: "all",
  marketDataSearch: "",
  marketData: loadMarketData(),
  // Collapse deep tiers by default so the first view stays readable
  collapsedRoutes: new Set([
    "rtm-mcs",
    "rtm-electric-home",
    "rtm-motors",
    "rtm-residential",
    "rtm-gov",
    "rtm-newbuild",
  ]),
  data: loadData(),
};

function emptyMarketRecord() {
  return {
    tam: "",
    sam: "",
    som: "",
    volume: "",
    volumeUnit: "installs/year",
    growthRate: "",
    avgDeal: "",
    shareTarget: "",
    maturity: "",
    intensity: "",
    geography: "",
    owner: "",
    status: "Tracking",
    priority: "P2",
    lastReviewed: "",
    sources: "",
    insights: "",
    updatedAt: "",
  };
}

function loadMarketData() {
  try {
    const raw = localStorage.getItem(MARKET_DATA_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveMarketDataStore() {
  try {
    localStorage.setItem(MARKET_DATA_KEY, JSON.stringify(state.marketData || {}));
  } catch (err) {
    console.warn("Could not save market data", err);
    toast("Could not save market data");
  }
}

function getMarketRecord(routeId) {
  if (!routeId) return emptyMarketRecord();
  return { ...emptyMarketRecord(), ...(state.marketData[routeId] || {}) };
}

function marketRecordHasData(rec) {
  if (!rec) return false;
  return [
    "tam",
    "sam",
    "som",
    "volume",
    "growthRate",
    "avgDeal",
    "shareTarget",
    "maturity",
    "intensity",
    "geography",
    "owner",
    "sources",
    "insights",
  ].some((k) => String(rec[k] ?? "").trim() !== "");
}

function parseMoneyInput(v) {
  if (v === "" || v == null) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function marketDataCategory(entry) {
  if (!entry) return "other";
  const kind = entry.kind || "channel";
  const path = entry.pathLabel || "";
  if (kind === "channel") return "channel";
  if (kind === "product") return "product";
  if (kind === "enabler") return "enabler";
  if (kind === "programme") return "programme";
  if (kind === "tier") return "tier";
  if (kind === "segment") {
    if (
      entry.id === "rtm-customers" ||
      path.startsWith("Customer") ||
      (entry.path || []).includes("Customer(s)")
    ) {
      return "customer";
    }
    return "segment";
  }
  if (kind === "root") return "other";
  return "other";
}

const MARKET_KIND_FILTERS = [
  { id: "all", label: "All" },
  { id: "channel", label: "Channels" },
  { id: "product", label: "Products" },
  { id: "customer", label: "Customers" },
  { id: "segment", label: "Segments" },
  { id: "enabler", label: "Enablers" },
  { id: "programme", label: "Programmes" },
  { id: "tier", label: "Tiers" },
];

function filteredMarketRouteEntries() {
  const q = (state.marketDataSearch || "").trim().toLowerCase();
  return (rtm().list || []).filter((entry) => {
    const cat = marketDataCategory(entry);
    if (state.marketDataKindFilter !== "all" && cat !== state.marketDataKindFilter) return false;
    if (!q) return true;
    const hay = [entry.label, entry.pathLabel, entry.kind, entry.notes, ...(entry.products || [])]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function saveMarketRecordFromForm(form, routeId) {
  if (!routeId || routeId === "rtm-root") {
    toast("Select a channel, product, customer, segment, or enabler");
    return false;
  }
  const rec = {
    tam: form.tam.value === "" ? "" : Number(form.tam.value),
    sam: form.sam.value === "" ? "" : Number(form.sam.value),
    som: form.som.value === "" ? "" : Number(form.som.value),
    volume: form.volume.value === "" ? "" : Number(form.volume.value),
    volumeUnit: form.volumeUnit.value || "installs/year",
    growthRate: form.growthRate.value === "" ? "" : Number(form.growthRate.value),
    avgDeal: form.avgDeal.value === "" ? "" : Number(form.avgDeal.value),
    shareTarget: form.shareTarget.value === "" ? "" : Number(form.shareTarget.value),
    maturity: form.maturity.value || "",
    intensity: form.intensity.value || "",
    geography: form.geography.value.trim(),
    owner: form.owner.value.trim(),
    status: form.status.value || "Tracking",
    priority: form.priority.value || "P2",
    lastReviewed: form.lastReviewed.value || "",
    sources: form.sources.value.trim(),
    insights: form.insights.value.trim(),
    updatedAt: todayISO(),
  };

  // Drop empty records to keep storage lean
  if (!marketRecordHasData(rec) && !rec.lastReviewed) {
    delete state.marketData[routeId];
  } else {
    state.marketData[routeId] = rec;
  }
  saveMarketDataStore();
  toast("Market data saved");
  return true;
}

function clearMarketRecord(routeId) {
  if (!routeId) return;
  if (!confirm("Clear market data for this route node?")) return;
  delete state.marketData[routeId];
  saveMarketDataStore();
  toast("Market data cleared");
}

function marketDataCoverageStats() {
  const list = rtm().list || [];
  const filled = list.filter((e) => marketRecordHasData(getMarketRecord(e.id)));
  const byCat = {};
  MARKET_KIND_FILTERS.filter((f) => f.id !== "all").forEach((f) => {
    const nodes = list.filter((e) => marketDataCategory(e) === f.id);
    const done = nodes.filter((e) => marketRecordHasData(getMarketRecord(e.id)));
    byCat[f.id] = { total: nodes.length, filled: done.length };
  });
  const tamSum = filled.reduce((s, e) => s + (parseMoneyInput(getMarketRecord(e.id).tam) || 0), 0);
  return { total: list.length, filled: filled.length, byCat, tamSum };
}

function rtm() {
  return window.ROUTES_TO_MARKET || { byId: {}, list: [], root: null, getLabel: () => "", getPathLabel: () => "" };
}

function cloneRouteTree(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function findRouteTreeNode(node, id) {
  if (!node) return null;
  if (node.id === id) return node;
  for (const child of node.children || []) {
    const found = findRouteTreeNode(child, id);
    if (found) return found;
  }
  return null;
}

function findRouteParentNode(node, childId) {
  if (!node?.children) return null;
  for (const child of node.children) {
    if (child.id === childId) return node;
    const deeper = findRouteParentNode(child, childId);
    if (deeper) return deeper;
  }
  return null;
}

function collectRouteDescendantIds(node, out = []) {
  (node.children || []).forEach((c) => {
    out.push(c.id);
    collectRouteDescendantIds(c, out);
  });
  return out;
}

function persistRoutesMap() {
  const map = rtm();
  if (!map?.root) return;
  const payload = {
    source: map.source || "Custom routes map",
    mcsNote: map.mcsNote || "",
    root: map.root,
    customized: true,
    savedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(ROUTES_MAP_KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn("Could not save routes map", err);
    toast("Could not save routes map to browser storage");
  }
}

function applyRoutesMapPayload(payload) {
  if (!payload?.root?.id) throw new Error("Invalid routes map");
  window.ROUTES_TO_MARKET = {
    source: payload.source || "Custom routes map",
    mcsNote: payload.mcsNote || "",
    root: payload.root,
  };
  if (typeof window.rebuildRoutesIndex === "function") {
    window.rebuildRoutesIndex(window.ROUTES_TO_MARKET);
  }
}

function loadCustomRoutesMap() {
  try {
    const raw = localStorage.getItem(ROUTES_MAP_KEY);
    if (!raw) return false;
    applyRoutesMapPayload(JSON.parse(raw));
    return true;
  } catch (err) {
    console.warn("Could not load custom routes map", err);
    return false;
  }
}

function resetRoutesMapToDefault() {
  const baseline = window.ROUTES_TO_MARKET_DEFAULT;
  if (!baseline) {
    toast("Default map not available");
    return;
  }
  applyRoutesMapPayload(cloneRouteTree(baseline));
  try {
    localStorage.removeItem(ROUTES_MAP_KEY);
  } catch {
    /* ignore */
  }
  if (state.selectedRouteId && !routeById(state.selectedRouteId)) {
    state.selectedRouteId = null;
  }
  toast("Routes map reset to PowerPoint baseline");
}

function initRoutesMap() {
  if (!loadCustomRoutesMap() && typeof window.rebuildRoutesIndex === "function") {
    window.rebuildRoutesIndex(window.ROUTES_TO_MARKET);
  }
}

function unlinkRouteReferences(routeIds) {
  const idSet = new Set(routeIds);
  state.data.projects.forEach((p) => {
    if (p.routeId && idSet.has(p.routeId)) p.routeId = "";
  });
  state.data.accounts.forEach((a) => {
    if (a.routeId && idSet.has(a.routeId)) a.routeId = "";
  });
  saveData();
}

function addRouteNode({ parentId, label, kind, notes, products }) {
  const map = rtm();
  const parent = findRouteTreeNode(map.root, parentId);
  if (!parent) {
    toast("Parent node not found");
    return null;
  }
  const node = {
    id: `rtm-custom-${uid()}`,
    label: label.trim(),
    kind: kind || "channel",
    products: products || [],
    notes: (notes || "").trim(),
    children: [],
  };
  if (!parent.children) parent.children = [];
  parent.children.push(node);
  state.collapsedRoutes.delete(parentId);
  window.rebuildRoutesIndex(map);
  persistRoutesMap();
  return node;
}

function updateRouteNode(id, { label, kind, notes, products }) {
  const map = rtm();
  const node = findRouteTreeNode(map.root, id);
  if (!node || node.id === "rtm-root") {
    toast("Cannot edit this node");
    return false;
  }
  node.label = label.trim();
  node.kind = kind || node.kind;
  node.notes = (notes || "").trim();
  node.products = products || [];
  window.rebuildRoutesIndex(map);
  persistRoutesMap();
  return true;
}

function deleteRouteNode(id) {
  if (!id || id === "rtm-root") {
    toast("The root node cannot be deleted");
    return false;
  }
  const map = rtm();
  const node = findRouteTreeNode(map.root, id);
  if (!node) {
    toast("Node not found");
    return false;
  }
  const parent = findRouteParentNode(map.root, id);
  if (!parent || !Array.isArray(parent.children)) {
    toast("Could not remove node");
    return false;
  }
  const removedIds = [id, ...collectRouteDescendantIds(node)];
  const linkedP = state.data.projects.filter((p) => removedIds.includes(p.routeId)).length;
  const linkedA = state.data.accounts.filter((a) => removedIds.includes(a.routeId)).length;
  const childNote =
    removedIds.length > 1 ? ` and ${removedIds.length - 1} child node(s)` : "";
  const linkNote =
    linkedP || linkedA
      ? `\n\n${linkedP} project(s) and ${linkedA} account(s) linked here will be unlinked.`
      : "";
  if (!confirm(`Delete “${node.label}”${childNote}?${linkNote}`)) return false;

  parent.children = parent.children.filter((c) => c.id !== id);
  unlinkRouteReferences(removedIds);
  let marketCleared = false;
  removedIds.forEach((rid) => {
    if (state.marketData[rid]) {
      delete state.marketData[rid];
      marketCleared = true;
    }
  });
  if (marketCleared) saveMarketDataStore();
  if (state.selectedRouteId && removedIds.includes(state.selectedRouteId)) {
    state.selectedRouteId = parent.id === "rtm-root" ? null : parent.id;
  }
  removedIds.forEach((rid) => state.collapsedRoutes.delete(rid));
  window.rebuildRoutesIndex(map);
  persistRoutesMap();
  toast("Route node deleted");
  return true;
}

function fillRouteParentSelect(selectEl, selectedId, excludeIds = []) {
  if (!selectEl) return;
  const exclude = new Set(excludeIds);
  const rootOpt = `<option value="rtm-root" ${selectedId === "rtm-root" ? "selected" : ""}>Routes to market (root)</option>`;
  const rest = (rtm().list || [])
    .filter((r) => !exclude.has(r.id))
    .map(
      (r) =>
        `<option value="${escapeHtml(r.id)}" ${r.id === selectedId ? "selected" : ""}>${escapeHtml(r.pathLabel)}</option>`
    )
    .join("");
  selectEl.innerHTML = rootOpt + rest;
  if (selectedId) selectEl.value = selectedId;
}

function openRouteNodeModal({ mode = "add", parentId = null, nodeId = null, kind = "channel" } = {}) {
  state.editingRouteNodeId = mode === "edit" ? nodeId : null;
  const form = document.getElementById("route-node-form");
  const title = document.getElementById("route-node-modal-title");
  const saveBtn = document.getElementById("route-node-save-btn");
  form.reset();
  form.id.value = "";
  form.querySelectorAll('input[name="routeProducts"]').forEach((cb) => {
    cb.checked = false;
  });

  const exclude = [];
  if (mode === "edit" && nodeId) {
    const node = findRouteTreeNode(rtm().root, nodeId);
    if (!node) return;
    exclude.push(nodeId, ...collectRouteDescendantIds(node));
    title.textContent = "Edit route node";
    saveBtn.textContent = "Save changes";
    form.id.value = node.id;
    form.label.value = node.label;
    form.kind.value = node.kind || "channel";
    form.notes.value = node.notes || "";
    const parent = findRouteParentNode(rtm().root, nodeId);
    fillRouteParentSelect(
      document.getElementById("route-node-parent"),
      parent?.id || "rtm-root",
      exclude
    );
    document.getElementById("route-node-parent").disabled = true;
    (node.products || []).forEach((pr) => {
      const cb = form.querySelector(`input[name="routeProducts"][value="${pr}"]`);
      if (cb) cb.checked = true;
    });
  } else {
    title.textContent = "Add route node";
    saveBtn.textContent = "Add node";
    form.kind.value = kind;
    document.getElementById("route-node-parent").disabled = false;
    fillRouteParentSelect(
      document.getElementById("route-node-parent"),
      parentId || state.selectedRouteId || "rtm-root",
      []
    );
  }

  openModal("route-node-modal");
}

function saveRouteNodeFromForm(form) {
  const label = form.label.value.trim();
  if (!label) {
    toast("Name is required");
    return false;
  }
  const kind = form.kind.value;
  const notes = form.notes.value;
  const products = [...form.querySelectorAll('input[name="routeProducts"]:checked')].map(
    (cb) => cb.value
  );
  const editingId = form.id.value;

  if (editingId) {
    const ok = updateRouteNode(editingId, { label, kind, notes, products });
    if (ok) {
      state.selectedRouteId = editingId;
      toast("Route node updated");
    }
    return ok;
  }

  const parentId = form.parentId.value || "rtm-root";
  const node = addRouteNode({ parentId, label, kind, notes, products });
  if (!node) return false;
  state.selectedRouteId = node.id;
  toast(`${kind.charAt(0).toUpperCase() + kind.slice(1)} added`);
  return true;
}

function routeById(id) {
  if (!id) return null;
  return rtm().byId?.[id] || null;
}

function routeLabel(id) {
  const node = routeById(id);
  return node ? node.label : "";
}

function routePathLabel(id) {
  const node = routeById(id);
  return node ? node.pathLabel : "";
}

function projectsForRoute(routeId, opts = {}) {
  if (!routeId) return [];
  const includeDescendants = opts.includeDescendants !== false;
  const ids = new Set([routeId]);
  if (includeDescendants) {
    const queue = [...(routeById(routeId)?.childIds || [])];
    while (queue.length) {
      const id = queue.shift();
      if (ids.has(id)) continue;
      ids.add(id);
      (routeById(id)?.childIds || []).forEach((c) => queue.push(c));
    }
  }
  return filteredProjects().filter((p) => p.routeId && ids.has(p.routeId));
}

function accountsForRoute(routeId, opts = {}) {
  if (!routeId) return [];
  const includeDescendants = opts.includeDescendants !== false;
  const ids = new Set([routeId]);
  if (includeDescendants) {
    const queue = [...(routeById(routeId)?.childIds || [])];
    while (queue.length) {
      const id = queue.shift();
      if (ids.has(id)) continue;
      ids.add(id);
      (routeById(id)?.childIds || []).forEach((c) => queue.push(c));
    }
  }
  return filteredAccounts().filter((a) => a.routeId && ids.has(a.routeId));
}

function getCurrency() {
  const code = state.data.currency || DEFAULT_CURRENCY;
  return CURRENCIES[code] ? code : DEFAULT_CURRENCY;
}

function getCurrencyMeta() {
  return CURRENCIES[getCurrency()];
}

function setCurrency(code) {
  if (!CURRENCIES[code]) return;
  state.data.currency = code;
  saveData();
  syncCurrencyUI();
  render();
  toast(`Currency set to ${code} — ${CURRENCIES[code].label}`);
}

function syncCurrencyUI() {
  const code = getCurrency();
  const select = document.getElementById("currency-select");
  if (select && select.value !== code) select.value = code;
  const valueLabel = document.getElementById("project-value-label");
  if (valueLabel) valueLabel.textContent = `Est. value (${code})`;
}

function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(iso, days) {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function seedData() {
  const a1 = uid();
  const a2 = uid();
  const a3 = uid();
  const a4 = uid();
  const a5 = uid();

  const accounts = [
    {
      id: a1,
      name: "Horizon Home Builders",
      companyType: "Company",
      segment: "Residential Builder",
      marketCategories: ["new-build"],
      tier: "Strategic",
      contact: "Maya Chen",
      email: "maya.chen@horizonbuilders.example",
      owner: "A. Rivera",
      region: "US-West",
      products: ["Powerwall", "Wall Connector"],
      routeId: "rtm-newbuild",
      notes: "National production-builder partnership; new construction attach rate focus.",
      createdAt: todayISO(),
    },
    {
      id: a2,
      name: "Pacific Grid Co-op",
      companyType: "Company",
      segment: "Utility / Grid",
      marketCategories: ["energy-providers"],
      tier: "Strategic",
      contact: "James Okonkwo",
      email: "j.okonkwo@pacificgrid.example",
      owner: "S. Patel",
      region: "US-West",
      products: ["Powerwall", "Tesla Electric", "VPP"],
      routeId: "rtm-grid-ops",
      notes: "VPP and residential storage aggregation pilot expanding to full territory.",
      createdAt: todayISO(),
    },
    {
      id: a3,
      name: "ChargeFleet Logistics",
      companyType: "Company",
      segment: "Fleet / Mobility",
      marketCategories: [],
      tier: "Growth",
      contact: "Elena Rossi",
      email: "e.rossi@chargefleet.example",
      owner: "A. Rivera",
      region: "US-East",
      products: ["Wall Connector", "Tesla Electric", "Motors"],
      routeId: "rtm-b2b",
      notes: "Depot charging + energy rate optimization for regional delivery fleet.",
      createdAt: todayISO(),
    },
    {
      id: a4,
      name: "Summit Multifamily REIT",
      companyType: "Company",
      segment: "Retail / Multifamily",
      marketCategories: ["retailers"],
      tier: "Growth",
      contact: "David Park",
      email: "d.park@summitreit.example",
      owner: "J. Morales",
      region: "US-Central",
      products: ["Wall Connector", "Powerwall"],
      routeId: "rtm-commercial",
      notes: "Portfolio EV readiness + backup power for amenity buildings.",
      createdAt: todayISO(),
    },
    {
      id: a5,
      name: "GreenPath Install Network",
      companyType: "Company",
      segment: "Installer / Channel",
      marketCategories: [],
      tier: "Emerging",
      contact: "Priya Nair",
      email: "priya@greenpath.example",
      owner: "J. Morales",
      region: "US-Southeast",
      products: ["Powerwall", "Wall Connector", "Tesla Electric", "VPP", "Motors", "Full Ecosystem"],
      routeId: "rtm-mcs-large",
      notes: "Preferred installer channel for multi-product residential bundles and full ecosystem offers.",
      createdAt: todayISO(),
    },
    // Stable IDs match data/team-portfolio.json so soft-merge does not duplicate.
    barrattRedrowSeedAccount(),
  ];

  // Start with no sample projects/milestones — add real work via the portal
  const projects = [];
  const milestones = [];

  return {
    accounts,
    projects,
    milestones,
    meetings: [],
    gridSubmissions: [],
    tasks: [],
    currency: DEFAULT_CURRENCY,
    version: 2,
  };
}

/** UK New Build strategic account + active opportunity (team-portfolio seed). */
function barrattRedrowSeedAccount() {
  return {
    id: "f8bb3074-d577-4ef7-a483-abce71e80795",
    name: "Barratt Redrow",
    companyType: "Company",
    segment: "Residential Builder",
    tier: "Strategic",
    marketCategories: ["new-build"],
    region: "National",
    routeId: "rtm-newbuild",
    website: "https://www.barrattredrow.co.uk",
    products: ["Powerwall", "Wall Connector"],
    owner: "",
    accountManager: "",
    notes:
      "UK Housebuilders target list · Tier 1\nSegment: National volume\nCompletions (latest reported): 16,565\nTurnover / revenue: £5,578.3m\nWhy target: National footprint and FHS readiness; show-home + house-type specification at scale; multi-brand outlet network.\nPW priority: High · WC priority: High",
    contacts: [
      {
        id: "hb-barratt-redrow-kc1",
        name: "",
        role: "Group Technical leadership (Barratt Redrow)",
        email: "",
        phone: "",
        linkedInUrl:
          "https://www.linkedin.com/search/results/people/?keywords=Group+Technical+leadership+%28Barratt+Redrow%29+Barratt+Redrow+United+Kingdom&origin=GLOBAL_SEARCH_HEADER",
        primary: true,
        emailHint: "firstname.lastname@barrattredrow.co.uk",
        notes:
          "Confirm current Group Technical / Sustainability leads on LinkedIn after Barratt–Redrow combination.",
      },
    ],
    contact: "",
    email: "",
    phone: "",
    linkedInstallers: [],
    boltSubmissions: [],
    opportunities: [
      {
        id: "d9c2deba-2172-426c-a31d-559e0b449ed3",
        projectName: "Barratt Redrow — New Build Powerwall & Wall Connector",
        productTypes: ["Powerwall", "Wall Connector"],
        productType: "Powerwall",
        priceTier: 3,
        units: 0,
        unitPrice: 4050,
        lines: [
          {
            id: "f98dfc8f-1c10-4d0a-90be-b3b263983588",
            productId: "pw3",
            productType: "pw3",
            units: 0,
            unitPrice: 4050,
            lineValue: 0,
          },
          {
            id: "689a15eb-3033-4910-af7e-0bd6cb24e7af",
            productId: "wall-connector",
            productType: "wall-connector",
            units: 0,
            unitPrice: 305,
            lineValue: 0,
          },
        ],
        potentialValue: 0,
        probability: 40,
        status: "Engage",
        notes:
          "Restored to active pipeline (was reported Lost; prior stage/value not recoverable from storage).\nWhy target: National footprint and FHS readiness; show-home + house-type specification at scale; multi-brand outlet network.",
        projectId: "",
        createdAt: "2026-11-03",
      },
    ],
    createdAt: "2026-11-03",
  };
}

/** Ensure portfolio has a gridSubmissions array (Grid / Bolt form activity by company). */
function ensureGridSubmissions(data = state.data) {
  if (!data) return data;
  if (!Array.isArray(data.gridSubmissions)) data.gridSubmissions = [];
  return data;
}

function normalizeGridSubmission(s) {
  if (!s || typeof s !== "object") return null;
  return {
    id: s.id || uid(),
    accountId: String(s.accountId || "").trim(),
    companyName: String(s.companyName || "").trim(),
    companyType: String(s.companyType || "").trim(),
    formName: String(s.formName || "").trim() || getBoltFormLabel(),
    formUrl: String(s.formUrl || "").trim() || getBoltFormUrl(),
    submittedAt: String(s.submittedAt || "").slice(0, 10) || todayISO(),
    status: s.status || "Opened on Grid",
    subject: String(s.subject || "").trim(),
    meetingType: String(s.meetingType || "").trim(),
    product: String(s.product || "").trim(),
    projectId: String(s.projectId || "").trim(),
    routeId: String(s.routeId || "").trim(),
    reference: String(s.reference || "").trim(),
    notes: String(s.notes || "").trim(),
    summary: String(s.summary || "").trim(),
    attendees: String(s.attendees || "").trim(),
    topics: Array.isArray(s.topics) ? s.topics.map(String).filter(Boolean) : [],
    topicsOther: String(s.topicsOther || "").trim(),
    submittedBy: String(s.submittedBy || "").trim(),
    source: s.source || "bolt", // bolt | meeting | manual
    meetingId: String(s.meetingId || "").trim(),
    gridSubmitted: s.gridSubmitted !== false,
    createdAt: s.createdAt || todayISO(),
    openedAt: s.openedAt || new Date().toISOString(),
  };
}

function gridSubmissionsForAccount(accountId) {
  if (!accountId) return [];
  ensureGridSubmissions();
  return (state.data.gridSubmissions || []).filter((s) => s.accountId === accountId);
}

/** Bolt editor rows: portfolio Grid submissions for this company (fallback to account field). */
function boltRowsForAccount(accountOrId) {
  const a =
    typeof accountOrId === "string" ? accountById(accountOrId) : accountOrId;
  if (!a?.id) return Array.isArray(a?.boltSubmissions) ? a.boltSubmissions : [];
  const fromPortfolio = gridSubmissionsForAccount(a.id).map((s) => ({
    id: s.id,
    formName: s.formName,
    formUrl: s.formUrl,
    submittedAt: s.submittedAt,
    status: s.status === "Opened on Grid" ? "Submitted" : s.status,
    reference: s.reference,
    notes: s.notes || s.subject || "",
    submittedBy: s.submittedBy,
  }));
  if (fromPortfolio.length) return fromPortfolio;
  return Array.isArray(a.boltSubmissions) ? a.boltSubmissions : [];
}

/**
 * Persist a Grid / Bolt form submission on the portfolio and mirror onto the company account.
 * Official submit still happens on grid.tesla.com (SSO); this is the portal record.
 */
function recordGridSubmission(partial) {
  ensureGridSubmissions();
  const rec = normalizeGridSubmission(partial);
  if (!rec) return null;

  if (rec.accountId) {
    const company = accountById(rec.accountId);
    if (company) {
      if (!rec.companyName) rec.companyName = company.name || "";
      if (!rec.companyType) rec.companyType = company.companyType || "Company";
      if (!Array.isArray(company.boltSubmissions)) company.boltSubmissions = [];
      const boltRow = {
        id: rec.id,
        formName: rec.formName,
        formUrl: rec.formUrl,
        submittedAt: rec.submittedAt,
        status: rec.status === "Opened on Grid" ? "Submitted" : rec.status || "Submitted",
        reference: rec.reference,
        notes: rec.notes || rec.subject || "",
        submittedBy: rec.submittedBy,
      };
      const bi = company.boltSubmissions.findIndex((b) => b.id === rec.id);
      if (bi >= 0) company.boltSubmissions[bi] = { ...company.boltSubmissions[bi], ...boltRow };
      else company.boltSubmissions.unshift(boltRow);
    }
  }

  const existing = state.data.gridSubmissions.findIndex((s) => s.id === rec.id);
  if (existing >= 0) state.data.gridSubmissions[existing] = { ...state.data.gridSubmissions[existing], ...rec };
  else state.data.gridSubmissions.unshift(rec);

  saveData();
  return rec;
}

/** Push form bolt rows into portfolio gridSubmissions for this company (on account save; no saveData). */
function syncAccountBoltRowsToGrid(accountId, companyName, companyType, rows) {
  if (!accountId || !Array.isArray(rows)) return;
  ensureGridSubmissions();
  const keepIds = new Set();
  const normalized = rows.map((r) => normalizeBoltSubmission(r)).filter(Boolean);
  for (const n of normalized) {
    keepIds.add(n.id);
    const prev = state.data.gridSubmissions.find((s) => s.id === n.id) || {};
    const rec = normalizeGridSubmission({
      ...prev,
      id: n.id,
      accountId,
      companyName: companyName || prev.companyName || "",
      companyType: companyType || prev.companyType || "",
      formName: n.formName,
      formUrl: n.formUrl,
      submittedAt: n.submittedAt,
      status: n.status || prev.status || "Submitted",
      reference: n.reference,
      notes: n.notes,
      submittedBy: n.submittedBy,
      source: prev.source || "bolt",
      gridSubmitted: true,
    });
    const idx = state.data.gridSubmissions.findIndex((s) => s.id === n.id);
    if (idx >= 0) state.data.gridSubmissions[idx] = { ...state.data.gridSubmissions[idx], ...rec };
    else state.data.gridSubmissions.unshift(rec);
  }
  // Drop portfolio bolt rows for this account that were removed in the editor (keep meeting-sourced)
  state.data.gridSubmissions = state.data.gridSubmissions.filter((s) => {
    if (s.accountId !== accountId) return true;
    if (s.source === "meeting") return true;
    return keepIds.has(s.id);
  });
}

function resolveAccountIdForGridForm() {
  const form = document.getElementById("account-form");
  let id =
    form?.id?.value?.trim() ||
    state.editingAccountId ||
    (state.marketAccountId && state.marketAccountId !== "new" ? state.marketAccountId : "") ||
    "";
  if (id === "new") id = "";
  return id;
}

function normalizeMarketCategories(list) {
  if (!Array.isArray(list)) return [];
  return [...new Set(list.map(String).filter((id) => MARKET_CATEGORY_IDS.includes(id)))];
}

function inferMarketCategoriesFromSegment(segment, routeId) {
  const fromSeg = SEGMENT_TO_MARKET[segment] || [];
  if (fromSeg.length) return [...fromSeg];
  const route = String(routeId || "").toLowerCase();
  if (route.includes("newbuild") || route.includes("new-build")) return ["new-build"];
  if (route.includes("dno") || route.includes("distribution-network")) return ["dnos"];
  if (route.includes("grid") || route.includes("utility") || route.includes("vpp"))
    return ["energy-providers"];
  if (route.includes("motor") || route.includes("fleet") || route.includes("mobility"))
    return ["motors-b2b"];
  if (route.includes("distributor") || route.includes("distribution")) return ["distributors"];
  if (route.includes("commercial") || route.includes("retail")) return ["retailers"];
  if (route.includes("social") || route.includes("housing")) return ["social-housing"];
  if (route.includes("telecom") || route.includes("broadband") || route.includes("mobile"))
    return ["telecoms"];
  return [];
}

/** Prefill empty date inputs with today (YYYY-MM-DD). */
function defaultDateInputsToToday(root, names) {
  if (!root) return;
  const today = todayISO();
  (names || []).forEach((name) => {
    const el = root.elements?.[name] || root.querySelector?.(`[name="${name}"]`);
    if (el && (el.type === "date" || el.getAttribute?.("type") === "date") && !el.value) {
      el.value = today;
    }
  });
}

function accountMarketCategories(account) {
  if (!account) return [];
  const saved = normalizeMarketCategories(account.marketCategories);
  if (saved.length) return saved;
  return inferMarketCategoriesFromSegment(account.segment, account.routeId);
}

function projectMarketCategories(project) {
  if (!project) return [];
  const saved = normalizeMarketCategories(project.marketCategories);
  if (saved.length) return saved;
  const acct = accountById(project.accountId);
  if (acct) return accountMarketCategories(acct);
  return inferMarketCategoriesFromSegment("", project.routeId);
}

function accountInMarketCategory(account, categoryId) {
  return accountMarketCategories(account).includes(categoryId);
}

function projectInMarketCategory(project, categoryId) {
  return projectMarketCategories(project).includes(categoryId);
}

function marketCategoryById(id) {
  return MARKET_CATEGORIES.find((c) => c.id === id) || MARKET_CATEGORIES[0];
}

function marketCategoryBadges(ids) {
  return normalizeMarketCategories(ids)
    .map((id) => {
      const c = marketCategoryById(id);
      return `<span class="market-cat-badge" title="${escapeHtml(c.blurb)}">${escapeHtml(c.label)}</span>`;
    })
    .join("");
}

function readMarketCategoriesFromForm(form) {
  return [...form.querySelectorAll('input[name="marketCategories"]:checked')]
    .map((cb) => cb.value)
    .filter((id) => MARKET_CATEGORY_IDS.includes(id));
}

function setMarketCategoriesOnForm(form, ids) {
  const set = new Set(normalizeMarketCategories(ids));
  form.querySelectorAll('input[name="marketCategories"]').forEach((cb) => {
    cb.checked = set.has(cb.value);
  });
}

function normalizeContact(c, fallback = {}) {
  if (!c || typeof c !== "object") {
    const name = String(fallback.name || "").trim();
    const email = String(fallback.email || "").trim();
    const phone = String(fallback.phone || "").trim();
    const role = String(fallback.role || "").trim();
    const linkedInUrl = String(fallback.linkedInUrl || "").trim();
    if (!name && !email && !phone && !role && !linkedInUrl) return null;
    return {
      id: fallback.id || uid(),
      name,
      role,
      email,
      phone,
      linkedInUrl,
      primary: fallback.primary !== false,
      notes: String(fallback.notes || "").trim(),
      emailHint: String(fallback.emailHint || "").trim(),
      source: String(fallback.source || "").trim(),
    };
  }
  return {
    id: c.id || uid(),
    name: String(c.name || "").trim(),
    role: String(c.role || "").trim(),
    email: String(c.email || "").trim(),
    phone: String(c.phone || "").trim(),
    linkedInUrl: String(c.linkedInUrl || "").trim(),
    primary: !!c.primary,
    notes: String(c.notes || "").trim(),
    emailHint: String(c.emailHint || "").trim(),
    source: String(c.source || "").trim(),
  };
}

/** Ensure contacts[] exists; migrate legacy contact/email/phone. */
function normalizeAccountContacts(a) {
  let contacts = Array.isArray(a.contacts)
    ? a.contacts.map((c) => normalizeContact(c)).filter(Boolean)
    : [];
  if (!contacts.length && (a.contact || a.email || a.phone)) {
    const migrated = normalizeContact(null, {
      name: a.contact,
      email: a.email,
      phone: a.phone,
      primary: true,
    });
    if (migrated) contacts = [migrated];
  }
  if (contacts.length && !contacts.some((c) => c.primary)) contacts[0].primary = true;
  // Only one primary
  let sawPrimary = false;
  contacts = contacts.map((c) => {
    if (c.primary && !sawPrimary) {
      sawPrimary = true;
      return { ...c, primary: true };
    }
    return { ...c, primary: false };
  });
  const primary = contacts.find((c) => c.primary) || contacts[0] || null;
  return {
    contacts,
    contact: primary?.name || a.contact || "",
    email: primary?.email || a.email || "",
    phone: primary?.phone || a.phone || "",
  };
}

function normalizeBoltSubmission(s) {
  if (!s || typeof s !== "object") return null;
  return {
    id: s.id || uid(),
    formName: String(s.formName || "").trim() || getBoltFormLabel(),
    formUrl: String(s.formUrl || "").trim() || getBoltFormUrl(),
    submittedAt: String(s.submittedAt || "").slice(0, 10),
    status: s.status || "Submitted",
    reference: String(s.reference || "").trim(),
    notes: String(s.notes || "").trim(),
    submittedBy: String(s.submittedBy || "").trim(),
  };
}

function normalizeAccountBoltSubmissions(a) {
  const list = Array.isArray(a.boltSubmissions)
    ? a.boltSubmissions.map(normalizeBoltSubmission).filter(Boolean)
    : [];
  return list;
}

function accountPrimaryContact(a) {
  const contacts = Array.isArray(a?.contacts) ? a.contacts : [];
  return contacts.find((c) => c.primary) || contacts[0] || null;
}

function accountContactsSummary(a) {
  const contacts = Array.isArray(a?.contacts) ? a.contacts : [];
  const primary = accountPrimaryContact(a);
  if (!contacts.length && a?.contact) return a.contact;
  if (!primary) return "";
  if (contacts.length <= 1) return primary.name || primary.email || "";
  return `${primary.name || primary.email || "Contact"} +${contacts.length - 1}`;
}

function normalizeAccount(a) {
  if (!a || typeof a !== "object") return a;
  let companyType = a.companyType;
  if (companyType !== "Prospect Company" && companyType !== "Company" && companyType !== "Certified Installer") {
    if (a.segment === "Certified Installer" || a.tier === "Certified") companyType = "Certified Installer";
    else if (a.tier === "Prospect") companyType = "Prospect Company";
    else companyType = "Company";
  }
  let marketCategories = normalizeMarketCategories(a.marketCategories);
  if (!marketCategories.length) {
    marketCategories = inferMarketCategoriesFromSegment(a.segment, a.routeId);
  }
  const contactFields = normalizeAccountContacts(a);
  return {
    ...a,
    companyType,
    marketCategories,
    ...contactFields,
    boltSubmissions: normalizeAccountBoltSubmissions(a),
    opportunities: normalizeAccountOpportunities(a),
    installerCode: a.installerCode || a.accountMasterId || "",
    accountMasterId: a.accountMasterId || a.installerCode || "",
    accountManager: a.accountManager || "",
    certificationStatus: a.certificationStatus || "",
    sourceKey: a.sourceKey || "",
    dateAdded: a.dateAdded || "",
    yearAdded: a.yearAdded || "",
    quarterAdded: a.quarterAdded || "",
    weekAdded: a.weekAdded || "",
    registeredPostcode: a.registeredPostcode || a.postcode || "",
    postcode: a.postcode || a.registeredPostcode || "",
    trainingNotes: a.trainingNotes || a.trainingDateLucifer || "",
    trainingDateLucifer: a.trainingDateLucifer || a.trainingNotes || "",
    premiumInstaller: a.premiumInstaller || "",
    coverage: a.coverage || "",
    coverageScope: a.coverageScope || "",
    financeOffer: a.financeOffer || "",
    financePartner: a.financePartner || "",
    website: a.website || "",
    masterListSource: a.masterListSource || "",
    installerCertification: a.installerCertification || "",
    mcsInstallerId: a.mcsInstallerId || "",
    mcsCertNumber: a.mcsCertNumber || "",
    matchType: a.matchType || "",
    matchProbability: a.matchProbability ?? "",
    productMonthlyUnits:
      a.productMonthlyUnits && typeof a.productMonthlyUnits === "object"
        ? a.productMonthlyUnits
        : {},
    volume2023: a.volume2023 ?? "",
    volume2024: a.volume2024 ?? "",
    volume2025: a.volume2025 ?? "",
    volume: a.volume ?? "",
    volumeUnit: a.volumeUnit || "installs/year",
    linkedInstallers: normalizeLinkedInstallers(a.linkedInstallers),
  };
}

/** Relationship types for account ↔ certified installer links. */
const LINKED_INSTALLER_RELATIONSHIPS = [
  { id: "employs", label: "Employs / in-house" },
  { id: "partnership", label: "Partnership / channel partner" },
  { id: "preferred-network", label: "Preferred installer network" },
  { id: "other", label: "Other" },
];

function linkedInstallerRelationshipLabel(id) {
  const hit = LINKED_INSTALLER_RELATIONSHIPS.find((r) => r.id === id);
  return hit ? hit.label : id || "—";
}

function emptyLinkedInstallerRow(overrides = {}) {
  return {
    id: overrides.id || uid(),
    installerAccountId: overrides.installerAccountId || "",
    installerCode: overrides.installerCode || "",
    name: overrides.name || "",
    relationship: overrides.relationship || "partnership",
    notes: overrides.notes || "",
  };
}

function normalizeLinkedInstaller(row) {
  if (!row || typeof row !== "object") return null;
  const installerAccountId = String(row.installerAccountId || row.accountId || "").trim();
  const installerCode = String(row.installerCode || row.accountMasterId || "").trim();
  const name = String(row.name || "").trim();
  if (!installerAccountId && !installerCode && !name) return null;
  let relationship = String(row.relationship || "partnership").trim() || "partnership";
  if (!LINKED_INSTALLER_RELATIONSHIPS.some((r) => r.id === relationship)) {
    relationship = "other";
  }
  return {
    id: row.id || uid(),
    installerAccountId,
    installerCode,
    name,
    relationship,
    notes: String(row.notes || "").trim(),
  };
}

function normalizeLinkedInstallers(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of list) {
    const row = normalizeLinkedInstaller(raw);
    if (!row) continue;
    const key = row.installerAccountId || row.installerCode || row.name.toLowerCase();
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    out.push(row);
  }
  return out;
}

/** Resolve display name / codes from the live CI account when available. */
function resolveLinkedInstaller(row) {
  const base = normalizeLinkedInstaller(row) || emptyLinkedInstallerRow(row || {});
  const byId = base.installerAccountId ? accountById(base.installerAccountId) : null;
  const byCode =
    !byId && base.installerCode
      ? (state.data.accounts || []).find(
          (a) =>
            isCertifiedInstaller(a) &&
            String(a.accountMasterId || a.installerCode || "").trim() === base.installerCode
        )
      : null;
  const ci = byId && isCertifiedInstaller(byId) ? byId : byCode;
  if (!ci) return base;
  return {
    ...base,
    installerAccountId: ci.id,
    installerCode: ci.accountMasterId || ci.installerCode || base.installerCode,
    name: ci.name || base.name,
  };
}

function accountLinkedInstallers(a) {
  return normalizeLinkedInstallers(a?.linkedInstallers).map(resolveLinkedInstaller);
}

function linkedInstallersSummary(a) {
  const list = accountLinkedInstallers(a);
  if (!list.length) return "";
  if (list.length === 1) {
    const r = list[0];
    return `${r.name || "Installer"} (${linkedInstallerRelationshipLabel(r.relationship)})`;
  }
  return `${list.length} certified installers`;
}

/**
 * Inbound CRM links, indexed once per data generation.
 * Scanning every account per installer made search and list render O(n²).
 */
let installerInboundLinkIndexCache = null;

function invalidateInstallerInboundLinkIndex() {
  installerInboundLinkIndexCache = null;
}

function installerInboundLinkIndex() {
  if (installerInboundLinkIndexCache) return installerInboundLinkIndexCache;
  const byId = new Map();
  const byCode = new Map();
  const add = (map, key, account) => {
    if (!key) return;
    const k = String(key);
    let bucket = map.get(k);
    if (!bucket) {
      bucket = [];
      map.set(k, bucket);
    }
    bucket.push(account);
  };
  for (const a of state.data.accounts || []) {
    if (!a || isInstallerPortalAccount(a)) continue;
    if (!Array.isArray(a.linkedInstallers) || !a.linkedInstallers.length) continue;
    for (const l of accountLinkedInstallers(a)) {
      if (l.installerAccountId) add(byId, l.installerAccountId, a);
      const code = String(l.installerCode || "").trim();
      if (code) add(byCode, code, a);
    }
  }
  installerInboundLinkIndexCache = { byId, byCode };
  return installerInboundLinkIndexCache;
}

/** Market / company accounts that link to this certified installer. */
function accountsLinkingToInstaller(installer) {
  if (!installer?.id) return [];
  const idx = installerInboundLinkIndex();
  const code = String(installer.accountMasterId || installer.installerCode || "").trim();
  const seen = new Set();
  const out = [];
  const push = (list) => {
    for (const a of list || []) {
      if (!a?.id || seen.has(a.id)) continue;
      seen.add(a.id);
      out.push(a);
    }
  };
  push(idx.byId.get(installer.id));
  if (code) push(idx.byCode.get(code));
  return out;
}

function linkedFromAccountsSummary(installer) {
  const list = accountsLinkingToInstaller(installer);
  if (!list.length) return "";
  if (list.length === 1) return list[0].name || "1 account";
  return `${list.length} accounts`;
}

/** Format installer annual volume for display (blank → empty string). */
function formatInstallerVolume(val) {
  if (val == null || val === "") return "";
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
  return n.toLocaleString("en-GB");
}

/** Numeric volume for ranking (missing → 0). */
function installerVolumeNum(val) {
  if (val == null || val === "") return 0;
  const n = Number(val);
  return Number.isFinite(n) ? n : 0;
}

function installerVolumeCombined(a) {
  return (
    installerVolumeNum(a?.volume2023) +
    installerVolumeNum(a?.volume2024) +
    installerVolumeNum(a?.volume2025)
  );
}

let pwFleetIndexCache = null;

function fleetNameKey(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\b(ltd|limited|plc|llc|inc|co|company)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pwFleetBundle() {
  return (typeof window !== "undefined" && window.GPP_PW_FLEET) || null;
}

function ensurePwFleetIndex() {
  const bundle = pwFleetBundle();
  if (pwFleetIndexCache && pwFleetIndexCache.bundle === bundle) return pwFleetIndexCache;
  const byId = new Map();
  const byName = new Map();
  const list = bundle && Array.isArray(bundle.installers) ? bundle.installers : [];
  for (const rec of list) {
    if (!rec) continue;
    const id = String(rec.id || "").trim().toLowerCase();
    if (id) byId.set(id, rec);
    const keys = new Set(Array.isArray(rec.keys) ? rec.keys : []);
    const nk = fleetNameKey(rec.name);
    if (nk) keys.add(nk);
    keys.forEach((key) => {
      if (!key) return;
      if (!byName.has(key)) byName.set(key, []);
      const arr = byName.get(key);
      if (!arr.includes(rec)) arr.push(rec);
    });
  }
  pwFleetIndexCache = { bundle, byId, byName };
  return pwFleetIndexCache;
}

function fleetInstallYears() {
  const years = pwFleetBundle()?.years;
  if (!Array.isArray(years)) return [];
  return years.map(Number).filter((year) => Number.isFinite(year)).sort((a, b) => a - b);
}

/** Fleet row for a certified installer. Account Master ID, else one company-name match. */
function installerFleetRecord(a) {
  if (!a || isMcsInstallerProspect(a)) return null;
  const idx = ensurePwFleetIndex();
  const id = String(a.accountMasterId || a.installerCode || "").trim().toLowerCase();
  if (id && idx.byId.has(id)) return idx.byId.get(id);
  const hits = idx.byName.get(fleetNameKey(a.name)) || [];
  return hits.length === 1 ? hits[0] : null;
}

function fleetYearPairs(rec) {
  const flat = rec && Array.isArray(rec.y) ? rec.y : [];
  const rows = [];
  for (let i = 0; i + 2 < flat.length; i += 3) {
    const year = Number(flat[i]);
    const pw3 = Number(flat[i + 1]) || 0;
    const dcx = Number(flat[i + 2]) || 0;
    if (!Number.isFinite(year)) continue;
    rows.push({ year, pw3_count: pw3, pw3_dcx_count: dcx, total: pw3 + dcx });
  }
  return rows;
}

/** pw3_count, pw3_dcx_count, and total for the installed-year filter. */
function installerFleetSlice(a, choice) {
  const rec = installerFleetRecord(a);
  const yearChoice = choice || installerVolumeYearChoice();
  const rows = rec ? fleetYearPairs(rec) : [];
  const selected = yearChoice && yearChoice.kind === "fleet" ? Number(yearChoice.year) : null;
  const visible =
    selected == null ? rows : rows.filter((row) => row.year === selected);
  const summed = visible.reduce(
    (acc, row) => {
      acc.pw3_count += row.pw3_count;
      acc.pw3_dcx_count += row.pw3_dcx_count;
      acc.total += row.total;
      return acc;
    },
    { pw3_count: 0, pw3_dcx_count: 0, total: 0 }
  );
  return {
    matched: !!rec,
    year: selected,
    pw3_count: summed.pw3_count,
    pw3_dcx_count: summed.pw3_dcx_count,
    total: summed.total,
    allYears: rows,
  };
}

function fleetMatchSummary() {
  const list = typeof certifiedInstallers === "function" ? certifiedInstallers() : [];
  let matched = 0;
  for (const account of list) {
    if (installerFleetRecord(account)) matched += 1;
  }
  return {
    matched,
    certified: list.length,
    installers: Number(pwFleetBundle()?.meta?.installerCount) || 0,
  };
}

/** Fleet installed total for the selected year. Not Insights sites. */
function installerInsightsVolumeNum(a) {
  return installerFleetSlice(a).total;
}

/** Rank score: reported year, 2023–2025 combined, 2026 delivered, or fleet installed total. */
function installerRankScore(a, mode) {
  if (mode === "fleet" || mode === "installed" || mode === "insights-year") {
    return installerFleetSlice(a, installerVolumeYearChoice()).total;
  }
  if (mode === "2023") return installerVolumeNum(a?.volume2023);
  if (mode === "2024") return installerVolumeNum(a?.volume2024);
  if (mode === "2025") return installerVolumeNum(a?.volume2025);
  if (mode === "2026") return installerVolumeNum(installerDelivered2026(a));
  return installerVolumeCombined(a);
}

/** Installed basis ranks the fleet year filter. Reported basis keeps its own rank chips. */
function installerTopEffectiveMode() {
  const basis = state.installerTopBasis === "installed" ? "installed" : "reported";
  if (basis === "installed") return "fleet";
  return state.installerTopRankMode || "combined";
}

/** Insights site metrics for a CI (by Account Master ID). Null if not imported. */
function installerInsightsEntry(a) {
  return inst()?.getInstallerInsights?.(a) || null;
}

function installerInsightsSites(a) {
  return installerInsightsEntry(a)?.insightsSites || null;
}

function formatInsightsKw(val) {
  if (val == null || val === "") return "";
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
  const rounded = Math.round(n * 100) / 100;
  return `${rounded.toLocaleString("en-GB")} kW`;
}

function formatInsightsNum(val) {
  if (val == null || val === "") return "";
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
  return n.toLocaleString("en-GB", { maximumFractionDigits: 2 });
}

/** True when a master-list volume was reported (including 0). Blank means no figure. */
function installerReportedPresent(val) {
  return !(val == null || val === "");
}

let insightsYearCache = null;
let insightsYearCacheBundle = null;

/** Years that actually have Insights sites. Empty when byYear is blank — do not invent any. */
function insightsInstallYears() {
  const bundle = typeof window !== "undefined" ? window.GPP_CI_INSIGHTS : null;
  if (!bundle) return [];
  if (insightsYearCacheBundle === bundle && Array.isArray(insightsYearCache)) return insightsYearCache;
  const years = new Set();
  const byId = bundle.byMasterId && typeof bundle.byMasterId === "object" ? bundle.byMasterId : {};
  for (const rec of Object.values(byId)) {
    const rows = rec?.insightsSites?.byYear;
    if (!Array.isArray(rows)) continue;
    for (const row of rows) {
      const year = Number(row?.year);
      if (!Number.isFinite(year)) continue;
      if (Number(row?.sites) > 0 || Number(row?.batteries) > 0 || Number(row?.inverterKw) > 0) {
        years.add(year);
      }
    }
  }
  insightsYearCache = [...years].sort((a, b) => a - b);
  insightsYearCacheBundle = bundle;
  return insightsYearCache;
}

/** Reported-volume years on the CI master list. Not installed, not delivered. */
function reportedVolumeYears() {
  const byYear = typeof window !== "undefined" ? window.GPP_CI_REPORTED_QUARTERS?.byYear : null;
  const years = [];
  if (byYear && typeof byYear === "object") {
    for (const key of Object.keys(byYear)) {
      const year = Number(key);
      const row = byYear[key];
      if (!Number.isFinite(year) || !row) continue;
      if (row.total == null && row.direct == null && row.distribution == null) continue;
      years.push(year);
    }
  }
  return years.sort((a, b) => a - b);
}

/** 2026 delivered file year, or null when that bundle is not loaded. */
function deliveredVolumeYear() {
  const bundle = delivered2026Bundle();
  if (!bundle) return null;
  const year = Number(bundle.year);
  return Number.isFinite(year) ? year : 2026;
}

/** Installed-year chips: All, then each year in the fleet file. Latest year sits next to All. */
function installerVolumeYearChoices() {
  const choices = [{ id: "all", label: "All", kind: "all" }];
  const years = fleetInstallYears().slice().reverse();
  for (const year of years) {
    choices.push({ id: String(year), label: String(year), kind: "fleet", year });
  }
  return choices;
}

function installerVolumeYearChoice() {
  const choices = installerVolumeYearChoices();
  const id = state.installerVolumeYear || "all";
  return choices.find((c) => c.id === id) || choices[0];
}

function installerVolumeYearId() {
  return installerVolumeYearChoice().id;
}

/** Non-certified list has no year control, so it keeps every series. */
function installerListVolumeChoice() {
  const section = state.installerCertSection || "certified";
  const sub = state.installerSubTab || "list";
  if (section !== "certified" && sub !== "top") return { id: "all", label: "All years", kind: "all" };
  return installerVolumeYearChoice();
}

function installerVolumeYearNote() {
  const choice = installerVolumeYearChoice();
  const scope = choice.kind === "fleet" ? String(choice.year) : "all years";
  return `Installed ${scope}: pw3_count and pw3_dcx_count. total is those two added.`;
}

function installerVolumeYearChipsHtml() {
  const active = installerVolumeYearId();
  return installerVolumeYearChoices()
    .map((c) => {
      const on = c.id === active;
      return `<button type="button" class="chip-btn${on ? " active" : ""}" data-installer-volume-year="${escapeHtml(
        c.id
      )}" aria-pressed="${on ? "true" : "false"}">${escapeHtml(c.label)}</button>`;
    })
    .join("");
}

function installerVolumeYearFilterHtml() {
  return `<div class="installer-year-filter">
    <div class="filter-group" role="group" aria-label="Installed year">
      <span class="muted small top-rank-label">Installed year</span>
      ${installerVolumeYearChipsHtml()}
    </div>
    <p class="muted small installer-year-note" id="installer-volume-year-note">${escapeHtml(
      installerVolumeYearNote()
    )}</p>
  </div>`;
}

/**
 * Insights figure for the year control.
 * With no byYear rows the total is kept on every year — never zeroed.
 */
function installerInsightsDisplay(a, choice) {
  const sites = a && !isMcsInstallerProspect(a) ? installerInsightsSites(a) : null;
  const totals = sites?.totals || null;
  const known = !!(totals && installerReportedPresent(totals.sites));
  const total = known && Number.isFinite(Number(totals.sites)) ? Number(totals.sites) : null;
  const byYear = (Array.isArray(sites?.byYear) ? sites.byYear : []).filter(
    (y) => Number(y?.sites) > 0 || Number(y?.batteries) > 0 || Number(y?.inverterKw) > 0
  );
  const split = byYear.length > 0;
  if (choice?.kind === "insights" && split) {
    const row = byYear.find((y) => Number(y.year) === Number(choice.year));
    const n = row ? Number(row.sites) : 0;
    const value = Number.isFinite(n) ? n : 0;
    return {
      known: true,
      n: value,
      text: formatInsightsNum(value) || "0",
      split: true,
      filtered: true,
      sub: String(choice.year),
      title: `Insights installations · ${choice.year} · Tesla Insights UK.`,
      byYear: row ? [row] : [],
    };
  }
  return {
    known,
    n: total,
    text: known && total != null ? formatInsightsNum(total) || "0" : "",
    split,
    filtered: false,
    sub: "all years",
    title: split
      ? "Insights installations · Tesla Insights UK. All-years total. Not reported volume."
      : "Insights installations · Tesla Insights UK site total. Not split by year. Not reported volume.",
    byYear: !choice || choice.kind === "all" ? byYear : [],
  };
}

/** Reported-volume and delivered columns the year control is allowed to show. */
function installerYearlyVolumeColumns(a, snap, choice) {
  const yearChoice = choice || { id: "all", kind: "all" };
  const showYear = (kind, year) => {
    if (yearChoice.kind === "all") return true;
    if (yearChoice.kind === kind && Number(yearChoice.year) === Number(year)) return true;
    if (yearChoice.kind === "insights" && Number(yearChoice.year) === Number(year)) return true;
    return false;
  };
  const cols = [];
  for (const year of reportedVolumeYears()) {
    if (!showYear("reported", year)) continue;
    const raw = a?.[`volume${year}`];
    const text = installerReportedPresent(raw) ? formatInstallerVolume(raw) : "";
    cols.push({
      key: String(year),
      header: `${year} reported`,
      headerNote: "",
      label: String(year),
      sub: "reported",
      text,
      numeric: installerVolumeNum(raw),
      title: `Reported volume · ${year} · UK CI master list. Not installed.`,
      kind: "reported",
      line: `${year} reported ${text || "—"}`,
    });
  }
  const deliveredYear = deliveredVolumeYear();
  if (deliveredYear != null && showYear("delivered", deliveredYear)) {
    const raw = installerDelivered2026(a);
    const text = installerReportedPresent(raw) ? formatInstallerVolume(raw) : "";
    cols.push({
      key: String(deliveredYear),
      header: `${deliveredYear} delivered`,
      headerNote: "",
      label: String(deliveredYear),
      sub: "delivered",
      text,
      numeric: installerVolumeNum(raw),
      title: `${deliveredYear} delivered units · Order to Forecast · Q1–Q4 to date. Not Insights installations.`,
      kind: "delivered",
      cls: "ci-vol-2026",
      line: `${deliveredYear} delivered ${text || "—"}`,
    });
  }
  return cols;
}

function installerVolumeColumnSpec(choice) {
  const yearChoice = choice || installerVolumeYearChoice();
  const scope = yearChoice.kind === "fleet" ? String(yearChoice.year) : "all years";
  const titleFor = (key) =>
    key === "total"
      ? `total = pw3_count + pw3_dcx_count · ${scope}. Not a column in the fleet file.`
      : `${key} · ${scope} · UK/IE PW sites.`;
  return ["pw3_count", "pw3_dcx_count", "total"].map((key) => ({
    key,
    header: key,
    headerNote: scope,
    title: titleFor(key),
    kind: "fleet",
  }));
}

function installerVolumeDetailHeaders(choice) {
  return installerVolumeColumnSpec(choice)
    .map(
      (col) =>
        `<th class="num" title="${escapeHtml(col.title)}">${escapeHtml(col.header)}${
          col.headerNote ? `<div class="muted small">${escapeHtml(col.headerNote)}</div>` : ""
        }</th>`
    )
    .join("");
}

function installerVolumeDetailCells(a, choice) {
  const slice = installerFleetSlice(a, choice);
  return installerVolumeColumnSpec(choice)
    .map((col) => {
      const text = slice.matched ? formatInstallerVolume(slice[col.key]) || "0" : "—";
      return `<td class="num" title="${escapeHtml(col.title)}">${escapeHtml(text)}</td>`;
    })
    .join("");
}

/**
 * Per-CI sales + Insights snapshot.
 * Insights installations (Tesla Insights) and reported volume (CI master list) stay separate.
 * Battery / inverter / by-year are omitted unless the import actually has them.
 */
function installerSalesSnapshot(a) {
  const sites = a && !isMcsInstallerProspect(a) ? installerInsightsSites(a) : null;
  const totals = sites?.totals || null;
  const insightsKnown = !!(totals && installerReportedPresent(totals.sites));
  const insightsN = insightsKnown ? Number(totals.sites) : null;
  const yearRaw = [a?.volume2023, a?.volume2024, a?.volume2025];
  const yearsPresent = yearRaw.filter(installerReportedPresent);
  const v26raw = installerDelivered2026(a);
  const batteries = totals && Number(totals.batteries) > 0 ? Number(totals.batteries) : null;
  const inverterKw = totals && Number(totals.inverterKw) > 0 ? Number(totals.inverterKw) : null;
  const byYear = (Array.isArray(sites?.byYear) ? sites.byYear : []).filter(
    (y) => Number(y?.sites) > 0 || Number(y?.batteries) > 0 || Number(y?.inverterKw) > 0
  );
  let avgBatt = null;
  if (batteries != null && insightsN) {
    const fromFile = sites.avgBatteriesPerSite;
    avgBatt =
      fromFile != null && Number(fromFile) > 0
        ? Number(fromFile)
        : Math.round((batteries / insightsN) * 100) / 100;
  }
  const text = (val) => (installerReportedPresent(val) ? formatInstallerVolume(val) : "");
  return {
    insightsKnown,
    insightsN: Number.isFinite(insightsN) ? insightsN : null,
    insightsText:
      insightsKnown && Number.isFinite(insightsN) ? formatInsightsNum(insightsN) || "0" : "",
    v23: text(a?.volume2023),
    v24: text(a?.volume2024),
    v25: text(a?.volume2025),
    v26: text(v26raw),
    combined: yearsPresent.length ? formatInstallerVolume(installerVolumeCombined(a)) || "0" : "",
    hasReported: yearsPresent.length > 0,
    batteries,
    inverterKw,
    avgBatt,
    byYear,
    updatedAt: sites?.updatedAt || "",
  };
}

/** One-line fleet installed counts for list rows. */
function installerSalesLineText(a, choice) {
  if (!a || isMcsInstallerProspect(a)) return "";
  const slice = installerFleetSlice(a, choice || installerVolumeYearChoice());
  if (!slice.matched) return "";
  const scope = slice.year ? String(slice.year) : "all years";
  const fmt = (n) => formatInstallerVolume(n) || "0";
  return `pw3_count ${fmt(slice.pw3_count)} · pw3_dcx_count ${fmt(slice.pw3_dcx_count)} · total ${fmt(slice.total)} (${scope})`;
}

function installerSalesCell(label, value, { title = "", cls = "", sub = "" } = {}) {
  const shown = value != null && value !== "" ? value : "—";
  return `<div class="ci-vol-cell${cls ? ` ${cls}` : ""}" title="${escapeHtml(title)}"><span class="ci-vol-y">${escapeHtml(
    label
  )}</span><span class="ci-vol-n">${escapeHtml(shown)}</span>${
    sub ? `<span class="ci-insights-sub muted">${escapeHtml(sub)}</span>` : ""
  }</div>`;
}

/**
 * Fleet installed counts for a certified installer.
 * mode: "card" | "detail" | "popup"
 * Columns are the CSV names pw3_count and pw3_dcx_count. total is their sum.
 */
function installerSalesInsightsHtml(a, { mode = "card", productsHtml = "", choice = null } = {}) {
  if (!a || isMcsInstallerProspect(a)) return "";
  const yearChoice = choice || (mode === "detail" ? installerVolumeYearChoice() : installerListVolumeChoice());
  const slice = installerFleetSlice(a, yearChoice);
  if (!slice.matched && mode !== "detail") return "";

  const scope = yearChoice.kind === "fleet" ? String(yearChoice.year) : "all years";
  const shown = (n) => (slice.matched ? formatInstallerVolume(n) || "0" : "");
  const cells = [
    installerSalesCell("pw3_count", shown(slice.pw3_count), {
      title: `pw3_count · ${scope}`,
      sub: scope,
    }),
    installerSalesCell("pw3_dcx_count", shown(slice.pw3_dcx_count), {
      title: `pw3_dcx_count · ${scope}`,
      sub: scope,
    }),
    installerSalesCell("total", shown(slice.total), {
      title: `total = pw3_count + pw3_dcx_count · ${scope}`,
      cls: "ci-vol-total",
      sub: scope,
    }),
  ].join("");

  const yearRows =
    mode === "card" && yearChoice.kind === "fleet"
      ? []
      : slice.allYears.filter((row) => row.total > 0);
  const yearCells = yearRows
    .map((row) => {
      const on = yearChoice.kind === "fleet" && Number(yearChoice.year) === row.year;
      return `<div class="ci-vol-cell ci-fleet-year${on ? " is-on" : ""}" title="pw3_count ${formatInstallerVolume(row.pw3_count) || "0"} · pw3_dcx_count ${formatInstallerVolume(row.pw3_dcx_count) || "0"}">
        <span class="ci-vol-y">${escapeHtml(String(row.year))}</span>
        <span class="ci-vol-n">${escapeHtml(formatInstallerVolume(row.total) || "0")}</span>
        <span class="ci-insights-sub muted">${escapeHtml(`${formatInstallerVolume(row.pw3_count) || "0"} + ${formatInstallerVolume(row.pw3_dcx_count) || "0"}`)}</span>
      </div>`;
    })
    .join("");
  const yearBlock = yearCells
    ? `<div class="ci-insights-by-year" aria-label="Installed by year">
        <div class="ci-insights-label muted">By year · total (pw3_count + pw3_dcx_count)</div>
        <div class="ci-vol-grid ci-insights-year-grid">${yearCells}</div>
      </div>`
    : "";

  const products = productsHtml
    ? `<div class="ci-sales-products"><div class="ci-insights-label muted">Products</div><div class="ci-sales-product-list">${productsHtml}</div></div>`
    : "";
  const yearFilter =
    mode === "detail"
      ? `<div class="installer-year-filter ci-sales-year-filter">
          <div class="filter-group" role="group" aria-label="Installed year">${installerVolumeYearChipsHtml()}</div>
        </div>`
      : "";
  const emptyNote = slice.matched ? "" : " No fleet row matched this installer.";

  return `
    <section class="ci-profile-section ci-sales-insights ci-fleet-installed">
      <h4 class="ci-profile-h">Installed</h4>
      ${yearFilter}
      <div class="ci-vol-grid ci-sales-grid ci-fleet-grid${yearChoice.kind === "all" ? "" : " is-filtered"}" aria-label="Fleet installed">
        ${cells}
      </div>
      ${yearBlock}
      ${products}
      <div class="muted small ci-insights-meta">${escapeHtml(`pw3_count and pw3_dcx_count · ${scope}. total is those two added.${emptyNote}`)}</div>
    </section>`;
}

/** Insights number plus any real extra metrics, for the details table. */
function installerInsightsTableCell(a, choice) {
  const snap = installerSalesSnapshot(a);
  const insights = installerInsightsDisplay(a, choice || installerVolumeYearChoice());
  const extra = [];
  if (!insights.filtered && snap.batteries != null) extra.push(`${formatInsightsNum(snap.batteries)} batt`);
  if (!insights.filtered && snap.inverterKw != null) extra.push(formatInsightsKw(snap.inverterKw));
  if (insights.byYear.length) {
    extra.push(insights.byYear.map((y) => `${y.year}:${formatInsightsNum(y.sites)}`).join(" "));
  }
  const scope = insights.filtered ? String((choice || installerVolumeYearChoice()).year) : "all years";
  return {
    html: `${escapeHtml(insights.text || "—")} <span class="muted small">${escapeHtml(scope)}</span>${
      extra.length ? `<div class="muted small">${escapeHtml(extra.join(" · "))}</div>` : ""
    }`,
    present: insights.n > 0,
  };
}

/** Primary contact email for an installer account (legacy email or contacts[]). */
function installerPrimaryEmail(a) {
  if (a?.email && String(a.email).trim()) return String(a.email).trim();
  const c = accountPrimaryContact(a);
  return (c?.email && String(c.email).trim()) || "";
}

/** Primary phone for an installer account. */
function installerPrimaryPhone(a) {
  if (a?.phone && String(a.phone).trim()) return String(a.phone).trim();
  const c = accountPrimaryContact(a);
  return (c?.phone && String(c.phone).trim()) || "";
}

function installerWebsiteUrl(a) {
  const w = String(a?.website || "").trim();
  if (!w) return "";
  if (/^https?:\/\//i.test(w)) return w;
  return `https://${w}`;
}

function installerWebsiteLabel(a) {
  return String(a?.website || "").trim().replace(/^https?:\/\//i, "");
}

function installerTrainingText(a) {
  return String(a?.trainingNotes || a?.trainingDateLucifer || "").trim();
}

function installerAddedLabel(a) {
  const bits = [a?.yearAdded, a?.quarterAdded, a?.weekAdded ? `W${a.weekAdded}` : ""]
    .filter(Boolean)
    .join(" · ");
  if (bits && a?.dateAdded) return `${bits} · ${a.dateAdded}`;
  return bits || a?.dateAdded || "";
}

/**
 * CRM + master-list activity snapshot for a certified installer / MCS prospect.
 * Only counts real linked records — never invents metrics.
 */
function installerActivitySnapshot(a, opts = {}) {
  const id = a?.id || "";
  const tasks = id ? openTasks(id) : [];
  const meetings = id ? meetingsForAccount(id) : [];
  const projects = (state.data.projects || []).filter(
    (p) => p.accountId === id && productEnabled(p.product)
  );
  const openProjects = projects.filter((p) => !["Won", "Lost"].includes(p.stage));
  const opps = normalizeAccountOpportunities(a);
  const openOpps = opps.filter(isOpportunityActive);
  const openOppValue = openOpps.reduce((s, o) => s + Number(o.potentialValue || 0), 0);
  const linkedFrom = opts.links === false ? [] : accountsLinkingToInstaller(a);
  const grid =
    (id ? gridSubmissionsForAccount(id).length : 0) || (a?.boltSubmissions || []).length || 0;
  return {
    tasks,
    meetings,
    recentMeetings: meetings.slice(0, 3),
    projects,
    openProjects,
    opps,
    openOpps,
    openOppValue,
    linkedFrom,
    grid,
  };
}

function installerDlRow(label, valueHtml) {
  if (valueHtml == null || valueHtml === "") return "";
  return `<div class="ci-dl-row"><dt>${escapeHtml(label)}</dt><dd>${valueHtml}</dd></div>`;
}

function installerProductsHtml(a, { compact = false } = {}) {
  const products = (a?.products || []).filter((pr) => productEnabled(pr));
  if (!products.length) return "";
  const units = a?.productMonthlyUnits && typeof a.productMonthlyUnits === "object" ? a.productMonthlyUnits : {};
  if (compact) {
    return products
      .map((pr) => {
        const u = units[pr];
        const hasU = u != null && u !== "";
        return hasU ? `${escapeHtml(pr)} ${escapeHtml(String(u))}/mo` : escapeHtml(pr);
      })
      .join(" · ");
  }
  return products
    .map((pr) => {
      const u = units[pr];
      const hasU = u != null && u !== "";
      return `${productBadge(pr)}${
        hasU ? `<span class="ci-product-units muted">${escapeHtml(String(u))}/mo</span>` : ""
      }`;
    })
    .join(" ");
}

function delivered2026Bundle() {
  return (typeof window !== "undefined" && window.GPP_CI_DELIVERED_2026) || null;
}

/** 2026 delivered record (Q1–Q4 to date), matched by Account Master ID then name. */
function installerDelivered2026Entry(a) {
  const bundle = delivered2026Bundle();
  if (!bundle || !a) return null;
  const id = String(a.accountMasterId || a.installerCode || "")
    .trim()
    .toLowerCase();
  if (id && bundle.byMasterId && bundle.byMasterId[id]) return bundle.byMasterId[id];
  const nk = typeof pacingNameKey === "function" ? pacingNameKey(a.name) : "";
  if (nk && bundle.byNameKey && bundle.byNameKey[nk]) return bundle.byNameKey[nk];
  return null;
}

/** Total 2026 delivered units (Q1+Q2+Q3+Q4 to date). Blank if unmatched. */
function installerDelivered2026(a) {
  const rec = installerDelivered2026Entry(a);
  if (!rec || rec.delivered == null || rec.delivered === "") return "";
  const n = Number(rec.delivered);
  return Number.isFinite(n) ? n : "";
}

function installerDelivered2026BreakdownHtml(a) {
  const rec = installerDelivered2026Entry(a);
  if (!rec) return "";
  const cell = (label, n, title) =>
    `<div class="ci-vol-cell" title="${escapeHtml(title)}"><span class="ci-vol-y">${escapeHtml(
      label
    )}</span><span class="ci-vol-n">${escapeHtml(formatInstallerVolume(n) || "0")}</span></div>`;
  const updated = delivered2026Bundle()?.updatedAt
    ? formatDate(String(delivered2026Bundle().updatedAt).slice(0, 10))
    : "";
  return `<div class="ci-delivered-2026" aria-label="2026 delivered by quarter">
    <div class="ci-insights-label muted">2026 delivered by quarter</div>
    <div class="ci-vol-grid ci-delivered-q">
      ${cell("Q1", rec.q1, "2026 Q1 delivered")}
      ${cell("Q2", rec.q2, "2026 Q2 delivered")}
      ${cell("Q3", rec.q3, "2026 Q3 delivered")}
      ${cell("Q4", rec.q4, "2026 Q4 delivered to date")}
      <div class="ci-vol-cell ci-vol-total" title="Q1+Q2+Q3+Q4 to date">
        <span class="ci-vol-y">Total</span>
        <span class="ci-vol-n">${escapeHtml(formatInstallerVolume(rec.delivered) || "0")}</span>
      </div>
    </div>
    <div class="muted small ci-insights-meta">Order to Forecast deliveries${
      updated ? ` · updated ${escapeHtml(updated)}` : ""
    } · Q4 to date</div>
  </div>`;
}

function ciDeliveredUnit(val) {
  if (val == null || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

/** Distributor account ids that sit in the CI Order-to-Forecast file and must not be summed here. */
function ciExcludedDistributorIds() {
  const ids = new Set([
    "25eb8e1c-8729-47ca-b054-cce4cebe7e82",
    "392ffa52-7721-42da-a76a-c4ffbc683715",
  ]);
  const bundle = typeof distributorSalesBundle === "function" ? distributorSalesBundle() : null;
  Object.values(bundle?.byId || {}).forEach((rec) => {
    const id = String(rec?.accountMasterId || "")
      .trim()
      .toLowerCase();
    if (id) ids.add(id);
  });
  return ids;
}

/**
 * 2026 delivered units for certified installers.
 * One pass over GPP_CI_DELIVERED_2026.byMasterId — not the installer card list.
 * Keeps rows matched to a certified installer. Drops distributor ids (Segen, CCL, and any other distributor on file).
 */
function ciDeliveredOverview() {
  const bundle = delivered2026Bundle();
  const rows = Object.values(bundle?.byMasterId || {});
  if (!bundle || !rows.length) return null;
  const skip = ciExcludedDistributorIds();
  const quarters = { q1: 0, q2: 0, q3: 0, q4: 0 };
  const includedIds = new Set();
  let included = 0;
  let excludedDistributors = 0;
  let excludedUnmatched = 0;
  rows.forEach((rec) => {
    const id = String(rec?.accountMasterId || "")
      .trim()
      .toLowerCase();
    if (id && skip.has(id)) {
      excludedDistributors += 1;
      return;
    }
    if (rec?.matched !== true) {
      excludedUnmatched += 1;
      return;
    }
    included += 1;
    if (id) includedIds.add(id);
    ["q1", "q2", "q3", "q4"].forEach((key) => {
      const n = ciDeliveredUnit(rec[key]);
      if (n != null) quarters[key] += n;
    });
  });
  return {
    year: bundle.year || 2026,
    quarters,
    delivered: quarters.q1 + quarters.q2 + quarters.q3 + quarters.q4,
    included,
    includedIds,
    excludedDistributors,
    excludedUnmatched,
    updatedAt: bundle.updatedAt || "",
    hasData: included > 0,
  };
}

/**
 * Q4 PW3 / PW3X deliveries from Order to Forecast parts, for the same certified-installer ids.
 * Null when no product line is on file. Callers must not treat a partial sum as the quarter.
 */
function ciQ4DeliverySplit(includedIds) {
  const bundle = pacingBundle();
  if (!bundle?.byMasterId || !includedIds || !includedIds.size) return null;
  let pw3 = 0;
  let pw3x = 0;
  let seen = false;
  Object.values(bundle.byMasterId).forEach((rec) => {
    const id = String(rec?.accountMasterId || "")
      .trim()
      .toLowerCase();
    if (!includedIds.has(id)) return;
    (rec.parts || []).forEach((part) => {
      const n = ciDeliveredUnit(part?.deliveries);
      if (n == null) return;
      const name = String(part.part || "").toUpperCase();
      if (name === "PW3") {
        pw3 += n;
        seen = true;
      } else if (name === "PW3X") {
        pw3x += n;
        seen = true;
      }
    });
  });
  if (!seen) return null;
  return { PW3: pw3, PW3X: pw3x };
}

function ciDeliveredOverviewHtml() {
  const bundle = delivered2026Bundle();
  const overview = bundle ? ciDeliveredOverview() : null;
  const fmt = (n) => (n == null ? "—" : formatInstallerVolume(n) || "0");
  const quarterCard = (value, label, title, splitHtml = "") =>
    `<div class="market-stat" title="${escapeHtml(title)}">
      <div class="stat-value">${fmt(value)}</div>
      <div class="stat-label">${escapeHtml(label)} · units</div>
      ${splitHtml}
    </div>`;
  const shell = (cards, note, paced) => `
    <section class="dist-sales-overview ci-delivered-overview" aria-label="Certified installer deliveries">
      <div class="dist-sales-overview-head">
        <h2>Certified installer deliveries</h2>
        <p class="muted small">PW3+PW3X · units, not Insights sites or £${
          paced ? " · Q4 in the quarter row is paced" : ""
        }</p>
      </div>
      <div class="hb-stats">${cards}</div>
      <p class="muted small dist-sales-overview-note">${note}</p>
    </section>`;

  if (!overview?.hasData) {
    const emptyTitle = "No Order to Forecast deliveries loaded for certified installers";
    const cards = ["2026 Q1", "2026 Q2", "2026 Q3", "2026 Q4", "Overall · 2026 delivered"]
      .map((label) => quarterCard(null, label, emptyTitle))
      .join("");
    const note = escapeHtml(
      "No 2026 delivered units to show. Looked for window.GPP_CI_DELIVERED_2026 (data/uk-ci-delivered-2026-data.js) quarterly deliveries matched to certified installers, excluding distributor Segen and CCL. Nothing was loaded."
    );
    return shell(cards, note);
  }

  const basis = distributorQ4PaceBasis();
  const q4ToDate = overview.quarters.q4;
  const q4CanPace = basis.status === "active" && basis.daysElapsed > 0 && basis.daysInQuarter > 0;
  const q4Paced = q4CanPace ? Math.round((q4ToDate * basis.daysInQuarter) / basis.daysElapsed) : null;
  const q4IsPaced = q4Paced != null;
  const split = ciQ4DeliverySplit(overview.includedIds);
  const splitCoversQuarter = !!(split && split.PW3 + split.PW3X === q4ToDate);
  const deliveredSplitHtml = splitCoversQuarter
    ? `<div class="stat-split">
        <div class="stat-split-line"><span>PW3</span><span>${fmt(split.PW3)}</span></div>
        <div class="stat-split-line"><span>PW3X</span><span>${fmt(split.PW3X)}</span></div>
      </div>`
    : "";
  const splitHtml = q4IsPaced
    ? `<div class="stat-split">
        <div class="stat-split-line stat-split-pace"><span>Pace</span><span>${fmt(q4Paced)} paced</span></div>
        <div class="stat-split-note">Pace has no product split</div>
        <div class="stat-split-note stat-split-aside">Delivered to date ${fmt(q4ToDate)} · not the pace</div>
      </div>`
    : deliveredSplitHtml;
  const closedTitle = (label, n) =>
    `${label} · ${fmt(n)} delivered · PW3+PW3X combined · Order to Forecast · no product split on file`;
  const asOf = basis.today ? formatDate(basis.today) : "";
  const q4Title = q4IsPaced
    ? `2026 Q4 paced. Straight-line run-rate of ${fmt(q4ToDate)} delivered to date over ${basis.daysElapsed} of ${basis.daysInQuarter} days${
        asOf ? ` (${asOf})` : ""
      }, rounded to ${fmt(q4Paced)}. Pace is not in the delivered total.${
        splitCoversQuarter ? ` Delivered to date is PW3 ${fmt(split.PW3)} and PW3X ${fmt(split.PW3X)}.` : ""
      }`
    : `2026 Q4 · ${fmt(q4ToDate)} delivered to date · PW3+PW3X combined`;
  const q4Html = q4IsPaced
    ? quarterCard(q4Paced, "2026 Q4 paced", q4Title, splitHtml)
    : quarterCard(q4ToDate, "2026 Q4", q4Title, splitHtml);
  const overallTitle = `Delivered units only: Q1 + Q2 + Q3 + Q4 to date = ${fmt(
    overview.delivered
  )}. The 2026 Q4 pace is not included. Not Insights installations. Not Segen or CCL.`;
  const updated = overview.updatedAt ? formatDate(String(overview.updatedAt).slice(0, 10)) : "";
  const paceNote = q4IsPaced
    ? ` Delivered total excludes the 2026 Q4 pace (${fmt(q4Paced)}). Q4 pace is ${fmt(q4ToDate)} delivered to date × ${
        basis.daysInQuarter
      } / ${basis.daysElapsed} days${asOf ? `, as of ${asOf}` : ""}.`
    : "";
  const splitNote = splitCoversQuarter
    ? ` Q4 delivered split is PW3 ${fmt(split.PW3)} and PW3X ${fmt(split.PW3X)}. Q1–Q3 have no product split on file.`
    : " Q1–Q4 are PW3+PW3X combined. No product split is on file for these quarters.";
  const note = escapeHtml(
    `Overall is ${fmt(overview.delivered)} delivered units across ${overview.included} certified installers.${
      updated ? ` Order to Forecast updated ${updated}.` : ""
    }${paceNote}${splitNote} Segen and CCL are not included. Partners in the Order to Forecast file that are not matched to a certified installer are not included.`
  );

  return shell(
    [
      quarterCard(overview.quarters.q1, "2026 Q1", closedTitle("2026 Q1", overview.quarters.q1)),
      quarterCard(overview.quarters.q2, "2026 Q2", closedTitle("2026 Q2", overview.quarters.q2)),
      quarterCard(overview.quarters.q3, "2026 Q3", closedTitle("2026 Q3", overview.quarters.q3)),
      q4Html,
      quarterCard(overview.delivered, "Overall · 2026 delivered", overallTitle),
    ].join(""),
    note,
    q4IsPaced
  );
}

function installerStatsStripHtml(snap) {
  if (!snap) return "";
  const items = [
    { n: snap.openProjects.length, label: "projects" },
    { n: snap.openOpps.length, label: "opps" },
    { n: snap.tasks.length, label: "tasks" },
    { n: snap.meetings.length, label: "meetings" },
    { n: snap.linkedFrom.length, label: "links" },
    { n: snap.grid, label: "Grid" },
  ].filter((x) => x.n > 0);
  if (!items.length) return "";
  return `
    <div class="ci-stats-strip" role="list">
      ${items
        .map(
          (x) =>
            `<span class="ci-stat" role="listitem"><strong>${x.n}</strong> ${escapeHtml(x.label)}</span>`
        )
        .join("")}
    </div>`;
}

function installerLinkedFromCompactHtml(a, snap) {
  const list = snap?.linkedFrom || accountsLinkingToInstaller(a);
  if (!list.length) return "";
  const code = String(a?.accountMasterId || a?.installerCode || "").trim();
  return list
    .slice(0, 4)
    .map((acc) => {
      const match = accountLinkedInstallers(acc).find(
        (l) =>
          l.installerAccountId === a.id || (code && l.installerCode && l.installerCode === code)
      );
      const rel = match ? linkedInstallerRelationshipLabel(match.relationship) : "";
      return `<span class="ci-link-chip" title="${escapeHtml(rel || "Linked")}">${escapeHtml(
        acc.name
      )}${rel ? ` <span class="muted">(${escapeHtml(rel)})</span>` : ""}</span>`;
    })
    .join("") +
    (list.length > 4 ? `<span class="muted">+${list.length - 4} more</span>` : "");
}

function installerPipelinePreviewHtml(snap) {
  if (!snap) return "";
  const bits = [];
  if (snap.openProjects.length) {
    bits.push(
      snap.openProjects
        .slice(0, 2)
        .map(
          (p) =>
            `${escapeHtml(p.name || "Project")} <span class="badge stage stage-${escapeHtml(
              p.stage || ""
            )}">${escapeHtml(p.stage || "—")}</span>`
        )
        .join(", ") +
        (snap.openProjects.length > 2 ? ` <span class="muted">+${snap.openProjects.length - 2}</span>` : "")
    );
  }
  if (snap.openOpps.length) {
    const oppLine = snap.openOpps
      .slice(0, 2)
      .map((o) => {
        const nm = o.projectName || "Opportunity";
        const st = opportunityPipelineStage(o);
        return `${escapeHtml(nm)} <span class="muted">(${escapeHtml(st)})</span>`;
      })
      .join(", ");
    const val =
      snap.openOppValue > 0 ? ` · ${escapeHtml(formatMoney(snap.openOppValue))} open` : "";
    bits.push(
      oppLine +
        (snap.openOpps.length > 2 ? ` <span class="muted">+${snap.openOpps.length - 2}</span>` : "") +
        val
    );
  }
  if (snap.recentMeetings.length) {
    bits.push(
      snap.recentMeetings
        .map((m) => {
          const d = m.meetingDate ? formatDate(String(m.meetingDate).slice(0, 10)) : "";
          const sub = m.subject || m.meetingType || "Meeting";
          return `${escapeHtml(sub)}${d ? ` <span class="muted">${escapeHtml(d)}</span>` : ""}`;
        })
        .join(" · ")
    );
  }
  if (!bits.length) return "";
  return bits.map((b) => `<div class="ci-pipeline-line">${b}</div>`).join("");
}

/**
 * Dense structured profile blocks for list cards and account detail.
 * mode: "card" | "detail" | "popup"
 */
function pacingBundle() {
  return (typeof window !== "undefined" && window.GPP_CI_PACING) || null;
}

function pacingNameKey(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\b(ltd|limited|plc|llc|inc|co|company)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function formatPacingUnits(n) {
  if (n == null || n === "") return "—";
  const v = Number(n);
  if (!Number.isFinite(v)) return "—";
  return v.toLocaleString("en-GB");
}

/** Q4 Order to Forecast pacing for an account, matched by Account Master ID then name. */
function installerPacingEntry(a) {
  const bundle = pacingBundle();
  if (!bundle || !a) return null;
  const id = String(a.accountMasterId || a.installerCode || "")
    .trim()
    .toLowerCase();
  if (id && bundle.byMasterId && bundle.byMasterId[id]) return bundle.byMasterId[id];
  const nk = pacingNameKey(a.name);
  if (nk && bundle.byNameKey && bundle.byNameKey[nk]) return bundle.byNameKey[nk];
  return null;
}

function pacingPeriodLabel() {
  const b = pacingBundle() || {};
  const q = b.quarter ? `Q${b.quarter}` : "";
  const y = b.year ? String(b.year) : "";
  return [q, y].filter(Boolean).join(" ") || "Quarter";
}

function pacingUpdatedLabel() {
  const b = pacingBundle();
  if (!b || !b.updatedAt) return "";
  const d = String(b.updatedAt).slice(0, 10);
  return typeof formatDate === "function" ? formatDate(d) : d;
}

function installerPacingHtml(a, { mode = "card" } = {}) {
  const rec = installerPacingEntry(a);
  if (!rec) return "";
  const period = pacingPeriodLabel();
  const pctLabel = rec.forecastPct == null ? "—" : `${rec.forecastPct}%`;
  if (mode === "popup" || mode === "line") {
    return `<div class="ci-pacing-popup">${escapeHtml(period)} pacing ${escapeHtml(formatPacingUnits(rec.pacing))} of ${escapeHtml(
      formatPacingUnits(rec.forecast)
    )} · ${escapeHtml(pctLabel)}</div>`;
  }
  if (mode === "card") {
    return `<div class="ci-pacing-card" aria-label="${escapeHtml(period)} pacing">
      <span class="ci-vol-y">${escapeHtml(period)} pacing</span>
      <span class="ci-vol-n">${escapeHtml(formatPacingUnits(rec.pacing))}</span>
      <span class="muted small">of ${escapeHtml(formatPacingUnits(rec.forecast))} · ${escapeHtml(pctLabel)}</span>
    </div>`;
  }
  const parts = (rec.parts || [])
    .map((p) => {
      const bit = `${p.part || "—"} ${formatPacingUnits(p.pacing)} / ${formatPacingUnits(p.forecast)}`;
      return p.forecastPct == null ? bit : `${bit} (${p.forecastPct}%)`;
    })
    .join(" · ");
  return `<section class="ci-profile-section ci-pacing-section">
    <h4 class="ci-profile-h">${escapeHtml(period)} pacing</h4>
    <div class="ci-insights-totals" aria-label="${escapeHtml(period)} pacing">
      <div class="ci-vol-cell"><span class="ci-vol-y">Forecast</span><span class="ci-vol-n">${escapeHtml(
        formatPacingUnits(rec.forecast)
      )}</span></div>
      <div class="ci-vol-cell"><span class="ci-vol-y">Pacing</span><span class="ci-vol-n">${escapeHtml(
        formatPacingUnits(rec.pacing)
      )}</span></div>
      <div class="ci-vol-cell ci-vol-total"><span class="ci-vol-y">% forecast</span><span class="ci-vol-n">${escapeHtml(
        pctLabel
      )}</span></div>
      <div class="ci-vol-cell"><span class="ci-vol-y">Confirmed</span><span class="ci-vol-n">${escapeHtml(
        formatPacingUnits(rec.confirmed)
      )}</span></div>
    </div>
    <div class="ci-dl" style="margin-top:0.35rem">
      ${installerDlRow("In transit", escapeHtml(formatPacingUnits(rec.inTransit)))}
      ${installerDlRow("Delivered", escapeHtml(formatPacingUnits(rec.deliveries)))}
      ${parts ? installerDlRow("By product", escapeHtml(parts)) : ""}
    </div>
    <div class="muted small ci-insights-meta">Order to Forecast · UK ${escapeHtml(period)}${
      pacingUpdatedLabel() ? ` · updated ${escapeHtml(pacingUpdatedLabel())}` : ""
    } · units</div>
  </section>`;
}

function renderAccountPacingPanel(a) {
  const el = document.getElementById("account-pacing-panel");
  if (!el) return;
  const hidePacing =
    !a ||
    isCertifiedInstaller(a) ||
    isMcsInstallerProspect(a) ||
    !!certifiedDistributorForAccount(a);
  const html = hidePacing ? "" : installerPacingHtml(a, { mode: "detail" });
  el.innerHTML = html;
  el.hidden = !html;
}

function installerProfileBlocksHtml(a, { mode = "card" } = {}) {
  if (!a) return "";
  const snap = installerActivitySnapshot(a);
  const isPremium = a.tier === "Premium" || inst()?.isPremiumFlag?.(a.premiumInstaller);
  const isProspect = isMcsInstallerProspect(a);
  const postcode = a.registeredPostcode || a.postcode || "";
  const email = installerPrimaryEmail(a);
  const phone = installerPrimaryPhone(a);
  const website = installerWebsiteLabel(a);
  const websiteHref = installerWebsiteUrl(a);
  const training = installerTrainingText(a);
  const added = installerAddedLabel(a);
  const productsHtml = installerProductsHtml(a, { compact: mode === "popup" });
  const contactName = accountContactsSummary(a) || a.contact || "";
  const axId = a.accountMasterId || a.installerCode || "";
  const mcsId = a.mcsInstallerId || "";
  const cert =
    a.certificationStatus ||
    (isProspect ? "Not certified" : isPremium ? "Premium" : "Certified");

  const identityRows = [
    installerDlRow("Status", escapeHtml(cert)),
    installerDlRow(
      "Programme",
      isProspect
        ? "Non-certified prospect"
        : isPremium
          ? "Premium certified"
          : "Certified Installer"
    ),
    installerDlRow("Region", escapeHtml(a.region || "UK")),
    installerDlRow("Postcode", postcode ? escapeHtml(postcode) : ""),
    installerDlRow("AM / owner", escapeHtml(a.accountManager || a.owner || "")),
    installerDlRow(
      "AX ID",
      axId ? `<span class="mono-meta">${escapeHtml(axId)}</span>` : ""
    ),
    installerDlRow(
      "MCS ID",
      mcsId ? `<span class="mono-meta">${escapeHtml(mcsId)}</span>` : ""
    ),
    installerDlRow(
      "MCS cert",
      a.mcsCertNumber
        ? `${escapeHtml(a.mcsCertNumber)}${
            a.mcsCertBody ? ` · ${escapeHtml(a.mcsCertBody)}` : ""
          }`
        : ""
    ),
    installerDlRow(
      "Match",
      a.matchType
        ? `${escapeHtml(a.matchType)}${
            a.matchProbability !== "" && a.matchProbability != null
              ? ` · ${escapeHtml(String(a.matchProbability))}%`
              : ""
          }`
        : ""
    ),
    installerDlRow("Added", added ? escapeHtml(added) : ""),
  ]
    .filter(Boolean)
    .join("");

  const commercialRows = [
    installerDlRow(
      "Tech",
      a.technologies
        ? escapeHtml(a.technologies)
        : [a.solarPv && "Solar PV", a.battery && "Battery", a.heatPump && "Heat pump"]
            .filter(Boolean)
            .map((t) => escapeHtml(t))
            .join(" · ")
    ),
    installerDlRow(
      "Finance offer",
      a.financeOffer ? escapeHtml(a.financeOffer) : ""
    ),
    installerDlRow(
      "Finance partner",
      a.financePartner ? escapeHtml(a.financePartner) : ""
    ),
    installerDlRow("Training", training ? escapeHtml(training) : ""),
  ]
    .filter(Boolean)
    .join("");

  const productsSection = productsHtml
    ? `<section class="ci-profile-section">
          <h4 class="ci-profile-h">Products</h4>
          <div class="ci-sales-product-list">${productsHtml}</div>
        </section>`
    : "";

  const coverageRows = [
    installerDlRow("Scope", a.coverageScope ? escapeHtml(a.coverageScope) : ""),
    installerDlRow("Coverage", a.coverage ? escapeHtml(a.coverage) : ""),
    installerDlRow(
      "County / address",
      [a.county, a.address].filter(Boolean).map((x) => escapeHtml(x)).join(" · ")
    ),
    installerDlRow("Contact", contactName ? escapeHtml(contactName) : ""),
    installerDlRow(
      "Email",
      email
        ? `<a class="linkish" href="mailto:${escapeHtml(email)}" onclick="event.stopPropagation()">${escapeHtml(email)}</a>`
        : ""
    ),
    installerDlRow(
      "Phone",
      phone
        ? `<a class="linkish" href="tel:${escapeHtml(phone.replace(/\s+/g, ""))}" onclick="event.stopPropagation()">${escapeHtml(phone)}</a>`
        : ""
    ),
    installerDlRow(
      "Website",
      website && websiteHref
        ? `<a class="linkish" href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${escapeHtml(website)}</a>`
        : ""
    ),
  ]
    .filter(Boolean)
    .join("");

  const linkedHtml = installerLinkedFromCompactHtml(a, snap);
  const pipelineHtml = mode === "popup" ? "" : installerPipelinePreviewHtml(snap);
  const statsHtml = installerStatsStripHtml(snap);

  const section = (title, body) =>
    body
      ? `<section class="ci-profile-section">
          <h4 class="ci-profile-h">${escapeHtml(title)}</h4>
          <div class="ci-dl">${body}</div>
        </section>`
      : "";

  const commercialSection = commercialRows
    ? `<section class="ci-profile-section">
          <h4 class="ci-profile-h">Commercial</h4>
          <div class="ci-dl">${commercialRows}</div>
        </section>`
    : "";

  return `
    ${statsHtml}
    <div class="ci-profile-grid ci-profile-${escapeHtml(mode)}">
      ${section("Identity", identityRows)}
      ${commercialSection}
      ${productsSection}
      ${section("Coverage & contact", coverageRows)}
      ${
        linkedHtml
          ? `<section class="ci-profile-section">
              <h4 class="ci-profile-h">Works with</h4>
              <div class="ci-link-list">${linkedHtml}</div>
            </section>`
          : ""
      }
      ${
        pipelineHtml
          ? `<section class="ci-profile-section ci-profile-pipeline">
              <h4 class="ci-profile-h">Pipeline &amp; activity</h4>
              ${pipelineHtml}
            </section>`
          : ""
      }
    </div>`;
}

/** Full read-only profile banner on the account form when editing a CI / MCS prospect. */
function installerAccountProfilePanelHtml(a) {
  if (!a) return "";
  const snap = installerActivitySnapshot(a);
  const isPremium = a.tier === "Premium" || inst()?.isPremiumFlag?.(a.premiumInstaller);
  const isProspect = isMcsInstallerProspect(a);
  const email = installerPrimaryEmail(a);
  const phone = installerPrimaryPhone(a);
  return `
    <div class="installer-profile-panel-inner">
      <div class="installer-profile-panel-head">
        <div>
          <div class="installer-profile-kicker">Installer profile</div>
          <div class="installer-profile-name">${escapeHtml(a.name)}</div>
          <div class="tags installer-profile-tags">
            ${
              isProspect
                ? `<span class="badge company-prospect">Prospect · Non-certified</span>`
                : `<span class="badge company-installer">Certified Installer</span>`
            }
            ${isPremium ? `<span class="badge tier-Premium">Premium</span>` : ""}
            ${
              a.certificationStatus
                ? `<span class="badge tier-Certified">${escapeHtml(a.certificationStatus)}</span>`
                : ""
            }
            ${a.coverageScope ? `<span class="badge">${escapeHtml(a.coverageScope)}</span>` : ""}
            ${a.region ? `<span class="badge">${escapeHtml(a.region)}</span>` : ""}
          </div>
        </div>
        <div class="installer-profile-quick">
          ${
            email
              ? `<a class="btn sm secondary" href="mailto:${escapeHtml(email)}">Email</a>`
              : ""
          }
          ${
            phone
              ? `<a class="btn sm secondary" href="tel:${escapeHtml(phone.replace(/\s+/g, ""))}">Call</a>`
              : ""
          }
          ${
            installerWebsiteUrl(a)
              ? `<a class="btn sm ghost" href="${escapeHtml(installerWebsiteUrl(a))}" target="_blank" rel="noopener">Website</a>`
              : ""
          }
        </div>
      </div>
      ${installerSalesInsightsHtml(a, { mode: "detail" })}
      ${installerProfileBlocksHtml(a, { mode: "detail" })}
      ${
        snap.recentMeetings.length
          ? `<div class="ci-profile-recent-meetings">
              <h4 class="ci-profile-h">Recent meetings</h4>
              <ul class="ci-mini-list">
                ${snap.recentMeetings
                  .map((m) => {
                    const d = m.meetingDate
                      ? formatDate(String(m.meetingDate).slice(0, 10))
                      : "—";
                    return `<li>
                      <strong>${escapeHtml(m.subject || m.meetingType || "Meeting")}</strong>
                      <span class="muted">${escapeHtml(d)}${
                        m.product ? ` · ${escapeHtml(m.product)}` : ""
                      }</span>
                    </li>`;
                  })
                  .join("")}
              </ul>
            </div>`
          : ""
      }
      ${
        snap.tasks.length
          ? `<div class="ci-profile-open-tasks">
              <h4 class="ci-profile-h">Open tasks</h4>
              <ul class="ci-mini-list">
                ${snap.tasks
                  .slice(0, 5)
                  .map((t) => {
                    const d = t.dueDate ? daysUntil(t.dueDate) : null;
                    const due =
                      d == null
                        ? ""
                        : d < 0
                          ? `${Math.abs(d)}d overdue`
                          : d === 0
                            ? "Due today"
                            : `Due in ${d}d`;
                    return `<li data-open-task="${escapeHtml(t.id)}">
                      <span>${escapeHtml(t.title)}</span>
                      <span class="muted">${escapeHtml(due || t.status || "")}</span>
                    </li>`;
                  })
                  .join("")}
              </ul>
            </div>`
          : ""
      }
    </div>`;
}

function renderInstallerAccountProfilePanel(a) {
  const el = document.getElementById("account-installer-profile");
  if (!el) return;
  if (!a || !(isCertifiedInstaller(a) || isMcsInstallerProspect(a))) {
    el.innerHTML = "";
    el.hidden = true;
    return;
  }
  el.dataset.accountId = a.id;
  el.innerHTML = installerAccountProfilePanelHtml(a);
  el.hidden = false;
  bindInstallerVolumeYearControls(el);
  el.querySelectorAll("[data-open-task]").forEach((node) => {
    node.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openTaskModal(node.getAttribute("data-open-task"));
    });
  });
}

/** Safe early check (available before GPP_INSTALLERS / helpers). */
function isCiAccount(a) {
  return !!(a && (a.companyType === "Certified Installer" || a.segment === "Certified Installer"));
}

/** MCS directory installers without a 100% Tesla ID match (portal non-certified section). */
function isMcsInstallerProspect(a) {
  if (!a) return false;
  if (isCiAccount(a)) return false;
  if (a.installerCertification === "non-certified") return true;
  if (inst()?.isMcsProspectRow?.(a)) return true;
  return !!(a.mcsInstallerId && a.companyType === "Prospect Company");
}

/** Accounts managed under Certified Installers nav (certified + MCS prospects). */
function isInstallerPortalAccount(a) {
  return isCiAccount(a) || isMcsInstallerProspect(a);
}

function loadMcsProspectEdits() {
  try {
    const raw = localStorage.getItem(MCS_PROSPECT_EDITS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveMcsProspectEdits(map) {
  try {
    localStorage.setItem(MCS_PROSPECT_EDITS_KEY, JSON.stringify(map || {}));
    return true;
  } catch (err) {
    console.warn("MCS prospect edits storage full or blocked", err);
    return false;
  }
}

function loadMcsProspectHidden() {
  try {
    const raw = localStorage.getItem(MCS_PROSPECT_HIDDEN_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function hideMcsProspectId(id) {
  if (!id) return;
  try {
    const map = loadMcsProspectHidden();
    map[id] = true;
    localStorage.setItem(MCS_PROSPECT_HIDDEN_KEY, JSON.stringify(map));
  } catch {
    /* ignore */
  }
}

function loadCiAccountsFromStorage() {
  try {
    const raw = localStorage.getItem(CI_ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(normalizeAccount) : [];
  } catch {
    return [];
  }
}

function saveCiAccountsToStorage(accounts) {
  const list = (accounts || []).filter(isCiAccount);
  try {
    localStorage.setItem(CI_ACCOUNTS_KEY, JSON.stringify(list));
    return true;
  } catch (err) {
    console.warn("CI accounts storage full or blocked", err);
    return false;
  }
}

function splitAccountsForPersist(allAccounts) {
  const ci = [];
  const other = [];
  const prospectEdits = {};
  (allAccounts || []).forEach((a) => {
    if (isCiAccount(a)) {
      ci.push(a);
      return;
    }
    if (isMcsInstallerProspect(a)) {
      // Bulk MCS prospects stay in the data JS bundle; only persist local edits
      if (a.localEdited) prospectEdits[a.id] = a;
      return;
    }
    other.push(a);
  });
  return { ci, other, prospectEdits };
}

function ensureTasksArray(data) {
  if (!Array.isArray(data.tasks)) data.tasks = [];
  return data;
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedData();
      const ci = loadCiAccountsFromStorage();
      if (ci.length) seeded.accounts = [...seeded.accounts.filter((a) => !isCiAccount(a)), ...ci];
      hydrateMcsProspectsIntoData(seeded);
      if (pruneNonPvBatteryCertifiedInstallers(seeded) || pruneNonPvBatteryMcsProspects(seeded)) {
        try {
          persistPortfolio(seeded);
        } catch {
          /* ignore */
        }
      }
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!parsed.accounts || !parsed.projects) return seedData();
    const currency =
      parsed.currency && CURRENCIES[parsed.currency] ? parsed.currency : DEFAULT_CURRENCY;
    const version = Number(parsed.version) || 1;
    // v2: wipe sample / legacy projects and their milestones (one-time migration)
    const clearProjects = version < 2;
    const baseAccounts = (parsed.accounts || []).map(normalizeAccount);
    const storedCi = loadCiAccountsFromStorage();
    // Prefer dedicated CI store when present; else keep any CI rows in main portfolio
    const nonCi = baseAccounts.filter((a) => !isCiAccount(a) && !isMcsInstallerProspect(a));
    const ci = storedCi.length > 0 ? storedCi : baseAccounts.filter(isCiAccount);
    let data = ensureTasksArray({
      accounts: [...nonCi, ...ci],
      projects: clearProjects ? [] : parsed.projects,
      milestones: clearProjects ? [] : parsed.milestones || [],
      meetings: Array.isArray(parsed.meetings) ? parsed.meetings : [],
      gridSubmissions: Array.isArray(parsed.gridSubmissions)
        ? parsed.gridSubmissions.map(normalizeGridSubmission).filter(Boolean)
        : [],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      currency,
      version: Math.max(version, 2),
    });
    ensureGridSubmissions(data);
    // Backfill Grid submissions from legacy meeting logs that opened Grid
    backfillGridSubmissionsFromMeetings(data);
    hydrateMcsProspectsIntoData(data);
    // Soft-merge Barratt Redrow + active Engage opp without wiping richer local CRM
    const seedMerge = mergeTeamPortfolioSeed(data, {
      accounts: [barrattRedrowSeedAccount()],
      projects: [],
    });
    if (seedMerge.changed) {
      data = seedMerge.data;
      try {
        persistPortfolio(data);
      } catch {
        /* ignore */
      }
    }
    if (
      pruneNonPvBatteryCertifiedInstallers(data) ||
      pruneNonPvBatteryMcsProspects(data) ||
      clearProjects
    ) {
      try {
        persistPortfolio(data);
      } catch {
        /* ignore */
      }
    }
    return data;
  } catch {
    return seedData();
  }
}

function persistPortfolio(data) {
  const { ci, other, prospectEdits } = splitAccountsForPersist(data.accounts || []);
  const payload = {
    ...data,
    accounts: other,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  saveCiAccountsToStorage(ci);
  saveMcsProspectEdits(prospectEdits);
  invalidateInstallerInboundLinkIndex();
}

/**
 * Attach MCS non-exact prospects from the embedded bundle (and any local edits).
 * Bulk list is not written to localStorage — only edited rows are.
 */
function hydrateMcsProspectsIntoData(data) {
  if (!data || !Array.isArray(data.accounts)) return data;
  const payload = window.GPP_MCS_PROSPECTS;
  const rows = Array.isArray(payload?.prospects)
    ? payload.prospects
    : Array.isArray(payload?.installers)
      ? payload.installers
      : [];
  if (!rows.length && !Object.keys(loadMcsProspectEdits()).length) return data;

  // Drop previous bulk hydrate copies (re-apply fresh from bundle + edits).
  // Local edits of out-of-scope MCS prospects are not kept.
  data.accounts = data.accounts.filter(
    (a) => !isMcsInstallerProspect(a) || (a.localEdited && isSolarPvOrBatteryMcsInstaller(a))
  );

  const edits = loadMcsProspectEdits();
  const hidden = loadMcsProspectHidden();
  const known = new Set();
  data.accounts.forEach((a) => {
    if (a.name) known.add(String(a.name).toLowerCase());
    if (a.mcsInstallerId) known.add(`mcs:${a.mcsInstallerId}`);
    if (a.id) known.add(`id:${a.id}`);
  });

  const toAdd = [];
  for (const row of rows) {
    if (!row?.name) continue;
    // Same Solar PV / Battery scope rule as certified installers. Unclassified rows stay.
    if (!isSolarPvOrBatteryMcsInstaller(row)) continue;
    const id = row.id || (row.mcsInstallerId ? `mcs-p-${row.mcsInstallerId}` : "");
    if (id && hidden[id]) continue;
    if (id && edits[id]) {
      const edited = normalizeAccount({ ...edits[id], localEdited: true });
      if (!isSolarPvOrBatteryMcsInstaller(edited)) continue;
      toAdd.push(edited);
      known.add(`id:${id}`);
      continue;
    }
    if (id && known.has(`id:${id}`)) continue;
    if (row.mcsInstallerId && known.has(`mcs:${row.mcsInstallerId}`)) continue;
    if (known.has(String(row.name).toLowerCase())) continue;
    const account = inst()?.prospectAccountFromRow
      ? inst().prospectAccountFromRow(row, null)
      : normalizeAccount({
          ...row,
          companyType: "Prospect Company",
          tier: "Prospect",
          installerCertification: "non-certified",
        });
    toAdd.push(normalizeAccount(account));
    if (account.id) known.add(`id:${account.id}`);
    if (account.mcsInstallerId) known.add(`mcs:${account.mcsInstallerId}`);
    known.add(String(account.name).toLowerCase());
  }

  // Local-only edits not in bundle
  Object.values(edits).forEach((a) => {
    if (!a?.id || known.has(`id:${a.id}`)) return;
    if (!isSolarPvOrBatteryMcsInstaller(a)) return;
    toAdd.push(normalizeAccount({ ...a, localEdited: true }));
  });

  if (toAdd.length) data.accounts = [...data.accounts, ...toAdd];
  return data;
}

function saveData() {
  try {
    persistPortfolio(state.data);
  } catch (err) {
    console.warn("saveData failed", err);
    toast("Could not save all data (storage full). Installer list may need a smaller device store.");
  }
  try {
    localStorage.setItem(HAS_LOCAL_EDITS_KEY, "1");
  } catch {
    /* ignore */
  }
}

function markPortfolioAsTeamSynced() {
  try {
    localStorage.removeItem(HAS_LOCAL_EDITS_KEY);
  } catch {
    /* ignore */
  }
}

function hasLocalPortfolio() {
  try {
    return localStorage.getItem(STORAGE_KEY) != null;
  } catch {
    return false;
  }
}

function normalizePortfolio(parsed, fallbackCurrency) {
  if (!parsed || !Array.isArray(parsed.accounts) || !Array.isArray(parsed.projects)) {
    throw new Error("Invalid portfolio");
  }
  const data = ensureTasksArray({
    accounts: (parsed.accounts || []).map(normalizeAccount),
    projects: parsed.projects,
    milestones: Array.isArray(parsed.milestones) ? parsed.milestones : [],
    meetings: Array.isArray(parsed.meetings) ? parsed.meetings : [],
    gridSubmissions: Array.isArray(parsed.gridSubmissions)
      ? parsed.gridSubmissions.map(normalizeGridSubmission).filter(Boolean)
      : [],
    tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
    currency:
      parsed.currency && CURRENCIES[parsed.currency]
        ? parsed.currency
        : fallbackCurrency || DEFAULT_CURRENCY,
    version: parsed.version || 1,
    updatedAt: parsed.updatedAt || "",
    updatedBy: parsed.updatedBy || "",
  });
  ensureGridSubmissions(data);
  backfillGridSubmissionsFromMeetings(data);
  return data;
}

/** One-time / load-time: create Grid submission records from meetings already logged to Grid. */
function backfillGridSubmissionsFromMeetings(data) {
  ensureGridSubmissions(data);
  const meetings = Array.isArray(data.meetings) ? data.meetings : [];
  if (!meetings.length) return;
  const byMeeting = new Set(
    (data.gridSubmissions || []).map((s) => s.meetingId).filter(Boolean)
  );
  let added = 0;
  for (const m of meetings) {
    if (!m?.id || byMeeting.has(m.id)) continue;
    if (!m.gridSubmitted && !m.gridFormUrl) continue;
    data.gridSubmissions.push(
      normalizeGridSubmission({
        id: `grid-from-meeting-${m.id}`,
        accountId: m.accountId || "",
        companyName: m.companyName || "",
        companyType: m.companyType || "",
        formName: getBoltFormLabel(),
        formUrl: m.gridFormUrl || getMeetingLogFormUrl(),
        submittedAt: m.meetingDate || m.createdAt || todayISO(),
        status: "Submitted",
        subject: m.subject || "",
        meetingType: m.meetingType || "",
        product: m.product || "",
        projectId: m.projectId || "",
        routeId: m.routeId || "",
        notes: m.notes || "",
        summary: m.summary || "",
        attendees: m.attendees || "",
        source: "meeting",
        meetingId: m.id,
        gridSubmitted: true,
        createdAt: m.createdAt || todayISO(),
        openedAt: m.submittedAt || m.createdAt || new Date().toISOString(),
      })
    );
    added++;
  }
  if (added) {
    data.gridSubmissions.sort((a, b) =>
      String(b.submittedAt || "").localeCompare(String(a.submittedAt || ""))
    );
  }
}

function inst() {
  return window.GPP_INSTALLERS || null;
}

function isCertifiedInstaller(a) {
  return inst()?.isCertifiedInstaller?.(a) || isCiAccount(a);
}

const MCS_SOLAR_PV_TOKENS = new Set(["solar pv", "pv", "solar photovoltaic"]);
const MCS_BATTERY_TOKENS = new Set(["battery", "battery storage", "electrical energy storage"]);

function mcsScopeTokens(technologies) {
  return String(technologies || "")
    .split(/[,;/|]/)
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Solar PV and/or Battery MCS scope.
 * `technologies` is the MCS scope list and is authoritative when present —
 * solarPv/battery flags were stale "Yes" on some heat-pump-only rows.
 * No scope data → keep (Tesla master-list rows that cannot be classified).
 * @returns {true|false|null} true keep, false drop, null unclassified
 */
function pvOrBatteryMcsVerdict(a) {
  if (!a) return null;
  const tech = String(a.technologies || "").trim();
  if (tech) {
    const tokens = mcsScopeTokens(tech);
    return tokens.some((t) => MCS_SOLAR_PV_TOKENS.has(t) || MCS_BATTERY_TOKENS.has(t));
  }
  const solar = String(a.solarPv || "").trim().toLowerCase();
  const battery = String(a.battery || "").trim().toLowerCase();
  if (solar || battery) return solar === "yes" || battery === "yes";
  return null;
}

function isSolarPvOrBatteryMcsInstaller(a) {
  return pvOrBatteryMcsVerdict(a) !== false;
}

/** both | pv | battery | unclassified | out — same scope rules as the list filters. */
function installerMcsScopeKind(a) {
  const verdict = pvOrBatteryMcsVerdict(a);
  if (verdict === null) return "unclassified";
  if (verdict === false) return "out";
  const tech = String(a.technologies || "").trim();
  let pv = false;
  let bat = false;
  if (tech) {
    const tokens = mcsScopeTokens(tech);
    pv = tokens.some((t) => MCS_SOLAR_PV_TOKENS.has(t));
    bat = tokens.some((t) => MCS_BATTERY_TOKENS.has(t));
  } else {
    pv = String(a.solarPv || "").trim().toLowerCase() === "yes";
    bat = String(a.battery || "").trim().toLowerCase() === "yes";
  }
  if (pv && bat) return "both";
  if (bat) return "battery";
  if (pv) return "pv";
  return "out";
}

function tallyInstallerMcsScope(list) {
  const s = {
    total: 0,
    both: 0,
    pv: 0,
    battery: 0,
    unclassified: 0,
    mcsScoped: 0,
    batteryMcs: 0,
  };
  for (const a of list || []) {
    s.total++;
    const k = installerMcsScopeKind(a);
    if (k === "both" || k === "pv" || k === "battery") {
      s[k]++;
      s.mcsScoped++;
    } else if (k === "unclassified") {
      s.unclassified++;
    }
  }
  s.batteryMcs = s.both + s.battery;
  return s;
}

/** Portal book only: Tesla certified list plus non-certified MCS prospects. Not the UK MCS register. */
function installerBookStats() {
  const tesla = tallyInstallerMcsScope(certifiedInstallers());
  const prospects = tallyInstallerMcsScope(filteredMcsInstallerProspects());
  return {
    tesla,
    prospects,
    book: tesla.total + prospects.total,
    batteryInDataset: tesla.batteryMcs + prospects.batteryMcs,
  };
}

function installerBookStatsHtml() {
  const { tesla, prospects, book, batteryInDataset } = installerBookStats();
  const n = formatTargetUnits;
  return `
    <div class="stats-grid installer-book-stats" aria-label="Installer counts in this portal">
      <div class="stat-card">
        <div class="label">Tesla certified</div>
        <div class="value">${n(tesla.total)}</div>
        <div class="hint">${n(tesla.mcsScoped)} with MCS Solar PV and/or Battery (${n(tesla.both)} both, ${n(tesla.pv)} PV only, ${n(tesla.battery)} battery only) · ${n(tesla.unclassified)} no MCS technology scope</div>
      </div>
      <div class="stat-card">
        <div class="label">Non-certified MCS prospects</div>
        <div class="value">${n(prospects.total)}</div>
        <div class="hint">${n(prospects.mcsScoped)} with MCS Solar PV and/or Battery in this file (${n(prospects.both)} both, ${n(prospects.pv)} PV only, ${n(prospects.battery)} battery only) · not Tesla certified</div>
      </div>
      <div class="stat-card">
        <div class="label">Tesla certified + prospects</div>
        <div class="value">${n(book)}</div>
        <div class="hint">Not a UK MCS register total. Battery storage MCS in this dataset: ${n(batteryInDataset)} (${n(tesla.batteryMcs)} Tesla certified + ${n(prospects.batteryMcs)} prospects).</div>
      </div>
    </div>`;
}

/** Drop CI master rows whose MCS scope is neither Solar PV nor Battery. Unclassified rows stay. */
function pruneNonPvBatteryCertifiedInstallers(data) {
  if (!data || !Array.isArray(data.accounts)) return 0;
  const before = data.accounts.length;
  data.accounts = data.accounts.filter((a) => !isCiAccount(a) || isSolarPvOrBatteryMcsInstaller(a));
  return before - data.accounts.length;
}

/** Drop MCS prospect rows whose scope is neither Solar PV nor Battery. Unclassified rows stay. */
function pruneNonPvBatteryMcsProspects(data) {
  if (!data || !Array.isArray(data.accounts)) return 0;
  const before = data.accounts.length;
  data.accounts = data.accounts.filter(
    (a) => !isMcsInstallerProspect(a) || isSolarPvOrBatteryMcsInstaller(a)
  );
  let removed = before - data.accounts.length;
  // localStorage only keeps edited prospects; drop out-of-scope edits so they are not rehydrated.
  const edits = loadMcsProspectEdits();
  if (Object.values(edits).some((a) => a && !isSolarPvOrBatteryMcsInstaller(a))) removed++;
  return removed;
}

function certifiedInstallers() {
  return state.data.accounts.filter((a) => isCertifiedInstaller(a) && isSolarPvOrBatteryMcsInstaller(a));
}

function tasksForAccount(accountId) {
  ensureTasksArray(state.data);
  return (state.data.tasks || []).filter((t) => t.accountId === accountId);
}

function openTasks(accountId) {
  ensureTasksArray(state.data);
  return (state.data.tasks || []).filter(
    (t) => t.accountId === accountId && t.status !== "Done" && t.status !== "Cancelled"
  );
}

function applyPortfolio(parsed, { fromTeam = false } = {}) {
  const data = ensureTasksArray(normalizePortfolio(parsed, getCurrency()));
  const importCi = (data.accounts || []).filter(isCiAccount);
  const localCi = loadCiAccountsFromStorage();
  // Keep large local master-list load unless the import itself includes the CI set
  if (importCi.length < 50 && localCi.length > importCi.length) {
    data.accounts = [...(data.accounts || []).filter((a) => !isCiAccount(a)), ...localCi];
  }
  state.data = data;
  try {
    persistPortfolio(state.data);
  } catch (err) {
    console.warn(err);
  }
  if (fromTeam) markPortfolioAsTeamSynced();
  else {
    try {
      localStorage.setItem(HAS_LOCAL_EDITS_KEY, "1");
    } catch {
      /* ignore */
    }
  }
  syncCurrencyUI();
  updateTeamStatus();
  render();
}

/**
 * Soft-merge shared team-portfolio seed into local data.
 * Adds missing accounts/opportunities; restores team-active status when local is Lost.
 * Does not remove or overwrite richer local accounts/projects.
 */
function mergeTeamOpportunityLists(localOpps, teamOpps) {
  const result = (Array.isArray(localOpps) ? localOpps : [])
    .map(normalizeOpportunity)
    .filter(Boolean);
  let changed = false;

  for (const raw of Array.isArray(teamOpps) ? teamOpps : []) {
    const teamOpp = normalizeOpportunity(raw);
    if (!teamOpp) continue;
    const nameKey = String(teamOpp.projectName || "")
      .trim()
      .toLowerCase();
    const idx = result.findIndex((o) => {
      if (o.id && teamOpp.id && o.id === teamOpp.id) return true;
      if (
        nameKey &&
        String(o.projectName || "")
          .trim()
          .toLowerCase() === nameKey
      ) {
        return true;
      }
      return false;
    });

    if (idx < 0) {
      result.push(teamOpp);
      changed = true;
      continue;
    }

    const local = result[idx];
    const localStage = opportunityPipelineStage(local);
    const teamStage = opportunityPipelineStage(teamOpp);
    // One-time recover: Barratt seed was Lost in some sessions; restore Engage once.
    const isBarrattSeed =
      local.id === BARRATT_OPP_SEED_ID || teamOpp.id === BARRATT_OPP_SEED_ID;
    let barrattAlreadyRestored = false;
    try {
      barrattAlreadyRestored = localStorage.getItem(BARRATT_ENGAGE_RESTORED_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (
      localStage === "Lost" &&
      isOpportunityActive(teamOpp) &&
      isBarrattSeed &&
      !barrattAlreadyRestored
    ) {
      const localLinesHaveUnits = (local.lines || []).some((l) => Number(l.units) > 0);
      result[idx] = normalizeOpportunity({
        ...local,
        status: teamOpp.status,
        notes: teamOpp.notes || local.notes,
        probability:
          Number(local.probability) > 0 ? local.probability : teamOpp.probability,
        potentialValue:
          Number(local.potentialValue) > 0 ? local.potentialValue : teamOpp.potentialValue,
        productTypes: local.productTypes?.length ? local.productTypes : teamOpp.productTypes,
        productType: local.productType || teamOpp.productType,
        lines: localLinesHaveUnits ? local.lines : teamOpp.lines,
        priceTier: local.priceTier != null ? local.priceTier : teamOpp.priceTier,
      });
      changed = true;
      try {
        localStorage.setItem(BARRATT_ENGAGE_RESTORED_KEY, "1");
      } catch {
        /* ignore */
      }
    } else if (
      isOpportunityActive(local) &&
      teamStage === "Lost" &&
      local.id === teamOpp.id
    ) {
      // Keep local active — do not re-lose from stale team file
    }
    // If Barratt seed is already active locally, mark restore done so we never re-open later
    if (isBarrattSeed && isOpportunityActive(local) && !barrattAlreadyRestored) {
      try {
        localStorage.setItem(BARRATT_ENGAGE_RESTORED_KEY, "1");
      } catch {
        /* ignore */
      }
    }
  }

  return { opportunities: result, changed };
}

function findLocalAccountIndexForTeamSeed(accounts, teamAcc) {
  if (!teamAcc) return -1;
  const list = accounts || [];
  if (teamAcc.id) {
    const byId = list.findIndex((a) => a?.id === teamAcc.id);
    if (byId >= 0) return byId;
  }
  const key = normalizeCrmMatchName(teamAcc.name);
  if (!key || key.length < 3) return -1;
  return list.findIndex((a) => {
    if (!a || isCiAccount(a) || isMcsInstallerProspect(a)) return false;
    return normalizeCrmMatchName(a.name) === key;
  });
}

function mergeTeamPortfolioSeed(localData, teamParsed) {
  if (!localData || !teamParsed || !Array.isArray(teamParsed.accounts)) {
    return { data: localData, changed: false };
  }
  const teamAccounts = teamParsed.accounts.map(normalizeAccount).filter(Boolean);
  if (!teamAccounts.length) return { data: localData, changed: false };

  let changed = false;
  const accounts = [...(localData.accounts || [])];

  for (const teamAcc of teamAccounts) {
    if (isCiAccount(teamAcc) || isMcsInstallerProspect(teamAcc)) continue;
    const idx = findLocalAccountIndexForTeamSeed(accounts, teamAcc);
    if (idx < 0) {
      accounts.push(teamAcc);
      changed = true;
      continue;
    }
    const local = accounts[idx];
    const { opportunities, changed: oppChanged } = mergeTeamOpportunityLists(
      local.opportunities,
      teamAcc.opportunities
    );
    if (oppChanged) {
      accounts[idx] = normalizeAccount({ ...local, opportunities });
      changed = true;
    }
  }

  if (!changed) return { data: localData, changed: false };
  return {
    data: ensureTasksArray({ ...localData, accounts }),
    changed: true,
  };
}

/**
 * Fetch team-portfolio.json and soft-merge into the current portfolio.
 * Safe for sessions that already have richer localStorage (does not replace).
 */
async function hydrateTeamPortfolioSeed({ quiet = true } = {}) {
  const url = getTeamDataUrl();
  if (!url) return false;
  try {
    const resolved = resolveTeamDataUrl(url);
    const res = await fetch(resolved, { cache: "no-store", credentials: "same-origin" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = await res.json();
    // Also ensure Barratt seed exists even if team file is empty/partial
    const withBarrattFallback = {
      ...parsed,
      accounts: [
        ...(Array.isArray(parsed.accounts) ? parsed.accounts : []),
        // mergeTeamPortfolioSeed dedupes by id/name
        barrattRedrowSeedAccount(),
      ],
    };
    const { data, changed } = mergeTeamPortfolioSeed(state.data, withBarrattFallback);
    if (!changed) return false;
    state.data = data;
    try {
      persistPortfolio(state.data);
    } catch (err) {
      console.warn(err);
    }
    if (!quiet) {
      updateTeamStatus("Merged shared portfolio seed (kept local data)");
      toast("Merged shared accounts & opportunities");
    }
    render();
    return true;
  } catch (err) {
    console.warn("Team portfolio seed hydrate failed", err);
    // Offline / file:// — still ensure Barratt exists in memory + storage
    const { data, changed } = mergeTeamPortfolioSeed(state.data, {
      accounts: [barrattRedrowSeedAccount()],
      projects: [],
    });
    if (changed) {
      state.data = data;
      try {
        persistPortfolio(state.data);
      } catch {
        /* ignore */
      }
      render();
      return true;
    }
    return false;
  }
}

function getTeamDataUrl() {
  try {
    const stored = localStorage.getItem(TEAM_URL_KEY);
    if (stored != null && stored.trim() !== "") return stored.trim();
  } catch {
    /* ignore */
  }
  return (getConfig().teamDataUrl || "").trim();
}

function setTeamDataUrl(url) {
  const value = (url || "").trim();
  try {
    if (value) localStorage.setItem(TEAM_URL_KEY, value);
    else localStorage.removeItem(TEAM_URL_KEY);
  } catch {
    /* ignore */
  }
}

function resolveTeamDataUrl(url) {
  const raw = (url || "").trim();
  if (!raw) return "";
  try {
    return new URL(raw, window.location.href).href;
  } catch {
    return raw;
  }
}

function updateTeamStatus(message) {
  const el = document.getElementById("team-status");
  if (!el) return;
  if (message != null) state.teamStatus = message;
  el.textContent = state.teamStatus || "";
}

async function syncTeamData({ quiet = false, force = false } = {}) {
  const url = getTeamDataUrl();
  if (!url) {
    if (!quiet) toast("Set a team data URL in Share with Tesla team");
    updateTeamStatus("No team data URL configured");
    return false;
  }

  const resolved = resolveTeamDataUrl(url);
  updateTeamStatus("Syncing team data…");

  try {
    const res = await fetch(resolved, { cache: "no-store", credentials: "same-origin" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = await res.json();
    const portfolio = normalizePortfolio(parsed, DEFAULT_CURRENCY);

    const isEmpty =
      portfolio.accounts.length === 0 &&
      portfolio.projects.length === 0 &&
      portfolio.milestones.length === 0;

    if (isEmpty && !force) {
      if (!quiet) toast("Team file is empty — export your portfolio and publish it there");
      updateTeamStatus("Team JSON is empty (publish an export to share)");
      return false;
    }

    if (
      !force &&
      hasLocalPortfolio() &&
      localStorage.getItem(HAS_LOCAL_EDITS_KEY) === "1" &&
      !quiet
    ) {
      const ok = confirm(
        "Replace your local portfolio with the shared team data?\n\nExport JSON first if you need a backup of your current work."
      );
      if (!ok) {
        updateTeamStatus("Sync cancelled");
        return false;
      }
    }

    applyPortfolio(portfolio, { fromTeam: true });
    const stamp = portfolio.updatedAt ? ` · updated ${portfolio.updatedAt}` : "";
    updateTeamStatus(`Synced from team data${stamp}`);
    if (!quiet) toast(isEmpty ? "Loaded empty team portfolio" : "Team data synced");
    return true;
  } catch (err) {
    console.warn("Team sync failed", err);
    updateTeamStatus("Could not reach team data (check URL / hosting)");
    if (!quiet) {
      toast("Sync failed — host the app on an internal URL or check the JSON path");
    }
    return false;
  }
}

function buildInviteMessage() {
  const cfg = getConfig();
  const pageUrl = window.location.href.split("#")[0];
  const teamUrl = getTeamDataUrl() || cfg.teamDataUrl || "(ask owner for team JSON URL)";
  const isLocal =
    window.location.protocol === "file:" ||
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  const lines = [
    `You're invited to the ${cfg.appName}.`,
    "",
    "Product coverage: Powerwall · Wall Connector · Tesla Electric · VPP · Motors · Full Ecosystem",
    `Owner: ${cfg.ownerHint}`,
    "",
  ];

  if (isLocal) {
    lines.push(
      "This copy is still on a local machine. IT or a SharePoint owner needs to publish the app folder to an internal Tesla URL or document library, then send that link instead of a file path.",
      "",
      "Packaging: run deploy\\package-for-sharepoint.ps1 and follow INTERNAL_DEPLOYMENT.md.",
      ""
    );
  } else {
    lines.push(`Open the portal: ${pageUrl}`, "");
  }

  lines.push(
    `Shared portfolio JSON: ${teamUrl}`,
    "After opening: use “Sync team data” if your view is empty or out of date.",
    "Currency defaults to GBP (UK Sterling); change in the sidebar if needed.",
    "",
    "Access is for Tesla internal use only. Do not forward outside the company."
  );

  if (cfg.docsUrl) lines.push("", `Docs: ${cfg.docsUrl}`);
  if (cfg.supportUrl) lines.push(`Support: ${cfg.supportUrl}`);

  return lines.join("\n");
}

function openShareModal() {
  const input = document.getElementById("team-data-url-input");
  const invite = document.getElementById("invite-message");
  if (input) input.value = getTeamDataUrl();
  if (invite) invite.value = buildInviteMessage();
  openModal("share-modal");
}

function refreshInviteMessage() {
  const invite = document.getElementById("invite-message");
  if (invite) invite.value = buildInviteMessage();
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ---------- Tesla UK pricing (opportunities) ---------- */

function teslaPricingCatalog() {
  return window.GPP_TESLA_PRICING || null;
}

function teslaPricingProducts() {
  return teslaPricingCatalog()?.products || [];
}

function teslaPricingProductById(id) {
  return teslaPricingProducts().find((p) => p.id === id) || null;
}

function teslaUnitPrice(productId, priceTier) {
  const cat = teslaPricingCatalog();
  const p = teslaPricingProductById(productId);
  if (!p) return 0;
  if (p.tiered && cat?.tiers) {
    const tierKey = priceTier != null && priceTier !== "" ? String(priceTier) : String(cat.defaultPwTier || 3);
    const tier = cat.tiers[tierKey] || cat.tiers[cat.defaultPwTier] || cat.tiers[3];
    const field = p.tierField || "pw3";
    if (tier && tier[field] != null) return Number(tier[field]);
  }
  return Number(p.unitPrice) || 0;
}

function teslaProductOptionsHtml(selectedId, allowedFamilies = null) {
  const groups = { Powerwall: [], "Wall Connector": [] };
  teslaPricingProducts().forEach((p) => {
    const g = p.family === "Wall Connector" ? "Wall Connector" : "Powerwall";
    if (
      Array.isArray(allowedFamilies) &&
      allowedFamilies.length &&
      !allowedFamilies.includes(g) &&
      !allowedFamilies.includes("Full Ecosystem")
    ) {
      // Still allow SKU if no PW/WC family selected but other pipeline types (TE/VPP/Motors)
      const hasPwOrWc =
        allowedFamilies.includes("Powerwall") || allowedFamilies.includes("Wall Connector");
      if (hasPwOrWc) return;
    }
    groups[g].push(p);
  });
  return Object.entries(groups)
    .map(([label, items]) => {
      if (!items.length) return "";
      return `<optgroup label="${escapeHtml(label)}">${items
        .map(
          (p) =>
            `<option value="${escapeHtml(p.id)}" ${p.id === selectedId ? "selected" : ""}>${escapeHtml(
              p.label
            )} · £${Number(p.unitPrice).toLocaleString("en-GB", { maximumFractionDigits: 2 })}</option>`
        )
        .join("")}</optgroup>`;
    })
    .join("");
}

function opportunityProductTypesFieldHtml(o, oppId) {
  const selected = new Set(opportunityProductTypes(o));
  return `
    <fieldset class="field span-2 opp-product-types" data-opp-product-types>
      <legend>Product opportunity type</legend>
      <p class="field-hint">Select one or more portfolio product lines this opportunity feeds (links to Pipeline by product). Add multiple SKU lines below.</p>
      <div class="opp-product-type-checks">
        ${PRODUCTS.map((prod) => {
          const inputId = `opp-${escapeHtml(oppId)}-pt-${PRODUCT_CLASS[prod] || prod}`;
          return `<label class="opp-product-type-check" for="${inputId}">
            <input type="checkbox" id="${inputId}" data-o-product-type value="${escapeHtml(prod)}" ${
              selected.has(prod) ? "checked" : ""
            } />
            <span class="badge ${PRODUCT_CLASS[prod] || ""}">${escapeHtml(PRODUCT_LABEL[prod] || prod)}</span>
          </label>`;
        }).join("")}
      </div>
    </fieldset>`;
}

function teslaTierOptionsHtml(selected) {
  const cat = teslaPricingCatalog();
  const tiers = cat?.tiers || {};
  const sel = selected != null && selected !== "" ? String(selected) : String(cat?.defaultPwTier || 3);
  return Object.entries(tiers)
    .map(([key, t]) => {
      if (!t || typeof t !== "object") return "";
      return `<option value="${escapeHtml(key)}" ${String(key) === sel ? "selected" : ""}>${escapeHtml(
        t.label || `Tier ${key}`
      )}</option>`;
    })
    .join("");
}

function emptyOpportunityLine(overrides = {}) {
  const productId = overrides.productId || overrides.productType || "pw3";
  const priceTier = overrides.priceTier != null ? overrides.priceTier : teslaPricingCatalog()?.defaultPwTier || 3;
  const unitPrice =
    overrides.unitPrice != null && overrides.unitPrice !== ""
      ? Number(overrides.unitPrice)
      : teslaUnitPrice(productId, priceTier);
  const units = overrides.units != null && overrides.units !== "" ? Number(overrides.units) : 1;
  return {
    id: overrides.id || uid(),
    productId,
    productType: productId,
    units: Number.isFinite(units) ? units : 1,
    unitPrice: Number.isFinite(unitPrice) ? unitPrice : 0,
    lineValue: 0,
  };
}

function skuFamilyToPipelineProduct(productId) {
  const p = teslaPricingProductById(productId);
  const family = p?.family || "";
  if (family === "Wall Connector") return "Wall Connector";
  if (family === "Powerwall") return "Powerwall";
  // Fallback: map known ids
  if (String(productId || "").startsWith("trm") || productId === "wall-connector") {
    return "Wall Connector";
  }
  return "Powerwall";
}

/** Normalize multi-select pipeline product types on an opportunity. */
function normalizeOpportunityProductTypes(raw, lines = []) {
  let types = [];
  if (Array.isArray(raw)) {
    types = raw.map((t) => String(t || "").trim()).filter((t) => PRODUCTS.includes(t));
  } else if (typeof raw === "string" && raw.trim()) {
    const one = raw.trim();
    if (PRODUCTS.includes(one)) types = [one];
  }
  if (!types.length && Array.isArray(lines) && lines.length) {
    const set = new Set();
    lines.forEach((l) => {
      const fam = skuFamilyToPipelineProduct(l.productId || l.productType);
      if (PRODUCTS.includes(fam)) set.add(fam);
    });
    types = [...set];
  }
  if (!types.length) types = ["Powerwall"];
  // Dedupe, preserve PRODUCTS order
  return PRODUCTS.filter((p) => types.includes(p));
}

function emptyOpportunityRow(overrides = {}) {
  const priceTier =
    overrides.priceTier != null && overrides.priceTier !== ""
      ? overrides.priceTier
      : teslaPricingCatalog()?.defaultPwTier || 3;
  const productTypes = normalizeOpportunityProductTypes(
    overrides.productTypes || overrides.productType,
    overrides.lines
  );
  const defaultSku =
    productTypes.includes("Wall Connector") && !productTypes.includes("Powerwall")
      ? "wall-connector"
      : "pw3";
  const lines =
    Array.isArray(overrides.lines) && overrides.lines.length
      ? overrides.lines.map((l) => emptyOpportunityLine({ ...l, priceTier }))
      : [
          emptyOpportunityLine({
            productId: overrides.productId || defaultSku,
            units: overrides.units,
            unitPrice: overrides.unitPrice,
            priceTier,
          }),
        ];
  const pot =
    overrides.potentialValue != null && overrides.potentialValue !== ""
      ? Number(overrides.potentialValue)
      : lines.reduce((s, l) => s + Number(l.units || 0) * Number(l.unitPrice || 0), 0);
  const probability =
    overrides.probability != null && overrides.probability !== ""
      ? Number(overrides.probability)
      : 50;
  return {
    id: overrides.id || uid(),
    projectName: overrides.projectName || overrides.name || "",
    productTypes,
    /** @deprecated single type — kept for older rows; prefer productTypes */
    productType: productTypes[0] || "Powerwall",
    priceTier,
    units: overrides.units != null ? Number(overrides.units) : lines[0]?.units || 1,
    unitPrice: overrides.unitPrice != null ? Number(overrides.unitPrice) : lines[0]?.unitPrice || 0,
    lines,
    potentialValue: Number.isFinite(pot) ? pot : 0,
    probability: Number.isFinite(probability) ? Math.min(100, Math.max(0, probability)) : 50,
    status: normalizeOpportunityStatus(overrides.status),
    notes: overrides.notes || "",
    projectId: String(overrides.projectId || "").trim(),
    createdAt: overrides.createdAt || todayISO(),
  };
}

/** Map legacy "Open" and free-text statuses onto project pipeline stages. */
function normalizeOpportunityStatus(status) {
  const st = String(status || "Open").trim();
  if (!st || st === "Open") return "Identify";
  if (OPPORTUNITY_STAGES.includes(st)) return st;
  const lower = st.toLowerCase();
  if (lower === "open" || lower === "identify") return "Identify";
  if (lower === "engage") return "Engage";
  if (lower === "propose") return "Propose";
  if (lower === "negotiate") return "Negotiate";
  if (lower === "commit") return "Commit";
  if (lower === "launch") return "Launch";
  if (lower === "scale") return "Scale";
  if (lower === "won") return "Won";
  if (lower === "lost") return "Lost";
  if (lower.includes("hold")) return "On Hold";
  return "Identify";
}

function opportunityPipelineStage(o) {
  return normalizeOpportunityStatus(o?.status);
}

function isOpportunityClosed(o) {
  const st = opportunityPipelineStage(o);
  return st === "Won" || st === "Lost" || st === "On Hold";
}

function isOpportunityActive(o) {
  return !isOpportunityClosed(o);
}

function normalizeOpportunityLine(l, priceTier) {
  if (!l || typeof l !== "object") return null;
  const productId = String(l.productId || l.productType || "").trim() || "pw3";
  let units = Number(l.units);
  if (!Number.isFinite(units) || units < 0) units = 0;
  let unitPrice = Number(l.unitPrice);
  if (!Number.isFinite(unitPrice)) unitPrice = teslaUnitPrice(productId, priceTier);
  const lineValue = Math.round(units * unitPrice * 100) / 100;
  return {
    id: l.id || uid(),
    productId,
    productType: productId,
    units,
    unitPrice,
    lineValue,
  };
}

function normalizeOpportunity(o) {
  if (!o || typeof o !== "object") return null;
  const priceTier =
    o.priceTier != null && o.priceTier !== ""
      ? o.priceTier
      : teslaPricingCatalog()?.defaultPwTier || 3;
  let lines = Array.isArray(o.lines)
    ? o.lines.map((l) => normalizeOpportunityLine(l, priceTier)).filter(Boolean)
    : [];
  // Legacy single-SKU opportunity (productType was a sku id)
  if (!lines.length && (o.productId || o.units != null)) {
    const productId = String(o.productId || "pw3").trim();
    lines = [
      normalizeOpportunityLine(
        {
          productId,
          units: o.units,
          unitPrice: o.unitPrice != null ? o.unitPrice : teslaUnitPrice(productId, priceTier),
        },
        priceTier
      ),
    ].filter(Boolean);
  }
  if (!lines.length) {
    lines = [normalizeOpportunityLine(emptyOpportunityLine({ priceTier }), priceTier)].filter(Boolean);
  }
  const potentialValue =
    o.potentialValue != null && o.potentialValue !== "" && Number.isFinite(Number(o.potentialValue))
      ? Number(o.potentialValue)
      : Math.round(lines.reduce((s, l) => s + Number(l.lineValue || 0), 0) * 100) / 100;
  const primary = lines[0];
  const productTypes = normalizeOpportunityProductTypes(
    o.productTypes || (PRODUCTS.includes(o.productType) ? o.productType : null),
    lines
  );
  let probability = Number(o.probability);
  if (!Number.isFinite(probability)) probability = 50;
  probability = Math.min(100, Math.max(0, probability));
  return {
    id: o.id || uid(),
    projectName: String(o.projectName || o.name || "").trim(),
    productTypes,
    productType: productTypes[0] || "Powerwall",
    priceTier,
    units: primary?.units ?? (Number(o.units) || 0),
    unitPrice: primary?.unitPrice ?? (Number(o.unitPrice) || 0),
    lines,
    potentialValue,
    probability,
    status: normalizeOpportunityStatus(o.status),
    notes: String(o.notes || "").trim(),
    projectId: String(o.projectId || "").trim(),
    createdAt: o.createdAt || todayISO(),
  };
}

function normalizeAccountOpportunities(a) {
  if (!Array.isArray(a?.opportunities)) return [];
  return a.opportunities.map(normalizeOpportunity).filter(Boolean);
}

function opportunityPotentialTotal(opps) {
  return (opps || []).reduce((s, o) => s + Number(o.potentialValue || 0), 0);
}

function opportunityProductTypes(o) {
  return normalizeOpportunityProductTypes(o?.productTypes || o?.productType, o?.lines || []);
}

/** Allocate opportunity £ value across pipeline product lines (by SKU family + types). */
function opportunityValueByProduct(o) {
  const byProd = Object.fromEntries(PRODUCTS.map((p) => [p, 0]));
  if (!o) return byProd;
  const types = opportunityProductTypes(o);
  const lines = Array.isArray(o.lines) ? o.lines : [];
  let allocated = 0;

  lines.forEach((l) => {
    const fam = skuFamilyToPipelineProduct(l.productId || l.productType);
    const v = Number(l.lineValue);
    const lineVal = Number.isFinite(v)
      ? v
      : Math.round(Number(l.units || 0) * Number(l.unitPrice || 0) * 100) / 100;
    if (!lineVal) return;
    if (types.includes("Full Ecosystem")) {
      byProd["Full Ecosystem"] += lineVal;
    } else if (byProd[fam] != null && (types.includes(fam) || !types.length)) {
      byProd[fam] += lineVal;
    } else if (types.length === 1) {
      byProd[types[0]] += lineVal;
    } else if (types.length) {
      byProd[types[0]] += lineVal;
    } else {
      byProd.Powerwall += lineVal;
    }
    allocated += lineVal;
  });

  const pot = Number(o.potentialValue) || 0;
  const remainder = Math.round((pot - allocated) * 100) / 100;
  if (remainder > 0.009 && types.length) {
    // Extra override value split across selected product opportunity types
    const share = remainder / types.length;
    types.forEach((t) => {
      byProd[t] += share;
    });
  } else if (!allocated && pot > 0 && types.length) {
    const share = pot / types.length;
    types.forEach((t) => {
      byProd[t] += share;
    });
  }

  return byProd;
}

function weightedOpportunityAmount(o, amount) {
  const status = opportunityPipelineStage(o);
  if (status === "Lost" || status === "On Hold") return 0;
  if (status === "Won") return Number(amount) || 0;
  const prob = Number(o?.probability ?? 50) / 100;
  return (Number(amount) || 0) * (Number.isFinite(prob) ? prob : 0.5);
}

function allAccountOpportunities() {
  const out = [];
  (state.data?.accounts || []).forEach((a) => {
    (a.opportunities || []).forEach((o) => {
      const n = normalizeOpportunity(o);
      if (!n) return;
      out.push({
        ...n,
        accountId: a.id,
        accountName: a.name,
        accountCompanyType: a.companyType || "",
      });
    });
  });
  return out;
}

function filteredOpportunities() {
  return allAccountOpportunities().filter((o) => {
    const types = opportunityProductTypes(o);
    if (types.length && !types.some((t) => productEnabled(t))) return false;
    const hay = [
      o.projectName,
      o.accountName,
      o.notes,
      o.status,
      ...(types || []),
    ].join(" ");
    return matchesSearch(hay);
  });
}

function opportunityPrimaryProduct(o) {
  const types = opportunityProductTypes(o);
  return types[0] || o.productType || "Powerwall";
}

function opportunityProductBadgesHtml(o) {
  const types = opportunityProductTypes(o);
  if (!types.length) return productBadge(opportunityPrimaryProduct(o));
  return types.map((t) => productBadge(t)).join(" ");
}

/**
 * Open company workspace focused on a specific opportunity row.
 */
function openOpportunityWorkspace(accountId, opportunityId) {
  if (!accountId) {
    toast("Opportunity is not linked to a company");
    return;
  }
  state.focusOpportunityId = opportunityId || null;
  openAccountWorkspace(accountId);
  const tryFocus = (attempt = 0) => {
    const id = state.focusOpportunityId;
    if (!id) return;
    const safe = String(id).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    const row = document.querySelector(
      `#account-opportunities-list [data-opportunity-id="${safe}"]`
    );
    if (row) {
      row.classList.add("is-focused-opportunity");
      row.scrollIntoView({ behavior: "smooth", block: "center" });
      row.querySelector('[data-o-field="projectName"]')?.focus?.();
      state.focusOpportunityId = null;
      setTimeout(() => row.classList.remove("is-focused-opportunity"), 2400);
      return;
    }
    if (attempt < 12) requestAnimationFrame(() => tryFocus(attempt + 1));
  };
  requestAnimationFrame(() => tryFocus(0));
}

/** True when opportunity is tagged to a pipeline product line (value may be £0). */
function opportunityTouchesProduct(o, prod) {
  if (!o || !prod) return false;
  if (opportunityProductTypes(o).includes(prod)) return true;
  return Number(opportunityValueByProduct(o)[prod] || 0) > 0;
}

/** Pipeline bars: projects + account opportunities by product. */
function pipelineByProductStats(projects, opportunities) {
  const byProduct = {};
  for (const prod of PRODUCTS) {
    if (!productEnabled(prod)) continue;
    const projList = (projects || []).filter(
      (p) => p.product === prod && !["Lost"].includes(p.stage)
    );
    const oppList = (opportunities || []).filter((o) => {
      if (opportunityPipelineStage(o) === "Lost") return false;
      return opportunityTouchesProduct(o, prod);
    });
    let oppValue = 0;
    let oppWeighted = 0;
    oppList.forEach((o) => {
      const v = Number(opportunityValueByProduct(o)[prod] || 0);
      oppValue += v;
      oppWeighted += weightedOpportunityAmount(o, v);
    });
    byProduct[prod] = {
      count: projList.length + oppList.length,
      projectCount: projList.length,
      opportunityCount: oppList.length,
      value:
        projList.reduce((s, p) => s + Number(p.value || 0), 0) + oppValue,
      weighted: weightedPipeline(projList) + oppWeighted,
    };
  }
  return byProduct;
}

function weightedPipelineWithOpportunities(projects, opportunities) {
  const openProjects = (projects || []).filter((p) => !["Won", "Lost"].includes(p.stage));
  const wonProjects = (projects || []).filter((p) => p.stage === "Won");
  let total = weightedPipeline([...openProjects, ...wonProjects]);
  (opportunities || []).forEach((o) => {
    if (opportunityPipelineStage(o) === "Lost") return;
    // Sum once per opportunity (not double-count multi-product split)
    total += weightedOpportunityAmount(o, Number(o.potentialValue) || 0);
  });
  return total;
}

function accountOpportunitiesSummary(a) {
  const opps = Array.isArray(a?.opportunities) ? a.opportunities : [];
  if (!opps.length) return "";
  const open = opps.filter((o) => isOpportunityActive(o));
  const val = opportunityPotentialTotal(open.length ? open : opps);
  const types = [
    ...new Set(open.flatMap((o) => opportunityProductTypes(o))),
  ];
  const typeBit = types.length ? ` · ${types.join(", ")}` : "";
  return `${opps.length} opp${opps.length === 1 ? "" : "s"} · ${formatMoney(val)}${typeBit}`;
}

function formatMoney(n) {
  if (n == null || n === "" || Number.isNaN(Number(n))) return "—";
  const code = getCurrency();
  const { locale } = getCurrencyMeta();
  const abs = Math.abs(Number(n));
  const isYen = code === "JPY";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
    notation: abs >= 1e6 ? "compact" : "standard",
    maximumFractionDigits: abs >= 1e6 ? 1 : isYen ? 0 : 0,
    minimumFractionDigits: 0,
  }).format(Number(n));
}

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso + "T12:00:00");
  const locale = getCurrencyMeta().locale || "en-GB";
  return d.toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" });
}

function daysUntil(iso) {
  if (!iso) return null;
  const today = new Date(todayISO() + "T12:00:00");
  const target = new Date(iso + "T12:00:00");
  return Math.round((target - today) / 86400000);
}

function accountById(id) {
  return state.data.accounts.find((a) => a.id === id);
}

function projectById(id) {
  return state.data.projects.find((p) => p.id === id);
}

function matchesSearch(text) {
  if (!state.search.trim()) return true;
  return String(text || "")
    .toLowerCase()
    .includes(state.search.trim().toLowerCase());
}

function productEnabled(product) {
  return state.products.has(product);
}

function filteredProjects() {
  return state.data.projects.filter((p) => {
    if (!productEnabled(p.product)) return false;
    if (state.projectFilter.stage !== "all" && p.stage !== state.projectFilter.stage) return false;
    if (state.projectFilter.type !== "all" && p.type !== state.projectFilter.type) return false;
    const acct = accountById(p.accountId);
    const route = routePathLabel(p.routeId);
    const hay = [
      p.name,
      p.owner,
      p.partner,
      p.region,
      p.description,
      p.nextAction,
      acct?.name,
      p.product,
      p.type,
      p.stage,
      route,
      routeLabel(p.routeId),
    ]
      .filter(Boolean)
      .join(" ");
    return matchesSearch(hay);
  });
}

function filteredAccounts() {
  const q = state.search.trim().toLowerCase();
  return state.data.accounts.filter((a) => {
    const products = a.products || [];
    const hasProduct = products.some((pr) => productEnabled(pr));
    if (!hasProduct && products.length) return false;
    // Installer tab paints ~2k CI rows. Do not build search haystacks when the
    // global query is empty — that scanned grid forms and CRM links per account.
    if (!q) return true;
    const route = routePathLabel(a.routeId);
    const contactBits = (a.contacts || [])
      .flatMap((c) => [c.name, c.role, c.email, c.phone])
      .filter(Boolean);
    const boltBits = [
      ...(a.boltSubmissions || []),
      ...gridSubmissionsForAccount(a.id),
    ]
      .flatMap((s) => [s.formName, s.reference, s.notes, s.submittedBy, s.status, s.subject])
      .filter(Boolean);
    const hay = [
      a.name,
      a.companyType,
      a.segment,
      a.tier,
      a.owner,
      a.accountManager,
      a.region,
      a.contact,
      a.email,
      a.phone,
      a.notes,
      a.installerCode,
      a.accountMasterId,
      a.certificationStatus,
      a.registeredPostcode,
      a.postcode,
      a.coverage,
      a.financePartner,
      a.premiumInstaller,
      route,
      routeLabel(a.routeId),
      ...contactBits,
      ...boltBits,
      ...products,
      ...(accountLinkedInstallers(a).flatMap((l) => [l.name, l.installerCode, l.notes, l.relationship])),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function filteredKeyAccounts() {
  return filteredAccounts().filter((a) => !isInstallerPortalAccount(a));
}

function filteredCertifiedInstallers() {
  return filteredAccounts().filter((a) => isCertifiedInstaller(a) && isSolarPvOrBatteryMcsInstaller(a));
}

function filteredMcsInstallerProspects() {
  return (state.data.accounts || []).filter(
    (a) => isMcsInstallerProspect(a) && isSolarPvOrBatteryMcsInstaller(a)
  );
}

function nonCertifiedInstallerCount() {
  return filteredMcsInstallerProspects().length;
}

function weightedPipeline(projects) {
  return projects.reduce((sum, p) => {
    if (CLOSED_STAGES.includes(p.stage) && p.stage !== "Won") return sum;
    if (p.stage === "Won") return sum + Number(p.value || 0);
    const prob = Number(p.probability || 0) / 100;
    return sum + Number(p.value || 0) * prob;
  }, 0);
}

function openModal(id) {
  document.getElementById(id).showModal();
}

function closeModal(id) {
  const dlg = document.getElementById(id);
  if (dlg?.open) dlg.close();
}

/* ---------- In-page workspace (tab) for CRM forms — not dialog popups ---------- */

const WORKSPACE_FORMS = {
  meeting: {
    formId: "meeting-form",
    homeId: "meeting-form-home",
    modalId: "meeting-modal",
    title: "Log meeting",
    subtitle: "Capture context, assign a company or prospect, then submit on Tesla Grid",
  },
  project: {
    formId: "project-form",
    homeId: "project-form-home",
    modalId: "project-modal",
    title: "Project",
    subtitle: "Create or edit a growth / partnership project",
  },
  account: {
    formId: "account-form",
    homeId: "account-form-home",
    modalId: "account-modal",
    title: "Company",
    subtitle: "Company, Prospect Company, or Certified Installer",
  },
  task: {
    formId: "task-form",
    homeId: "task-form-home",
    modalId: "task-modal",
    title: "Task",
    subtitle: "Assign or edit a task on a company account",
  },
  milestone: {
    formId: "milestone-form",
    homeId: "milestone-form-home",
    modalId: "milestone-modal",
    title: "Milestone",
    subtitle: "Project commitment or checkpoint",
  },
};

const MODAL_TO_WORKSPACE_KIND = Object.fromEntries(
  Object.entries(WORKSPACE_FORMS).map(([kind, cfg]) => [cfg.modalId, kind])
);

function restoreFormToHome(kind) {
  const cfg = WORKSPACE_FORMS[kind];
  if (!cfg) return;
  const form = document.getElementById(cfg.formId);
  const home = document.getElementById(cfg.homeId);
  if (!form || !home) return;
  if (form.parentElement !== home) home.appendChild(form);
  form.classList.remove("workspace-form-page", "account-form-page");
  form.classList.add("modal-card");
}

function restoreAllWorkspaceForms() {
  Object.keys(WORKSPACE_FORMS).forEach(restoreFormToHome);
  // Account may also live on market host
  restoreAccountFormToModal();
}

function isFormInWorkspace(kind) {
  const cfg = WORKSPACE_FORMS[kind];
  if (!cfg) return false;
  const form = document.getElementById(cfg.formId);
  return !!(form && form.closest("#workspace-form-host"));
}

function mountFormToWorkspace(kind) {
  const cfg = WORKSPACE_FORMS[kind];
  const host = document.getElementById("workspace-form-host");
  const form = document.getElementById(cfg?.formId);
  if (!cfg || !host || !form) return;
  // Put every other form back home first
  Object.keys(WORKSPACE_FORMS).forEach((k) => {
    if (k !== kind) restoreFormToHome(k);
  });
  if (kind !== "account") restoreAccountFormToModal();
  if (form.parentElement !== host) host.appendChild(form);
  form.classList.add("workspace-form-page");
  form.classList.remove("modal-card");
  if (kind === "account") form.classList.add("account-form-page");
}

function renderWorkspace() {
  const ws = state.workspace;
  const titleEl = document.getElementById("workspace-title");
  const subEl = document.getElementById("workspace-subtitle");
  if (!ws) {
    if (titleEl) titleEl.textContent = "Workspace";
    if (subEl) subEl.textContent = "";
    return;
  }
  const cfg = WORKSPACE_FORMS[ws.kind];
  if (titleEl) titleEl.textContent = ws.title || cfg?.title || "Workspace";
  if (subEl) subEl.textContent = ws.subtitle || cfg?.subtitle || "";
  // Keep form mounted if it drifted (e.g. after a partial restore)
  if (ws.kind && !isFormInWorkspace(ws.kind)) {
    mountFormToWorkspace(ws.kind);
  }
}

/**
 * Show a CRM form as an in-page tab (main workspace view), not a popup dialog.
 */
function openInPageWorkspace(kind, meta = {}) {
  const cfg = WORKSPACE_FORMS[kind];
  if (!cfg) return;

  // Leaving market company tab — detach form safely
  if (isAccountFormInPage() && state.marketAccountId != null && kind !== "account") {
    closeMarketAccountWorkspace({ restoreOnly: true });
  }

  const returnView =
    state.view === "workspace"
      ? state.workspace?.returnView || "dashboard"
      : state.view || "dashboard";

  state.workspace = {
    kind,
    title: meta.title || cfg.title,
    subtitle: meta.subtitle || cfg.subtitle,
    returnView,
    returnMarketCategory: state.marketCategory,
  };

  mountFormToWorkspace(kind);
  closeModal(cfg.modalId);

  if (state.view !== "workspace") {
    setView("workspace");
  } else {
    document.getElementById("view-title").textContent = state.workspace.title;
    document.getElementById("view-subtitle").textContent = state.workspace.subtitle || "";
    renderWorkspace();
  }
}

function closeWorkspace(opts = {}) {
  const ret = opts.returnView || state.workspace?.returnView || "dashboard";
  const cat = opts.returnMarketCategory || state.workspace?.returnMarketCategory;
  const returnAccountId =
    opts.returnToAccountId !== undefined
      ? opts.returnToAccountId
      : state.meetingReturnToAccountId;
  const wasMeeting = state.workspace?.kind === "meeting";
  restoreAllWorkspaceForms();
  Object.values(WORKSPACE_FORMS).forEach((cfg) => closeModal(cfg.modalId));
  state.workspace = null;
  state.meetingLockedAccountId = null;
  if (opts.restoreOnly) return;

  // Return to the company/prospect tab that started Log meeting
  if (wasMeeting && returnAccountId && !opts.skipAccountReturn) {
    state.meetingReturnToAccountId = null;
    if (ret === "market") {
      if (cat && MARKET_CATEGORY_IDS.includes(cat)) state.marketCategory = cat;
      openMarketAccountTab(returnAccountId);
    } else {
      openAccountModal(returnAccountId, { forceWorkspace: true });
    }
    return;
  }
  if (wasMeeting) state.meetingReturnToAccountId = null;

  const viewOpts = {};
  if (cat && MARKET_CATEGORY_IDS.includes(cat)) viewOpts.marketCategory = cat;
  if (state.view === "workspace") {
    setView(ret, viewOpts);
  } else if (!opts.skipRender) {
    render();
  }
}

/** Close in-page workspace if that form is open there; otherwise close its dialog. */
function closeWorkspaceOrModal(kindOrModalId) {
  const kind =
    WORKSPACE_FORMS[kindOrModalId] != null
      ? kindOrModalId
      : MODAL_TO_WORKSPACE_KIND[kindOrModalId];
  if (kind && (state.workspace?.kind === kind || isFormInWorkspace(kind))) {
    closeWorkspace();
    return true;
  }
  const modalId = kind ? WORKSPACE_FORMS[kind]?.modalId : kindOrModalId;
  if (modalId) closeModal(modalId);
  return false;
}

function setView(view, opts = {}) {
  if (state.view === "installers" && view !== "installers") {
    destroyInstallerMap();
  }
  if (state.view === "market" && view !== "market") {
    closeMarketAccountWorkspace({ restoreOnly: true });
  }
  if (state.view === "workspace" && view !== "workspace") {
    restoreAllWorkspaceForms();
    state.workspace = null;
    state.meetingLockedAccountId = null;
    state.meetingReturnToAccountId = null;
  }
  if (opts.marketCategory && MARKET_CATEGORY_IDS.includes(opts.marketCategory)) {
    if (opts.marketCategory !== state.marketCategory) {
      closeMarketAccountWorkspace({ restoreOnly: true });
      state.marketNewBuildTab = marketHasTargetList(opts.marketCategory)
        ? "targets"
        : "accounts";
    }
    state.marketCategory = opts.marketCategory;
  }
  state.view = view;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    const sameView = btn.dataset.view === view;
    const cat = btn.dataset.marketCategory;
    const active =
      sameView && (!cat || view !== "market" || cat === state.marketCategory);
    btn.classList.toggle("active", active);
  });
  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("active", el.id === `view-${view}`);
  });

  const marketMeta = marketCategoryById(state.marketCategory);
  const ws = state.workspace;
  const titles = {
    dashboard: [
      "Dashboard",
      "Current targets, pipeline, certified installers, and key account growth",
    ],
    routes: [
      "Routes to market",
      state.routesSubTab === "market-data"
        ? "Market sizing & intelligence by channel, product, customer, segment and enabler"
        : "Mindmap from Routes to market.pptx — click a node to see linked projects & accounts",
    ],
    projects: [
      "Projects",
      "Growth projects and account opportunities by product line",
    ],
    accounts: ["Key Accounts", "Strategic, growth, prospect, and partnership companies"],
    companies: [
      "Companies & Prospects",
      "Company accounts and prospect companies, including MCS installer prospects",
    ],
    installers: [
      "Certified Installers",
      "Tesla certified installers and non-certified MCS prospects — not a UK MCS register total",
    ],
    pipeline: [
      "Pipeline",
      "Stage board for projects and account opportunities (same stages)",
    ],
    calendar: ["Milestones", "Commitments and checkpoints across the portfolio"],
    market: [marketMeta.label, marketMeta.blurb],
    workspace: [
      ws?.title || "Workspace",
      ws?.subtitle || "In-page form — not a popup",
    ],
  };
  const t = titles[view] || ["Portal", ""];
  document.getElementById("view-title").textContent = t[0];
  document.getElementById("view-subtitle").textContent = t[1];
  render();
}

function productBadge(product) {
  const label = PRODUCT_LABEL[product] || product;
  const short =
    product === "Full Ecosystem" ? "Full Ecosystem" : label;
  return `<span class="badge" data-product="${escapeHtml(product)}" title="${escapeHtml(label)}">${escapeHtml(short)}</span>`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------- Current targets (dashboard) ---------- */

const TARGET_PROGRESS_KEY = "tesla-energy-gpp-target-progress-v1";

function defaultTargetProgress() {
  return {
    q4_2026_actual: "",
    q1_2027_secure_pct: "",
    eon_q3_installs: "",
    notes: "",
    updatedAt: "",
  };
}

function loadTargetProgress() {
  try {
    const raw = localStorage.getItem(TARGET_PROGRESS_KEY);
    if (!raw) return defaultTargetProgress();
    return { ...defaultTargetProgress(), ...JSON.parse(raw) };
  } catch {
    return defaultTargetProgress();
  }
}

function saveTargetProgress(progress) {
  try {
    localStorage.setItem(
      TARGET_PROGRESS_KEY,
      JSON.stringify({ ...progress, updatedAt: new Date().toISOString() })
    );
  } catch {
    /* ignore */
  }
}

function currentTargetsConfig() {
  const cfg = (typeof window !== "undefined" && window.GPP_CONFIG?.currentTargets) || {};
  return {
    updatedAt: cfg.updatedAt || "",
    q4_2026: {
      id: "q4-2026-units",
      title: "Q4 2026 volume",
      period: "Q4 2026",
      unit: "units",
      hqTarget: 8100,
      forecastTarget: 7200,
      description: "HQ commitment vs internal forecast for Q4 deliveries / installs.",
      ...(cfg.q4_2026 || {}),
    },
    q1_2027_pipeline: {
      id: "q1-2027-pipeline",
      title: "Q1 2027 pipeline",
      period: "Q1 2027",
      targetPct: 75,
      description: "Secure 75% of the Q1 2027 pipeline (committed / high-confidence coverage).",
      ...(cfg.q1_2027_pipeline || {}),
    },
    eon_next_q3: {
      id: "eon-next-q3",
      title: "E.ON Next Services",
      period: "Q3",
      partner: "E.ON Next Services",
      targetInstalls: 150,
      description: "Grow deployments past 150 installations in Q3.",
      ...(cfg.eon_next_q3 || {}),
    },
  };
}

function parseTargetNum(val) {
  if (val == null || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

function formatTargetUnits(n) {
  if (n == null || n === "") return "—";
  return Number(n).toLocaleString("en-GB");
}

function targetStatusFromPct(pct) {
  if (pct == null || Number.isNaN(pct)) return { label: "Not tracked", className: "target-status-idle" };
  if (pct >= 100) return { label: "On track / met", className: "target-status-met" };
  if (pct >= 75) return { label: "On track", className: "target-status-good" };
  if (pct >= 40) return { label: "In progress", className: "target-status-mid" };
  return { label: "Behind", className: "target-status-risk" };
}

function targetProgressBarHtml(pct, opts = {}) {
  const { tone = "primary", label = "" } = opts;
  const clamped = Math.max(0, Math.min(100, pct == null || Number.isNaN(pct) ? 0 : pct));
  const show = pct != null && !Number.isNaN(pct);
  return `
    <div class="target-bar-row">
      ${label ? `<span class="target-bar-label">${escapeHtml(label)}</span>` : ""}
      <div class="target-bar-track" role="progressbar" aria-valuenow="${show ? Math.round(clamped) : 0}" aria-valuemin="0" aria-valuemax="100">
        <div class="target-bar-fill tone-${escapeHtml(tone)}" style="width:${show ? clamped : 0}%"></div>
      </div>
      <span class="target-bar-pct">${show ? `${Math.round(clamped)}%` : "—"}</span>
    </div>`;
}

function powerBiQ4PacingFromRecord(rec) {
  if (!rec || typeof rec !== "object") return null;
  const quarter = Number(rec.quarter);
  const year = Number(rec.year);
  if (quarter !== 4 || year !== 2026) return null;
  const named = parseTargetNum(rec.q4PacingUnits);
  if (named != null) return named;
  return parseTargetNum(rec.pacing);
}

function publishedPowerBiQ4PacingRecord() {
  const bundled = typeof window !== "undefined" ? window.GPP_UK_ACTUAL_SALES : null;
  if (powerBiQ4PacingFromRecord(bundled) != null) return bundled;
  const saved = loadUkSales();
  if (powerBiQ4PacingFromRecord(saved) != null) return saved;
  return null;
}

function publishedPowerBiQ4PacingUnits() {
  return powerBiQ4PacingFromRecord(publishedPowerBiQ4PacingRecord());
}

/** Delivered units only. A pacing figure stored in actualUnits is not an actual. */
function ukSalesDeliveredUnits(rec) {
  if (!rec) return null;
  const units = parseTargetNum(rec.actualUnits);
  if (units == null) return null;
  const pacing = powerBiQ4PacingFromRecord(rec);
  if (pacing != null && units === pacing) return null;
  return units;
}

function publishedUkQ4SalesRecord() {
  const bundled = typeof window !== "undefined" ? window.GPP_UK_ACTUAL_SALES : null;
  const saved = loadUkSales();
  for (const rec of [saved, bundled]) {
    if (!rec) continue;
    if (ukSalesDeliveredUnits(rec) == null) continue;
    const quarter = Number(rec.quarter);
    const year = Number(rec.year);
    if (quarter === 4 && year === 2026) return rec;
  }
  return null;
}

function publishedUkQ4ActualUnits() {
  const rec = publishedUkQ4SalesRecord();
  return rec ? ukSalesDeliveredUnits(rec) : null;
}

function renderCurrentTargetsDashboard() {
  const t = currentTargetsConfig();
  const progress = loadTargetProgress();
  const q4 = t.q4_2026;
  const pipe = t.q1_2027_pipeline;
  const eon = t.eon_next_q3;

  const typedQ4Actual = parseTargetNum(progress.q4_2026_actual);
  const publishedQ4Actual = publishedUkQ4ActualUnits();
  const q4Actual = typedQ4Actual != null ? typedQ4Actual : publishedQ4Actual;
  const q4ActualFromReport = typedQ4Actual == null && publishedQ4Actual != null;
  const hqPct = q4Actual != null && q4.hqTarget ? (q4Actual / q4.hqTarget) * 100 : null;
  const fcPct = q4Actual != null && q4.forecastTarget ? (q4Actual / q4.forecastTarget) * 100 : null;
  const q4Status = targetStatusFromPct(fcPct != null ? fcPct : hqPct);

  const securePct = parseTargetNum(progress.q1_2027_secure_pct);
  const pipeGoal = Number(pipe.targetPct) || 75;
  const pipeVsGoal = securePct != null ? (securePct / pipeGoal) * 100 : null;
  const pipeStatus = targetStatusFromPct(
    securePct == null ? null : securePct >= pipeGoal ? 100 : (securePct / pipeGoal) * 100
  );

  const eonActual = parseTargetNum(progress.eon_q3_installs);
  const eonGoal = Number(eon.targetInstalls) || 150;
  const eonPct = eonActual != null ? (eonActual / eonGoal) * 100 : null;
  const eonStatus = targetStatusFromPct(eonPct);

  const gapToHq = q4Actual != null ? Math.max(0, q4.hqTarget - q4Actual) : null;
  const gapToFc = q4Actual != null ? Math.max(0, q4.forecastTarget - q4Actual) : null;
  const eonGap = eonActual != null ? Math.max(0, eonGoal + 1 - eonActual) : null;

  return `
    <div class="panel current-targets-panel">
      <div class="panel-header">
        <h2>Current Targets</h2>
        <button type="button" class="btn sm secondary" id="dash-targets-edit-btn">Update progress</button>
      </div>
      <div class="panel-body">
        <div class="current-targets-grid">
          <article class="target-card" data-target="${escapeHtml(q4.id)}">
            <div class="target-card-top">
              <span class="target-period">${escapeHtml(q4.period)}</span>
              <span class="target-status ${q4Status.className}">${escapeHtml(q4Status.label)}</span>
            </div>
            <h3 class="target-card-title">${escapeHtml(q4.title)}</h3>
            <div class="target-dual-metrics">
              <div class="target-metric">
                <div class="target-metric-label">HQ target</div>
                <div class="target-metric-value">${formatTargetUnits(q4.hqTarget)}</div>
                <div class="target-metric-unit">${escapeHtml(q4.unit || "units")}</div>
              </div>
              <div class="target-metric highlight">
                <div class="target-metric-label">Forecast target</div>
                <div class="target-metric-value">${formatTargetUnits(q4.forecastTarget)}</div>
                <div class="target-metric-unit">${escapeHtml(q4.unit || "units")}</div>
              </div>
            </div>
            <div class="target-actual-line">
              Actual:
              <strong>${q4Actual != null ? formatTargetUnits(q4Actual) : "—"}</strong>
              ${q4.unit ? ` ${escapeHtml(q4.unit)}` : ""}
              ${q4ActualFromReport ? ` <span class="muted">· Sales Pacing GB</span>` : ""}
              ${
                gapToFc != null && gapToFc > 0
                  ? ` · <span class="muted">${formatTargetUnits(gapToFc)} to forecast</span>`
                  : gapToFc === 0 && q4Actual != null
                    ? ` · <span class="target-met-note">Forecast met</span>`
                    : ""
              }
              ${
                gapToHq != null && gapToHq > 0
                  ? ` · <span class="muted">${formatTargetUnits(gapToHq)} to HQ</span>`
                  : gapToHq === 0 && q4Actual != null
                    ? ` · <span class="target-met-note">HQ met</span>`
                    : ""
              }
            </div>
            ${targetProgressBarHtml(fcPct, { tone: "forecast", label: "vs Forecast" })}
            ${targetProgressBarHtml(hqPct, { tone: "hq", label: "vs HQ" })}
          </article>

          <article class="target-card" data-target="${escapeHtml(pipe.id)}">
            <div class="target-card-top">
              <span class="target-period">${escapeHtml(pipe.period)}</span>
              <span class="target-status ${pipeStatus.className}">${escapeHtml(pipeStatus.label)}</span>
            </div>
            <h3 class="target-card-title">${escapeHtml(pipe.title)}</h3>
            <div class="target-hero-metric">
              <div class="target-hero-value">${escapeHtml(String(pipeGoal))}%</div>
              <div class="target-hero-label">of Q1 2027 pipeline secured</div>
            </div>
            <div class="target-actual-line">
              Secured now:
              <strong>${securePct != null ? `${formatTargetUnits(securePct)}%` : "—"}</strong>
              ${
                securePct != null && securePct < pipeGoal
                  ? ` · <span class="muted">${formatTargetUnits(Math.max(0, pipeGoal - securePct))} pp to go</span>`
                  : securePct != null && securePct >= pipeGoal
                    ? ` · <span class="target-met-note">Goal met</span>`
                    : ""
              }
            </div>
            ${targetProgressBarHtml(securePct, { tone: "pipeline", label: "% secured" })}
            ${targetProgressBarHtml(pipeVsGoal, { tone: "primary", label: "vs 75% goal" })}
          </article>

          <article class="target-card" data-target="${escapeHtml(eon.id)}">
            <div class="target-card-top">
              <span class="target-period">${escapeHtml(eon.period)}</span>
              <span class="target-status ${eonStatus.className}">${escapeHtml(eonStatus.label)}</span>
            </div>
            <h3 class="target-card-title">${escapeHtml(eon.partner || eon.title)}</h3>
            <div class="target-hero-metric">
              <div class="target-hero-value">${formatTargetUnits(eonGoal)}+</div>
              <div class="target-hero-label">installations in ${escapeHtml(eon.period)}</div>
            </div>
            <div class="target-actual-line">
              Deployments:
              <strong>${eonActual != null ? formatTargetUnits(eonActual) : "—"}</strong>
              ${
                eonActual != null && eonActual > eonGoal
                  ? ` · <span class="target-met-note">Past ${formatTargetUnits(eonGoal)}</span>`
                  : eonGap != null && eonGap > 0
                    ? ` · <span class="muted">${formatTargetUnits(eonGap)} to clear ${formatTargetUnits(eonGoal)}</span>`
                    : eonActual != null && eonActual === eonGoal
                      ? ` · <span class="muted">At ${formatTargetUnits(eonGoal)} — push past</span>`
                      : ""
              }
            </div>
            ${targetProgressBarHtml(eonPct, { tone: "partner", label: "vs 150+" })}
            <div class="target-card-footer">
              <button type="button" class="btn sm secondary" data-goto="accounts">Key accounts</button>
              <button type="button" class="btn sm ghost" data-goto="pipeline">Pipeline</button>
            </div>
          </article>
        </div>
      </div>
    </div>`;
}

function openTargetsProgressModal() {
  const t = currentTargetsConfig();
  const progress = loadTargetProgress();
  const form = document.getElementById("targets-progress-form");
  if (!form) return;
  form.q4_2026_actual.value =
    progress.q4_2026_actual === "" || progress.q4_2026_actual == null
      ? ""
      : String(progress.q4_2026_actual);
  form.q1_2027_secure_pct.value =
    progress.q1_2027_secure_pct === "" || progress.q1_2027_secure_pct == null
      ? ""
      : String(progress.q1_2027_secure_pct);
  form.eon_q3_installs.value =
    progress.eon_q3_installs === "" || progress.eon_q3_installs == null
      ? ""
      : String(progress.eon_q3_installs);
  form.notes.value = progress.notes || "";
  const hqHint = form.querySelector("[data-hint='q4']");
  if (hqHint) {
    hqHint.textContent = `Compared to HQ ${formatTargetUnits(t.q4_2026.hqTarget)} and forecast ${formatTargetUnits(t.q4_2026.forecastTarget)}`;
  }
  const pipeHint = form.querySelector("[data-hint='pipeline']");
  if (pipeHint) {
    pipeHint.textContent = `Goal: secure ${t.q1_2027_pipeline.targetPct}% of Q1 2027 pipeline`;
  }
  const eonHint = form.querySelector("[data-hint='eon']");
  if (eonHint) {
    eonHint.textContent = `Grow past ${formatTargetUnits(t.eon_next_q3.targetInstalls)} installations in ${t.eon_next_q3.period}`;
  }
  openModal("targets-progress-modal");
}

function saveTargetsProgressFromForm(form) {
  saveTargetProgress({
    ...loadTargetProgress(),
    q4_2026_actual: form.q4_2026_actual?.value?.trim() ?? "",
    q1_2027_secure_pct: form.q1_2027_secure_pct?.value?.trim() ?? "",
    eon_q3_installs: form.eon_q3_installs?.value?.trim() ?? "",
    notes: form.notes?.value?.trim() ?? "",
  });
  toast("Target progress saved");
  return true;
}

/* ---------- UK actual sales (Power BI, manual) ---------- */

const UK_SALES_KEY = "tesla-energy-gpp-uk-actual-sales-v1";
const UK_SALES_STALE_MS = 24 * 60 * 60 * 1000;
const DEFAULT_UK_SALES_REPORT_URL =
  "https://app.powerbi.com/groups/me/apps/00c62f12-b162-4609-a9f9-46ed607fdb56/reports/41211d46-2842-464b-8df3-e051f0447c5c/d6e9fb307096305235c6?redirectedFromSignup=1&experience=power-bi";

let ukSalesPublishedChecked = false;

function getUkSalesReportUrl() {
  return getConfig().ukActualSalesReportUrl || DEFAULT_UK_SALES_REPORT_URL;
}

function safeHttpUrl(url, fallback) {
  try {
    const u = new URL(url);
    if (u.protocol === "https:" || u.protocol === "http:") return u.href;
  } catch {
    /* ignore */
  }
  return fallback;
}

function getUkSalesDataUrl() {
  return getConfig().ukActualSalesDataUrl || "./data/uk-actual-sales.json";
}

function calendarQuarter(date = new Date()) {
  return {
    quarter: Math.floor(date.getMonth() / 3) + 1,
    year: date.getFullYear(),
  };
}

function ukSalesQuarterLabel(quarter, year) {
  const q = Number(quarter);
  const y = Number(year);
  if (!q || !y) return "current quarter";
  return `Q${q} ${y}`;
}

function emptyUkSalesRecord() {
  return {
    quarter: null,
    year: null,
    country: "UK",
    actualSales: null,
    actualUnits: null,
    q4PacingUnits: null,
    pacing: null,
    forecast: null,
    hqTarget: null,
    forecastPct: null,
    hqPacingPct: null,
    runOut: null,
    currency: "GBP",
    unit: "units",
    updatedAt: "",
    source: getUkSalesReportUrl(),
    report: "",
    orderToForecast: null,
    notes: "",
  };
}

function parseSalesNumber(val) {
  if (val == null || val === "") return null;
  if (typeof val === "number") return Number.isFinite(val) ? val : null;
  let s = String(val).trim();
  if (!s || s === "—" || s === "-" || /^n\/?a$/i.test(s) || /^null$/i.test(s)) return null;
  const neg = /^\(.*\)$/.test(s);
  s = s.replace(/[£$€,\s]/g, "").replace(/[()]/g, "");
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  return neg ? -Math.abs(n) : n;
}

function ukCountryOk(val) {
  if (val == null || String(val).trim() === "") return true;
  const c = String(val).trim().toLowerCase();
  return c === "uk" || c === "gb" || c === "united kingdom" || c === "great britain";
}

function normalizeUkSales(raw) {
  const base = emptyUkSalesRecord();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
  const quarter = Number(raw.quarter ?? raw.q);
  const year = Number(raw.year);
  const actual = parseSalesNumber(raw.actualSales ?? raw.actual ?? raw.sales ?? raw.value);
  const units = parseSalesNumber(raw.actualUnits ?? raw.units);
  const q4PacingUnits = parseSalesNumber(raw.q4PacingUnits);
  const pacing = parseSalesNumber(raw.pacing) ?? q4PacingUnits;
  const currency = String(raw.currency || base.currency)
    .trim()
    .toUpperCase();
  const otf = raw.orderToForecast && typeof raw.orderToForecast === "object" ? raw.orderToForecast : null;
  return {
    quarter: quarter >= 1 && quarter <= 4 ? quarter : null,
    year: year >= 2020 && year <= 2100 ? year : null,
    country: "UK",
    actualSales: actual,
    actualUnits: units,
    q4PacingUnits,
    pacing,
    forecast: parseSalesNumber(raw.forecast),
    hqTarget: parseSalesNumber(raw.hqTarget),
    forecastPct: parseSalesNumber(raw.forecastPct),
    hqPacingPct: parseSalesNumber(raw.hqPacingPct),
    runOut: parseSalesNumber(raw.runOut),
    currency: /^[A-Z]{3}$/.test(currency) ? currency : "GBP",
    unit: "units",
    updatedAt: raw.updatedAt || raw.updated || "",
    source: typeof raw.source === "string" && raw.source.trim() ? raw.source.trim() : base.source,
    report: typeof raw.report === "string" ? raw.report : "",
    orderToForecast: otf,
    notes: typeof raw.notes === "string" ? raw.notes : "",
  };
}

function loadUkSales() {
  try {
    const raw = localStorage.getItem(UK_SALES_KEY);
    if (!raw) return emptyUkSalesRecord();
    return normalizeUkSales(JSON.parse(raw));
  } catch {
    return emptyUkSalesRecord();
  }
}

function saveUkSales(record, opts = {}) {
  const stored = normalizeUkSales(record);
  if (!opts.keepUpdatedAt || !stored.updatedAt) stored.updatedAt = new Date().toISOString();
  if (
    stored.actualSales == null &&
    stored.actualUnits == null &&
    stored.q4PacingUnits == null &&
    stored.pacing == null
  ) {
    return false;
  }
  if (!stored.quarter || !stored.year) return false;
  try {
    localStorage.setItem(UK_SALES_KEY, JSON.stringify(stored));
  } catch {
    /* ignore quota */
  }
  return true;
}

function clearUkSales() {
  try {
    localStorage.removeItem(UK_SALES_KEY);
  } catch {
    /* ignore */
  }
}

function ukSalesHasFigure(record) {
  return Boolean(
    record &&
      record.quarter &&
      record.year &&
      (record.actualSales != null ||
        record.actualUnits != null ||
        record.q4PacingUnits != null ||
        record.pacing != null)
  );
}

function ukSalesAgeMs(updatedAt) {
  if (!updatedAt) return Infinity;
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(updatedAt))) {
    const end = new Date(`${updatedAt}T23:59:59`);
    const t = end.getTime();
    return Number.isFinite(t) ? Date.now() - t : Infinity;
  }
  const t = new Date(updatedAt).getTime();
  return Number.isFinite(t) ? Date.now() - t : Infinity;
}

function ukSalesIsStale(record) {
  if (!ukSalesHasFigure(record)) return false;
  return ukSalesAgeMs(record.updatedAt) > UK_SALES_STALE_MS;
}

function formatUkSalesAmount(n, currency) {
  if (n == null || !Number.isFinite(Number(n))) return "—";
  const value = Number(n);
  const digits = Number.isInteger(value) ? 0 : 2;
  try {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: currency || "GBP",
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(value);
  } catch {
    return `${value.toLocaleString("en-GB")} ${currency || "GBP"}`;
  }
}

function formatUkSalesUpdated(iso) {
  if (!iso) return "not yet";
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(iso))) return formatDate(iso);
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function parseUkSalesCsv(text) {
  const lines = String(text)
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim());
  if (lines.length < 2) return null;
  const split = (line) => line.split(",").map((cell) => cell.trim().replace(/^"|"$/g, ""));
  const headers = split(lines[0]).map((h) => h.toLowerCase());
  if (!headers.some((h) => h === "actualsales" || h === "actual" || h === "sales")) return null;
  const cells = split(lines[1]);
  const row = {};
  headers.forEach((h, i) => {
    row[h] = cells[i] ?? "";
  });
  return {
    quarter: row.quarter || row.q,
    year: row.year,
    country: row.country,
    actualSales: row.actualsales ?? row.actual ?? row.sales,
    currency: row.currency,
    updatedAt: row.updatedat || row.updated || "",
    source: row.source || "",
  };
}

function parseUkSalesPayload(text) {
  const raw = String(text || "").trim();
  if (!raw) return { error: "Nothing to read." };
  if (raw.startsWith("{") || raw.startsWith("[")) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return { error: "That JSON could not be parsed." };
    }
    const row = Array.isArray(data) ? data[0] : data.records?.[0] || data;
    if (!row || typeof row !== "object") return { error: "JSON did not contain a sales record." };
    if (!ukCountryOk(row.country)) return { error: "Only a UK figure can be saved here." };
    return { record: normalizeUkSales(row) };
  }
  if (raw.includes(",") && /actual|quarter/i.test(raw.split(/\r?\n/)[0] || "")) {
    const row = parseUkSalesCsv(raw);
    if (!row) return { error: "CSV needs a header row with actualSales." };
    if (!ukCountryOk(row.country)) return { error: "Only a UK figure can be saved here." };
    return { record: normalizeUkSales(row) };
  }
  const n = parseSalesNumber(raw);
  if (n == null) return { error: "Paste a number, or CSV/JSON with actualSales." };
  return { record: normalizeUkSales({ actualSales: n }) };
}

function adoptUkSalesIfNewer(raw) {
  const next = normalizeUkSales(raw);
  if (!ukSalesHasFigure(next)) return false;
  const current = loadUkSales();
  if (ukSalesHasFigure(current)) {
    const nextT = new Date(next.updatedAt || 0).getTime();
    const curT = new Date(current.updatedAt || 0).getTime();
    if (Number.isFinite(curT) && nextT <= curT) return false;
  }
  return saveUkSales(next, { keepUpdatedAt: Boolean(next.updatedAt) });
}

function loadPublishedUkActualSales() {
  if (ukSalesPublishedChecked) return Promise.resolve(false);
  ukSalesPublishedChecked = true;
  const bundled = typeof window !== "undefined" ? window.GPP_UK_ACTUAL_SALES : null;
  let changed = adoptUkSalesIfNewer(bundled);
  if (window.location.protocol === "file:") return Promise.resolve(changed);
  return fetch(getUkSalesDataUrl(), { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && adoptUkSalesIfNewer(data)) changed = true;
      if (changed && state.view === "dashboard") {
        renderDashboard();
        bindDynamicHandlers();
      }
      return changed;
    })
    .catch(() => changed);
}

function renderUkActualSalesCard() {
  const year = dashboardSelectedSalesYear();
  const pacingRecord = year === 2026 ? publishedPowerBiQ4PacingRecord() : null;
  const pacingUnits = year === 2026 ? powerBiQ4PacingFromRecord(pacingRecord) : null;
  const saved = ukSalesRecordForYear(year);
  const money = saved && saved.actualSales != null ? saved.actualSales : null;
  const delivered = saved ? ukSalesDeliveredUnits(saved) : null;
  const hasPacing = pacingUnits != null;
  const has = hasPacing || money != null || delivered != null;
  const statusRecord = hasPacing ? pacingRecord : saved;
  const stale = has && statusRecord ? ukSalesIsStale(statusRecord) : false;
  const title = hasPacing
    ? `UK sales · ${ukSalesQuarterLabel(pacingRecord.quarter, pacingRecord.year)}`
    : saved
      ? `UK sales · ${ukSalesQuarterLabel(saved.quarter, saved.year)}`
      : `UK sales · ${year}`;
  const status = !has
    ? null
    : stale
      ? { label: "Stale", className: "target-status-risk" }
      : { label: "Updated", className: "target-status-good" };
  const reportUrl = safeHttpUrl((hasPacing && pacingRecord?.source) || saved?.source, getUkSalesReportUrl());
  const unitsLabel = hasPacing ? "Q4 pacing · units" : "Delivered · units";
  const unitsText = hasPacing
    ? escapeHtml(formatTargetUnits(pacingUnits))
    : delivered != null
      ? escapeHtml(formatTargetUnits(delivered))
      : "";
  const unitsEmpty = !hasPacing && delivered == null;

  return `
    <div class="panel uk-sales-panel">
      <div class="panel-header">
        <h2>${escapeHtml(title)}</h2>
        <div class="panel-header-actions">
          ${status ? `<span class="target-status ${status.className}">${escapeHtml(status.label)}</span>` : ""}
          <button type="button" class="btn sm secondary" id="dash-uk-sales-refresh">Refresh</button>
          <button type="button" class="btn sm primary" id="dash-uk-sales-update">Update from Power BI</button>
        </div>
      </div>
      <div class="panel-body">
        ${
          has
            ? `<div class="uk-sales-figures">
                <div class="uk-sales-figure">
                  <div class="label">${escapeHtml(unitsLabel)}</div>
                  <div class="value${unitsEmpty ? " is-empty" : ""}">${unitsEmpty ? "No sales on file" : unitsText}</div>
                </div>
                <div class="uk-sales-figure">
                  <div class="label">Sales · ${escapeHtml(saved?.currency || "GBP")}</div>
                  <div class="value${money == null ? " is-empty" : ""}">${
                    money == null ? "No sales on file" : escapeHtml(formatUkSalesAmount(money, saved.currency))
                  }</div>
                </div>
              </div>
              <p class="muted small uk-sales-source"><a href="${escapeHtml(reportUrl)}" target="_blank" rel="noopener noreferrer">Power BI · Sales Pacing</a></p>`
            : `<p class="muted">No sales on file</p>`
        }
      </div>
    </div>`;
}

function openUkSalesReport() {
  window.open(getUkSalesReportUrl(), "_blank", "noopener,noreferrer");
}

function fillUkSalesForm(record) {
  const form = document.getElementById("uk-sales-form");
  if (!form) return;
  const cal = calendarQuarter();
  const has = ukSalesHasFigure(record);
  form.quarter.value = String(has ? record.quarter : cal.quarter);
  form.year.value = String(has ? record.year : cal.year);
  form.actual.value = record?.actualSales != null ? String(record.actualSales) : "";
  form.currency.value = ["GBP", "EUR", "USD"].includes(record?.currency) ? record.currency : "GBP";
  if (form.paste) form.paste.value = "";
  const link = document.getElementById("uk-sales-report-link");
  if (link) link.href = getUkSalesReportUrl();
}

function applyParsedUkSalesToForm(parsed) {
  const form = document.getElementById("uk-sales-form");
  if (!form || !parsed?.record) return false;
  const rec = parsed.record;
  if (rec.quarter) form.quarter.value = String(rec.quarter);
  if (rec.year) form.year.value = String(rec.year);
  if (rec.actualSales != null) form.actual.value = String(rec.actualSales);
  if (["GBP", "EUR", "USD"].includes(rec.currency)) form.currency.value = rec.currency;
  return rec.actualSales != null && rec.quarter && rec.year;
}

function openUkSalesModal() {
  fillUkSalesForm(loadUkSales());
  openModal("uk-sales-modal");
}

function ukSalesRecordFromForm(form) {
  const typed = form.actual.value.trim();
  if (!typed) {
    const paste = form.paste?.value?.trim() || "";
    if (!paste) return { error: "Enter the UK quarter actual, or paste CSV/JSON first." };
    const parsed = parseUkSalesPayload(paste);
    if (parsed.error) return parsed;
    const merged = normalizeUkSales({
      ...parsed.record,
      quarter: parsed.record.quarter || Number(form.quarter.value),
      year: parsed.record.year || Number(form.year.value),
      currency: parsed.record.currency || form.currency.value || "GBP",
      country: "UK",
      source: getUkSalesReportUrl(),
      updatedAt: "",
    });
    if (!ukSalesHasFigure(merged)) {
      return { error: "Paste needs a numeric actual, plus quarter and year (or set those on the form)." };
    }
    return { record: merged };
  }
  const actual = parseSalesNumber(typed);
  if (actual == null) return { error: "Actual sales must be a number from the report." };
  const record = normalizeUkSales({
    quarter: Number(form.quarter.value),
    year: Number(form.year.value),
    country: "UK",
    actualSales: actual,
    currency: form.currency.value || "GBP",
    updatedAt: "",
    source: getUkSalesReportUrl(),
  });
  if (!ukSalesHasFigure(record)) return { error: "Quarter, year, and a numeric actual are required." };
  return { record };
}

/* ---------- Renderers ---------- */

/** Years with a real series already on file. No invented quarters or totals. */
function dashboardSalesYears() {
  const years = new Set();
  const dist = distributorSalesOverview();
  const ci = ciDeliveredOverview();
  if ((dist && dist.overall != null) || (ci && ci.hasData) || publishedPowerBiQ4PacingUnits() != null) {
    years.add(2026);
  }
  [2023, 2024, 2025].forEach((year) => {
    if (dashboardReportedVolume(year)) years.add(year);
  });
  const saved = loadUkSales();
  if (ukSalesHasFigure(saved) && saved.year) years.add(Number(saved.year));
  const bundled = typeof window !== "undefined" ? window.GPP_UK_ACTUAL_SALES : null;
  const published = bundled ? normalizeUkSales(bundled) : null;
  if (ukSalesHasFigure(published) && published.year) years.add(Number(published.year));
  if (!years.size) years.add(2026);
  return [...years].filter((year) => Number.isFinite(year)).sort((a, b) => a - b);
}

function dashboardSelectedSalesYear() {
  const years = dashboardSalesYears();
  const selected = Number(state.dashboardSalesYear);
  if (years.includes(selected)) return selected;
  return years.includes(2026) ? 2026 : years[years.length - 1];
}

function dashboardReportedRows() {
  const accounts = (state.data?.accounts || []).filter(
    (a) => isCertifiedInstaller(a) && isSolarPvOrBatteryMcsInstaller(a)
  );
  const anyReported = accounts.some(
    (a) =>
      installerReportedPresent(a?.volume2023) ||
      installerReportedPresent(a?.volume2024) ||
      installerReportedPresent(a?.volume2025)
  );
  if (anyReported) return accounts;
  const master = typeof window !== "undefined" ? window.GPP_CI_MASTER?.installers : null;
  return Array.isArray(master) ? master : [];
}

/** CI master-list reported volume for one year. Null when that year is blank. */
function dashboardReportedVolume(year) {
  const key = `volume${year}`;
  if (key !== "volume2023" && key !== "volume2024" && key !== "volume2025") return null;
  let total = 0;
  let count = 0;
  dashboardReportedRows().forEach((row) => {
    if (!installerReportedPresent(row?.[key])) return;
    const n = Number(row[key]);
    if (!Number.isFinite(n)) return;
    total += n;
    count += 1;
  });
  return count ? { total, count } : null;
}

function ukSalesRecordForYear(year) {
  const saved = loadUkSales();
  if (ukSalesHasFigure(saved) && Number(saved.year) === year) return saved;
  const bundled = typeof window !== "undefined" ? window.GPP_UK_ACTUAL_SALES : null;
  const published = bundled ? normalizeUkSales(bundled) : null;
  if (ukSalesHasFigure(published) && Number(published.year) === year) return published;
  return null;
}

function dashboardYearSwitchHtml(selected) {
  return `<div class="dash-year-switch" role="group" aria-label="Sales year">${dashboardSalesYears()
    .map(
      (year) =>
        `<button type="button" class="chip-btn${year === selected ? " active" : ""}" data-dash-sales-year="${year}" aria-pressed="${
          year === selected ? "true" : "false"
        }">${year}</button>`
    )
    .join("")}</div>`;
}

function dashboardSalesProductsOpen() {
  return state.dashboardSalesProducts === true;
}

function dashboardProductToggleHtml() {
  const open = dashboardSalesProductsOpen();
  return `<button type="button" class="chip-btn${open ? " active" : ""}" data-dash-sales-products aria-pressed="${
    open ? "true" : "false"
  }" aria-label="PW3 and PW3X">PW3 / PW3X</button>`;
}

function dashboardSalesToolsHtml(year) {
  return `<div class="dash-sales-tools">${dashboardProductToggleHtml()}${dashboardYearSwitchHtml(year)}</div>`;
}

/** Direct and Distribution as the primary pair under the combined total. */
function dashboardChannelHtml(direct, distribution, opts = {}) {
  const { directTag = "", distributionTag = "" } = opts;
  const fmt = (n) => (n == null ? "—" : formatInstallerVolume(n) || "0");
  const fig = (label, value, tag) => {
    const tagHtml = tag ? ` <span class="stat-channel-tag">${escapeHtml(tag)}</span>` : "";
    return `<div class="stat-channel-fig"><span class="stat-channel-n">${escapeHtml(fmt(value))}${tagHtml}</span><span class="stat-channel-l">${escapeHtml(
      label
    )}</span></div>`;
  };
  if (direct == null && distribution == null) return "";
  return `<div class="stat-channel">${fig("Direct", direct, directTag)}${fig("Distribution", distribution, distributionTag)}</div>`;
}

/** Product lines. Empty unless the section toggle is open and a row exists. */
function dashboardProductSplitHtml(rows) {
  if (!dashboardSalesProductsOpen()) return "";
  const fmt = (n) => (n == null ? "—" : formatInstallerVolume(n) || "0");
  const items = (rows || []).filter((row) => row && (row.note || row.name));
  if (!items.length) return "";
  const body = items
    .map((row) => {
      if (!row.name) return `<div class="stat-split-note">${escapeHtml(row.note)}</div>`;
      const pace = row.pace ? " stat-split-pace" : "";
      const suffix = row.tag ? ` ${row.tag}` : "";
      return `<div class="stat-split-line${pace}"><span>${escapeHtml(row.name)}</span><span>${escapeHtml(fmt(row.value))}${escapeHtml(
        suffix
      )}</span></div>`;
    })
    .join("");
  return `<div class="stat-products stat-split">${body}</div>`;
}

function dashboardNoProductSplitHtml() {
  if (!dashboardSalesProductsOpen()) return "";
  return `<p class="muted small dist-sales-overview-note">No PW3 / PW3X split on file</p>`;
}

/** Master-list quarter columns. Null when that year has no quarterly source. */
function dashboardReportedQuarterRecord(year) {
  const years = typeof window !== "undefined" ? window.GPP_CI_REPORTED_QUARTERS?.byYear : null;
  const row = years ? years[year] || years[String(year)] : null;
  if (!row?.quarters) return null;
  const present = ["q1", "q2", "q3", "q4"].some((key) => row.quarters[key]?.total != null);
  return present ? row : null;
}

/** Annual master-list row with no quarter columns. Null when the year is quarterly. */
function dashboardReportedAnnual(year) {
  const years = typeof window !== "undefined" ? window.GPP_CI_REPORTED_QUARTERS?.byYear : null;
  const row = years ? years[year] || years[String(year)] : null;
  if (!row || row.quarters) return null;
  if (row.total == null && row.direct == null && row.distribution == null) return null;
  return row;
}

function dashboardReportedQuarterCard(total, label, direct, distribution) {
  const fmt = (n) => (n == null ? "—" : formatInstallerVolume(n) || "0");
  return `<div class="market-stat">
      <div class="stat-value">${fmt(total)}</div>
      <div class="stat-label">${escapeHtml(label)}</div>
      ${dashboardChannelHtml(direct, distribution)}
    </div>`;
}

/** Earlier years: reported volume or a saved actual. No invented quarters, no 2026 pace. */
function dashboardPriorYearSalesHtml(year) {
  const series = dashboardReportedQuarterRecord(year);
  const annual = dashboardReportedAnnual(year);
  const reported = dashboardReportedVolume(year);
  const uk = ukSalesRecordForYear(year);
  const fmt = (n) => (n == null ? "—" : formatInstallerVolume(n) || "0");
  const cards = [];
  if (series) {
    [
      ["q1", "Q1"],
      ["q2", "Q2"],
      ["q3", "Q3"],
      ["q4", "Q4"],
    ].forEach(([key, label]) => {
      const q = series.quarters[key] || {};
      cards.push(
        dashboardReportedQuarterCard(
          q.total ?? null,
          `${year} ${label} · reported`,
          q.direct ?? null,
          q.distribution ?? null
        )
      );
    });
    cards.push(
      dashboardReportedQuarterCard(
        series.total ?? null,
        `Overall · ${year} reported`,
        series.direct ?? null,
        series.distribution ?? null
      )
    );
  } else if (annual) {
    cards.push(
      dashboardReportedQuarterCard(
        annual.total ?? null,
        `${year} · reported`,
        annual.direct ?? null,
        annual.distribution ?? null
      )
    );
  } else if (reported) {
    cards.push(`<div class="market-stat">
      <div class="stat-value">${fmt(reported.total)}</div>
      <div class="stat-label">${year} · reported volume</div>
      <p class="muted small dist-sales-overview-note">Annual total only</p>
    </div>`);
  }
  const money = uk && uk.actualSales != null ? uk.actualSales : null;
  const delivered = uk ? ukSalesDeliveredUnits(uk) : null;
  if (delivered != null) {
    cards.push(`<div class="market-stat">
      <div class="stat-value">${escapeHtml(formatTargetUnits(delivered))}</div>
      <div class="stat-label">${escapeHtml(ukSalesQuarterLabel(uk.quarter, uk.year))} · delivered units</div>
    </div>`);
  }
  if (money != null) {
    cards.push(`<div class="market-stat">
      <div class="stat-value">${escapeHtml(formatUkSalesAmount(money, uk.currency))}</div>
      <div class="stat-label">${escapeHtml(ukSalesQuarterLabel(uk.quarter, uk.year))} · ${escapeHtml(uk.currency || "GBP")}</div>
    </div>`);
  }
  const note = series
    ? "Reported volume · UK CI master list"
    : annual
      ? "Annual reported volume · UK CI master list · No quarters on file · Distribution is Segen"
      : reported
        ? "Reported volume · UK CI master list · Annual total only"
        : cards.length
          ? "UK actual"
          : "";
  const body = cards.length
    ? `<div class="hb-stats">${cards.join("")}</div>${dashboardNoProductSplitHtml()}${
        note ? `<p class="muted small dist-sales-overview-note">${escapeHtml(note)}</p>` : ""
      }`
    : `<p class="muted dist-sales-overview-note">No sales on file</p>`;
  return `
    <section class="dist-sales-overview dash-combined-deliveries" aria-label="${year} sales">
      <div class="dist-sales-overview-head">
        <h2>${year} sales</h2>
        ${dashboardSalesToolsHtml(year)}
      </div>
      ${body}
    </section>`;
}

/**
 * Dashboard quarter strip: certified-installer deliveries plus distributor deliveries.
 * 2026 Q4 headline stays the Power BI pacing figure when that record is present.
 * Local delivery pace stays a sub-line. Overall delivered does not include pace.
 */
function combined2026DeliveriesHtml() {
  const salesYear = dashboardSelectedSalesYear();
  if (salesYear !== 2026) return dashboardPriorYearSalesHtml(salesYear);
  const fmt = (n) => (n == null ? "—" : formatInstallerVolume(n) || "0");
  const quarterCard = (value, label, title, splitHtml = "") =>
    `<div class="market-stat" title="${escapeHtml(title)}">
      <div class="stat-value">${fmt(value)}</div>
      <div class="stat-label">${escapeHtml(label)} · units</div>
      ${splitHtml}
    </div>`;
  const line = (name, value, pace = false) =>
    `<div class="stat-split-line${pace ? " stat-split-pace" : ""}"><span>${escapeHtml(name)}</span><span>${escapeHtml(value)}</span></div>`;
  const sum = (a, b) => (a == null && b == null ? null : (a || 0) + (b || 0));

  const dist = distributorSalesOverview();
  const ci = ciDeliveredOverview();
  const distOk = !!(dist && dist.overall != null);
  const ciOk = !!(ci && ci.hasData);
  const basis = distributorQ4PaceBasis();
  const splits = distributorQuarterProductSplits();
  const q4Split = splits.q4 || null;
  const q4Mix =
    q4Split && (q4Split.PW3 || 0) + (q4Split.PW3X || 0) > 0
      ? [q4Split.PW3 || 0, q4Split.PW3X || 0]
      : null;
  const distPace = distributorQ4StatedPace();
  const distQ4Paced = distOk && basis.status !== "complete";
  const ciToDate = ciOk ? ci.quarters.q4 : null;
  const ciCanPace =
    ciOk && basis.status === "active" && basis.daysElapsed > 0 && basis.daysInQuarter > 0;
  const ciPaced = ciCanPace ? Math.round((ciToDate * basis.daysInQuarter) / basis.daysElapsed) : null;
  const ciSplit = ciOk ? ciQ4DeliverySplit(ci.includedIds) : null;
  const ciSplitOk = !!(ciSplit && ciToDate != null && ciSplit.PW3 + ciSplit.PW3X === ciToDate);
  const distQ4Delivered = distOk ? dist.quarters.q4 : null;
  const distSplitSum = q4Split ? (q4Split.PW3 || 0) + (q4Split.PW3X || 0) : null;
  const distSplitCovers =
    !!(q4Split && distQ4Delivered != null && distSplitSum === distQ4Delivered);

  const estimatedSplit = (total) => {
    if (total == null || !q4Mix) return null;
    const units = distributorAllocateUnits(total, q4Mix);
    if (!units) return null;
    return { PW3: units[0], PW3X: units[1] };
  };

  const closedCard = (key, label) => {
    const d = distOk ? dist.quarters[key] : null;
    const c = ciOk ? ci.quarters[key] : null;
    const total = sum(d, c);
    const est = estimatedSplit(d);
    const products = [];
    if (est) {
      products.push(
        { name: "Distribution PW3", value: est.PW3 },
        { name: "Distribution PW3X", value: est.PW3X },
        { note: "Estimated from the Q4 mix" }
      );
    } else if (d != null) {
      products.push({ note: "Distribution: no product split" });
    }
    if (c != null) products.push({ note: "Direct: no product split" });
    const body = `${dashboardChannelHtml(c, d)}${dashboardProductSplitHtml(products)}`;
    return quarterCard(total, label, label, body);
  };

  const distQ4Headline = distOk ? (distQ4Paced ? distPace : distQ4Delivered) : null;
  const ciQ4Headline = ciOk ? (ciPaced != null ? ciPaced : ciToDate) : null;
  const powerBiPace = publishedPowerBiQ4PacingUnits();
  const q4Headline = powerBiPace != null ? powerBiPace : sum(distQ4Headline, ciQ4Headline);
  const q4AnyPace = distQ4Paced || ciPaced != null;
  const q4Label =
    powerBiPace != null ? "Power BI · 2026 Q4 pacing" : q4AnyPace ? "2026 Q4 paced" : "2026 Q4";
  const distPacedSplit =
    distQ4Paced && q4Mix ? distributorAllocateUnits(distPace, q4Mix) : null;

  const q4DeliveredToDate = sum(distQ4Delivered, ciToDate);
  const q4Aside = [];
  if (powerBiPace != null && q4AnyPace) {
    q4Aside.push(`<div class="stat-split-note">Portal pace · not a split of ${escapeHtml(fmt(powerBiPace))}</div>`);
  }
  if (q4AnyPace && q4DeliveredToDate != null) {
    q4Aside.push(line("Delivered to date", fmt(q4DeliveredToDate)));
  }
  const q4Products = [];
  if (distSplitCovers) {
    q4Products.push(
      { name: "Distribution PW3", value: q4Split.PW3 },
      { name: "Distribution PW3X", value: q4Split.PW3X },
      { note: "Q4 delivered" }
    );
  }
  if (distPacedSplit) {
    q4Products.push(
      { name: "Distribution PW3", value: distPacedSplit[0], tag: "paced", pace: true },
      { name: "Distribution PW3X", value: distPacedSplit[1], tag: "paced", pace: true }
    );
  }
  if (ciSplitOk) {
    q4Products.push(
      { name: "Direct PW3", value: ciSplit.PW3 },
      { name: "Direct PW3X", value: ciSplit.PW3X },
      { note: "Q4 delivered · not paced" }
    );
  }
  if (powerBiPace != null) q4Products.push({ note: "Power BI pace is not split" });
  const q4Body = `${dashboardChannelHtml(ciQ4Headline, distQ4Headline, {
    directTag: ciPaced != null ? "paced" : "",
    distributionTag: distQ4Paced ? "paced" : "",
  })}${q4Aside.length ? `<div class="stat-split">${q4Aside.join("")}</div>` : ""}${dashboardProductSplitHtml(q4Products)}`;

  const distDelivered = distOk ? dist.overall : null;
  const ciDelivered = ciOk ? ci.delivered : null;
  const overall = sum(distDelivered, ciDelivered);
  let distOverallSplit = null;
  if (distOk && dist.overall != null && q4Mix) {
    let pw3 = 0;
    let pw3x = 0;
    let estimated = false;
    ["q1", "q2", "q3"].forEach((key) => {
      const total = dist.quarters[key];
      if (total == null) return;
      const units = distributorAllocateUnits(total, q4Mix);
      if (!units) return;
      pw3 += units[0];
      pw3x += units[1];
      estimated = true;
    });
    const q4Actual = distSplitCovers ? distSplitSum : 0;
    if (q4Actual > 0) {
      pw3 += q4Split.PW3 || 0;
      pw3x += q4Split.PW3X || 0;
    }
    if ((estimated || q4Actual) && pw3 + pw3x === dist.overall) {
      distOverallSplit = { pw3, pw3x, estimated };
    }
  }
  const overallProducts = [];
  if (distOverallSplit) {
    overallProducts.push(
      { name: "Distribution PW3", value: distOverallSplit.pw3 },
      { name: "Distribution PW3X", value: distOverallSplit.pw3x },
      { note: distOverallSplit.estimated ? "Q1–Q3 estimated" : "Q4 delivered" }
    );
  }
  if (ciSplitOk) {
    overallProducts.push(
      { name: "Direct PW3", value: ciSplit.PW3 },
      { name: "Direct PW3X", value: ciSplit.PW3X },
      { note: "Q4 delivered only" }
    );
  }
  const overallBody = `${dashboardChannelHtml(ciDelivered, distDelivered)}${dashboardProductSplitHtml(overallProducts)}`;
  const overallTitle = "Overall · 2026 delivered";
  const footer = powerBiPace != null ? "Q4 pacing · Power BI" : "Order to Forecast";

  return `
    <section class="dist-sales-overview dash-combined-deliveries" aria-label="2026 deliveries, certified installers and distributors">
      <div class="dist-sales-overview-head">
        <h2>2026 deliveries</h2>
        ${dashboardSalesToolsHtml(2026)}
      </div>
      <div class="hb-stats">
        ${closedCard("q1", "2026 Q1")}
        ${closedCard("q2", "2026 Q2")}
        ${closedCard("q3", "2026 Q3")}
        ${quarterCard(q4Headline, q4Label, q4Label, q4Body)}
        ${quarterCard(overall, "Overall · 2026 delivered", overallTitle, overallBody)}
      </div>
      <p class="muted small dist-sales-overview-note">${escapeHtml(footer.trim())}</p>
    </section>`;
}

function renderDashboard() {
  const projects = filteredProjects();
  const open = projects.filter((p) => !["Won", "Lost"].includes(p.stage));
  const accounts = filteredKeyAccounts();
  const installers = filteredCertifiedInstallers();
  const installerScope = tallyInstallerMcsScope(installers);
  const sync = inst()?.loadInstallerSync?.() || { newThisWeek: [], lastCheckAt: "" };
  const newInstallers = (sync.newThisWeek || [])
    .filter((n) => {
      const acct = n.id ? accountById(n.id) : null;
      return acct && isCertifiedInstaller(acct) && isSolarPvOrBatteryMcsInstaller(acct);
    })
    .slice(0, 12);
  const checkDue = inst()?.isWeeklyCheckDue?.(sync);
  const overdueActions = projects.filter((p) => {
    if (!p.nextActionDue || ["Won", "Lost"].includes(p.stage)) return false;
    return daysUntil(p.nextActionDue) < 0;
  });
  const dueSoon = projects.filter((p) => {
    if (!p.nextActionDue || ["Won", "Lost"].includes(p.stage)) return false;
    const d = daysUntil(p.nextActionDue);
    return d >= 0 && d <= 7;
  });
  ensureTasksArray(state.data);
  const openInstallerTasks = (state.data.tasks || []).filter((t) => {
    if (t.status === "Done" || t.status === "Cancelled") return false;
    const a = accountById(t.accountId);
    return isCertifiedInstaller(a) && isSolarPvOrBatteryMcsInstaller(a);
  });
  const overdueTasks = openInstallerTasks.filter((t) => t.dueDate && daysUntil(t.dueDate) < 0);

  const opportunities = filteredOpportunities();
  const byProduct = pipelineByProductStats(projects, opportunities);
  const maxVal = Math.max(1, ...Object.values(byProduct).map((x) => x.weighted));
  const pipelineWeightedTotal = weightedPipelineWithOpportunities(projects, opportunities);
  const openOppCount = opportunities.filter(isOpportunityActive).length;

  const attention = [...overdueActions, ...dueSoon]
    .sort((a, b) => (a.nextActionDue || "").localeCompare(b.nextActionDue || ""))
    .slice(0, 8);

  const recent = [...projects]
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))
    .slice(0, 6);

  const el = document.getElementById("view-dashboard");
  el.innerHTML = `
    ${combined2026DeliveriesHtml()}
    ${renderCurrentTargetsDashboard()}
    ${renderUkActualSalesCard()}

    <div class="stats-grid">
      <div class="stat-card">
        <div class="label">Open projects</div>
        <div class="value">${open.length}</div>
        <div class="hint">${accounts.length} key accounts in view</div>
      </div>
      <div class="stat-card">
        <div class="label">Pipeline (weighted)</div>
        <div class="value money">${formatMoney(pipelineWeightedTotal)}</div>
        <div class="hint">Projects + opportunities (probability-adjusted)</div>
      </div>
      <div class="stat-card">
        <div class="label">Tesla certified installers</div>
        <div class="value">${formatTargetUnits(installers.length)}</div>
        <div class="hint">${formatTargetUnits(installerScope.mcsScoped)} MCS PV and/or Battery · ${formatTargetUnits(installerScope.unclassified)} no MCS scope · not a UK MCS total · ${newInstallers.length} new · ${openInstallerTasks.length} open tasks</div>
      </div>
      <div class="stat-card">
        <div class="label">Needs attention</div>
        <div class="value">${overdueActions.length + overdueTasks.length}</div>
        <div class="hint">${dueSoon.length} project actions · ${overdueTasks.length} installer tasks overdue</div>
      </div>
    </div>

    ${
      checkDue
        ? `<div class="panel installer-check-banner">
        <div class="panel-body installer-check-row">
          <div>
            <strong>Weekly certified installer check is due</strong>
            <p class="muted" style="margin:0.35rem 0 0">
              Compare against the UK Certified Installer Master List and surface any new installers here.
              Last check: ${sync.lastCheckAt ? escapeHtml(formatDate(sync.lastCheckAt.slice(0, 10))) : "never"}.
            </p>
          </div>
          <div class="installer-check-actions">
            <button type="button" class="btn primary" id="dash-installer-check-btn">Check master list</button>
            <button type="button" class="btn ghost sm" id="dash-installer-dismiss-btn">Remind tomorrow</button>
          </div>
        </div>
      </div>`
        : ""
    }

    <div class="panel">
      <div class="panel-header">
        <h2>New certified installers</h2>
        <div class="panel-header-actions">
          <button type="button" class="btn sm secondary" data-goto="installers">All installers</button>
          <button type="button" class="btn sm secondary" id="dash-installer-sync-btn">Sync master list</button>
        </div>
      </div>
      <div class="panel-body">
        ${
          newInstallers.length
            ? `<ul class="attention-list">
            ${newInstallers
              .map((n) => {
                const acct = n.id ? accountById(n.id) : null;
                const detected = n.detectedAt ? formatDate(String(n.detectedAt).slice(0, 10)) : "";
                return `<li>
                  <div>
                    <div class="att-title">${escapeHtml(n.name || acct?.name || "Installer")}</div>
                    <div class="att-meta">
                      ${n.installerCode ? escapeHtml(n.installerCode) + " · " : ""}${escapeHtml(n.region || acct?.region || "UK")}
                      ${detected ? " · Detected " + escapeHtml(detected) : ""}
                    </div>
                  </div>
                  <div class="att-right installer-new-actions">
                    ${
                      n.id
                        ? `<button type="button" class="btn sm secondary" data-open-account="${escapeHtml(n.id)}">Open</button>
                           <button type="button" class="btn sm secondary" data-assign-task="${escapeHtml(n.id)}">Task</button>
                           <button type="button" class="btn sm secondary" data-log-meeting-account="${escapeHtml(n.id)}">Log activity</button>`
                        : ""
                    }
                  </div>
                </li>`;
              })
              .join("")}
          </ul>
          <p class="muted" style="margin:0.75rem 0 0;font-size:0.8rem">
            ${sync.lastCheckNote ? escapeHtml(sync.lastCheckNote) + " · " : ""}Source: ${escapeHtml(sync.lastCheckSource || "—")}
          </p>`
            : `<p class="muted" style="margin:0">
            No newly detected installers yet.
            ${
              checkDue
                ? " Run the weekly check against the UK master list."
                : " Last check within 7 days — new names appear here after the next import or auto-sync."
            }
            <button type="button" class="linkish" id="dash-installer-sync-inline">Open sync</button>
          </p>`
        }
      </div>
    </div>

    <div class="two-col">
      <div class="panel">
        <div class="panel-header">
          <h2>Pipeline by product</h2>
          <span class="muted small">${openOppCount} open opp${openOppCount === 1 ? "" : "s"}</span>
        </div>
        <div class="panel-body">
          <div class="bar-list">
            ${Object.entries(byProduct)
              .map(([prod, stats]) => {
                const pct = Math.round((stats.weighted / maxVal) * 100);
                const barLabel = prod === "Full Ecosystem" ? "Full Eco." : prod;
                const bits = [];
                if (stats.projectCount) {
                  bits.push(
                    `${stats.projectCount} project${stats.projectCount === 1 ? "" : "s"}`
                  );
                }
                if (stats.opportunityCount) {
                  bits.push(
                    `${stats.opportunityCount} opp${stats.opportunityCount === 1 ? "" : "s"}`
                  );
                }
                const meta = bits.length ? bits.join(" · ") : "No pipeline yet";
                return `
                <div class="bar-row" title="${escapeHtml(PRODUCT_LABEL[prod] || prod)} — ${escapeHtml(
                  meta
                )}">
                  <span>${escapeHtml(barLabel)}</span>
                  <div class="bar-track"><div class="bar-fill ${PRODUCT_CLASS[prod] || ""}" style="width:${pct}%"></div></div>
                  <span class="num">${formatMoney(stats.weighted)}</span>
                </div>
                <div class="bar-row-meta muted small">${escapeHtml(meta)}</div>`;
              })
              .join("")}
          </div>
          <p class="muted" style="margin-top:1rem;font-size:0.8rem">
            Weighted value from <strong>projects</strong> and account <strong>opportunities</strong>
            (PW3 / PW3X / Gateway → Powerwall; Wall Connector + TRM → Wall Connector; multi-type opps split by SKU).
            Opportunity probability adjusts open value the same way as projects.
          </p>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header"><h2>Action queue</h2></div>
        <div class="panel-body">
          ${
            attention.length
              ? `<ul class="attention-list">
            ${attention
              .map((p) => {
                const d = daysUntil(p.nextActionDue);
                const label = d < 0 ? `${Math.abs(d)}d overdue` : d === 0 ? "Due today" : `Due in ${d}d`;
                return `
                <li data-open-project="${p.id}">
                  <div>
                    <div class="att-title">${escapeHtml(p.name)}</div>
                    <div class="att-meta">${escapeHtml(p.nextAction || "No next action set")} · ${productBadge(p.product)}</div>
                  </div>
                  <div class="att-right">${label}</div>
                </li>`;
              })
              .join("")}
          </ul>`
              : `<div class="empty">No overdue or near-term actions. Nice work.</div>`
          }
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <h2>Routes to market coverage</h2>
        <button type="button" class="btn sm secondary" data-goto="routes">Open mindmap</button>
      </div>
      <div class="panel-body">
        ${(() => {
          const withRoute = projects.filter((p) => p.routeId);
          const top = {};
          withRoute.forEach((p) => {
            const id = p.routeId;
            if (!top[id]) top[id] = { id, count: 0, value: 0 };
            top[id].count += 1;
            if (!["Lost"].includes(p.stage)) top[id].value += Number(p.value || 0);
          });
          const ranked = Object.values(top)
            .sort((a, b) => b.count - a.count)
            .slice(0, 6);
          if (!ranked.length) {
            return `<p class="muted" style="margin:0">No projects linked to routes yet. Open the mindmap to connect work to channels from Routes to market.pptx.</p>`;
          }
          return `<div class="bar-list">
            ${ranked
              .map((r) => {
                const maxC = Math.max(1, ranked[0].count);
                const pct = Math.round((r.count / maxC) * 100);
                return `<div class="bar-row">
                  <span title="${escapeHtml(routePathLabel(r.id))}">
                    <button type="button" class="linkish" data-goto-route="${escapeHtml(r.id)}">${escapeHtml(routeLabel(r.id) || r.id)}</button>
                  </span>
                  <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
                  <span class="num">${r.count}</span>
                </div>`;
              })
              .join("")}
          </div>
          <p class="muted" style="margin-top:0.85rem;font-size:0.8rem">
            ${withRoute.length} of ${projects.length} projects linked · ${projects.length - withRoute.length} unlinked
          </p>`;
        })()}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <h2>Logged meetings</h2>
        <button type="button" class="btn sm secondary" id="dash-log-meeting-btn">+ Log meeting</button>
      </div>
      <div class="panel-body">
        ${(() => {
          const meetings = allLoggedMeetingsSorted().slice(0, 10);
          if (!meetings.length) {
            return `<p class="muted" style="margin:0">No meetings saved yet. Open a company or prospect and use <strong>Log meeting</strong>, then <strong>Save &amp; Update</strong>. Open Grid copies the summary for paste into Sales Activity (SSO submit on grid.tesla.com).</p>`;
          }
          return `<ul class="attention-list">
            ${meetings
              .map((m) => {
                const acct = m.accountId ? accountById(m.accountId) : null;
                const companyLabel = acct
                  ? `${acct.name}${
                      acct.companyType === "Prospect Company" || isProspectCompanyAccount(acct)
                        ? " (Prospect)"
                        : ""
                    }`
                  : m.companyName || "Unassigned";
                const status = meetingGridStatusLabel(m);
                const metaParts = [
                  companyLabel,
                  m.meetingType || "",
                  m.product || "",
                  status.text,
                ].filter(Boolean);
                return `<li data-meeting-row="${escapeHtml(m.id)}">
                  <div>
                    <div class="att-title">${escapeHtml(m.subject || "(no subject)")}</div>
                    <div class="att-meta">${escapeHtml(metaParts.join(" · "))}</div>
                  </div>
                  <div class="att-right" style="display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0.35rem;align-items:center">
                    <span style="color:var(--text-muted)">${escapeHtml(formatDate(m.meetingDate || m.createdAt))}</span>
                    <button type="button" class="btn sm ghost" data-edit-meeting="${escapeHtml(m.id)}">Edit</button>
                    <button type="button" class="btn sm primary" data-grid-meeting="${escapeHtml(m.id)}">Open Grid</button>
                  </div>
                </li>`;
              })
              .join("")}
          </ul>`;
        })()}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <h2>Recent Grid forms</h2>
      </div>
      <div class="panel-body">
        ${(() => {
          ensureGridSubmissions();
          const submissions = (state.data.gridSubmissions || [])
            .slice()
            .sort((a, b) =>
              String(b.submittedAt || b.openedAt || "").localeCompare(
                String(a.submittedAt || a.openedAt || "")
              )
            )
            .slice(0, 8);
          if (!submissions.length) {
            return `<p class="muted" style="margin:0">No Grid forms on the portal yet. Open a company and use <strong>+ Submission</strong> / <strong>Open Bolt form</strong>, or meeting <strong>Open Grid</strong> — each is saved here and assigned to that company. Official submit is on grid.tesla.com (SSO).</p>`;
          }
          return `<ul class="attention-list">
            ${submissions
              .map((s) => {
                const acct = s.accountId ? accountById(s.accountId) : null;
                const companyLabel = acct
                  ? `${acct.name}${acct.companyType === "Prospect Company" ? " (Prospect)" : ""}`
                  : s.companyName
                    ? `${s.companyName}${s.companyType === "Prospect Company" ? " (Prospect)" : ""}`
                    : "Unassigned";
                const title =
                  s.subject || s.formName || (s.source === "meeting" ? "Meeting on Grid" : "Grid form");
                const metaParts = [
                  companyLabel,
                  s.source === "meeting" ? "Meeting" : "Bolt / Sales activity",
                  s.meetingType || "",
                  s.product || "",
                  s.status || (s.gridSubmitted ? "On Grid" : ""),
                ].filter(Boolean);
                const openBtn = s.accountId
                  ? `<button type="button" class="btn sm ghost" data-open-account="${escapeHtml(s.accountId)}">Company</button>`
                  : "";
                const meetingBtn = s.meetingId
                  ? `<button type="button" class="btn sm secondary" data-edit-meeting="${escapeHtml(s.meetingId)}">Meeting</button>`
                  : "";
                return `<li>
                  <div>
                    <div class="att-title">${escapeHtml(title)}</div>
                    <div class="att-meta">${escapeHtml(metaParts.join(" · "))}</div>
                  </div>
                  <div class="att-right" style="display:flex;flex-direction:column;align-items:flex-end;gap:0.35rem">
                    <span style="color:var(--text-muted)">${escapeHtml(formatDate(s.submittedAt))}</span>
                    <div style="display:flex;gap:0.35rem">${meetingBtn}${openBtn}</div>
                  </div>
                </li>`;
              })
              .join("")}
          </ul>`;
        })()}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <h2>Portfolio snapshot</h2>
        <button type="button" class="btn sm secondary" data-goto="projects">View all projects</button>
      </div>
      <div class="table-wrap">
        <table class="data">
          <thead>
            <tr>
              <th>Project</th>
              <th>Product</th>
              <th>Stage</th>
              <th>Priority</th>
              <th>Value</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            ${
              recent.length
                ? recent
                    .map((p) => {
                      const acct = accountById(p.accountId);
                      return `
                  <tr data-open-project="${p.id}">
                    <td class="name-cell">${escapeHtml(p.name)}
                      <span class="sub">${escapeHtml(acct?.name || "—")}</span>
                    </td>
                    <td>${productBadge(p.product)}</td>
                    <td><span class="badge stage stage-${escapeHtml(p.stage)}">${escapeHtml(p.stage)}</span></td>
                    <td><span class="badge priority-${escapeHtml(p.priority)}">${escapeHtml(p.priority)}</span></td>
                    <td class="money">${formatMoney(p.value)}</td>
                    <td>${escapeHtml(p.owner)}</td>
                  </tr>`;
                    })
                    .join("")
                : `<tr><td colspan="6" class="empty">No projects match filters</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderProjects() {
  const projects = filteredProjects().sort(
    (a, b) =>
      (a.priority || "").localeCompare(b.priority || "") || a.name.localeCompare(b.name)
  );
  let opportunities = filteredOpportunities().sort(
    (a, b) =>
      Number(b.potentialValue || 0) - Number(a.potentialValue || 0) ||
      String(a.projectName || "").localeCompare(String(b.projectName || ""))
  );
  if (state.projectFilter.stage !== "all") {
    opportunities = opportunities.filter(
      (o) => opportunityPipelineStage(o) === state.projectFilter.stage
    );
  }

  const el = document.getElementById("view-projects");
  el.innerHTML = `
    <div class="toolbar-row">
      <select id="filter-stage">
        <option value="all">All stages</option>
        ${[...PIPELINE_STAGES, ...CLOSED_STAGES]
          .map(
            (s) =>
              `<option value="${s}" ${
                state.projectFilter.stage === s ? "selected" : ""
              }>${s}</option>`
          )
          .join("")}
      </select>
      <select id="filter-type">
        <option value="all">All project types</option>
        ${["Growth", "Partnership", "Pilot", "Renewal"]
          .map(
            (t) =>
              `<option value="${t}" ${
                state.projectFilter.type === t ? "selected" : ""
              }>${t}</option>`
          )
          .join("")}
      </select>
      <span class="muted">${projects.length} project${
        projects.length === 1 ? "" : "s"
      } · ${opportunities.length} opportunit${opportunities.length === 1 ? "y" : "ies"}</span>
    </div>

    <div class="panel">
      <div class="panel-header">
        <h2>Projects</h2>
        <button type="button" class="btn sm primary" id="projects-new-project-btn">+ Project</button>
      </div>
      <div class="table-wrap">
        <table class="data">
          <thead>
            <tr>
              <th>Project</th>
              <th>Product</th>
              <th>Route</th>
              <th>Type</th>
              <th>Stage</th>
              <th>Priority</th>
              <th>Value</th>
              <th>Prob.</th>
              <th>Next action</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            ${
              projects.length
                ? projects
                    .map((p) => {
                      const acct = accountById(p.accountId);
                      const d = daysUntil(p.nextActionDue);
                      let dueHint = "";
                      if (p.nextActionDue) {
                        if (d < 0) dueHint = ` · ${Math.abs(d)}d overdue`;
                        else if (d === 0) dueHint = " · due today";
                        else dueHint = ` · ${formatDate(p.nextActionDue)}`;
                      }
                      const route = routeLabel(p.routeId);
                      return `
                  <tr data-open-project="${p.id}">
                    <td class="name-cell">${escapeHtml(p.name)}
                      <span class="sub">${escapeHtml(acct?.name || "—")}${
                        p.region ? " · " + escapeHtml(p.region) : ""
                      }</span>
                    </td>
                    <td>${productBadge(p.product)}</td>
                    <td>${
                      p.routeId
                        ? `<button type="button" class="linkish" data-goto-route="${escapeHtml(
                            p.routeId
                          )}">${escapeHtml(route)}</button>`
                        : `<span class="muted">—</span>`
                    }</td>
                    <td>${escapeHtml(p.type)}</td>
                    <td><span class="badge stage stage-${escapeHtml(p.stage)}">${escapeHtml(
                      p.stage
                    )}</span></td>
                    <td><span class="badge priority-${escapeHtml(p.priority)}">${escapeHtml(
                      p.priority
                    )}</span></td>
                    <td class="money">${formatMoney(p.value)}</td>
                    <td>${escapeHtml(String(p.probability ?? "—"))}%</td>
                    <td><span class="sub" style="font-weight:500;color:var(--text)">${escapeHtml(
                      p.nextAction || "—"
                    )}</span>
                      <span class="sub">${escapeHtml(dueHint.trim())}</span>
                    </td>
                    <td>${escapeHtml(p.owner)}</td>
                  </tr>`;
                    })
                    .join("")
                : `<tr><td colspan="10" class="empty">No projects match your filters. Try adjusting products or search.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel" style="margin-top:1.25rem">
      <div class="panel-header">
        <h2>Opportunities</h2>
        <span class="muted small">From company accounts · feeds Pipeline by product</span>
      </div>
      <div class="table-wrap">
        <table class="data">
          <thead>
            <tr>
              <th>Opportunity</th>
              <th>Company</th>
              <th>Product</th>
              <th>Stage</th>
              <th>Value</th>
              <th>Prob.</th>
              <th>Weighted</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${
              opportunities.length
                ? opportunities
                    .map((o) => {
                      const stage = opportunityPipelineStage(o);
                      const weighted = weightedOpportunityAmount(
                        o,
                        Number(o.potentialValue) || 0
                      );
                      return `
                  <tr class="click-row opp-row" data-open-opportunity="${escapeHtml(
                    o.accountId
                  )}" data-opportunity-id="${escapeHtml(o.id)}">
                    <td class="name-cell">${escapeHtml(o.projectName || "Untitled opportunity")}
                      <span class="sub"><span class="badge badge-opp" title="Account opportunity">Opp</span> ${escapeHtml(
                        o.accountName || "—"
                      )}</span>
                      ${
                        o.notes
                          ? `<span class="sub">${escapeHtml(
                              o.notes.length > 80 ? o.notes.slice(0, 78) + "…" : o.notes
                            )}</span>`
                          : ""
                      }
                    </td>
                    <td>${escapeHtml(o.accountName || "—")}</td>
                    <td>${opportunityProductBadgesHtml(o)}</td>
                    <td><span class="badge stage stage-${escapeHtml(stage)}">${escapeHtml(
                      stage
                    )}</span>
                      <span class="badge badge-opp" title="Account opportunity">Opp</span>
                    </td>
                    <td class="money">${formatMoney(o.potentialValue)}</td>
                    <td>${escapeHtml(String(o.probability ?? "—"))}%</td>
                    <td class="money">${formatMoney(weighted)}</td>
                    <td>
                      <button type="button" class="btn sm secondary" data-open-opportunity="${escapeHtml(
                        o.accountId
                      )}" data-opportunity-id="${escapeHtml(o.id)}">Open</button>
                    </td>
                  </tr>`;
                    })
                    .join("")
                : `<tr><td colspan="8" class="empty">No opportunities match filters. Add them on a company account under <strong>Opportunities</strong>.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  el.querySelector("#filter-stage")?.addEventListener("change", (e) => {
    state.projectFilter.stage = e.target.value;
    renderProjects();
    bindDynamicHandlers();
  });
  el.querySelector("#filter-type")?.addEventListener("change", (e) => {
    state.projectFilter.type = e.target.value;
    renderProjects();
    bindDynamicHandlers();
  });
  el.querySelector("#projects-new-project-btn")?.addEventListener("click", () =>
    openProjectModal()
  );
}

function companyTypeBadgeClass(a) {
  if (a?.companyType === "Prospect Company") return "company-prospect";
  if (a?.companyType === "Certified Installer") return "company-installer";
  return "company-account";
}

function loadListLayout() {
  try {
    const v = localStorage.getItem(LIST_LAYOUT_KEY);
    if (v === "tile" || v === "line" || v === "details") return v;
  } catch {
    /* ignore */
  }
  return "tile";
}

function setListLayout(layout) {
  if (layout !== "tile" && layout !== "line" && layout !== "details") return;
  state.listLayout = layout;
  try {
    localStorage.setItem(LIST_LAYOUT_KEY, layout);
  } catch {
    /* ignore */
  }
}

function listLayoutToggleHtml() {
  const cur = state.listLayout || "tile";
  return `
    <div class="list-layout-toggle" role="group" aria-label="List layout">
      <span class="list-layout-label">View</span>
      <button type="button" class="chip-btn ${cur === "tile" ? "active" : ""}" data-list-layout="tile" title="Tile cards">Tiles</button>
      <button type="button" class="chip-btn ${cur === "line" ? "active" : ""}" data-list-layout="line" title="Compact lines">Lines</button>
      <button type="button" class="chip-btn ${cur === "details" ? "active" : ""}" data-list-layout="details" title="Detail table">Details</button>
    </div>`;
}

function bindListLayoutToggle(root, onChange) {
  root?.querySelectorAll("[data-list-layout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setListLayout(btn.getAttribute("data-list-layout"));
      onChange?.();
    });
  });
}

function accountListMetrics(a, projectsOverride) {
  const linked =
    projectsOverride ||
    state.data.projects.filter((p) => p.accountId === a.id && productEnabled(p.product));
  const openVal = linked
    .filter((p) => !["Won", "Lost"].includes(p.stage))
    .reduce((s, p) => s + Number(p.value || 0), 0);
  const tasks = typeof openTasks === "function" ? openTasks(a.id) : [];
  const meetings = (state.data.meetings || []).filter((m) => m.accountId === a.id).length;
  const gridForms =
    gridSubmissionsForAccount(a.id).length || (a.boltSubmissions || []).length || 0;
  return { linked, openVal, tasks, meetings, gridForms };
}

function accountTileHtml(a, opts = {}) {
  const { linked, openVal } = accountListMetrics(a, opts.projects);
  return `
    <article class="account-card" data-open-account="${a.id}">
      <h3>${escapeHtml(a.name)}</h3>
      <div class="tags">
        <span class="badge ${companyTypeBadgeClass(a)}">${escapeHtml(a.companyType || "Company")}</span>
        <span class="badge tier-${escapeHtml(a.tier)}">${escapeHtml(a.tier)}</span>
        ${(a.products || [])
          .filter((pr) => productEnabled(pr))
          .map((pr) => productBadge(pr))
          .join("")}
      </div>
      <div class="account-meta">
        <div><strong>${escapeHtml(a.segment)}</strong></div>
        <div>${marketCategoryBadges(accountMarketCategories(a)) || `<span class="muted">No market category</span>`}</div>
        <div>Owner: ${escapeHtml(a.owner || a.accountManager || "—")}${a.region ? " · " + escapeHtml(a.region) : ""}</div>
        <div>${linked.length} project${linked.length === 1 ? "" : "s"} · ${formatMoney(openVal)} open</div>
        ${
          a.routeId
            ? `<div>Route: <button type="button" class="linkish" data-goto-route="${escapeHtml(a.routeId)}">${escapeHtml(routeLabel(a.routeId))}</button></div>`
            : ""
        }
        ${
          accountContactsSummary(a)
            ? `<div>Contact: ${escapeHtml(accountContactsSummary(a))}${
                (a.contacts || []).length > 1
                  ? ` <span class="muted">(${(a.contacts || []).length})</span>`
                  : ""
              }</div>`
            : ""
        }
        ${
          (() => {
            const n =
              gridSubmissionsForAccount(a.id).length || (a.boltSubmissions || []).length;
            return n
              ? `<div>Grid forms: ${n} submission${n === 1 ? "" : "s"}</div>`
              : "";
          })()
        }
        ${
          accountOpportunitiesSummary(a)
            ? `<div>Opportunities: ${escapeHtml(accountOpportunitiesSummary(a))}</div>`
            : ""
        }
        ${
          linkedInstallersSummary(a)
            ? `<div>Installers: ${escapeHtml(linkedInstallersSummary(a))}</div>`
            : ""
        }
      </div>
    </article>`;
}

function accountLineHtml(a, opts = {}) {
  const { linked, openVal } = accountListMetrics(a, opts.projects);
  const oppSum = accountOpportunitiesSummary(a);
  const liSum = linkedInstallersSummary(a);
  return `
    <div class="list-line" data-open-account="${a.id}" role="button" tabindex="0">
      <div class="list-line-main">
        <strong class="list-line-title">${escapeHtml(a.name)}</strong>
        <span class="list-line-sub">${escapeHtml(a.segment || "—")} · ${escapeHtml(a.owner || a.accountManager || "—")}${a.region ? " · " + escapeHtml(a.region) : ""}${
          oppSum ? ` · ${escapeHtml(oppSum)}` : ""
        }${liSum ? ` · ${escapeHtml(liSum)}` : ""}</span>
      </div>
      <div class="list-line-meta">
        <span class="badge ${companyTypeBadgeClass(a)}">${escapeHtml(a.companyType || "Company")}</span>
        <span class="badge tier-${escapeHtml(a.tier)}">${escapeHtml(a.tier)}</span>
        <span class="muted">${linked.length} proj · ${formatMoney(openVal)}</span>
      </div>
    </div>`;
}

function accountDetailsRowHtml(a, opts = {}) {
  const { linked, openVal } = accountListMetrics(a, opts.projects);
  const cats = accountMarketCategories(a)
    .map((id) => marketCategoryById(id).label)
    .join(", ");
  return `
    <tr class="click-row" data-open-account="${a.id}">
      <td><strong>${escapeHtml(a.name)}</strong></td>
      <td>${escapeHtml(a.companyType || "Company")}</td>
      <td>${escapeHtml(a.tier || "—")}</td>
      <td>${escapeHtml(a.segment || "—")}</td>
      <td>${escapeHtml(cats || "—")}</td>
      <td>${escapeHtml(a.owner || a.accountManager || "—")}</td>
      <td>${escapeHtml(a.region || "—")}</td>
      <td>${linked.length}</td>
      <td>${formatMoney(openVal)}</td>
      <td>${escapeHtml(accountContactsSummary(a) || a.contact || "—")}</td>
    </tr>`;
}

function renderAccountCollectionHtml(accounts, opts = {}) {
  const layout = state.listLayout || "tile";
  const empty =
    opts.emptyHtml ||
    `<div class="empty panel panel-body">No accounts match.</div>`;
  if (!accounts.length) return empty;

  if (layout === "line") {
    return `<div class="list-lines">${accounts.map((a) => accountLineHtml(a, opts)).join("")}</div>`;
  }
  if (layout === "details") {
    return `
      <div class="table-wrap list-details-wrap">
        <table class="data-table list-details-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Type</th>
              <th>Tier</th>
              <th>Segment</th>
              <th>Markets</th>
              <th>Owner</th>
              <th>Region</th>
              <th>Projects</th>
              <th>Open value</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            ${accounts.map((a) => accountDetailsRowHtml(a, opts)).join("")}
          </tbody>
        </table>
      </div>`;
  }
  return `<div class="account-grid">${accounts.map((a) => accountTileHtml(a, opts)).join("")}</div>`;
}

function installerLineHtml(a, newIds) {
  const snap = installerActivitySnapshot(a);
  const isPremium = a.tier === "Premium" || inst()?.isPremiumFlag?.(a.premiumInstaller);
  const postcode = a.registeredPostcode || a.postcode || "";
  const products = installerProductsHtml(a, { compact: true });
  const email = installerPrimaryEmail(a);
  const linkedN = snap.linkedFrom.length;
  const activityBits = [
    snap.openProjects.length ? `${snap.openProjects.length} proj` : "",
    snap.openOpps.length ? `${snap.openOpps.length} opp` : "",
    snap.tasks.length ? `${snap.tasks.length} task` : "",
    snap.meetings.length ? `${snap.meetings.length} mtg` : "",
    linkedN ? `${linkedN} link` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return `
    <div class="list-line ${newIds.has(a.id) ? "is-new" : ""}" data-open-account="${a.id}" role="button" tabindex="0">
      <div class="list-line-main">
        <strong class="list-line-title">${escapeHtml(a.name)}</strong>
        <span class="list-line-sub">${escapeHtml(a.region || "UK")}${
          postcode ? " · " + escapeHtml(postcode) : ""
        } · AM: ${escapeHtml(a.accountManager || a.owner || "—")}${
          a.certificationStatus ? " · " + escapeHtml(a.certificationStatus) : ""
        }${a.coverageScope ? " · " + escapeHtml(a.coverageScope) : ""}${
          products ? " · " + products : ""
        }${
          email ? " · " + escapeHtml(email) : ""
        }${
          a.financePartner || a.financeOffer
            ? " · Fin: " +
              escapeHtml([a.financeOffer, a.financePartner].filter(Boolean).join(" / "))
            : ""
        }</span>
        ${
          installerSalesLineText(a, installerListVolumeChoice())
            ? `<div class="muted small ci-insights-inline">${escapeHtml(
                installerSalesLineText(a, installerListVolumeChoice())
              )}</div>`
            : ""
        }
      </div>
      <div class="list-line-meta">
        ${newIds.has(a.id) ? `<span class="badge badge-new">New</span>` : ""}
        ${isPremium ? `<span class="badge tier-Premium">Premium</span>` : ""}
        <span class="muted">${escapeHtml(activityBits || "No CRM activity")}</span>
        <button type="button" class="btn sm ghost" data-assign-task="${a.id}">Task</button>
        <button type="button" class="btn sm ghost" data-log-meeting-account="${a.id}">Activity</button>
      </div>
    </div>`;
}

function installerDetailsRowHtml(a, newIds) {
  const snap = installerActivitySnapshot(a);
  const isPremium = a.tier === "Premium" || inst()?.isPremiumFlag?.(a.premiumInstaller);
  const postcode = a.registeredPostcode || a.postcode || "";
  const addedBits = [a.yearAdded, a.quarterAdded, a.weekAdded ? `W${a.weekAdded}` : ""]
    .filter(Boolean)
    .join(" ");
  const email = installerPrimaryEmail(a);
  const phone = installerPrimaryPhone(a);
  const products = installerProductsHtml(a, { compact: true }) || "—";
  const finance = [a.financeOffer, a.financePartner].filter(Boolean).join(" · ") || "—";
  const worksWith =
    snap.linkedFrom.length === 0
      ? "—"
      : snap.linkedFrom.length === 1
        ? snap.linkedFrom[0].name
        : `${snap.linkedFrom.length} accounts`;
  const volumeCells =
    (state.installerCertSection || "certified") === "certified"
      ? installerVolumeDetailCells(a, installerListVolumeChoice())
      : "";
  return `
    <tr class="click-row ${newIds.has(a.id) ? "is-new-row" : ""}" data-open-account="${a.id}">
      <td>
        <strong>${escapeHtml(a.name)}</strong>
        ${newIds.has(a.id) ? ` <span class="badge badge-new">New</span>` : ""}
        ${isPremium ? ` <span class="badge tier-Premium">Premium</span>` : ""}
      </td>
      ${volumeCells}
      <td>${escapeHtml(a.certificationStatus || (isPremium ? "Premium" : "Certified") || "—")}</td>
      <td>${escapeHtml(a.region || "—")}</td>
      <td>${escapeHtml(postcode || "—")}</td>
      <td>${escapeHtml(a.accountManager || a.owner || "—")}</td>
      <td>${
        email
          ? `<a class="linkish" href="mailto:${escapeHtml(email)}" onclick="event.stopPropagation()">${escapeHtml(email)}</a>`
          : "—"
      }${phone ? `<div class="muted small">${escapeHtml(phone)}</div>` : ""}</td>
      <td>${escapeHtml(a.coverageScope || "—")}${
        a.coverage ? `<div class="muted small">${escapeHtml(a.coverage)}</div>` : ""
      }</td>
      <td>${escapeHtml(finance)}</td>
      <td>${escapeHtml(worksWith)}</td>
      <td>${escapeHtml(addedBits || a.dateAdded || "—")}</td>
      <td>${products}</td>
      <td class="mono-meta">${escapeHtml(a.accountMasterId || "—")}</td>
      <td>${snap.openProjects.length}/${snap.openOpps.length}</td>
      <td>${snap.tasks.length}</td>
      <td>${snap.meetings.length}</td>
      <td class="list-details-actions" onclick="event.stopPropagation()">
        <button type="button" class="btn sm secondary" data-assign-task="${a.id}">Task</button>
        <button type="button" class="btn sm secondary" data-log-meeting-account="${a.id}">Activity</button>
      </td>
    </tr>`;
}

function renderInstallerCollectionHtml(list, newIds, pageNote) {
  const layout = state.listLayout || "tile";
  if (!list.length) return "";
  let body = "";
  if (layout === "line") {
    body = `<div class="list-lines">${list.map((a) => installerLineHtml(a, newIds)).join("")}</div>`;
  } else if (layout === "details") {
    body = `
      <div class="table-wrap list-details-wrap">
        <table class="data-table list-details-table installer-details-table">
          <thead>
            <tr>
              <th>Company</th>
              ${
                (state.installerCertSection || "certified") === "certified"
                  ? installerVolumeDetailHeaders(installerListVolumeChoice())
                  : ""
              }
              <th>Status</th>
              <th>Region</th>
              <th>Postcode</th>
              <th>Account manager</th>
              <th>Contact</th>
              <th>Coverage</th>
              <th>Finance</th>
              <th>Works with</th>
              <th>Added</th>
              <th>Products</th>
              <th>AX ID</th>
              <th>Proj/Opp</th>
              <th>Tasks</th>
              <th>Meetings</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${list.map((a) => installerDetailsRowHtml(a, newIds)).join("")}
          </tbody>
        </table>
      </div>`;
  } else {
    body = `<div class="account-grid">${list.map((a) => installerCardHtml(a, newIds)).join("")}</div>`;
  }
  return body + (pageNote || "");
}

function renderAccounts() {
  const accounts = filteredKeyAccounts().sort((a, b) => {
    const tierOrder = { Strategic: 0, Growth: 1, Emerging: 2, Prospect: 3, Certified: 4 };
    return ((tierOrder[a.tier] ?? 9) - (tierOrder[b.tier] ?? 9)) || a.name.localeCompare(b.name);
  });
  const el = document.getElementById("view-accounts");
  el.innerHTML = `
    <div class="toolbar list-layout-toolbar">
      ${listLayoutToggleHtml()}
    </div>
    ${renderAccountCollectionHtml(accounts, {
      emptyHtml: `<div class="empty panel panel-body">No accounts match filters. Certified installers live under <button type="button" class="linkish" data-goto="installers">Certified Installers</button>.</div>`,
    })}
  `;
  bindListLayoutToggle(el, () => {
    renderAccounts();
    bindDynamicHandlers();
  });
}

/* ---------- Companies & Prospects (one directory) ---------- */

const COMPANIES_PAGE_SIZE = 50;

/**
 * Company accounts and prospects for the combined directory.
 * Certified installers stay on their own tab.
 * @returns {"company"|"prospect"|null}
 */
function companiesProspectsKind(a) {
  if (!a) return null;
  if (isCiAccount(a) || a.companyType === "Certified Installer") return null;
  if (isMcsInstallerProspect(a) || a.companyType === "Prospect Company") return "prospect";
  if (a.companyType === "Company") return "company";
  return null;
}

function companiesProspectsMarketLabels(a) {
  return accountMarketCategories(a)
    .map((id) => MARKET_CATEGORIES.find((c) => c.id === id))
    .filter(Boolean)
    .map((c) => c.label);
}

function companiesProspectsIsMcs(a) {
  return !!(a && (a.installerCertification === "non-certified" || a.mcsInstallerId));
}

function companiesProspectsSegmentMarket(a, kind) {
  const bits = [];
  if (kind === "prospect" && companiesProspectsIsMcs(a)) bits.push("MCS prospect");
  if (a.segment) bits.push(a.segment);
  const markets = companiesProspectsMarketLabels(a);
  if (markets.length) bits.push(markets.join(", "));
  return bits.join(" · ") || "—";
}

function companiesProspectsPlace(a) {
  return a.region || a.registeredPostcode || a.postcode || "—";
}

function companiesProspectsSearchHay(a, kind) {
  return [
    a.name,
    kind === "prospect" ? "Prospect" : "Company",
    a.companyType,
    a.segment,
    a.region,
    a.owner,
    a.accountManager,
    a.registeredPostcode,
    a.postcode,
    a.technologies,
    a.mcsInstallerId,
    companiesProspectsIsMcs(a) ? "MCS prospect" : "",
    ...companiesProspectsMarketLabels(a),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function listCompaniesAndProspects() {
  const type = state.companiesTypeFilter || "all";
  const q = String(state.companiesSearch || "").trim().toLowerCase();
  const globalQ = String(state.search || "").trim().toLowerCase();
  const rows = [];
  let companyCount = 0;
  let prospectCount = 0;
  for (const a of state.data.accounts || []) {
    const kind = companiesProspectsKind(a);
    if (!kind) continue;
    let hay = "";
    if (q || globalQ) {
      hay = companiesProspectsSearchHay(a, kind);
      if (q && !hay.includes(q)) continue;
      if (globalQ && !hay.includes(globalQ)) continue;
    }
    if (kind === "company") companyCount++;
    else prospectCount++;
    if (type !== "all" && kind !== type) continue;
    rows.push({ account: a, kind });
  }
  rows.sort((x, y) =>
    String(x.account.name || "").localeCompare(String(y.account.name || ""), undefined, {
      sensitivity: "base",
    })
  );
  return { rows, companyCount, prospectCount };
}

function companiesProspectsTileHtml(a, kind) {
  const label = kind === "prospect" ? "Prospect" : "Company";
  const badge = kind === "prospect" ? "company-prospect" : "company-account";
  const segment = companiesProspectsSegmentMarket(a, kind);
  const place = companiesProspectsPlace(a);
  return `
    <article class="account-card" data-open-account="${escapeHtml(a.id)}">
      <h3>${escapeHtml(a.name)}</h3>
      <div class="tags">
        <span class="badge ${badge}">${label}</span>
      </div>
      <div class="account-meta">
        <div>${escapeHtml(segment)}</div>
        <div>${escapeHtml(place)}</div>
      </div>
      <button type="button" class="btn sm secondary companies-open-btn" data-open-account="${escapeHtml(a.id)}">Open</button>
    </article>`;
}

function companiesProspectsLineHtml(a, kind) {
  const label = kind === "prospect" ? "Prospect" : "Company";
  const badge = kind === "prospect" ? "company-prospect" : "company-account";
  const segment = companiesProspectsSegmentMarket(a, kind);
  const place = companiesProspectsPlace(a);
  return `
    <div class="list-line" data-open-account="${escapeHtml(a.id)}" role="button" tabindex="0">
      <div class="list-line-main">
        <strong class="list-line-title">${escapeHtml(a.name)}</strong>
        <span class="list-line-sub">${escapeHtml(segment)} · ${escapeHtml(place)}</span>
      </div>
      <div class="list-line-meta">
        <span class="badge ${badge}">${label}</span>
        <button type="button" class="btn sm secondary" data-open-account="${escapeHtml(a.id)}">Open</button>
      </div>
    </div>`;
}

function companiesProspectsDetailsRowHtml(a, kind) {
  const label = kind === "prospect" ? "Prospect" : "Company";
  return `
    <tr class="click-row" data-open-account="${escapeHtml(a.id)}">
      <td><strong>${escapeHtml(a.name)}</strong></td>
      <td>${escapeHtml(label)}</td>
      <td>${escapeHtml(companiesProspectsSegmentMarket(a, kind))}</td>
      <td>${escapeHtml(companiesProspectsPlace(a))}</td>
      <td class="list-details-actions">
        <button type="button" class="btn sm secondary" data-open-account="${escapeHtml(a.id)}">Open</button>
      </td>
    </tr>`;
}

function renderCompaniesCollectionHtml(rows) {
  const layout = state.listLayout || "tile";
  if (!rows.length) {
    return `<div class="empty panel panel-body">No companies or prospects match. Certified installers stay under <button type="button" class="linkish" data-goto="installers">Certified Installers</button>.</div>`;
  }
  if (layout === "line") {
    return `<div class="list-lines">${rows
      .map(({ account, kind }) => companiesProspectsLineHtml(account, kind))
      .join("")}</div>`;
  }
  if (layout === "details") {
    return `
      <div class="table-wrap list-details-wrap">
        <table class="data-table list-details-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Segment / market</th>
              <th>Region</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(({ account, kind }) => companiesProspectsDetailsRowHtml(account, kind)).join("")}
          </tbody>
        </table>
      </div>`;
  }
  return `<div class="account-grid">${rows
    .map(({ account, kind }) => companiesProspectsTileHtml(account, kind))
    .join("")}</div>`;
}

function renderCompaniesListBody() {
  const body = document.getElementById("companies-list-body");
  const lead = document.getElementById("companies-lead-count");
  if (!body) return;
  const { rows, companyCount, prospectCount } = listCompaniesAndProspects();
  const pageSize = COMPANIES_PAGE_SIZE;
  const visibleCount = Math.max(pageSize, Number(state.companiesVisible) || pageSize);
  const visible = rows.slice(0, visibleCount);
  if (lead) {
    lead.textContent = `Showing ${visible.length.toLocaleString("en-GB")} of ${rows.length.toLocaleString("en-GB")} · ${companyCount.toLocaleString("en-GB")} companies · ${prospectCount.toLocaleString("en-GB")} non-certified MCS prospects. Not a UK MCS total. Tesla certified installers stay on their own tab.`;
  }
  const more =
    rows.length > visible.length
      ? `<p class="muted" style="margin-top:1rem"><button type="button" class="btn secondary" id="companies-show-more">Show more</button> <span>${(rows.length - visible.length).toLocaleString()} more match.</span></p>`
      : "";
  body.innerHTML = renderCompaniesCollectionHtml(visible) + more;
  body.querySelector("#companies-show-more")?.addEventListener("click", () => {
    state.companiesVisible = (Number(state.companiesVisible) || pageSize) + pageSize;
    renderCompaniesListBody();
    bindDynamicHandlers();
  });
}

function bindCompaniesChrome(el) {
  el.querySelectorAll("[data-companies-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.companiesTypeFilter = btn.getAttribute("data-companies-type") || "all";
      state.companiesVisible = COMPANIES_PAGE_SIZE;
      el.querySelectorAll("[data-companies-type]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-companies-type") === state.companiesTypeFilter);
      });
      renderCompaniesListBody();
      bindDynamicHandlers();
    });
  });
  bindListLayoutToggle(el, () => {
    renderCompaniesListBody();
    el.querySelectorAll("[data-list-layout]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-list-layout") === (state.listLayout || "tile"));
    });
    bindDynamicHandlers();
  });
  const search = el.querySelector("#companies-search");
  if (search) {
    search.addEventListener("input", (e) => {
      state.companiesSearch = e.target.value;
      state.companiesVisible = COMPANIES_PAGE_SIZE;
      clearTimeout(state.companiesSearchTimer);
      state.companiesSearchTimer = setTimeout(() => {
        if (state.view !== "companies") return;
        renderCompaniesListBody();
        bindDynamicHandlers();
      }, 160);
    });
    search.addEventListener("keydown", (e) => e.stopPropagation());
  }
}

function renderCompanies() {
  const el = document.getElementById("view-companies");
  if (!el) return;
  const type = state.companiesTypeFilter || "all";
  el.innerHTML = `
    <div class="toolbar list-layout-toolbar">
      <div class="filter-group" role="group" aria-label="Company or prospect">
        <button type="button" class="chip-btn ${type === "all" ? "active" : ""}" data-companies-type="all">All</button>
        <button type="button" class="chip-btn ${type === "company" ? "active" : ""}" data-companies-type="company">Companies</button>
        <button type="button" class="chip-btn ${type === "prospect" ? "active" : ""}" data-companies-type="prospect">Prospects</button>
      </div>
      ${listLayoutToggleHtml()}
    </div>
    <div class="installer-filters-row">
      <label class="field installer-filter-search">
        <span class="sr-only">Search companies and prospects</span>
        <input type="search" id="companies-search" placeholder="Search name, segment, market, region…" value="${escapeHtml(state.companiesSearch || "")}" autocomplete="off" spellcheck="false" />
      </label>
    </div>
    <p class="muted companies-directory-note" id="companies-lead-count"></p>
    <div id="companies-list-body"></div>
  `;
  bindCompaniesChrome(el);
  scheduleCompaniesListPaint();
}

let companiesPaintGen = 0;

/** Toolbar paints first. Sorting thousands of prospects stays off the click turn. */
function scheduleCompaniesListPaint() {
  const gen = ++companiesPaintGen;
  const run = () => {
    if (gen !== companiesPaintGen || state.view !== "companies") return;
    renderCompaniesListBody();
    bindDynamicHandlers();
  };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
  else setTimeout(run, 0);
}

/* ---------- UK Housebuilders target list (New Build) ---------- */

function getUkHousebuildersPayload() {
  return window.GPP_UK_HOUSEBUILDERS || null;
}

function ukHousebuildersList() {
  const payload = getUkHousebuildersPayload();
  return Array.isArray(payload?.housebuilders) ? payload.housebuilders : [];
}

/** Market categories with a UK target list (portfolio + financials). */
const MARKET_TARGET_DEFS = {
  "new-build": {
    globalKey: "GPP_UK_HOUSEBUILDERS",
    listKey: "housebuilders",
    label: "Housebuilder targets",
    shortLabel: "Housebuilders",
    entityLabel: "Developer",
    segmentDefault: "Residential Builder",
    routeId: "rtm-newbuild",
    columns: "housebuilders",
    segments: [
      { id: "all", label: "All segments" },
      { id: "national", label: "National volume" },
      { id: "partnership", label: "Partnerships / affordable" },
      { id: "premium", label: "Premium / regeneration" },
      { id: "regional", label: "Regional" },
      { id: "ha", label: "HA developer-landlords" },
    ],
  },
  "social-housing": {
    globalKey: "GPP_UK_SOCIAL_HOUSING",
    listKey: "targets",
    label: "Social housing targets",
    shortLabel: "Landlords",
    entityLabel: "Landlord / HA",
    segmentDefault: "Social Housing",
    routeId: "rtm-gov",
    columns: "social-housing",
    segments: [
      { id: "all", label: "All segments" },
      { id: "ha", label: "Housing associations" },
      { id: "la", label: "Local authorities" },
      { id: "later", label: "Later living / care" },
      { id: "scotland", label: "Scotland / Wales" },
    ],
  },
  "energy-providers": {
    globalKey: "GPP_UK_ENERGY_PROVIDERS",
    listKey: "targets",
    label: "Energy provider targets",
    shortLabel: "Providers",
    entityLabel: "Provider",
    segmentDefault: "Energy Provider",
    routeId: "rtm-electric-home",
    columns: "energy-providers",
    segments: [
      { id: "all", label: "All segments" },
      { id: "supplier", label: "Suppliers / retail" },
      { id: "network", label: "Transmission / SO / networks" },
      { id: "generation", label: "Generation / renewables" },
      { id: "mobility", label: "EV / mobility energy" },
    ],
  },
  retailers: {
    globalKey: "GPP_UK_RETAILERS",
    listKey: "targets",
    label: "Retailer targets",
    shortLabel: "Retailers",
    entityLabel: "Retailer",
    segmentDefault: "Retailer",
    routeId: "rtm-retailers",
    columns: "retailers",
    segments: [
      { id: "all", label: "All segments" },
      { id: "diy", label: "DIY / trade DIY" },
      { id: "electrical", label: "Electrical specialist retail" },
      { id: "grocery", label: "Grocery / fuel" },
      { id: "online", label: "Online / specialist" },
      { id: "multifamily", label: "BTR / multifamily" },
    ],
  },
  distributors: {
    globalKey: "GPP_UK_DISTRIBUTORS",
    listKey: "targets",
    label: "Distributor targets",
    shortLabel: "Distributors",
    entityLabel: "Distributor",
    segmentDefault: "Distributor",
    routeId: "rtm-distributors",
    columns: "distributors",
    segments: [
      { id: "all", label: "All segments" },
      { id: "electrical", label: "Electrical wholesale" },
      { id: "plumbing", label: "P&H / plumbing merchants" },
      { id: "solar", label: "Solar / PV distributors" },
      { id: "national", label: "National branch networks" },
    ],
  },
  dnos: {
    globalKey: "GPP_UK_DNOS",
    listKey: "targets",
    label: "DNO targets",
    shortLabel: "DNO",
    entityLabel: "DNO",
    segmentDefault: "DNO",
    routeId: "rtm-electric-home",
    columns: "dnos",
    segments: [
      { id: "all", label: "All DNO" },
      { id: "england", label: "England" },
      { id: "scotland", label: "Scotland" },
      { id: "wales", label: "Wales" },
      { id: "ni", label: "Northern Ireland" },
      { id: "multi", label: "Multi-licence groups" },
    ],
  },
  telecoms: {
    globalKey: "GPP_UK_TELECOMS",
    listKey: "targets",
    label: "Telecoms targets",
    shortLabel: "Operators",
    entityLabel: "Operator / infra",
    segmentDefault: "Telecoms",
    routeId: "",
    columns: "telecoms",
    segments: [
      { id: "all", label: "All segments" },
      { id: "mno", label: "Mobile / MNO" },
      { id: "fixed", label: "Fixed / fibre / ISP" },
      { id: "tower", label: "Towerco / passive infra" },
      { id: "business", label: "Business / enterprise" },
      { id: "dc", label: "Data centre / interconnect" },
    ],
  },
  "motors-b2b": {
    globalKey: "GPP_UK_MOTORS_B2B",
    listKey: "targets",
    label: "Motors B2B targets",
    shortLabel: "Fleet / mobility",
    entityLabel: "Fleet / mobility",
    segmentDefault: "Fleet / Mobility",
    routeId: "rtm-motors",
    columns: "motors-b2b",
    segments: [
      { id: "all", label: "All segments" },
      { id: "leasing", label: "Leasing / FMS" },
      { id: "logistics", label: "Logistics / field force" },
      { id: "rental", label: "Rental / car club" },
      { id: "public", label: "Public / blue light / bus" },
      { id: "dealer", label: "Dealer groups" },
      { id: "platform", label: "Mobility platforms" },
    ],
  },
  "warmer-homes": {
    globalKey: "GPP_UK_WARMER_HOMES",
    listKey: "targets",
    label: "Lender targets",
    shortLabel: "Lenders",
    entityLabel: "Lender",
    segmentDefault: "Lender",
    routeId: "rtm-warmer-homes",
    columns: "lenders",
    segments: [
      { id: "all", label: "All segments" },
      { id: "bank", label: "Banks" },
      { id: "credit-union", label: "Credit unions / co-operatives" },
      { id: "home-finance", label: "Home / installer finance" },
      { id: "retail-finance", label: "Retail finance" },
      { id: "named", label: "Role not published" },
    ],
  },
};

function marketHasTargetList(categoryId) {
  return !!MARKET_TARGET_DEFS[categoryId];
}

function getMarketTargetPayload(categoryId) {
  const def = MARKET_TARGET_DEFS[categoryId];
  if (!def) return null;
  return window[def.globalKey] || null;
}

let targetTierOverridesCache = null;

function targetTierOverrides() {
  if (targetTierOverridesCache) return targetTierOverridesCache;
  try {
    const raw = localStorage.getItem(TARGET_TIER_OVERRIDES_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    targetTierOverridesCache = parsed && typeof parsed === "object" ? parsed : {};
  } catch (e) {
    targetTierOverridesCache = {};
  }
  return targetTierOverridesCache;
}

function targetTierOverrideKey(categoryId, targetId) {
  return `${categoryId}::${targetId}`;
}

function setTargetTierOverride(categoryId, targetId, tier) {
  if (!categoryId || !targetId) return;
  const map = { ...targetTierOverrides() };
  const key = targetTierOverrideKey(categoryId, targetId);
  const n = Number(tier);
  if (n === 1 || n === 2 || n === 3) map[key] = n;
  else delete map[key];
  targetTierOverridesCache = map;
  try {
    localStorage.setItem(TARGET_TIER_OVERRIDES_KEY, JSON.stringify(map));
  } catch (e) {
    console.warn("Could not save target tier", e);
  }
}

function targetTierSelectHtml(item, categoryId) {
  const n = Number(item && item.tier);
  const tier = n === 1 || n === 2 || n === 3 ? n : "";
  const opts = [1, 2, 3]
    .map(
      (t) =>
        `<option value="${t}" ${tier === t ? "selected" : ""}>T${t}</option>`
    )
    .join("");
  return `<select class="hb-tier-select tier-${escapeHtml(String(tier || "none"))}" data-target-tier="${escapeHtml(
    item.id
  )}" data-target-market="${escapeHtml(categoryId)}" aria-label="Change tier for ${escapeHtml(
    item.name || "target"
  )}">${opts}</select>`;
}

function applyTargetTierOverride(categoryId, item) {
  if (!item || item.id == null) return item;
  const raw = targetTierOverrides()[targetTierOverrideKey(categoryId, item.id)];
  const n = Number(raw);
  if (n !== 1 && n !== 2 && n !== 3) return item;
  if (Number(item.tier) === n) return item;
  return { ...item, tier: n };
}

function marketTargetList(categoryId) {
  const def = MARKET_TARGET_DEFS[categoryId];
  const payload = getMarketTargetPayload(categoryId);
  if (!def || !payload) return [];
  const key = def.listKey || "targets";
  let list = [];
  if (Array.isArray(payload[key])) list = payload[key];
  else if (Array.isArray(payload.housebuilders)) list = payload.housebuilders;
  else if (Array.isArray(payload.targets)) list = payload.targets;
  return list.map((h) => applyTargetTierOverride(categoryId, h));
}

function marketTargetFiltersFor(categoryId) {
  const cat = categoryId || state.marketCategory || "new-build";
  if (!state.marketTargetFiltersByCategory) state.marketTargetFiltersByCategory = {};
  if (!state.marketTargetFiltersByCategory[cat]) {
    if (cat === "new-build") {
      state.marketTargetFiltersByCategory[cat] = {
        q: state.housebuilderSearch || "",
        tier: state.housebuilderTier || "all",
        segment: state.housebuilderSegment || "all",
      };
    } else {
      state.marketTargetFiltersByCategory[cat] = { q: "", tier: "all", segment: "all" };
    }
  }
  return state.marketTargetFiltersByCategory[cat];
}

function marketTargetSearchState(categoryId) {
  const filters = marketTargetFiltersFor(categoryId || state.marketCategory);
  return {
    q: filters.q || "",
    tier: filters.tier == null || filters.tier === "" ? "all" : String(filters.tier),
    segment: filters.segment || "all",
  };
}

function setMarketTargetSearchState({ q, tier, segment }) {
  const cat = state.marketCategory || "new-build";
  const filters = marketTargetFiltersFor(cat);
  if (q != null) filters.q = q;
  if (tier != null) filters.tier = tier;
  if (segment != null) filters.segment = segment;
  if (cat === "new-build") {
    state.housebuilderSearch = filters.q;
    state.housebuilderTier = filters.tier;
    state.housebuilderSegment = filters.segment;
  }
}

function matchTargetSegmentFilter(item, segmentId, categoryId) {
  if (!segmentId || segmentId === "all") return true;
  const seg = String(item.segment || "").toLowerCase();
  const regions = (item.regions || []).join(" ").toLowerCase();
  const hay = `${seg} ${regions} ${item.profile || ""}`.toLowerCase();
  if (categoryId === "new-build") {
    if (segmentId === "ha")
      return hay.includes("ha") || hay.includes("housing association") || hay.includes("developer-landlord");
    if (segmentId === "national") return hay.includes("national") || item.tier === 1;
    if (segmentId === "regional") return hay.includes("regional") || item.tier === 3;
    if (segmentId === "premium") return hay.includes("premium") || hay.includes("regeneration");
    if (segmentId === "partnership") return hay.includes("partnership") || hay.includes("affordable");
    return true;
  }
  if (categoryId === "social-housing") {
    if (segmentId === "ha") return hay.includes("ha") || hay.includes("housing association") || hay.includes("landlord");
    if (segmentId === "la") return hay.includes("local authority") || hay.includes("council");
    if (segmentId === "later") return hay.includes("later") || hay.includes("care") || hay.includes("retirement");
    if (segmentId === "scotland") return hay.includes("scotland") || hay.includes("wales");
    return true;
  }
  if (categoryId === "energy-providers") {
    if (segmentId === "supplier") return hay.includes("supplier") || hay.includes("retail") || hay.includes("challenger");
    if (segmentId === "network")
      return (
        hay.includes("transmission") ||
        hay.includes("system operator") ||
        hay.includes("operator") ||
        hay.includes("networks") ||
        (hay.includes("network") && !hay.includes("ev charge"))
      );
    if (segmentId === "generation")
      return hay.includes("generation") || hay.includes("renewable") || hay.includes("wind") || hay.includes("nuclear");
    if (segmentId === "mobility") return hay.includes("ev") || hay.includes("mobility") || hay.includes("charge");
    return true;
  }
  if (categoryId === "retailers") {
    if (segmentId === "diy") return hay.includes("diy") || hay.includes("trade diy") || hay.includes("builders merchant");
    if (segmentId === "electrical")
      return (
        (hay.includes("electrical") || hay.includes("independent")) &&
        !hay.includes("wholesale") &&
        !hay.includes("distributor")
      );
    if (segmentId === "grocery") return hay.includes("grocery") || hay.includes("fuel") || hay.includes("forecourt");
    if (segmentId === "online") return hay.includes("online") || hay.includes("marketplace") || hay.includes("digital");
    if (segmentId === "multifamily")
      return hay.includes("btr") || hay.includes("multifamily") || hay.includes("student") || hay.includes("build-to-rent");
    return true;
  }
  if (categoryId === "distributors") {
    if (segmentId === "electrical")
      return hay.includes("electrical") || hay.includes("wholesale") || hay.includes("wholesaler");
    if (segmentId === "plumbing")
      return (
        hay.includes("plumbing") ||
        hay.includes("p&h") ||
        hay.includes("heating") ||
        hay.includes("merchant") ||
        hay.includes("wolseley") ||
        hay.includes("ferguson")
      );
    if (segmentId === "solar")
      return hay.includes("solar") || hay.includes("pv") || hay.includes("segen") || hay.includes("renewable");
    if (segmentId === "national")
      return hay.includes("national") || hay.includes("branch") || (item.tier != null && Number(item.tier) <= 2);
    return true;
  }
  if (categoryId === "dnos") {
    const regions = (item.regions || []).join(" ").toLowerCase();
    const licences = (item.licenceAreas || []).join(" ").toLowerCase();
    const all = `${hay} ${regions} ${licences}`;
    if (segmentId === "england")
      return (
        all.includes("england") ||
        all.includes("london") ||
        all.includes("midlands") ||
        all.includes("yorkshire") ||
        all.includes("north west") ||
        all.includes("north east") ||
        all.includes("south east") ||
        all.includes("south west") ||
        all.includes("manweb")
      );
    if (segmentId === "scotland") return all.includes("scotland");
    if (segmentId === "wales") return all.includes("wales");
    if (segmentId === "ni")
      return all.includes("northern ireland") || all.includes(" nie") || item.id === "dno-nie";
    if (segmentId === "multi")
      return (
        (Array.isArray(item.licenceAreas) && item.licenceAreas.length > 1) ||
        all.includes("multi") ||
        all.includes("three licence") ||
        all.includes("four licence") ||
        all.includes("two licence")
      );
    return true;
  }
  if (categoryId === "telecoms") {
    if (segmentId === "mno")
      return (
        hay.includes("mobile") ||
        hay.includes("mno") ||
        hay.includes("mvno") ||
        hay.includes("converged")
      );
    if (segmentId === "fixed")
      return (
        hay.includes("fixed") ||
        hay.includes("fibre") ||
        hay.includes("broadband") ||
        hay.includes("isp") ||
        hay.includes("openreach") ||
        hay.includes("alt-net")
      );
    if (segmentId === "tower")
      return (
        hay.includes("tower") ||
        hay.includes("passive") ||
        hay.includes("neutral host") ||
        hay.includes("broadcast") ||
        hay.includes("infra")
      );
    if (segmentId === "business")
      return hay.includes("business") || hay.includes("enterprise") || hay.includes("b2b");
    if (segmentId === "dc")
      return (
        hay.includes("data centre") ||
        hay.includes("data center") ||
        hay.includes("colocation") ||
        hay.includes("interconnect")
      );
    return true;
  }
  if (categoryId === "motors-b2b") {
    if (segmentId === "leasing")
      return (
        hay.includes("leasing") ||
        hay.includes("contract hire") ||
        hay.includes("fms") ||
        hay.includes("fleet management") ||
        hay.includes("oem leasing") ||
        hay.includes("oem finance")
      );
    if (segmentId === "logistics")
      return (
        hay.includes("logistics") ||
        hay.includes("postal") ||
        hay.includes("field") ||
        hay.includes("distribution") ||
        hay.includes("grocery") ||
        hay.includes("construction") ||
        hay.includes("merchant") ||
        hay.includes("rail") ||
        hay.includes("airport")
      );
    if (segmentId === "rental")
      return hay.includes("rental") || hay.includes("car club") || hay.includes("shared mobility");
    if (segmentId === "public")
      return (
        hay.includes("public") ||
        hay.includes("blue light") ||
        hay.includes("nhs") ||
        hay.includes("police") ||
        hay.includes("fire") ||
        hay.includes("defence") ||
        hay.includes("bus") ||
        hay.includes("local authority") ||
        hay.includes("transport for london")
      );
    if (segmentId === "dealer") return hay.includes("dealer");
    if (segmentId === "platform") return hay.includes("platform") || hay.includes("rideshare");
    return true;
  }
  if (categoryId === "warmer-homes") {
    if (segmentId === "bank") return hay.includes("bank");
    if (segmentId === "credit-union")
      return hay.includes("credit union") || hay.includes("co-operative") || hay.includes("cooperative");
    if (segmentId === "home-finance")
      return hay.includes("home services") || hay.includes("installer") || hay.includes("solar") || hay.includes("battery");
    if (segmentId === "retail-finance") return hay.includes("retail finance");
    if (segmentId === "named") return hay.includes("named scheme lender");
    return true;
  }
  return true;
}

function filteredMarketTargets(categoryId) {
  const { q, tier, segment } = marketTargetSearchState(categoryId);
  const query = String(q || "")
    .toLowerCase()
    .trim();
  return marketTargetList(categoryId).filter((h) => {
    if (tier !== "all" && Number(h.tier) !== Number(tier)) return false;
    if (!matchTargetSegmentFilter(h, segment, categoryId)) return false;
    if (!query) return true;
    const hay = [
      h.name,
      h.legalName,
      h.segment,
      h.profile,
      h.whyTarget,
      h.hq,
      h.portfolioNote,
      h.coverageNote,
      ...(h.regions || []),
      ...(h.brands || []),
      ...(h.licenceAreas || []),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  });
}

function normalizeCrmMatchName(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(
      /\b(plc|limited|ltd|group|homes?|holdings?|trust|association|council|energy|the|uk|and)\b/g,
      ""
    )
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Match a market target row to an existing CRM company (not certified installers).
 * Requires a meaningful name key — short/empty keys (e.g. "Home energy group"
 * stripping to nothing) must not match every row via "".includes.
 */
function matchCrmAccountForTarget(h) {
  if (isCertifiedDistributionPartner(h)) {
    const linked = (state.data.accounts || []).find((a) => {
      if (isCertifiedInstaller(a) || isMcsInstallerProspect(a)) return false;
      return certifiedDistributorForAccount(a)?.id === h.id;
    });
    if (linked) return linked;
  }
  const key = normalizeCrmMatchName(h.name);
  if (!key || key.length < 3) return null;
  const candidates = (state.data.accounts || []).filter((a) => {
    if (isCertifiedInstaller(a) || isMcsInstallerProspect(a)) return false;
    const n = normalizeCrmMatchName(a.name);
    // Skip accounts whose name collapses to nothing or a tiny token (false positives)
    if (!n || n.length < 3) return false;
    if (n === key) return true;
    // Containment only when both sides are substantial enough to avoid
    // "home" matching "homebase" or empty-string includes.
    if (key.length >= 5 && n.length >= 5 && (n.includes(key) || key.includes(n))) return true;
    return false;
  });
  if (!candidates.length) return null;
  // Prefer exact normalized match, then shortest name (most specific)
  candidates.sort((a, b) => {
    const na = normalizeCrmMatchName(a.name);
    const nb = normalizeCrmMatchName(b.name);
    const ea = na === key ? 0 : 1;
    const eb = nb === key ? 0 : 1;
    if (ea !== eb) return ea - eb;
    return String(a.name || "").length - String(b.name || "").length;
  });
  return candidates[0];
}

function formatCustomersM(val) {
  if (val == null || val === "") return "—";
  const n = Number(val);
  if (!Number.isFinite(n)) return "—";
  if (n >= 1) return `${n.toLocaleString("en-GB", { maximumFractionDigits: 1 })}m`;
  return `${Math.round(n * 1000).toLocaleString("en-GB")}k`;
}

function targetPrimaryMetric(h, columns) {
  if (columns === "housebuilders") {
    return {
      main: formatHbNum(h.completions),
      prev: h.completionsPrev != null ? `prev ${formatHbNum(h.completionsPrev)}` : "",
      note: h.completionsNote || "",
      label: "Completions",
    };
  }
  if (columns === "social-housing") {
    return {
      main: formatHbNum(h.stockHomes),
      prev: h.stockPrev != null ? `prev ${formatHbNum(h.stockPrev)}` : "",
      note: h.stockNote || "",
      label: "Stock homes",
    };
  }
  if (columns === "energy-providers" || columns === "dnos") {
    return {
      main: h.customersM != null ? formatCustomersM(h.customersM) : formatHbNum(h.generationGw != null ? h.generationGw : null),
      prev: h.customersPrevM != null ? `prev ${formatCustomersM(h.customersPrevM)}` : "",
      note: h.customersNote || h.generationNote || "",
      label: h.customersM != null ? (columns === "dnos" ? "Connected customers" : "Customers") : "Capacity",
    };
  }
  if (columns === "telecoms") {
    return {
      main:
        h.customersM != null
          ? formatCustomersM(h.customersM)
          : formatHbNum(h.sites != null ? h.sites : h.stores),
      prev: h.customersPrevM != null ? `prev ${formatCustomersM(h.customersPrevM)}` : "",
      note: h.customersNote || h.sitesNote || "",
      label: h.customersM != null ? "Customers / connections" : "Sites",
    };
  }
  if (columns === "motors-b2b") {
    return {
      main: formatHbNum(h.fleetVehicles),
      prev: h.fleetPrev != null ? `prev ${formatHbNum(h.fleetPrev)}` : "",
      note: h.fleetNote || "",
      label: "Fleet vehicles",
    };
  }
  if (columns === "lenders") {
    return {
      main: "—",
      prev: "",
      note: "Not published",
      label: "Published volume",
    };
  }
  // retailers + distributors (branch / site estate)
  return {
    main: formatHbNum(h.stores),
    prev: h.storesPrev != null ? `prev ${formatHbNum(h.storesPrev)}` : "",
    note: h.storesNote || h.customersNote || "",
    label: columns === "distributors" ? "Branches / sites" : "Stores / sites",
  };
}

function targetSecondaryMetric(h, columns) {
  if (columns === "housebuilders") {
    return {
      main: h.landbankNote || (h.landbankPlots != null ? `${formatHbNum(h.landbankPlots)} plots` : "—"),
      extra:
        h.affordableSharePct != null ? ` · ~${formatHbPct(h.affordableSharePct)} affordable` : "",
      profile: h.profile || "",
    };
  }
  if (columns === "social-housing") {
    return {
      main:
        h.developmentHomes != null
          ? `${formatHbNum(h.developmentHomes)} dev/yr`
          : h.developmentNote || "—",
      extra: h.developmentNote && h.developmentHomes != null ? "" : "",
      profile: h.portfolioNote || h.profile || "",
    };
  }
  if (columns === "energy-providers") {
    return {
      main: h.generationGw != null ? `${formatHbNum(h.generationGw)} GW` : h.generationNote || "—",
      extra: "",
      profile: h.portfolioNote || h.profile || "",
    };
  }
  if (columns === "dnos") {
    const licences = Array.isArray(h.licenceAreas) ? h.licenceAreas.join(" · ") : "";
    return {
      main: licences
        ? licences.length > 70
          ? licences.slice(0, 68) + "…"
          : licences
        : h.coverageNote
          ? String(h.coverageNote).slice(0, 80)
          : "—",
      extra: "",
      profile: h.coverageNote || h.portfolioNote || h.profile || "",
    };
  }
  if (columns === "telecoms") {
    return {
      main:
        h.sites != null
          ? `${formatHbNum(h.sites)} sites`
          : h.sitesNote || (h.portfolioNote ? String(h.portfolioNote).slice(0, 80) : "—"),
      extra: "",
      profile: h.portfolioNote || h.profile || "",
    };
  }
  if (columns === "motors-b2b") {
    return {
      main:
        h.sites != null
          ? `${formatHbNum(h.sites)} depots / sites`
          : h.sitesNote || (h.portfolioNote ? String(h.portfolioNote).slice(0, 80) : "—"),
      extra: "",
      profile: h.portfolioNote || h.profile || "",
    };
  }
  if (columns === "lenders") {
    return {
      main: h.portfolioNote ? String(h.portfolioNote).slice(0, 80) : "—",
      extra: "",
      profile: h.profile || "",
    };
  }
  return {
    main: h.portfolioNote ? String(h.portfolioNote).slice(0, 80) : "—",
    extra: "",
    profile: h.profile || "",
  };
}

function targetRevenue(h) {
  return h.revenueHousingM ?? h.revenueM ?? null;
}
function targetRevenuePrev(h) {
  return h.revenuePrevM ?? null;
}
function targetProfit(h) {
  return h.opProfitHousingM ?? h.opProfitM ?? h.surplusM ?? null;
}
function targetMargin(h) {
  return h.opMarginPct ?? null;
}

function formatHbMoneyM(val) {
  if (val == null || val === "") return "—";
  const n = Number(val);
  if (!Number.isFinite(n)) return "—";
  if (Math.abs(n) >= 1000) return `£${(n / 1000).toFixed(2)}bn`;
  return `£${n.toLocaleString("en-GB", { maximumFractionDigits: 1 })}m`;
}

function formatHbNum(val) {
  if (val == null || val === "") return "—";
  const n = Number(val);
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString("en-GB");
}

function formatHbPct(val) {
  if (val == null || val === "") return "—";
  const n = Number(val);
  if (!Number.isFinite(n)) return "—";
  return `${n.toLocaleString("en-GB", { maximumFractionDigits: 1 })}%`;
}

function formatHbAsp(val) {
  if (val == null || val === "") return "—";
  const n = Number(val);
  if (!Number.isFinite(n)) return "—";
  return `£${Math.round(n).toLocaleString("en-GB")}`;
}

function priorityClass(p) {
  const s = String(p || "").toLowerCase();
  if (s.includes("very high")) return "prio-vhigh";
  if (s.includes("high")) return "prio-high";
  if (s.includes("medium")) return "prio-med";
  if (s.includes("low")) return "prio-low";
  return "";
}

function filteredUkHousebuilders() {
  return filteredMarketTargets("new-build");
}

function matchCrmAccountForHousebuilder(h) {
  return matchCrmAccountForTarget(h);
}

function renderHousebuildersTargetListHtml() {
  return renderMarketTargetListHtml("new-build");
}

function distributorSalesBundle() {
  return (typeof window !== "undefined" && window.GPP_UK_DISTRIBUTOR_SALES) || null;
}

function isCertifiedDistributionPartner(h) {
  return !!(h && h.certifiedDistributionPartner === true);
}

function certifiedDistributorBadgeHtml() {
  return `<span class="badge cdp-badge">Certified Distribution Partner</span>`;
}

function distributorSalesRecord(h) {
  const bundle = distributorSalesBundle();
  if (!bundle || !h) return null;
  return bundle.byId?.[h.id] || null;
}

/** Match a CRM account to a certified distributor target. Name aliases are explicit. */
function certifiedDistributorForAccount(a) {
  if (!a) return null;
  const id = String(a.accountMasterId || a.installerCode || "")
    .trim()
    .toLowerCase();
  const targets = marketTargetList("distributors").filter(isCertifiedDistributionPartner);
  if (id) {
    const byId = targets.find(
      (t) => String(t.accountMasterId || "").trim().toLowerCase() === id
    );
    if (byId) return byId;
  }
  const hay = String(a.name || "");
  const nk = typeof pacingNameKey === "function" ? pacingNameKey(hay) : hay.toLowerCase();
  return (
    targets.find((t) => {
      const aliases = [t.name, t.legalName, ...(t.brands || []), ...(t.matchNames || [])].filter(Boolean);
      return aliases.some((alias) => {
        const raw = String(alias).trim();
        const ak = typeof pacingNameKey === "function" ? pacingNameKey(raw) : raw.toLowerCase();
        if (ak && nk && ak === nk) return true;
        if (ak.length >= 5 && nk.length >= 5 && (nk.includes(ak) || ak.includes(nk))) return true;
        if (raw.length >= 4 && hay.toLowerCase().includes(raw.toLowerCase())) return true;
        if (raw.length >= 3) {
          const re = new RegExp(`\\b${raw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
          if (re.test(hay)) return true;
        }
        return false;
      });
    }) || null
  );
}

function distributorVolumeText(val) {
  if (val == null || val === "") return "";
  return formatInstallerVolume(val);
}

/** Sales block aligned with CI Sales & Insights, plus PW3 / PW3X only where a split exists. */
function distributorSalesInsightsHtml(h, { mode = "list" } = {}) {
  if (!isCertifiedDistributionPartner(h)) return "";
  const rec = distributorSalesRecord(h) || {};
  const insightsText = distributorVolumeText(rec.insightsSites);
  const reported = rec.reported || {};
  const v26 = distributorVolumeText(rec.delivered2026);
  const grid = `
    <div class="ci-vol-grid ci-sales-grid" aria-label="Sales and Insights">
      ${installerSalesCell("Insights inst.", insightsText, {
        title: "Insights installations · Tesla Insights UK site total. Not reported volume.",
        cls: Number(rec.insightsSites) > 0 ? "ci-sales-sites is-present" : "ci-sales-sites",
      })}
      ${installerSalesCell("2023", distributorVolumeText(reported.y2023), {
        title: "Reported volume · 2023 · not on file for this distributor",
      })}
      ${installerSalesCell("2024", distributorVolumeText(reported.y2024), {
        title: "Reported volume · 2024 · not on file for this distributor",
      })}
      ${installerSalesCell("2025", distributorVolumeText(reported.y2025), {
        title: "Reported volume · 2025 · not on file for this distributor",
      })}
      ${installerSalesCell("2026", v26, {
        title: "2026 delivered units · Order to Forecast · PW3+PW3X combined · Q1–Q4 to date",
        cls: "ci-vol-2026",
      })}
    </div>`;

  const quarters = Array.isArray(rec.quarters) ? rec.quarters : [];
  const quarterCols = quarters
    .map((q) => {
      const products = q.products || {};
      const title = `${q.label || ""} deliveries · Order to Forecast · ${q.through || "to date"}`;
      return `<div class="cdp-q-col">
        <div class="ci-insights-label muted">${escapeHtml(q.label || "")}</div>
        <div class="ci-vol-grid">
          ${installerSalesCell("PW3", products.PW3 == null ? "" : formatInstallerVolume(products.PW3), {
            title: `${title} · PW3`,
          })}
          ${installerSalesCell("PW3X", products.PW3X == null ? "" : formatInstallerVolume(products.PW3X), {
            title: `${title} · PW3X`,
          })}
        </div>
      </div>`;
    })
    .join("");
  const quarterBlock = `
    <div class="cdp-quarter-block" aria-label="PW3 and PW3X by quarter">
      <div class="ci-insights-label muted">PW3 / PW3X by quarter</div>
      ${quarterCols ? `<div class="cdp-q-row">${quarterCols}</div>` : ""}
      <p class="muted small cdp-sales-empty">${escapeHtml(
        rec.missingQuarterNote ||
          "No quarterly PW3 or PW3X split is on file. Quarters are shown only when a product split exists."
      )}</p>
    </div>`;

  const combined = rec.combined2026;
  const combinedBlock = combined
    ? `<div class="ci-delivered-2026" aria-label="2026 delivered by quarter, combined">
        <div class="ci-insights-label muted">2026 delivered by quarter · PW3+PW3X combined</div>
        <div class="ci-vol-grid ci-delivered-q">
          ${installerSalesCell("Q1", formatInstallerVolume(combined.q1), {
            title: "2026 Q1 delivered · PW3+PW3X combined · not split by product",
          })}
          ${installerSalesCell("Q2", formatInstallerVolume(combined.q2), {
            title: "2026 Q2 delivered · PW3+PW3X combined · not split by product",
          })}
          ${installerSalesCell("Q3", formatInstallerVolume(combined.q3), {
            title: "2026 Q3 delivered · PW3+PW3X combined · not split by product",
          })}
          ${installerSalesCell("Q4", formatInstallerVolume(combined.q4), {
            title: "2026 Q4 delivered to date · PW3+PW3X combined",
          })}
          <div class="ci-vol-cell ci-vol-total" title="Q1+Q2+Q3+Q4 to date · combined">
            <span class="ci-vol-y">Total</span>
            <span class="ci-vol-n">${escapeHtml(formatInstallerVolume(combined.total) || "0")}</span>
          </div>
        </div>
        <p class="muted small cdp-sales-empty">Combined deliveries only. Q1–Q3 are not a PW3 or PW3X figure.</p>
      </div>`
    : "";

  const updated = rec.insightsUpdatedAt ? ` · Insights ${escapeHtml(rec.insightsUpdatedAt)}` : "";
  const legend =
    mode === "detail"
      ? `<div class="muted small ci-insights-meta">Insights installations · Tesla Insights UK${updated} · 2026 delivered · Order to Forecast · product split only where filed</div>`
      : `<div class="muted small ci-insights-meta">Insights installations · 2026 delivered · PW3 / PW3X where split</div>`;

  return `
    <section class="ci-profile-section ci-sales-insights cdp-sales">
      <h4 class="ci-profile-h">Sales &amp; Insights</h4>
      ${grid}
      ${quarterBlock}
      ${combinedBlock}
      ${legend}
    </section>`;
}

function distributorUnit(val) {
  if (val == null || val === "") return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

/**
 * Certified-partner deliveries only. Insights site totals are never included.
 * Quarter figures are PW3+PW3X combined. Partners with no recorded deliveries are skipped.
 */
function distributorSalesOverview() {
  const bundle = distributorSalesBundle();
  const records = Object.values(bundle?.byId || {});
  const quarters = { q1: null, q2: null, q3: null, q4: null };
  let yearUnits = null;
  let historicalUnits = null;
  const included = [];
  const excluded = [];

  records.forEach((rec) => {
    const combined = rec?.combined2026;
    const qVals = combined
      ? {
          q1: distributorUnit(combined.q1),
          q2: distributorUnit(combined.q2),
          q3: distributorUnit(combined.q3),
          q4: distributorUnit(combined.q4),
        }
      : null;
    const hasQuarter = !!(qVals && Object.values(qVals).some((v) => v != null));
    const delivered = distributorUnit(rec?.delivered2026);
    let hist = null;
    Object.values(rec?.reported || {}).forEach((raw) => {
      const n = distributorUnit(raw);
      if (n == null) return;
      hist = (hist || 0) + n;
    });

    if (!hasQuarter && delivered == null && hist == null) {
      if (rec?.name) excluded.push(rec.name);
      return;
    }
    if (rec?.name) included.push(rec.name);
    if (hasQuarter) {
      let qSum = 0;
      ["q1", "q2", "q3", "q4"].forEach((key) => {
        if (qVals[key] == null) return;
        quarters[key] = (quarters[key] || 0) + qVals[key];
        qSum += qVals[key];
      });
      yearUnits = (yearUnits || 0) + qSum;
    } else if (delivered != null) {
      yearUnits = (yearUnits || 0) + delivered;
    }
    if (hist != null) historicalUnits = (historicalUnits || 0) + hist;
  });

  const overall =
    yearUnits == null && historicalUnits == null ? null : (yearUnits || 0) + (historicalUnits || 0);

  return {
    year: 2026,
    quarters,
    yearUnits,
    historicalUnits,
    overall,
    onlyCurrentYear: yearUnits != null && historicalUnits == null,
    included,
    excluded,
    through: bundle?.through || "",
  };
}

/** Calendar day count for Q4 2026 (1 Oct–31 Dec). Local date, not the data as-of note. */
function distributorQ4PaceBasis(now = new Date()) {
  const start = "2026-10-01";
  const end = "2026-12-31";
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const dayIndex = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return Math.round(Date.UTC(y, m - 1, d) / 86400000);
  };
  const daysInQuarter = dayIndex(end) - dayIndex(start) + 1;
  if (today < start) return { status: "before", today, daysElapsed: 0, daysInQuarter };
  if (today > end) {
    return { status: "complete", today, daysElapsed: daysInQuarter, daysInQuarter };
  }
  return {
    status: "active",
    today,
    daysElapsed: dayIndex(today) - dayIndex(start) + 1,
    daysInQuarter,
  };
}

/**
 * PW3 / PW3X by quarter, summed only where a partner has a product line.
 * Quarters stored as a combined total are omitted — do not invent a split.
 */
function distributorQuarterProductSplits() {
  const bundle = distributorSalesBundle();
  const byQuarter = {};
  Object.values(bundle?.byId || {}).forEach((rec) => {
    (rec?.quarters || []).forEach((q) => {
      const products = q?.products;
      if (!products || q.quarter == null) return;
      const pw3 = distributorUnit(products.PW3);
      const pw3x = distributorUnit(products.PW3X);
      if (pw3 == null && pw3x == null) return;
      const key = `q${q.quarter}`;
      const slot = byQuarter[key] || { PW3: 0, PW3X: 0 };
      if (pw3 != null) slot.PW3 += pw3;
      if (pw3x != null) slot.PW3X += pw3x;
      byQuarter[key] = slot;
    });
  });
  return byQuarter;
}

/** Integer shares of `total` in the same ratio as `weights`, summing to `total`. */
function distributorAllocateUnits(total, weights) {
  const base = weights.reduce((sum, n) => sum + n, 0);
  if (!base || total == null || !Number.isFinite(total)) return null;
  const rows = weights.map((weight, i) => {
    const exact = (total * weight) / base;
    const units = Math.floor(exact);
    return { i, units, frac: exact - units };
  });
  let left = total - rows.reduce((sum, row) => sum + row.units, 0);
  rows
    .slice()
    .sort((a, b) => b.frac - a.frac || a.i - b.i)
    .forEach((row) => {
      if (left <= 0) return;
      row.units += 1;
      left -= 1;
    });
  return rows.sort((a, b) => a.i - b.i).map((row) => row.units);
}

/** Product lines inside a quarter card. Empty when that quarter has no split on file. */
function distributorProductSplitHtml(split, headline) {
  if (!split) return "";
  const fmt = (n) => escapeHtml(formatInstallerVolume(n) || "0");
  const line = (name, units, suffix) =>
    `<div class="stat-split-line${suffix ? " stat-split-pace" : ""}"><span>${name}</span><span>${fmt(units)}${suffix}</span></div>`;
  const deliveredSum = (split.PW3 || 0) + (split.PW3X || 0);
  const delivered = `${line("PW3", split.PW3, "")}${line("PW3X", split.PW3X, "")}`;
  if (headline != null && deliveredSum !== headline && deliveredSum > 0) {
    const paced = distributorAllocateUnits(headline, [split.PW3, split.PW3X]);
    const pacedLines = paced
      ? `${line("PW3", paced[0], " paced")}${line("PW3X", paced[1], " paced")}`
      : "";
    return `<div class="stat-split">${pacedLines}<div class="stat-split-note stat-split-aside">Delivered to date ${fmt(deliveredSum)} · not the pace</div></div>`;
  }
  return `<div class="stat-split">${delivered}</div>`;
}

/** Stated 2026 Q4 distributor pace. Not a run-rate, and not part of delivered totals. */
function distributorQ4StatedPace() {
  return 2920;
}

function distributorSalesOverviewHtml() {
  const overview = distributorSalesOverview();
  if (!overview || overview.overall == null) return "";
  const fmt = (n) => (n == null ? "—" : formatInstallerVolume(n) || "0");
  const splits = distributorQuarterProductSplits();
  const q4Basis = distributorQ4PaceBasis();
  // Stated Q4 paced figure. Not a run-rate of deliveries, and not added into the delivered total.
  const q4PacedUnits = distributorQ4StatedPace();
  const q4IsPaced = q4Basis.status !== "complete";
  const q4Split = splits.q4 || null;
  const q4Mix =
    q4Split && (q4Split.PW3 || 0) + (q4Split.PW3X || 0) > 0
      ? [q4Split.PW3 || 0, q4Split.PW3X || 0]
      : null;
  const quarterCard = (value, label, title, splitHtml = "") =>
    `<div class="market-stat" title="${escapeHtml(title)}">
          <div class="stat-value">${fmt(value)}</div>
          <div class="stat-label">${escapeHtml(label)} · units</div>
          ${splitHtml}
        </div>`;
  // Q1–Q3 have no product line on file. Scale the Q4 delivered mix only, and say so.
  const estimatedFromQ4MixHtml = (total) => {
    if (total == null || !q4Mix) return "";
    const units = distributorAllocateUnits(total, q4Mix);
    if (!units) return "";
    const line = (name, n) =>
      `<div class="stat-split-line"><span>${name}</span><span>${fmt(n)}</span></div>`;
    return `<div class="stat-split">${line("PW3", units[0])}${line("PW3X", units[1])}<div class="stat-split-note">Split using the Q4 delivered mix</div></div>`;
  };
  const qLabel = (key, fallback) => {
    const n = overview.quarters[key];
    const split = splits[key] || null;
    if (split) {
      return quarterCard(
        n,
        fallback,
        `${fallback} · PW3 ${split.PW3} · PW3X ${split.PW3X} · Order to Forecast`,
        distributorProductSplitHtml(split, n)
      );
    }
    const estimated = estimatedFromQ4MixHtml(n);
    const title =
      n == null
        ? `${fallback} · no combined deliveries on file`
        : estimated
          ? `${fallback} · combined PW3+PW3X ${n}. PW3 / PW3X lines are split using the Q4 delivered mix (PW3 ${q4Split.PW3} / PW3X ${q4Split.PW3X}), not actual ${fallback} product data.`
          : `${fallback} · PW3+PW3X combined deliveries · Order to Forecast · partners with a figure only`;
    return quarterCard(n, fallback, title, estimated);
  };
  const q4Delivered = q4Split ? (q4Split.PW3 || 0) + (q4Split.PW3X || 0) : null;
  const q4Title = q4IsPaced
    ? q4Split
      ? `2026 Q4 paced units. Paced PW3 / PW3X scale the delivered-to-date split (PW3 ${q4Split.PW3}, PW3X ${q4Split.PW3X} of ${q4Delivered}) to ${q4PacedUnits}. Delivered to date is not the pace. Pace is not in the delivered total.`
      : "2026 Q4 including pacing. Quarter row only — not a second card, and not included in the delivered total."
    : "";
  const q4Html = q4IsPaced
    ? quarterCard(
        q4PacedUnits,
        "2026 Q4 paced",
        q4Title,
        distributorProductSplitHtml(q4Split, q4PacedUnits)
      )
    : qLabel("q4", "2026 Q4");
  const overallLabel = overview.onlyCurrentYear ? "Overall · 2026 delivered" : "Overall · delivered";
  // Product split of the delivered headline only. Q1–Q3 follow the quarter cards
  // (estimated from the Q4 mix). Q4 is the delivered actual, not the pace.
  const overallDeliveredSplit = (() => {
    if (overview.overall == null || !q4Mix) return null;
    let pw3 = 0;
    let pw3x = 0;
    let estimated = false;
    ["q1", "q2", "q3"].forEach((key) => {
      const total = overview.quarters[key];
      if (total == null) return;
      const units = distributorAllocateUnits(total, q4Mix);
      if (!units) return;
      pw3 += units[0];
      pw3x += units[1];
      estimated = true;
    });
    const q4Actual = q4Split ? (q4Split.PW3 || 0) + (q4Split.PW3X || 0) : 0;
    if (q4Actual > 0) {
      pw3 += q4Split.PW3 || 0;
      pw3x += q4Split.PW3X || 0;
    }
    if ((!estimated && !q4Actual) || pw3 + pw3x !== overview.overall) return null;
    const line = (name, n) =>
      `<div class="stat-split-line"><span>${name}</span><span>${fmt(n)}</span></div>`;
    const note = estimated
      ? q4Actual
        ? "Q1–Q3 from the Q4 mix · Q4 delivered"
        : "Estimated from the Q4 delivered mix"
      : "Q4 delivered";
    return {
      pw3,
      pw3x,
      html: `<div class="stat-split">${line("PW3", pw3)}${line("PW3X", pw3x)}<div class="stat-split-note">${note}</div></div>`,
    };
  })();
  const overallTitle = [
    "Delivered units only.",
    q4IsPaced ? "The 2026 Q4 pace is not included." : "",
    overallDeliveredSplit
      ? `PW3 ${fmt(overallDeliveredSplit.pw3)} · PW3X ${fmt(overallDeliveredSplit.pw3x)}. Q1–Q3 are estimated from the Q4 delivered mix; Q4 is delivered actual. Not a fully actual product split.`
      : "",
    "Not Insights installations. Not £.",
  ]
    .filter(Boolean)
    .join(" ");
  const paceNote = q4IsPaced
    ? ` Delivered total excludes the 2026 Q4 pace (${fmt(q4PacedUnits)}).`
    : "";
  const mixNote = q4Mix
    ? overallDeliveredSplit
      ? " Q1–Q3 PW3 / PW3X lines are split using the Q4 delivered mix, not actual Q1–Q3 product data. The overall split adds those estimates to Q4 delivered actual."
      : " Q1–Q3 PW3 / PW3X lines are split using the Q4 delivered mix, not actual Q1–Q3 product data."
    : "";
  const note = `Overall is ${fmt(overview.overall)} delivered units.${
    overview.onlyCurrentYear ? " No earlier-year deliveries are on file." : ""
  }${paceNote}${mixNote}`;
  const who = overview.included.length ? ` Included: ${overview.included.join(", ")}.` : "";
  const skipped = overview.excluded.length
    ? ` No deliveries on file, not included: ${overview.excluded.join(", ")}.`
    : "";

  return `
    <section class="dist-sales-overview" aria-label="Distribution sales overview">
      <div class="dist-sales-overview-head">
        <h2>Distribution sales</h2>
        <p class="muted small">PW3+PW3X · units, not Insights sites or £${q4IsPaced ? " · Q4 in the quarter row is paced" : ""}</p>
      </div>
      <div class="hb-stats">
        ${qLabel("q1", "2026 Q1")}
        ${qLabel("q2", "2026 Q2")}
        ${qLabel("q3", "2026 Q3")}
        ${q4Html}
        <div class="market-stat" title="${escapeHtml(overallTitle)}">
          <div class="stat-value">${fmt(overview.overall)}</div>
          <div class="stat-label">${escapeHtml(overallLabel)} · units</div>
          ${overallDeliveredSplit ? overallDeliveredSplit.html : ""}
        </div>
      </div>
      <p class="muted small dist-sales-overview-note">${escapeHtml(`${note}${who}${skipped}`.trim())}</p>
    </section>`;
}

function renderAccountCdpPanel(account, presets) {
  const el = document.getElementById("account-cdp-panel");
  if (!el) return;
  const probe = account || {
    name: presets?.name || "",
    accountMasterId: presets?.accountMasterId || "",
  };
  const target = certifiedDistributorForAccount(probe);
  if (!target) {
    el.innerHTML = "";
    el.hidden = true;
    return;
  }
  el.hidden = false;
  el.innerHTML = `<div class="hb-cdp-mark">${certifiedDistributorBadgeHtml()}</div>`;
}

function renderMarketTargetListHtml(categoryId) {
  const def = MARKET_TARGET_DEFS[categoryId];
  const payload = getMarketTargetPayload(categoryId);
  if (!def || !payload) {
    return `<div class="empty panel panel-body">
      Target list not loaded for ${escapeHtml(categoryId)}. Ensure the matching <code>data/uk-*-target-list-data.js</code> file is present.
    </div>`;
  }
  const columns = def.columns || categoryId;
  const filters = marketTargetSearchState(categoryId);
  const list = filteredMarketTargets(categoryId)
    .slice()
    .sort((a, b) => {
      const ta = Number(a.tier) || 9;
      const tb = Number(b.tier) || 9;
      if (ta !== tb) return ta - tb;
      const ra =
        Number(targetRevenue(a)) ||
        Number(a.completions) ||
        Number(a.stockHomes) ||
        Number(a.customersM) ||
        Number(a.stores) ||
        Number(a.sites) ||
        Number(a.fleetVehicles) ||
        0;
      const rb =
        Number(targetRevenue(b)) ||
        Number(b.completions) ||
        Number(b.stockHomes) ||
        Number(b.customersM) ||
        Number(b.stores) ||
        Number(b.sites) ||
        Number(b.fleetVehicles) ||
        0;
      if (rb !== ra) return rb - ra;
      return String(a.name).localeCompare(String(b.name));
    });

  const tier1 = list.filter((h) => Number(h.tier) === 1).length;
  const withRev = list.filter((h) => targetRevenue(h) != null && targetRevenue(h) !== "");
  const totalRev = withRev.reduce((s, h) => s + Number(targetRevenue(h) || 0), 0);
  const ctx = payload.marketContext || {};
  const segments = def.segments || [{ id: "all", label: "All segments" }];

  let sumPrimary = 0;
  let sumPrimaryLabel = "Primary metric";
  if (columns === "housebuilders") {
    sumPrimary = list.reduce((s, h) => s + (Number(h.completions) || 0), 0);
    sumPrimaryLabel = "Σ completions (reported)";
  } else if (columns === "social-housing") {
    sumPrimary = list.reduce((s, h) => s + (Number(h.stockHomes) || 0), 0);
    sumPrimaryLabel = "Σ stock homes (reported)";
  } else if (columns === "energy-providers" || columns === "telecoms" || columns === "dnos") {
    sumPrimary = list.reduce((s, h) => s + (Number(h.customersM) || 0), 0);
    sumPrimaryLabel =
      columns === "telecoms"
        ? "Σ customers / connections (m)"
        : columns === "dnos"
          ? "Σ connected customers (m)"
          : "Σ customers (m, where stated)";
  } else if (columns === "motors-b2b") {
    sumPrimary = list.reduce((s, h) => s + (Number(h.fleetVehicles) || 0), 0);
    sumPrimaryLabel = "Σ fleet vehicles (where stated)";
  } else if (columns === "lenders") {
    sumPrimary = null;
    sumPrimaryLabel = "Published loan volume";
  } else {
    sumPrimary = list.reduce((s, h) => s + (Number(h.stores) || 0), 0);
    sumPrimaryLabel = "Σ stores / sites (where stated)";
  }

  const colPrimary =
    columns === "housebuilders"
      ? "Completions"
      : columns === "social-housing"
        ? "Stock homes"
        : columns === "energy-providers"
          ? "Customers / capacity"
          : columns === "dnos"
            ? "Connected customers"
            : columns === "telecoms"
              ? "Customers / connections"
              : columns === "motors-b2b"
                ? "Fleet vehicles"
                : columns === "lenders"
                  ? "Published volume"
                  : "Stores / sites";
  const colRevenue =
    columns === "housebuilders"
      ? "Housing turnover"
      : columns === "social-housing"
        ? "Turnover / income"
        : "Revenue";
  const colProfit =
    columns === "social-housing" ? "Surplus / profit" : "Op. profit";
  const colPortfolio =
    columns === "housebuilders"
      ? "Portfolio / land"
      : columns === "social-housing"
        ? "Development / portfolio"
        : columns === "energy-providers"
          ? "Generation / portfolio"
          : columns === "dnos"
            ? "Licence areas / coverage"
            : columns === "telecoms"
              ? "Sites / portfolio"
              : columns === "motors-b2b"
                ? "Depots / portfolio"
                : columns === "lenders"
                  ? "Scheme role"
                  : "Channel / portfolio";
  const colAsp =
    columns === "housebuilders" ? `<th class="num">ASP</th>` : "";
  // Tier + CRM actions + entity + … ; +1 Map for DNOs; +1 ASP housebuilders; +1 battery contacts for telecoms
  const colSpan =
    columns === "housebuilders" || columns === "dnos" || columns === "telecoms" ? 13 : 12;
  const colMap = columns === "dnos" ? `<th>Map</th>` : "";
  const colContacts =
    columns === "telecoms" ? `<th>Battery storage contacts</th>` : "";

  const marketLabel =
    columns === "housebuilders"
      ? "UK new-build market"
      : columns === "social-housing"
        ? "UK social housing"
        : columns === "energy-providers"
          ? "UK energy market"
          : columns === "dnos"
            ? "UK DNOs · distribution networks"
            : columns === "telecoms"
              ? "UK telecoms market"
              : columns === "motors-b2b"
                ? "UK Motors B2B · PW & WC"
                : columns === "lenders"
                  ? "Warm Homes Loan Scheme"
                  : "UK retail / channel";

  return `
    <div class="hb-targets-wrap">
      <div class="hb-context panel panel-body">
        <div class="hb-context-grid">
          <div>
            <div class="label">${escapeHtml(marketLabel)}</div>
            <div class="hb-context-value">${escapeHtml(
              ctx.ukCompletionsNote || ctx.ukStockNote || "UK target market"
            )}</div>
          </div>
          <div>
            <div class="label">Target list</div>
            <div class="hb-context-value">${marketTargetList(categoryId).length} ${escapeHtml(
              def.shortLabel.toLowerCase()
            )} · ${columns === "lenders" ? "named scheme lenders" : "portfolio &amp; financials"}</div>
          </div>
          <div>
            <div class="label">Data vintage</div>
            <div class="hb-context-value">Updated ${escapeHtml(payload.updatedAt || "—")}</div>
          </div>
          <div>
            <div class="label">Focus</div>
            <div class="hb-context-value">${escapeHtml(
              ctx.fhsNote || ctx.focusNote || payload.title || ""
            )}</div>
          </div>
        </div>
        <p class="muted small hb-disclaimer">${escapeHtml(payload.notes || "")}</p>
        ${
          columns === "telecoms" && payload.contactsNote
            ? `<p class="muted small hb-disclaimer">${escapeHtml(payload.contactsNote)}</p>`
            : ""
        }
      </div>

      <div class="hb-stats">
        <div class="market-stat">
          <div class="stat-value">${list.length}</div>
          <div class="stat-label">Shown</div>
        </div>
        <div class="market-stat">
          <div class="stat-value">${tier1}</div>
          <div class="stat-label">Tier 1 in view</div>
        </div>
        <div class="market-stat">
          <div class="stat-value">${
            sumPrimary == null
              ? "—"
              : (columns === "energy-providers" || columns === "telecoms" || columns === "dnos") &&
                  sumPrimary > 0 &&
                  sumPrimary < 500
                ? formatCustomersM(sumPrimary)
                : formatHbNum(sumPrimary)
          }</div>
          <div class="stat-label">${escapeHtml(sumPrimaryLabel)}</div>
        </div>
        <div class="market-stat">
          <div class="stat-value">${
            columns === "lenders" && !withRev.length ? "—" : formatHbMoneyM(totalRev)
          }</div>
          <div class="stat-label">${
            columns === "lenders" ? "Σ revenue (not published)" : "Σ turnover / revenue"
          }</div>
        </div>
      </div>

      <div class="installer-filters-row hb-filters">
        <label class="field installer-filter-search">
          <span class="sr-only">Search targets</span>
          <input type="search" id="hb-search" placeholder="Search name, brand, region, profile…" value="${escapeHtml(
            filters.q || ""
          )}" autocomplete="off" />
        </label>
        <label class="field hb-tier-filter">
          <span>Filter tier</span>
          <select id="hb-tier" aria-label="Filter by tier">
            <option value="all" ${filters.tier === "all" ? "selected" : ""}>All tiers</option>
            <option value="1" ${filters.tier === "1" ? "selected" : ""}>Tier 1 — National priority</option>
            <option value="2" ${filters.tier === "2" ? "selected" : ""}>Tier 2 — Mid / specialist</option>
            <option value="3" ${filters.tier === "3" ? "selected" : ""}>Tier 3 — Regional / watch</option>
          </select>
        </label>
        <label class="field">
          <span class="sr-only">Segment</span>
          <select id="hb-segment">
            ${segments
              .map(
                (s) =>
                  `<option value="${escapeHtml(s.id)}" ${
                    filters.segment === s.id ? "selected" : ""
                  }>${escapeHtml(s.label)}</option>`
              )
              .join("")}
          </select>
        </label>
      </div>

      <div class="hb-table-scroll-shell">
        <div class="hb-table-scroll-pin">
          <div class="hb-table-scroll-toolbar" role="group" aria-label="Scroll target table horizontally">
            <span class="hb-table-scroll-label muted small">Scroll table</span>
            <button type="button" class="btn sm secondary hb-table-scroll-btn" data-hb-scroll="left" title="Scroll left" aria-label="Scroll table left">←</button>
            <button type="button" class="btn sm secondary hb-table-scroll-btn" data-hb-scroll="right" title="Scroll right" aria-label="Scroll table right">→</button>
            <span class="hb-table-scroll-hint muted small">Use the bar below or ← → to see more columns</span>
          </div>
          <div class="hb-table-scroll-top" id="hb-table-scroll-top" tabindex="0" aria-label="Horizontal scroll for target table" title="Drag to scroll columns">
            <div class="hb-table-scroll-top-inner" id="hb-table-scroll-top-inner"></div>
          </div>
        </div>
        <div class="table-wrap list-details-wrap hb-table-wrap" id="hb-table-wrap">
        <table class="data-table list-details-table hb-table" id="hb-table">
          <thead>
            <tr>
              <th>Tier</th>
              <th>CRM</th>
              <th>${escapeHtml(def.entityLabel)}</th>
              ${colContacts}
              <th>Segment</th>
              <th class="num">${escapeHtml(colPrimary)}</th>
              <th class="num">${escapeHtml(colRevenue)}</th>
              <th class="num">${escapeHtml(colProfit)}</th>
              <th class="num">Margin</th>
              ${colAsp}
              <th>${escapeHtml(colPortfolio)}</th>
              <th>PW</th>
              <th>WC</th>
              <th>Why target</th>
              ${colMap}
            </tr>
          </thead>
          <tbody>
            ${
              list.length
                ? list
                    .map((h) => {
                      const crm = matchCrmAccountForTarget(h);
                      const brands = (h.brands || []).slice(0, 3).join(" · ");
                      const primary = targetPrimaryMetric(h, columns);
                      const secondary = targetSecondaryMetric(h, columns);
                      const rev = targetRevenue(h);
                      const revPrev = targetRevenuePrev(h);
                      const profit = targetProfit(h);
                      const margin = targetMargin(h);
                      const liSum = crm ? linkedInstallersSummary(crm) : "";
                      const nameOpenAttrs = crm
                        ? `data-open-account="${escapeHtml(crm.id)}"`
                        : `data-target-add-account="${escapeHtml(h.id)}" data-target-market="${escapeHtml(
                            categoryId
                          )}"`;
                      const aspCell =
                        columns === "housebuilders"
                          ? `<td class="num">${formatHbAsp(h.asp)}</td>`
                          : "";
                      const mapCell =
                        columns === "dnos"
                          ? `<td class="dno-map-cell">
                      <button type="button" class="btn sm secondary" data-dno-focus="${escapeHtml(
                        h.id
                      )}" title="Open Coverage map tab">Map</button>
                    </td>`
                          : "";
                      const contactsCell =
                        columns === "telecoms"
                          ? `<td class="hb-dm-cell">${targetContactsCellHtml(h, categoryId)}</td>`
                          : "";
                      const crmActions = crm
                        ? `<button type="button" class="btn sm secondary" data-open-account="${escapeHtml(
                            crm.id
                          )}">Open</button>
                         <button type="button" class="btn sm ghost" data-target-merge-contacts="${escapeHtml(
                           h.id
                         )}" data-target-market="${escapeHtml(categoryId)}" data-crm-id="${escapeHtml(
                           crm.id
                         )}" title="Add target decision-maker roles to this CRM account">+ Contacts</button>
                         <button type="button" class="btn sm ghost" data-target-link-ci="${escapeHtml(
                           h.id
                         )}" data-target-market="${escapeHtml(categoryId)}" data-crm-id="${escapeHtml(
                           crm.id
                         )}" title="Link a certified installer to this CRM account">Link CI</button>
                         ${
                           liSum
                             ? `<div class="muted small hb-ci-linked" title="${escapeHtml(liSum)}">${escapeHtml(
                                 liSum
                               )}</div>`
                             : ""
                         }`
                        : `<button type="button" class="btn sm secondary" data-target-add-account="${escapeHtml(
                            h.id
                          )}" data-target-market="${escapeHtml(categoryId)}">+ CRM</button>
                         <button type="button" class="btn sm ghost" data-target-link-ci="${escapeHtml(
                           h.id
                         )}" data-target-market="${escapeHtml(
                           categoryId
                         )}" title="Create CRM account if needed, then link a certified installer">Link CI</button>`;
                      return `
              <tr class="hb-row tier-${escapeHtml(String(h.tier || ""))}" data-target-id="${escapeHtml(
                h.id
              )}" data-target-market="${escapeHtml(categoryId)}">
                <td class="hb-tier-cell" onclick="event.stopPropagation()">${targetTierSelectHtml(
                  h,
                  categoryId
                )}</td>
                <td class="hb-row-actions list-details-actions" onclick="event.stopPropagation()">${crmActions}</td>
                <td>
                  <button type="button" class="linkish hb-target-name" ${nameOpenAttrs} title="${
                        crm ? "Open CRM account" : "Create CRM account from target"
                      }">${escapeHtml(h.name)}</button>
                  ${
                    h.ownership
                      ? `<div class="mono-meta">${escapeHtml(h.ownership)}${
                          h.yearEnd && h.yearEnd !== "—" ? " · YE " + escapeHtml(h.yearEnd) : ""
                        }</div>`
                      : ""
                  }
                  ${brands ? `<div class="muted small">${escapeHtml(brands)}</div>` : ""}
                  ${
                    isCertifiedDistributionPartner(h)
                      ? `<div class="hb-cdp-mark">${certifiedDistributorBadgeHtml()}</div>`
                      : ""
                  }
                  ${
                    crm
                      ? `<div class="muted small"><button type="button" class="linkish" data-open-account="${escapeHtml(
                          crm.id
                        )}">CRM: ${escapeHtml(crm.name)}</button></div>`
                      : `<div class="muted small">Not in CRM</div>`
                  }
                </td>
                ${contactsCell}
                <td>
                  <div>${escapeHtml(h.segment || "—")}</div>
                  <div class="muted small">${escapeHtml(
                    (h.regions || []).slice(0, 3).join(" · ") || h.hq || ""
                  )}</div>
                </td>
                <td class="num">
                  <strong>${escapeHtml(primary.main)}</strong>
                  ${primary.prev ? `<div class="muted small">${escapeHtml(primary.prev)}</div>` : ""}
                  ${
                    primary.note
                      ? `<div class="muted small hb-note" title="${escapeHtml(primary.note)}">${escapeHtml(
                          String(primary.note).slice(0, 42)
                        )}${String(primary.note).length > 42 ? "…" : ""}</div>`
                      : ""
                  }
                </td>
                <td class="num">
                  ${formatHbMoneyM(rev)}
                  ${
                    revPrev != null
                      ? `<div class="muted small">prev ${formatHbMoneyM(revPrev)}</div>`
                      : ""
                  }
                </td>
                <td class="num ${Number(profit) < 0 ? "is-neg" : ""}">${formatHbMoneyM(profit)}</td>
                <td class="num ${Number(margin) < 0 ? "is-neg" : ""}">${formatHbPct(margin)}</td>
                ${aspCell}
                <td>
                  <div class="small">${escapeHtml(secondary.main)}${escapeHtml(secondary.extra || "")}</div>
                  <div class="muted small">${escapeHtml(
                    String(secondary.profile || "").slice(0, 90)
                  )}${String(secondary.profile || "").length > 90 ? "…" : ""}</div>
                </td>
                <td><span class="hb-prio ${priorityClass(h.pwPriority)}">${escapeHtml(
                  h.pwPriority || "—"
                )}</span></td>
                <td><span class="hb-prio ${priorityClass(h.wcPriority)}">${escapeHtml(
                  h.wcPriority || "—"
                )}</span></td>
                <td class="hb-why"><span title="${escapeHtml(h.whyTarget || "")}">${escapeHtml(
                  String(h.whyTarget || "—").slice(0, 110)
                )}${String(h.whyTarget || "").length > 110 ? "…" : ""}</span></td>
                ${mapCell}
              </tr>`;
                    })
                    .join("")
                : `<tr><td colspan="${colSpan}" class="empty">No targets match filters.</td></tr>`
            }
          </tbody>
        </table>
        </div>
      </div>

      <details class="hb-sources panel panel-body">
        <summary>Sources &amp; caveats</summary>
        <ul class="muted small">
          ${(payload.sources || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          <li>Subsidiary / brand rows may sit under group parents — avoid double-counting group totals in portfolio sums.</li>
          <li>Commercial target list for prioritisation — not a complete UK register of every organisation in the sector.</li>
          ${
            columns === "dnos"
              ? `<li>Coverage maps live on the Coverage map tab (Street Esri basemap by default; Simple offline SVG fallback).</li>`
              : ""
          }
        </ul>
      </details>
    </div>
  `;
}

/** Offline UK map projection — denser coast for clearer simple mode. */
const DNO_MAP_VIEW = { w: 560, h: 720, pad: 22 };
const DNO_MAP_GEO = { latMin: 49.8, latMax: 61.0, lngMin: -8.4, lngMax: 2.1 };
/** Higher-detail GB + NI outlines for offline mode */
const DNO_UK_LAND_RINGS = [
  [
    [58.67, -3.07],
    [58.64, -2.95],
    [58.44, -3.08],
    [58.28, -3.3],
    [57.72, -1.84],
    [57.48, -1.78],
    [57.15, -2.09],
    [56.88, -2.2],
    [56.46, -2.62],
    [56.07, -3.18],
    [56.02, -2.55],
    [55.95, -2.08],
    [55.77, -2.0],
    [55.0, -1.42],
    [54.69, -0.92],
    [54.12, -0.2],
    [53.74, 0.08],
    [53.4, 0.25],
    [52.95, 1.35],
    [52.62, 1.73],
    [52.2, 1.72],
    [51.95, 1.35],
    [51.45, 1.45],
    [51.15, 1.4],
    [51.08, 1.2],
    [50.85, 0.55],
    [50.78, 0.15],
    [50.72, -0.85],
    [50.55, -1.85],
    [50.35, -3.5],
    [50.1, -5.5],
    [50.22, -5.05],
    [50.35, -4.75],
    [50.55, -4.2],
    [50.85, -3.55],
    [51.15, -3.05],
    [51.4, -3.2],
    [51.55, -3.95],
    [51.72, -4.85],
    [51.85, -5.25],
    [52.05, -4.85],
    [52.35, -4.15],
    [52.55, -4.0],
    [52.85, -4.45],
    [53.15, -4.35],
    [53.35, -4.55],
    [53.42, -3.55],
    [53.55, -3.05],
    [53.85, -3.05],
    [54.15, -2.95],
    [54.55, -3.55],
    [54.75, -3.35],
    [54.95, -3.25],
    [55.15, -4.85],
    [55.35, -5.55],
    [55.55, -5.75],
    [55.85, -5.95],
    [56.15, -5.7],
    [56.45, -5.55],
    [56.75, -6.15],
    [57.05, -6.55],
    [57.35, -7.05],
    [57.65, -7.25],
    [57.95, -6.85],
    [58.2, -6.35],
    [58.45, -5.55],
    [58.6, -4.85],
    [58.67, -3.07],
  ],
  [
    [55.3, -6.15],
    [55.25, -5.85],
    [55.05, -5.55],
    [54.85, -5.5],
    [54.55, -5.45],
    [54.25, -5.55],
    [54.05, -5.95],
    [54.1, -6.45],
    [54.25, -6.95],
    [54.45, -7.55],
    [54.65, -7.85],
    [54.95, -7.65],
    [55.15, -7.05],
    [55.28, -6.55],
    [55.3, -6.15],
  ],
];

/** Short map labels + label anchors when target data omits them */
const DNO_MAP_LABEL_DEFAULTS = {
  "dno-ukpn": { label: "UKPN", lat: 51.75, lng: 0.35 },
  "dno-nged": { label: "NGED", lat: 52.15, lng: -2.55 },
  "dno-ssen": { label: "SSEN", lat: 57.2, lng: -4.2 },
  "dno-spen": { label: "SPEN", lat: 55.55, lng: -3.9 },
  "dno-npg": { label: "NPg", lat: 54.55, lng: -1.35 },
  "dno-enwl": { label: "ENWL", lat: 53.85, lng: -2.65 },
  "dno-nie": { label: "NIE", lat: 54.65, lng: -6.55 },
};

function dnoCoverageRings(h) {
  if (!h) return [];
  if (Array.isArray(h.coveragePolygons) && h.coveragePolygons.length) {
    return h.coveragePolygons.filter((ring) => Array.isArray(ring) && ring.length >= 3);
  }
  if (Array.isArray(h.coveragePolygon) && h.coveragePolygon.length >= 3) {
    return [h.coveragePolygon];
  }
  return [];
}

function dnoRingCentroid(ring) {
  let n = 0;
  let slat = 0;
  let slng = 0;
  (ring || []).forEach((pt) => {
    const a = Number(pt[0]);
    const b = Number(pt[1]);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return;
    slat += a;
    slng += b;
    n += 1;
  });
  if (!n) return null;
  return { lat: slat / n, lng: slng / n };
}

function dnoMapLabelMeta(h) {
  const def = DNO_MAP_LABEL_DEFAULTS[h?.id] || {};
  const label = h?.mapLabel || def.label || String(h?.name || "").split(" ")[0] || "DNO";
  let lat = Number(h?.mapCentroid?.[0]);
  let lng = Number(h?.mapCentroid?.[1]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    lat = def.lat;
    lng = def.lng;
  }
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    const rings = dnoCoverageRings(h);
    let best = null;
    let bestN = 0;
    rings.forEach((ring) => {
      if ((ring || []).length > bestN) {
        bestN = (ring || []).length;
        best = dnoRingCentroid(ring);
      }
    });
    if (best) {
      lat = best.lat;
      lng = best.lng;
    }
  }
  return { label, lat, lng };
}

/** One label per DNO; multi-ring licence groups get a label on each substantial ring. */
function dnoMapLabelPositions(h) {
  const base = dnoMapLabelMeta(h);
  const rings = dnoCoverageRings(h);
  if (rings.length <= 1) {
    return Number.isFinite(base.lat) && Number.isFinite(base.lng) ? [base] : [];
  }
  const positions = [];
  rings.forEach((ring, idx) => {
    if (!ring || ring.length < 4) return; // skip tiny envelopes (e.g. very small islands optional)
    const c = dnoRingCentroid(ring);
    if (!c) return;
    // Keep primary mapCentroid on the ring nearest to it when provided
    if (idx === 0 && Number.isFinite(base.lat) && Number.isFinite(base.lng)) {
      const nearFirst =
        Math.hypot(base.lat - c.lat, base.lng - c.lng) < 1.8;
      positions.push({
        label: base.label,
        lat: nearFirst ? base.lat : c.lat,
        lng: nearFirst ? base.lng : c.lng,
      });
      return;
    }
    positions.push({ label: base.label, lat: c.lat, lng: c.lng });
  });
  return positions.length ? positions : Number.isFinite(base.lat) ? [base] : [];
}

function dnoProjectLatLng(lat, lng, view = DNO_MAP_VIEW, geo = DNO_MAP_GEO) {
  const x = view.pad + ((lng - geo.lngMin) / (geo.lngMax - geo.lngMin)) * (view.w - view.pad * 2);
  const y = view.pad + ((geo.latMax - lat) / (geo.latMax - geo.latMin)) * (view.h - view.pad * 2);
  return { x, y };
}

function dnoRingToSvgPath(ring, view, geo) {
  return (
    ring
      .map((pt, i) => {
        const lat = Number(pt[0]);
        const lng = Number(pt[1]);
        const { x, y } = dnoProjectLatLng(lat, lng, view, geo);
        return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ") + " Z"
  );
}

function dnoRingsBounds(rings) {
  let latMin = Infinity;
  let latMax = -Infinity;
  let lngMin = Infinity;
  let lngMax = -Infinity;
  (rings || []).forEach((ring) => {
    (ring || []).forEach((pt) => {
      const lat = Number(pt[0]);
      const lng = Number(pt[1]);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
      if (lat < latMin) latMin = lat;
      if (lat > latMax) latMax = lat;
      if (lng < lngMin) lngMin = lng;
      if (lng > lngMax) lngMax = lng;
    });
  });
  if (!Number.isFinite(latMin)) return null;
  const padLat = Math.max(0.35, (latMax - latMin) * 0.12);
  const padLng = Math.max(0.35, (lngMax - lngMin) * 0.12);
  return {
    latMin: latMin - padLat,
    latMax: latMax + padLat,
    lngMin: lngMin - padLng,
    lngMax: lngMax + padLng,
  };
}

function dnoGridLinesHtml(view, geo) {
  const lats = [50, 52, 54, 56, 58, 60];
  const lngs = [-8, -6, -4, -2, 0, 2];
  const lines = [];
  lats.forEach((lat) => {
    const a = dnoProjectLatLng(lat, geo.lngMin, view, geo);
    const b = dnoProjectLatLng(lat, geo.lngMax, view, geo);
    lines.push(
      `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(
        1
      )}" class="dno-svg-grid" />`
    );
  });
  lngs.forEach((lng) => {
    const a = dnoProjectLatLng(geo.latMin, lng, view, geo);
    const b = dnoProjectLatLng(geo.latMax, lng, view, geo);
    lines.push(
      `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(
        1
      )}" class="dno-svg-grid" />`
    );
  });
  return lines.join("");
}

function dnoLandPathsHtml(view, geo) {
  return DNO_UK_LAND_RINGS.map(
    (ring) =>
      `<path class="dno-svg-land" d="${dnoRingToSvgPath(ring, view, geo)}" />`
  ).join("");
}

function dnoPolygonsPathsHtml(targets, opts = {}) {
  const view = opts.view || DNO_MAP_VIEW;
  const geo = opts.geo || DNO_MAP_GEO;
  const focusId = opts.focusId || null;
  const interactive = opts.interactive !== false;
  const showLabels = opts.showLabels !== false;
  const areas = (targets || [])
    .map((h) => {
      const rings = dnoCoverageRings(h);
      if (!rings.length) return "";
      const color = h.mapColor || "#64748b";
      const active = focusId && focusId === h.id;
      const dim = focusId && !active;
      const opacity = active ? 0.58 : dim ? 0.1 : 0.38;
      const strokeW = active ? 2.8 : 1.6;
      const paths = rings
        .map(
          (ring) =>
            `<path d="${dnoRingToSvgPath(ring, view, geo)}" fill="${escapeHtml(color)}" fill-opacity="${opacity}" stroke="${escapeHtml(
              color
            )}" stroke-width="${strokeW}" stroke-opacity="${dim ? 0.3 : 1}" />`
        )
        .join("");
      if (!interactive) {
        return `<g class="dno-svg-area" data-dno-id="${escapeHtml(h.id)}">${paths}</g>`;
      }
      return `<g class="dno-svg-area ${active ? "is-focused" : ""}" data-dno-id="${escapeHtml(
        h.id
      )}" role="button" tabindex="0" aria-label="${escapeHtml(h.name)} coverage">${paths}
        <title>${escapeHtml(h.name)}</title>
      </g>`;
    })
    .join("");
  if (!showLabels) return areas;
  const labels = (targets || [])
    .map((h) => {
      if (focusId && focusId !== h.id) return "";
      const color = h.mapColor || "#334155";
      return dnoMapLabelPositions(h)
        .map((meta) => {
          if (!Number.isFinite(meta.lat) || !Number.isFinite(meta.lng)) return "";
          const { x, y } = dnoProjectLatLng(meta.lat, meta.lng, view, geo);
          return `<g class="dno-svg-label" pointer-events="none">
        <rect x="${(x - 22).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="44" height="18" rx="4" fill="#fff" fill-opacity="0.92" stroke="${escapeHtml(
            color
          )}" stroke-width="1.2" />
        <text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="middle" class="dno-svg-label-text" fill="${escapeHtml(
            color
          )}">${escapeHtml(meta.label)}</text>
      </g>`;
        })
        .join("");
    })
    .join("");
  return areas + labels;
}

function buildDnoOverviewSvgHtml(targets, focusId) {
  const view = DNO_MAP_VIEW;
  const geo = DNO_MAP_GEO;
  return `<svg class="dno-offline-svg" viewBox="0 0 ${view.w} ${view.h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="UK DNO licence area coverage">
    <defs>
      <linearGradient id="dno-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c5daf0"/>
        <stop offset="100%" stop-color="#a8c7e6"/>
      </linearGradient>
      <filter id="dno-land-shadow" x="-4%" y="-4%" width="108%" height="108%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.4" flood-color="#334155" flood-opacity="0.18"/>
      </filter>
    </defs>
    <rect width="${view.w}" height="${view.h}" fill="url(#dno-sea)" rx="10" />
    ${dnoGridLinesHtml(view, geo)}
    <g filter="url(#dno-land-shadow)">${dnoLandPathsHtml(view, geo)}</g>
    ${dnoPolygonsPathsHtml(targets, { view, geo, focusId, interactive: true, showLabels: true })}
  </svg>`;
}

function buildDnoMiniSvgHtml(h) {
  const rings = dnoCoverageRings(h);
  const view = { w: 240, h: 170, pad: 12 };
  const bounds = dnoRingsBounds(rings) || DNO_MAP_GEO;
  const geo = {
    latMin: bounds.latMin,
    latMax: bounds.latMax,
    lngMin: bounds.lngMin,
    lngMax: bounds.lngMax,
  };
  const latSpan = Math.max(0.4, geo.latMax - geo.latMin);
  const lngSpan = Math.max(0.4, geo.lngMax - geo.lngMin);
  const aspect = view.w / view.h;
  if (lngSpan / latSpan > aspect) {
    const needLat = lngSpan / aspect;
    const mid = (geo.latMin + geo.latMax) / 2;
    geo.latMin = mid - needLat / 2;
    geo.latMax = mid + needLat / 2;
  } else {
    const needLng = latSpan * aspect;
    const mid = (geo.lngMin + geo.lngMax) / 2;
    geo.lngMin = mid - needLng / 2;
    geo.lngMax = mid + needLng / 2;
  }
  return `<svg class="dno-mini-svg" viewBox="0 0 ${view.w} ${view.h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="${view.w}" height="${view.h}" fill="#cfe0f2" rx="6" />
    ${dnoLandPathsHtml(view, geo)}
    ${dnoPolygonsPathsHtml([h], { view, geo, focusId: h.id, interactive: false, showLabels: false })}
  </svg>`;
}

function dnoMapStyle() {
  return state.dnoMapStyle === "simple" ? "simple" : "street";
}

function renderDnoCoverageSectionHtml(list) {
  const items = Array.isArray(list) ? list : filteredMarketTargets("dnos");
  const focusId = state.dnoMapFocusId || null;
  const focused = focusId ? items.find((h) => h.id === focusId) : null;
  const style = dnoMapStyle();
  const statusText = focused
    ? `${escapeHtml(focused.name)}: ${escapeHtml(focused.coverageNote || focused.segment || "")}`
    : `${items.length} DNO group${items.length === 1 ? "" : "s"} · click a coloured area to focus`;
  return `
    <section class="dno-coverage-section panel panel-body" id="dno-coverage-section" aria-label="DNO licence area coverage maps">
      <div class="dno-coverage-head">
        <div>
          <h2 class="dno-coverage-title">Licence area coverage</h2>
          <p class="muted small">Street basemap with labelled licence areas (Esri tiles — same as installer map). Switch to Simple if tiles are blocked. Areas are planning approximations, not official Ofgem boundaries.</p>
        </div>
        <div class="dno-coverage-head-actions">
          <div class="dno-map-style-toggle" role="group" aria-label="Map style">
            <button type="button" class="btn sm ${style === "street" ? "primary" : "secondary"}" data-dno-map-style="street">Street map</button>
            <button type="button" class="btn sm ${style === "simple" ? "primary" : "secondary"}" data-dno-map-style="simple">Simple</button>
          </div>
          <button type="button" class="btn sm secondary" id="dno-map-show-all">Show all</button>
        </div>
      </div>
      <div class="dno-coverage-layout">
        <div class="dno-overview-map-wrap">
          <div id="dno-overview-map" class="dno-overview-map ${
            style === "simple" ? "dno-overview-map-offline" : "dno-overview-map-street"
          }" role="img" aria-label="UK DNO coverage overview map">
            ${style === "simple" ? buildDnoOverviewSvgHtml(items, focusId) : `<div class="dno-map-loading muted small">Loading street map…</div>`}
          </div>
          <p class="muted small dno-map-status" id="dno-map-status">${statusText}</p>
          <div class="dno-map-legend" id="dno-map-legend" aria-label="DNO legend">
            ${items
              .map((h) => {
                const meta = dnoMapLabelMeta(h);
                return `<button type="button" class="dno-legend-item ${
                  focusId === h.id ? "is-focused" : ""
                }" data-dno-focus="${escapeHtml(h.id)}" style="--dno-color:${escapeHtml(
                  h.mapColor || "#64748b"
                )}">
                  <span class="dno-swatch" aria-hidden="true"></span>
                  <span>${escapeHtml(meta.label)}</span>
                  <span class="muted small dno-legend-name">${escapeHtml(h.name)}</span>
                </button>`;
              })
              .join("")}
          </div>
        </div>
        <div class="dno-coverage-cards" id="dno-coverage-cards">
          ${
            items.length
              ? items
                  .map((h) => {
                    const color = h.mapColor || "#64748b";
                    const licences =
                      (h.licenceAreas || []).map((l) => escapeHtml(l)).join("</li><li>") || "—";
                    const isFocus = focusId === h.id;
                    return `
            <article class="dno-coverage-card ${isFocus ? "is-focused" : ""}" data-dno-card="${escapeHtml(
                      h.id
                    )}" style="--dno-color:${escapeHtml(color)}">
              <header class="dno-coverage-card-head">
                <span class="dno-swatch" aria-hidden="true"></span>
                <div>
                  <h3>${escapeHtml(h.name)}</h3>
                  <div class="muted small">${escapeHtml(h.segment || "")}</div>
                </div>
              </header>
              <p class="small">${escapeHtml(h.coverageNote || h.profile || "")}</p>
              <ul class="dno-licence-list small muted"><li>${licences}</li></ul>
              <div class="dno-card-map" aria-hidden="true">${buildDnoMiniSvgHtml(h)}</div>
              <button type="button" class="btn sm ghost" data-dno-focus="${escapeHtml(h.id)}">Focus on map</button>
            </article>`;
                  })
                  .join("")
              : `<div class="empty">No DNOs in current filter.</div>`
          }
        </div>
      </div>
      <p class="muted small dno-map-footnote" id="dno-map-footnote">${
        style === "street"
          ? "Street basemap: Esri World Topographic / Streets tiles (OpenStreetMap not used). Coverage polygons are indicative licence areas."
          : "Simple mode: offline UK outline drawn in-app — no external tiles. Use Street map for city/road detail."
      }</p>
    </section>
  `;
}

function destroyDnoCoverageMaps() {
  const inst = state.dnoMapInstance;
  if (inst?.type === "leaflet") {
    try {
      if (inst.overview?.remove) inst.overview.remove();
    } catch {
      /* ignore */
    }
    (inst.minis || []).forEach((m) => {
      try {
        if (m?.remove) m.remove();
      } catch {
        /* ignore */
      }
    });
  }
  state.dnoMapInstance = null;
  state.dnoMapFocus = null;
}

function dnoLatLngRings(rings) {
  return (rings || []).map((ring) =>
    ring
      .map((pt) => [Number(pt[0]), Number(pt[1])])
      .filter((pt) => Number.isFinite(pt[0]) && Number.isFinite(pt[1]))
  );
}

function updateDnoMapStatus(h, items) {
  const statusEl = document.getElementById("dno-map-status");
  if (!statusEl) return;
  if (h) {
    statusEl.textContent = `${h.name}: ${h.coverageNote || h.segment || "licence coverage"}`;
  } else {
    const n = (items || filteredMarketTargets("dnos")).length;
    statusEl.textContent = `${n} DNO group${n === 1 ? "" : "s"} · click a coloured area to focus`;
  }
}

function syncDnoCardFocus(id) {
  document.querySelectorAll("[data-dno-card]").forEach((card) => {
    card.classList.toggle("is-focused", card.getAttribute("data-dno-card") === id);
  });
  document.querySelectorAll(".dno-legend-item").forEach((el) => {
    el.classList.toggle("is-focused", el.getAttribute("data-dno-focus") === id);
  });
}

function focusDnoOnCoverageMap(id) {
  state.dnoMapFocusId = id || null;
  const items = filteredMarketTargets("dnos");
  const h = id ? items.find((x) => x.id === id) || marketTargetList("dnos").find((x) => x.id === id) : null;
  const section = document.getElementById("dno-coverage-section");
  const mapEl = section?.querySelector("#dno-overview-map");
  const inst = state.dnoMapInstance;

  if (inst?.type === "leaflet" && inst.overview) {
    Object.entries(inst.layersById || {}).forEach(([lid, layer]) => {
      const active = id && lid === id;
      const dim = id && !active;
      if (layer.setStyle) {
        layer.setStyle({
          weight: active ? 3.2 : 1.8,
          fillOpacity: active ? 0.5 : dim ? 0.08 : 0.32,
          opacity: dim ? 0.35 : 0.95,
        });
      }
    });
    Object.entries(inst.labelsById || {}).forEach(([lid, markerOrList]) => {
      const list = Array.isArray(markerOrList) ? markerOrList : [markerOrList];
      list.forEach((marker) => {
        const el = marker?.getElement?.();
        if (el) {
          el.classList.toggle("is-focused", !!id && lid === id);
          el.classList.toggle("is-dimmed", !!id && lid !== id);
        }
      });
    });
    if (id && inst.layersById[id]) {
      try {
        const b = inst.layersById[id].getBounds();
        if (b.isValid()) inst.overview.fitBounds(b.pad(0.18), { maxZoom: 9, animate: true });
      } catch {
        /* ignore */
      }
    } else if (inst.fullBounds) {
      try {
        inst.overview.fitBounds(inst.fullBounds, { animate: true });
      } catch {
        /* ignore */
      }
    }
  } else if (mapEl && dnoMapStyle() === "simple") {
    mapEl.innerHTML = buildDnoOverviewSvgHtml(items, id);
    bindDnoSvgAreaClicks(mapEl);
  }

  syncDnoCardFocus(id);
  updateDnoMapStatus(h, items);
}

function bindDnoSvgAreaClicks(root) {
  (root || document).querySelectorAll(".dno-svg-area[data-dno-id]").forEach((g) => {
    const id = g.getAttribute("data-dno-id");
    if (!id) return;
    const activate = (e) => {
      e.preventDefault();
      e.stopPropagation();
      focusDnoOnCoverageMap(id);
    };
    g.addEventListener("click", activate);
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") activate(e);
    });
  });
}

function dnoLeafletLabelIcon(L, h, focusId) {
  const meta = dnoMapLabelMeta(h);
  const color = h.mapColor || "#334155";
  const active = focusId && focusId === h.id;
  const dim = focusId && !active;
  return L.divIcon({
    className: `dno-leaflet-label ${active ? "is-focused" : ""} ${dim ? "is-dimmed" : ""}`,
    html: `<span class="dno-leaflet-label-pill" style="--dno-color:${escapeHtml(color)}">${escapeHtml(
      meta.label
    )}</span>`,
    iconSize: [52, 22],
    iconAnchor: [26, 11],
  });
}

async function mountDnoStreetMap(section, items) {
  const mapEl = section.querySelector("#dno-overview-map");
  const statusEl = section.querySelector("#dno-map-status");
  const footnote = section.querySelector("#dno-map-footnote");
  if (!mapEl) return false;

  let L;
  try {
    L = await loadLocalLeaflet();
  } catch (err) {
    console.warn("DNO street map Leaflet load failed", err);
    return false;
  }

  mapEl.classList.remove("dno-overview-map-offline");
  mapEl.classList.add("dno-overview-map-street");
  mapEl.innerHTML = "";
  const canvas = document.createElement("div");
  canvas.className = "dno-leaflet-canvas";
  canvas.id = "dno-leaflet-canvas";
  mapEl.appendChild(canvas);

  const overview = L.map(canvas, {
    scrollWheelZoom: true,
    zoomControl: true,
    attributionControl: true,
  }).setView([54.4, -2.4], 6);

  const topo = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 16,
      attribution: "Tiles &copy; Esri — World Topographic Map",
    }
  );
  const streets = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 16,
      attribution: "Tiles &copy; Esri — World Street Map",
    }
  );
  const light = L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    maxZoom: 16,
    subdomains: "abcd",
    attribution: "&copy; OpenStreetMap &copy; CARTO",
  });
  topo.addTo(overview);
  L.control.layers({ Topographic: topo, Streets: streets, Light: light }, null, { collapsed: true }).addTo(overview);

  const layersById = {};
  const labelsById = {};
  const boundsList = [];
  const focusId = state.dnoMapFocusId || null;

  items.forEach((h) => {
    const rings = dnoLatLngRings(dnoCoverageRings(h));
    if (!rings.length) return;
    const color = h.mapColor || "#64748b";
    const active = focusId && focusId === h.id;
    const dim = focusId && !active;
    const group = L.featureGroup();
    rings.forEach((latlngs) => {
      L.polygon(latlngs, {
        color,
        weight: active ? 3.2 : 1.8,
        fillColor: color,
        fillOpacity: active ? 0.5 : dim ? 0.08 : 0.32,
        opacity: dim ? 0.35 : 0.95,
      }).addTo(group);
    });
    group.bindPopup(
      `<div class="dno-leaflet-popup"><strong>${escapeHtml(h.name)}</strong><div class="small muted">${escapeHtml(
        h.coverageNote || h.segment || ""
      )}</div></div>`
    );
    group.on("click", () => focusDnoOnCoverageMap(h.id));
    group.addTo(overview);
    layersById[h.id] = group;
    try {
      const b = group.getBounds();
      if (b.isValid()) boundsList.push(b);
    } catch {
      /* ignore */
    }

    const labelMarkers = [];
    dnoMapLabelPositions(h).forEach((meta) => {
      if (!Number.isFinite(meta.lat) || !Number.isFinite(meta.lng)) return;
      const marker = L.marker([meta.lat, meta.lng], {
        icon: dnoLeafletLabelIcon(L, h, focusId),
        interactive: true,
        keyboard: false,
      });
      marker.on("click", () => focusDnoOnCoverageMap(h.id));
      marker.addTo(overview);
      labelMarkers.push(marker);
    });
    if (labelMarkers.length) labelsById[h.id] = labelMarkers;
  });

  let fullBounds = null;
  if (boundsList.length) {
    fullBounds = boundsList[0];
    boundsList.slice(1).forEach((b) => fullBounds.extend(b));
    try {
      if (focusId && layersById[focusId]) {
        const b = layersById[focusId].getBounds();
        if (b.isValid()) overview.fitBounds(b.pad(0.18), { maxZoom: 9 });
      } else {
        overview.fitBounds(fullBounds.pad(0.06));
      }
    } catch {
      /* ignore */
    }
  }

  setTimeout(() => {
    try {
      overview.invalidateSize();
    } catch {
      /* ignore */
    }
  }, 120);

  state.dnoMapInstance = {
    type: "leaflet",
    overview,
    layersById,
    labelsById,
    fullBounds: fullBounds ? fullBounds.pad(0.06) : null,
    byId: Object.fromEntries(items.map((t) => [t.id, t])),
  };

  if (statusEl && !focusId) {
    statusEl.textContent = `${items.length} DNO groups on topographic map · use layer control for Streets / Light`;
  }
  if (footnote) {
    footnote.textContent =
      "Street basemap: Esri World Topographic Map (switch Streets/Light via layers). Coverage polygons are indicative licence areas — not cadastral boundaries.";
  }
  return true;
}

function mountDnoSimpleMap(section, items) {
  const mapEl = section.querySelector("#dno-overview-map");
  if (!mapEl) return;
  mapEl.classList.add("dno-overview-map-offline");
  mapEl.classList.remove("dno-overview-map-street");
  mapEl.innerHTML = buildDnoOverviewSvgHtml(items, state.dnoMapFocusId || null);
  bindDnoSvgAreaClicks(mapEl);
  state.dnoMapInstance = { type: "offline-svg" };
  const footnote = section.querySelector("#dno-map-footnote");
  if (footnote) {
    footnote.textContent =
      "Simple mode: clearer offline UK outline with grid and labels — no external tiles. Use Street map for road/place detail.";
  }
}

async function mountDnoCoverageMaps(rootEl) {
  const section = (rootEl || document).querySelector("#dno-coverage-section");
  if (!section) return;
  destroyDnoCoverageMaps();

  state.dnoMapFocus = (id) => {
    if (state.marketCategory === "dnos" && state.marketNewBuildTab !== "coverage") {
      state.marketNewBuildTab = "coverage";
      state.dnoMapFocusId = id || null;
      renderMarketCategory();
      bindDynamicHandlers();
      return;
    }
    focusDnoOnCoverageMap(id);
  };

  const items = filteredMarketTargets("dnos");
  const style = dnoMapStyle();

  if (style === "street") {
    const ok = await mountDnoStreetMap(section, items);
    if (!ok) {
      state.dnoMapStyle = "simple";
      const statusEl = section.querySelector("#dno-map-status");
      if (statusEl) statusEl.textContent = "Street tiles unavailable — switched to Simple offline map.";
      mountDnoSimpleMap(section, items);
      // refresh style buttons without full re-render
      section.querySelectorAll("[data-dno-map-style]").forEach((btn) => {
        const on = btn.getAttribute("data-dno-map-style") === "simple";
        btn.classList.toggle("primary", on);
        btn.classList.toggle("secondary", !on);
      });
    }
  } else {
    mountDnoSimpleMap(section, items);
  }

  if (state.dnoMapFocusId) focusDnoOnCoverageMap(state.dnoMapFocusId);
  else syncDnoCardFocus(null);
}

function bindDnoCoverageMapHandlers(rootEl) {
  const el = rootEl || document;
  el.querySelectorAll("[data-dno-focus]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute("data-dno-focus");
      if (!id) return;
      if (typeof state.dnoMapFocus === "function") {
        state.dnoMapFocus(id);
        return;
      }
      state.dnoMapFocusId = id;
      if (state.marketCategory === "dnos") {
        state.marketNewBuildTab = "coverage";
        renderMarketCategory();
        bindDynamicHandlers();
      }
    });
  });
  el.querySelector("#dno-map-show-all")?.addEventListener("click", (e) => {
    e.preventDefault();
    state.dnoMapFocusId = null;
    focusDnoOnCoverageMap(null);
  });
  el.querySelectorAll("[data-dno-map-style]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const next = btn.getAttribute("data-dno-map-style") === "simple" ? "simple" : "street";
      if (next === state.dnoMapStyle) return;
      state.dnoMapStyle = next;
      renderMarketCategory();
      bindDynamicHandlers();
    });
  });
}

function openAccountFromHousebuilder(hbId) {
  openAccountFromMarketTarget("new-build", hbId);
}

/** Focus products suggested from target PW/WC priorities. */
function productsFromMarketTarget(h) {
  const products = [];
  const pw = String(h?.pwPriority || "").toLowerCase();
  const wc = String(h?.wcPriority || "").toLowerCase();
  if (pw && pw !== "—" && pw !== "-" && pw !== "low" && pw !== "n/a") products.push("Powerwall");
  if (wc && wc !== "—" && wc !== "-" && wc !== "low" && wc !== "n/a") products.push("Wall Connector");
  if (!products.length) products.push("Powerwall", "Wall Connector");
  return products;
}

/** Draft CRM fields from a market target row (create form + auto-create for Link CI). */
function buildMarketTargetAccountDraft(categoryId, targetId) {
  const def = MARKET_TARGET_DEFS[categoryId];
  const h = marketTargetList(categoryId).find((x) => x.id === targetId);
  if (!def || !h) return null;
  const rev = targetRevenue(h);
  const profit = targetProfit(h);
  const notes = [
    `UK ${def.shortLabel} target list · Tier ${h.tier}`,
    h.segment ? `Segment: ${h.segment}` : "",
    h.stockHomes != null ? `Stock homes: ${Number(h.stockHomes).toLocaleString("en-GB")}` : "",
    h.completions != null
      ? `Completions (latest reported): ${Number(h.completions).toLocaleString("en-GB")}`
      : "",
    h.developmentHomes != null
      ? `Development (indicative): ${Number(h.developmentHomes).toLocaleString("en-GB")}`
      : "",
    h.customersM != null ? `Customers: ${h.customersM}m` : "",
    h.generationGw != null ? `Generation / capacity: ${h.generationGw} GW` : "",
    h.stores != null ? `Stores / sites: ${Number(h.stores).toLocaleString("en-GB")}` : "",
    h.sites != null ? `Network / tower / depot sites: ${Number(h.sites).toLocaleString("en-GB")}` : "",
    h.fleetVehicles != null
      ? `Fleet vehicles (indicative): ${Number(h.fleetVehicles).toLocaleString("en-GB")}`
      : "",
    rev != null ? `Turnover / revenue: £${Number(rev).toLocaleString("en-GB")}m` : "",
    profit != null ? `Profit / surplus: £${Number(profit).toLocaleString("en-GB")}m` : "",
    h.opMarginPct != null ? `Op. margin: ${h.opMarginPct}%` : "",
    h.asp != null ? `ASP: £${Number(h.asp).toLocaleString("en-GB")}` : "",
    h.landbankNote ||
      (h.landbankPlots != null ? `Landbank: ${formatHbNum(h.landbankPlots)} plots` : ""),
    h.portfolioNote || "",
    h.profile || "",
    h.whyTarget ? `Why target: ${h.whyTarget}` : "",
    h.pwPriority ? `PW priority: ${h.pwPriority}` : "",
    h.wcPriority ? `WC priority: ${h.wcPriority}` : "",
    h.tePriority ? `TE priority: ${h.tePriority}` : "",
    h.decisionMakers ? `Decision-makers: ${h.decisionMakers}` : "",
    (() => {
      const kcs = targetKeyContacts(h);
      if (!kcs.length) return "";
      return (
        "Key contacts (LinkedIn research):\n" +
        kcs
          .map((c) => {
            const bits = [
              c.name || "Name TBD",
              c.role,
              c.email || c.emailHint || "",
              c.linkedInUrl || "",
            ].filter(Boolean);
            return `  · ${bits.join(" · ")}`;
          })
          .join("\n")
      );
    })(),
    h.website || "",
  ]
    .filter(Boolean)
    .join("\n");
  const contacts = contactsFromTargetKeyContacts(targetKeyContacts(h));
  return {
    target: h,
    def,
    presets: {
      marketCategories: [categoryId],
      companyType: "Company",
      segment: def.segmentDefault,
      tier: h.tier === 1 ? "Strategic" : h.tier === 2 ? "Growth" : "Emerging",
      name: h.name,
      region: (h.regions && h.regions[0]) || h.hq || "UK",
      routeId: def.routeId || "",
      notes,
      contacts,
      products: productsFromMarketTarget(h),
      accountMasterId: h.accountMasterId || "",
      forceMarketTab: true,
    },
  };
}

/**
 * Open existing CRM match for a target, or the create-from-target company form.
 * Used by Open / + CRM and by clicking the company name.
 */
function openAccountFromMarketTarget(categoryId, targetId) {
  const h = marketTargetList(categoryId).find((x) => x.id === targetId);
  if (!h) return;
  const crm = matchCrmAccountForTarget(h);
  if (crm) {
    openAccountWorkspace(crm.id, { forceMarketTab: true });
    return;
  }
  const draft = buildMarketTargetAccountDraft(categoryId, targetId);
  if (!draft) return;
  openAccountWorkspace(null, draft.presets);
}

/** Persist a minimal CRM company from a market target (for Link CI when none exists). */
function createCrmAccountFromMarketTarget(categoryId, targetId) {
  const draft = buildMarketTargetAccountDraft(categoryId, targetId);
  if (!draft) return null;
  const existing = matchCrmAccountForTarget(draft.target);
  if (existing) return existing;
  const p = draft.presets;
  const primary = Array.isArray(p.contacts) ? p.contacts.find((c) => c.primary) || p.contacts[0] : null;
  const record = normalizeAccount({
    id: uid(),
    name: p.name,
    companyType: p.companyType || "Company",
    segment: p.segment || "",
    tier: p.tier || "Growth",
    marketCategories: p.marketCategories || [categoryId],
    region: p.region || "UK",
    routeId: p.routeId || "",
    notes: p.notes || "",
    contacts: Array.isArray(p.contacts) ? p.contacts : [],
    contact: primary?.name || "",
    email: primary?.email || "",
    phone: primary?.phone || "",
    products: p.products?.length ? p.products : ["Powerwall", "Wall Connector"],
    linkedInstallers: [],
    owner: "",
    accountManager: "",
    website: draft.target.website || "",
    accountMasterId: draft.target.accountMasterId || "",
    createdAt: todayISO(),
  });
  state.data.accounts.push(record);
  saveData();
  return record;
}

/** Open Link CI dialog for a target row; auto-creates CRM account when missing. */
function openLinkCiFromMarketTarget(categoryId, targetId, existingCrmId) {
  const h = marketTargetList(categoryId).find((x) => x.id === targetId);
  if (!h) {
    toast("Target not found");
    return;
  }
  let account =
    (existingCrmId && accountById(existingCrmId)) || matchCrmAccountForTarget(h) || null;
  let created = false;
  if (!account) {
    account = createCrmAccountFromMarketTarget(categoryId, targetId);
    created = !!account;
    if (!account) {
      toast("Could not create CRM account");
      return;
    }
    toast(`CRM account created for ${account.name} — pick a certified installer`);
  }
  const form = document.getElementById("link-ci-form");
  if (!form) {
    toast("Link installer dialog unavailable");
    return;
  }
  form.reset();
  form.accountId.value = account.id;
  form.targetId.value = targetId;
  form.market.value = categoryId;
  const label = document.getElementById("link-ci-account-label");
  if (label) {
    const liSum = linkedInstallersSummary(account);
    label.textContent = created
      ? `New CRM: ${account.name}. Choose a certified installer to link.`
      : `Link installer to ${account.name}${liSum ? ` (currently: ${liSum})` : ""}.`;
  }
  const title = document.getElementById("link-ci-modal-title");
  if (title) title.textContent = `Link CI · ${account.name}`;
  const installerSelect = document.getElementById("link-ci-installer-select");
  if (installerSelect) {
    installerSelect.innerHTML = certifiedInstallerSelectOptionsHtml("", account.id);
  }
  const relSelect = document.getElementById("link-ci-relationship-select");
  if (relSelect) {
    relSelect.innerHTML = LINKED_INSTALLER_RELATIONSHIPS.map(
      (r) =>
        `<option value="${escapeHtml(r.id)}" ${
          r.id === "partnership" ? "selected" : ""
        }>${escapeHtml(r.label)}</option>`
    ).join("");
  }
  const notes = document.getElementById("link-ci-notes");
  if (notes) notes.value = "";
  // Refresh target rows so auto-created CRM shows Open / linked state even if dialog is cancelled
  if (created && state.view === "market") {
    renderMarketCategory();
    bindDynamicHandlers();
  }
  openModal("link-ci-modal");
}

function saveLinkCiFromForm(form) {
  const accountId = form.accountId?.value?.trim();
  const installerAccountId = form.installerAccountId?.value?.trim();
  const relationship = form.relationship?.value?.trim() || "partnership";
  const notes = form.notes?.value?.trim() || "";
  const account = accountById(accountId);
  if (!account) {
    toast("CRM account not found");
    return false;
  }
  if (!installerAccountId) {
    toast("Select a certified installer");
    return false;
  }
  const ci = accountById(installerAccountId);
  if (!ci || !isCertifiedInstaller(ci)) {
    toast("Choose a valid certified installer");
    return false;
  }
  const link = normalizeLinkedInstaller({
    id: uid(),
    installerAccountId: ci.id,
    installerCode: ci.accountMasterId || ci.installerCode || "",
    name: ci.name || "",
    relationship,
    notes,
  });
  if (!link) {
    toast("Could not build installer link");
    return false;
  }
  const current = accountLinkedInstallers(account);
  const dup = current.some(
    (l) =>
      l.installerAccountId === link.installerAccountId ||
      (link.installerCode && l.installerCode === link.installerCode)
  );
  if (dup) {
    toast(`${ci.name} is already linked to this account`);
    return false;
  }
  const next = normalizeAccount({
    ...account,
    linkedInstallers: [...current, link],
  });
  const idx = state.data.accounts.findIndex((x) => x.id === account.id);
  if (idx >= 0) state.data.accounts[idx] = next;
  else state.data.accounts.push(next);
  saveData();
  toast(`Linked ${ci.name} → ${account.name}`);
  return true;
}

/** Merge target keyContacts into an existing CRM account (dedupe by role/email). */
function mergeTargetContactsIntoAccount(categoryId, targetId, accountId) {
  const h = marketTargetList(categoryId).find((x) => x.id === targetId);
  const a = accountById(accountId);
  if (!h || !a) {
    toast("Account or target not found");
    return;
  }
  const incoming = contactsFromTargetKeyContacts(targetKeyContacts(h));
  if (!incoming.length) {
    toast("No decision-maker roles on this target");
    return;
  }
  const existing = Array.isArray(a.contacts) ? [...a.contacts] : [];
  const keyOf = (c) =>
    `${String(c.email || "").toLowerCase()}|${String(c.role || "").toLowerCase()}|${String(c.name || "").toLowerCase()}`;
  const have = new Set(existing.map(keyOf));
  let added = 0;
  incoming.forEach((c) => {
    const k = keyOf(c);
    if (have.has(k)) return;
    // Also skip if same role already present without name
    if (
      c.role &&
      existing.some(
        (e) =>
          String(e.role || "").toLowerCase() === String(c.role || "").toLowerCase() &&
          !e.name &&
          !c.name
      )
    ) {
      return;
    }
    existing.push({ ...c, id: c.id || uid(), primary: false });
    have.add(k);
    added += 1;
  });
  if (!existing.some((c) => c.primary) && existing.length) existing[0].primary = true;
  const primary = existing.find((c) => c.primary) || existing[0];
  const next = {
    ...a,
    contacts: existing,
    contact: primary?.name || a.contact || "",
    email: primary?.email || a.email || "",
    phone: primary?.phone || a.phone || "",
  };
  const idx = state.data.accounts.findIndex((x) => x.id === a.id);
  if (idx >= 0) state.data.accounts[idx] = normalizeAccount(next);
  else state.data.accounts.push(normalizeAccount(next));
  saveData();
  toast(
    added
      ? `Added ${added} decision-maker role${added === 1 ? "" : "s"} to ${a.name}`
      : `Contacts already up to date on ${a.name}`
  );
  openAccountWorkspace(a.id);
}

/** Account form is in the market page tab or global workspace (not the dialog). */
function isAccountFormInPage() {
  const form = document.getElementById("account-form");
  return !!(
    form &&
    (form.closest("#market-account-form-host") || form.closest("#workspace-form-host"))
  );
}

function restoreAccountFormToModal() {
  const form = document.getElementById("account-form");
  const home = document.getElementById("account-form-home");
  if (!form || !home) return;
  if (form.parentElement === home) {
    form.classList.remove("account-form-page");
    return;
  }
  home.appendChild(form);
  form.classList.remove("account-form-page");
  form.classList.add("modal-card");
}

function mountAccountFormToPage(host) {
  const form = document.getElementById("account-form");
  if (!form || !host) return;
  if (form.parentElement !== host) {
    host.appendChild(form);
  }
  form.classList.add("account-form-page");
  form.classList.remove("modal-card");
}

function marketAccountTabLabel() {
  if (!state.marketAccountId) return "Company";
  if (state.marketAccountId === "new") {
    return state.marketAccountPresets?.name
      ? `New · ${state.marketAccountPresets.name}`
      : "New company";
  }
  const a = accountById(state.marketAccountId);
  return a?.name ? a.name : "Company";
}

function closeMarketAccountWorkspace(opts = {}) {
  const restoreOnly = !!opts.restoreOnly;
  const returnTab = opts.returnTab || state.marketAccountReturnTab || "accounts";
  restoreAccountFormToModal();
  const dlg = document.getElementById("account-modal");
  if (dlg?.open) dlg.close();
  state.marketAccountId = null;
  state.marketAccountPresets = null;
  if (!restoreOnly) {
    state.marketNewBuildTab = returnTab;
  } else if (state.marketNewBuildTab === "account") {
    state.marketNewBuildTab = returnTab;
  }
}

function openMarketAccountTab(id = null, presets = {}) {
  const cur = state.marketNewBuildTab || "targets";
  if (cur && cur !== "account") {
    state.marketAccountReturnTab = cur;
  } else if (!state.marketAccountReturnTab) {
    state.marketAccountReturnTab = marketHasTargetList(state.marketCategory)
      ? "targets"
      : "accounts";
  }
  state.marketAccountId = id || "new";
  state.marketAccountPresets = id ? null : { ...(presets || {}) };
  state.marketNewBuildTab = "account";
  if (state.view !== "market") {
    setView("market");
  } else {
    render();
  }
}

/** Open company editor: market Company tab on market views, else in-page workspace tab. */
function openAccountWorkspace(id = null, presets = {}) {
  if ((state.view === "market" || presets.forceMarketTab) && !presets.forceWorkspace) {
    if (state.view !== "market" && presets.marketCategories?.[0]) {
      state.marketCategory = presets.marketCategories[0];
    }
    openMarketAccountTab(id, presets);
    return;
  }
  openAccountModal(id, presets);
}

function renderMarketCategory() {
  const cat = marketCategoryById(state.marketCategory);
  const el = document.getElementById("view-market");
  if (!el) return;

  destroyDnoCoverageMaps();
  // Coverage tab is DNO-only
  if (cat.id !== "dnos" && state.marketNewBuildTab === "coverage") {
    state.marketNewBuildTab = "targets";
  }

  // Always detach the shared account form before wiping view-market HTML
  // (otherwise the form node is destroyed with the host).
  if (isAccountFormInPage()) {
    restoreAccountFormToModal();
  }

  const accounts = filteredKeyAccounts()
    .filter((a) => accountInMarketCategory(a, cat.id))
    .sort((a, b) => a.name.localeCompare(b.name));
  const projects = filteredProjects()
    .filter((p) => projectInMarketCategory(p, cat.id))
    .sort((a, b) => a.name.localeCompare(b.name));
  const marketAccountIds = new Set(accounts.map((a) => a.id));
  const opportunities = filteredOpportunities()
    .filter((o) => marketAccountIds.has(o.accountId))
    .sort(
      (a, b) =>
        Number(b.potentialValue || 0) - Number(a.potentialValue || 0) ||
        String(a.projectName || "").localeCompare(String(b.projectName || ""))
    );
  const openProjects = projects.filter((p) => !["Won", "Lost"].includes(p.stage));
  const openOpps = opportunities.filter(isOpportunityActive);
  const openVal =
    openProjects.reduce((s, p) => s + Number(p.value || 0), 0) +
    openOpps.reduce((s, o) => s + Number(o.potentialValue || 0), 0);
  const weighted = weightedPipelineWithOpportunities(projects, opportunities);
  const hasTargets = marketHasTargetList(cat.id);
  const targetDef = MARKET_TARGET_DEFS[cat.id];
  const tab =
    state.marketAccountId != null
      ? "account"
      : hasTargets
        ? state.marketNewBuildTab === "account"
          ? "targets"
          : state.marketNewBuildTab || "targets"
        : "lists";
  const targetCount = hasTargets ? marketTargetList(cat.id).length : 0;
  const companyLabel = marketAccountTabLabel();

  el.innerHTML = `
    <div class="market-category-layout">
      ${
        tab !== "account"
          ? `<div class="market-category-stats">
        ${
          hasTargets
            ? `<div class="market-stat">
          <div class="stat-value">${targetCount}</div>
          <div class="stat-label">${escapeHtml(targetDef?.label || "Targets")}</div>
        </div>`
            : ""
        }
        <div class="market-stat">
          <div class="stat-value">${accounts.length}</div>
          <div class="stat-label">CRM accounts</div>
        </div>
        <div class="market-stat">
          <div class="stat-value">${projects.length}</div>
          <div class="stat-label">Projects</div>
        </div>
        <div class="market-stat">
          <div class="stat-value">${opportunities.length}</div>
          <div class="stat-label">Opportunities</div>
        </div>
        <div class="market-stat">
          <div class="stat-value">${formatMoney(openVal)}</div>
          <div class="stat-label">Open pipeline value</div>
        </div>
        <div class="market-stat">
          <div class="stat-value">${formatMoney(weighted)}</div>
          <div class="stat-label">Weighted pipeline</div>
        </div>
      </div>`
          : ""
      }

      ${
        hasTargets
          ? `<div class="subtabs market-nb-subtabs" role="tablist" aria-label="${escapeHtml(cat.label)} sections">
        <button type="button" class="subtab ${tab === "targets" ? "active" : ""}" data-nb-tab="targets">${escapeHtml(
            targetDef?.label || "Targets"
          )} <span class="subtab-count">${targetCount}</span></button>
        ${
          cat.id === "dnos"
            ? `<button type="button" class="subtab ${tab === "coverage" ? "active" : ""}" data-nb-tab="coverage">Coverage map</button>`
            : ""
        }
        <button type="button" class="subtab ${tab === "accounts" ? "active" : ""}" data-nb-tab="accounts">CRM accounts <span class="subtab-count">${accounts.length}</span></button>
        <button type="button" class="subtab ${tab === "projects" ? "active" : ""}" data-nb-tab="projects">Projects <span class="subtab-count">${
          projects.length + opportunities.length
        }</span></button>
        ${
          state.marketAccountId != null
            ? `<button type="button" class="subtab ${tab === "account" ? "active" : ""}" data-nb-tab="account" title="${escapeHtml(companyLabel)}">Company <span class="subtab-count">${escapeHtml(companyLabel.length > 28 ? companyLabel.slice(0, 26) + "…" : companyLabel)}</span></button>`
            : ""
        }
      </div>`
          : state.marketAccountId != null
            ? `<div class="subtabs market-nb-subtabs" role="tablist">
        <button type="button" class="subtab" data-nb-tab="accounts">Accounts &amp; projects</button>
        <button type="button" class="subtab active" data-nb-tab="account">Company · ${escapeHtml(companyLabel.length > 40 ? companyLabel.slice(0, 38) + "…" : companyLabel)}</button>
      </div>`
            : ""
      }

      ${
        tab === "account"
          ? `<div class="market-account-workspace">
        <div class="market-account-toolbar">
          <button type="button" class="btn secondary" id="market-account-back-btn">← Back</button>
          <div class="market-account-toolbar-title">
            <span class="muted small">${escapeHtml(cat.label)}</span>
            <strong>${escapeHtml(companyLabel)}</strong>
          </div>
          <div class="market-account-toolbar-actions">
            <button type="button" class="btn secondary" id="market-account-log-meeting-btn" ${
              state.marketAccountId && state.marketAccountId !== "new" ? "" : "hidden"
            }>Log meeting</button>
          </div>
        </div>
        <div id="market-account-form-host" class="market-account-form-host panel"></div>
      </div>`
          : `
      ${
        tab !== "coverage"
          ? `<div class="toolbar list-layout-toolbar">
        ${tab !== "targets" ? listLayoutToggleHtml() : ""}
        <div class="toolbar-actions" style="margin-left:auto">
          <button type="button" class="btn secondary" id="market-new-account-btn">+ Account in ${escapeHtml(cat.label)}</button>
          <button type="button" class="btn primary" id="market-new-project-btn">+ Project in ${escapeHtml(cat.label)}</button>
        </div>
      </div>`
          : ""
      }

      ${
        hasTargets && tab === "targets"
          ? renderMarketTargetListHtml(cat.id)
          : ""
      }

      ${
        cat.id === "dnos" && tab === "coverage"
          ? renderDnoCoverageSectionHtml(filteredMarketTargets("dnos"))
          : ""
      }

      ${
        !hasTargets || tab === "accounts"
          ? `<div class="market-category-section panel">
        <div class="panel-body">
          <h2>Accounts · ${escapeHtml(cat.label)}</h2>
          ${renderAccountCollectionHtml(accounts, {
            projects: null,
            emptyHtml: `<div class="empty">No accounts in ${escapeHtml(cat.label)} yet. ${
              hasTargets
                ? `Add from the <button type="button" class="linkish" data-nb-tab="targets">${escapeHtml(
                    targetDef?.label || "Targets"
                  )}</button> list or create one manually.`
                : "Add one and tick this market category, or map an existing account."
            }</div>`,
          })}
        </div>
      </div>`
          : ""
      }

      ${
        !hasTargets || tab === "projects"
          ? `<div class="market-category-section panel">
        <div class="panel-body">
          <h2>Projects · ${escapeHtml(cat.label)}</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Account</th>
                  <th>Product</th>
                  <th>Stage</th>
                  <th>Owner</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                ${
                  projects.length
                    ? projects
                        .map((p) => {
                          const acct = accountById(p.accountId);
                          return `<tr class="click-row" data-open-project="${p.id}">
                            <td><strong>${escapeHtml(p.name)}</strong>
                              <span class="sub">Project</span></td>
                            <td>${escapeHtml(acct?.name || "—")}</td>
                            <td>${productBadge(p.product)}</td>
                            <td>${escapeHtml(p.stage)}</td>
                            <td>${escapeHtml(p.owner || "—")}</td>
                            <td>${formatMoney(p.value)}</td>
                          </tr>`;
                        })
                        .join("")
                    : ""
                }
                ${
                  opportunities.length
                    ? opportunities
                        .map((o) => {
                          const stage = opportunityPipelineStage(o);
                          return `<tr class="click-row opp-row" data-open-opportunity="${escapeHtml(
                            o.accountId
                          )}" data-opportunity-id="${escapeHtml(o.id)}">
                            <td><strong>${escapeHtml(o.projectName || "Untitled opportunity")}</strong>
                              <span class="sub"><span class="badge badge-opp">Opp</span></span></td>
                            <td>${escapeHtml(o.accountName || "—")}</td>
                            <td>${opportunityProductBadgesHtml(o)}</td>
                            <td><span class="badge stage stage-${escapeHtml(stage)}">${escapeHtml(
                              stage
                            )}</span></td>
                            <td class="muted">—</td>
                            <td>${formatMoney(o.potentialValue)}</td>
                          </tr>`;
                        })
                        .join("")
                    : ""
                }
                ${
                  !projects.length && !opportunities.length
                    ? `<tr><td colspan="6" class="empty">No projects or opportunities tagged to ${escapeHtml(
                        cat.label
                      )}. Create a project, or add an opportunity on a CRM company in this market.</td></tr>`
                    : ""
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>`
          : ""
      }`
      }
    </div>
  `;

  if (tab === "account") {
    const host = el.querySelector("#market-account-form-host");
    mountAccountFormToPage(host);
    const editId = state.marketAccountId === "new" ? null : state.marketAccountId;
    const presets =
      state.marketAccountId === "new"
        ? {
            marketCategories: [cat.id],
            ...(state.marketAccountPresets || {}),
          }
        : {};
    populateAccountForm(editId, presets);
    el.querySelector("#market-account-back-btn")?.addEventListener("click", () => {
      closeMarketAccountWorkspace();
      render();
    });
    el.querySelector("#market-account-log-meeting-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      logMeetingFromAccountTab();
    });
  }

  bindListLayoutToggle(el, () => {
    renderMarketCategory();
    bindDynamicHandlers();
  });
  el.querySelectorAll("[data-nb-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-nb-tab") || "targets";
      if (next === "account") {
        if (state.marketAccountId == null) return;
        state.marketNewBuildTab = "account";
        renderMarketCategory();
        bindDynamicHandlers();
        return;
      }
      if (state.marketAccountId != null) {
        closeMarketAccountWorkspace({ returnTab: next });
      } else {
        state.marketNewBuildTab = next;
      }
      renderMarketCategory();
      bindDynamicHandlers();
    });
  });
  el.querySelector("#hb-search")?.addEventListener("input", (e) => {
    setMarketTargetSearchState({ q: e.target.value });
    clearTimeout(state.hbSearchTimer);
    clearTimeout(state.marketTargetSearchTimer);
    const t = setTimeout(() => {
      renderMarketCategory();
      bindDynamicHandlers();
    }, 160);
    state.hbSearchTimer = t;
    state.marketTargetSearchTimer = t;
  });
  el.querySelector("#hb-tier")?.addEventListener("change", (e) => {
    setMarketTargetSearchState({ tier: e.target.value });
    renderMarketCategory();
    bindDynamicHandlers();
  });
  el.querySelectorAll("[data-target-tier]").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      e.stopPropagation();
      const market = sel.getAttribute("data-target-market") || state.marketCategory || "new-build";
      const id = sel.getAttribute("data-target-tier");
      setTargetTierOverride(market, id, sel.value);
      renderMarketCategory();
      bindDynamicHandlers();
    });
  });
  el.querySelector("#hb-segment")?.addEventListener("change", (e) => {
    setMarketTargetSearchState({ segment: e.target.value });
    renderMarketCategory();
    bindDynamicHandlers();
  });
  bindDnoCoverageMapHandlers(el);
  if (cat.id === "dnos" && tab === "coverage") {
    mountDnoCoverageMaps(el).catch((err) => console.warn("DNO coverage map", err));
  }
  el.querySelectorAll("[data-hb-add-account], [data-target-add-account]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const market =
        btn.getAttribute("data-target-market") ||
        state.marketCategory ||
        "new-build";
      const id =
        btn.getAttribute("data-target-add-account") ||
        btn.getAttribute("data-hb-add-account");
      openAccountFromMarketTarget(market, id);
    });
  });
  el.querySelectorAll("[data-target-merge-contacts]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const market =
        btn.getAttribute("data-target-market") || state.marketCategory || "new-build";
      const targetId = btn.getAttribute("data-target-merge-contacts");
      const crmId = btn.getAttribute("data-crm-id");
      mergeTargetContactsIntoAccount(market, targetId, crmId);
    });
  });
  el.querySelectorAll("[data-target-link-ci]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const market =
        btn.getAttribute("data-target-market") || state.marketCategory || "new-build";
      const targetId = btn.getAttribute("data-target-link-ci");
      const crmId = btn.getAttribute("data-crm-id") || "";
      openLinkCiFromMarketTarget(market, targetId, crmId);
    });
  });
  bindHbTableHorizontalScroll(el);
  el.querySelector("#market-new-account-btn")?.addEventListener("click", () => {
    openAccountWorkspace(null, { marketCategories: [cat.id] });
  });
  el.querySelector("#market-new-project-btn")?.addEventListener("click", () => {
    openProjectModal(null, { marketCategories: [cat.id] });
  });
}

/** Top scrollbar + ←/→ controls for wide target tables (scroll without going to bottom). */
function bindHbTableHorizontalScroll(root) {
  const wrap = root?.querySelector?.("#hb-table-wrap") || root?.querySelector?.(".hb-table-wrap");
  const top = root?.querySelector?.("#hb-table-scroll-top");
  const topInner = root?.querySelector?.("#hb-table-scroll-top-inner");
  const table = root?.querySelector?.("#hb-table") || root?.querySelector?.(".hb-table");
  if (!wrap || !top || !topInner || !table) return;

  const syncWidth = () => {
    const w = Math.max(table.scrollWidth, wrap.scrollWidth, 1);
    topInner.style.width = `${w}px`;
    const needs = wrap.scrollWidth > wrap.clientWidth + 2;
    top.classList.toggle("is-needed", needs);
    root.querySelector(".hb-table-scroll-toolbar")?.classList.toggle("is-needed", needs);
    root.querySelector(".hb-table-scroll-shell")?.classList.toggle("has-overflow", needs);
  };

  let lock = false;
  const fromTop = () => {
    if (lock) return;
    lock = true;
    wrap.scrollLeft = top.scrollLeft;
    lock = false;
  };
  const fromWrap = () => {
    if (lock) return;
    lock = true;
    top.scrollLeft = wrap.scrollLeft;
    lock = false;
  };

  top.addEventListener("scroll", fromTop, { passive: true });
  wrap.addEventListener("scroll", fromWrap, { passive: true });

  root.querySelectorAll("[data-hb-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.getAttribute("data-hb-scroll") === "left" ? -1 : 1;
      const step = Math.max(240, Math.floor(wrap.clientWidth * 0.7));
      wrap.scrollBy({ left: dir * step, behavior: "smooth" });
    });
  });

  // Keyboard when top bar focused
  top.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const step = Math.max(120, Math.floor(wrap.clientWidth * 0.35));
      wrap.scrollBy({ left: e.key === "ArrowLeft" ? -step : step, behavior: "smooth" });
    }
  });

  syncWidth();
  requestAnimationFrame(syncWidth);
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(syncWidth);
    ro.observe(wrap);
    ro.observe(table);
  }
}

function pipelineProjectCardHtml(p) {
  const acct = accountById(p.accountId);
  return `
    <div class="k-card" data-open-project="${p.id}">
      <div class="k-card-kind muted small">Project</div>
      <h4>${escapeHtml(p.name)}</h4>
      <div class="meta">
        ${productBadge(p.product)}
        <span class="badge priority-${escapeHtml(p.priority)}">${escapeHtml(p.priority)}</span>
      </div>
      <div class="footer">
        <span>${escapeHtml(acct?.name || "—")}</span>
        <span class="money">${formatMoney(p.value)}</span>
      </div>
    </div>`;
}

function pipelineOpportunityCardHtml(o) {
  const types = opportunityProductTypes(o);
  const weighted = weightedOpportunityAmount(o, Number(o.potentialValue) || 0);
  return `
    <div class="k-card k-card-opp" data-open-opportunity="${escapeHtml(
      o.accountId
    )}" data-opportunity-id="${escapeHtml(o.id)}" role="button" tabindex="0">
      <div class="k-card-kind muted small">Opportunity</div>
      <h4>${escapeHtml(o.projectName || "Untitled opportunity")}</h4>
      <div class="meta">
        ${opportunityProductBadgesHtml(o)}
        <span class="badge badge-opp">Opp</span>
        ${
          o.probability != null
            ? `<span class="badge">${escapeHtml(String(o.probability))}%</span>`
            : ""
        }
      </div>
      <div class="footer">
        <span>${escapeHtml(o.accountName || "—")}</span>
        <span class="money" title="Potential ${formatMoney(o.potentialValue)} · weighted ${formatMoney(
          weighted
        )}">${formatMoney(o.potentialValue)}</span>
      </div>
    </div>`;
}

function renderPipeline() {
  const projects = filteredProjects().filter(
    (p) => !["Won", "Lost", "On Hold"].includes(p.stage)
  );
  const holdProjects = filteredProjects().filter((p) => p.stage === "On Hold");
  const opportunities = filteredOpportunities().filter(isOpportunityActive);
  const holdOpps = filteredOpportunities().filter(
    (o) => opportunityPipelineStage(o) === "On Hold"
  );

  const el = document.getElementById("view-pipeline");
  const totalOpen = projects.length + opportunities.length;
  el.innerHTML = `
    <div class="toolbar-row pipeline-toolbar">
      <span class="muted">${projects.length} project${
        projects.length === 1 ? "" : "s"
      } · ${opportunities.length} opportunit${
        opportunities.length === 1 ? "y" : "ies"
      } on board · ${totalOpen} open</span>
      <span class="muted small" style="margin-left:auto">Opportunities use the same stages as projects (edit status on the company)</span>
    </div>
    <div class="kanban">
      ${PIPELINE_STAGES.map((stage) => {
        const projCards = projects.filter((p) => p.stage === stage);
        const oppCards = opportunities.filter(
          (o) => opportunityPipelineStage(o) === stage
        );
        const count = projCards.length + oppCards.length;
        const cardsHtml = [
          ...projCards.map(pipelineProjectCardHtml),
          ...oppCards.map(pipelineOpportunityCardHtml),
        ].join("");
        return `
        <div class="kanban-col">
          <div class="kanban-col-header">
            <span>${stage}</span>
            <span class="count">${count}</span>
          </div>
          <div class="kanban-cards">
            ${
              count
                ? cardsHtml
                : `<div class="empty" style="padding:0.5rem;font-size:0.8rem">Empty</div>`
            }
          </div>
        </div>`;
      }).join("")}
    </div>
    ${
      holdProjects.length || holdOpps.length
        ? `<div class="panel" style="margin-top:1.25rem">
      <div class="panel-header"><h2>On hold</h2></div>
      <div class="panel-body" style="display:flex;flex-wrap:wrap;gap:0.5rem">
        ${holdProjects
          .map(
            (p) =>
              `<button type="button" class="btn sm secondary" data-open-project="${p.id}">${escapeHtml(
                p.name
              )} <span class="muted">· project</span></button>`
          )
          .join("")}
        ${holdOpps
          .map(
            (o) =>
              `<button type="button" class="btn sm secondary" data-open-opportunity="${escapeHtml(
                o.accountId
              )}" data-opportunity-id="${escapeHtml(o.id)}">${escapeHtml(
                o.projectName || "Opportunity"
              )} <span class="muted">· opp · ${escapeHtml(
                o.accountName || ""
              )}</span></button>`
          )
          .join("")}
      </div>
    </div>`
        : ""
    }
  `;
}

function renderCalendar() {
  const projectIds = new Set(filteredProjects().map((p) => p.id));
  const milestones = state.data.milestones
    .filter((m) => projectIds.has(m.projectId))
    .filter((m) => {
      const p = projectById(m.projectId);
      if (!p) return false;
      const hay = [m.title, m.owner, m.notes, p.name].join(" ");
      return matchesSearch(hay);
    })
    .sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""));

  const el = document.getElementById("view-calendar");
  el.innerHTML = `
    <div class="toolbar-row">
      <button type="button" class="btn secondary" id="new-milestone-btn">+ Milestone</button>
      <span class="muted">${milestones.length} milestone${milestones.length === 1 ? "" : "s"}</span>
    </div>
    <div class="panel">
      <div class="panel-body">
        ${
          milestones.length
            ? `<div class="timeline">
            ${milestones
              .map((m) => {
                const p = projectById(m.projectId);
                return `
                <div class="timeline-item">
                  <div class="timeline-date">${formatDate(m.dueDate)}</div>
                  <div class="timeline-dot"></div>
                  <div class="timeline-body" data-open-milestone="${m.id}">
                    <h4>${escapeHtml(m.title)}
                      <span class="badge status-${escapeHtml(m.status)}" style="margin-left:0.35rem">${escapeHtml(m.status)}</span>
                    </h4>
                    <div class="att-meta">
                      ${escapeHtml(p?.name || "Unknown project")}
                      ${p ? " · " + productBadge(p.product) : ""}
                      ${m.owner ? " · " + escapeHtml(m.owner) : ""}
                    </div>
                    ${m.notes ? `<div class="att-meta" style="margin-top:0.35rem">${escapeHtml(m.notes)}</div>` : ""}
                  </div>
                </div>`;
              })
              .join("")}
          </div>`
            : `<div class="empty">No milestones yet. Add one to track partnership checkpoints.</div>`
        }
      </div>
    </div>
  `;

  el.querySelector("#new-milestone-btn")?.addEventListener("click", () => openMilestoneModal());
}

const MM_KIND_ICON = {
  root: "◎",
  product: "◆",
  channel: "⇨",
  segment: "◇",
  enabler: "◈",
  programme: "★",
  tier: "▴",
};

const MM_LAYOUT = {
  nodeW: 168,
  nodeH: 72,
  gapX: 56,
  gapY: 18,
  pad: 48,
};

function mmVisibleChildren(node) {
  if (!node?.children?.length) return [];
  if (state.collapsedRoutes.has(node.id)) return [];
  return node.children;
}

function mmLeafWeight(node) {
  const kids = mmVisibleChildren(node);
  if (!kids.length) return 1;
  return kids.reduce((sum, c) => sum + mmLeafWeight(c), 0);
}

/** Horizontal tree layout: x by depth, y centered on subtree */
function layoutMindmapTree(root) {
  if (!root) return { nodes: [], edges: [], width: 0, height: 0 };
  const { nodeW, nodeH, gapX, gapY, pad } = MM_LAYOUT;
  const nodes = [];
  const edges = [];
  let cursorY = 0;

  function place(node, depth, parentId) {
    const kids = mmVisibleChildren(node);
    const weight = mmLeafWeight(node);
    const blockH = weight * (nodeH + gapY) - gapY;
    const x = pad + depth * (nodeW + gapX);
    let y;

    if (!kids.length) {
      y = cursorY;
      cursorY += nodeH + gapY;
    } else {
      const startY = cursorY;
      const childPlaced = kids.map((c) => place(c, depth + 1, node.id));
      const first = childPlaced[0];
      const last = childPlaced[childPlaced.length - 1];
      y = (first.y + last.y) / 2;
      if (y < startY) {
        /* keep parent aligned with children */
      }
    }

    const entry = routeById(node.id) || {};
    const kind = entry.kind || node.kind || "channel";
    const projCount = projectsForRoute(node.id).length;
    const acctCount = accountsForRoute(node.id).length;
    const hasKids = (node.children || []).length > 0;
    const collapsed = state.collapsedRoutes.has(node.id);
    const activity = Math.min(1, (projCount + acctCount) / 4);

    const placed = {
      id: node.id,
      label: node.label,
      kind,
      x,
      y,
      w: nodeW,
      h: nodeH,
      depth,
      parentId,
      projCount,
      acctCount,
      hasKids,
      collapsed,
      activity,
      products: entry.products || node.products || [],
      notes: entry.notes || node.notes || "",
    };
    nodes.push(placed);
    if (parentId) edges.push({ from: parentId, to: node.id });
    return placed;
  }

  place(root, 0, null);

  // Normalize Y so content starts at pad
  const minY = Math.min(...nodes.map((n) => n.y), 0);
  nodes.forEach((n) => {
    n.y = n.y - minY + pad;
  });

  const width = Math.max(...nodes.map((n) => n.x + n.w)) + pad;
  const height = Math.max(...nodes.map((n) => n.y + n.h)) + pad;

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const edgePaths = edges
    .map((e) => {
      const a = byId[e.from];
      const b = byId[e.to];
      if (!a || !b) return null;
      const x1 = a.x + a.w;
      const y1 = a.y + a.h / 2;
      const x2 = b.x;
      const y2 = b.y + b.h / 2;
      const mid = (x1 + x2) / 2;
      const selected =
        state.selectedRouteId &&
        (e.to === state.selectedRouteId ||
          e.from === state.selectedRouteId ||
          isRouteAncestor(state.selectedRouteId, e.to) ||
          isRouteAncestor(e.to, state.selectedRouteId));
      return {
        d: `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`,
        selected: !!selected,
        kind: b.kind,
      };
    })
    .filter(Boolean);

  return { nodes, edges: edgePaths, width, height, byId };
}

function isRouteAncestor(ancestorId, nodeId) {
  let cur = routeById(nodeId);
  while (cur?.parentId) {
    if (cur.parentId === ancestorId) return true;
    cur = routeById(cur.parentId);
  }
  return false;
}

function renderVisualMindmap(root) {
  const layout = layoutMindmapTree(root);
  if (!layout.nodes.length) {
    return `<div class="empty">Routes map failed to load (check routes-to-market.js).</div>`;
  }

  const paths = layout.edges
    .map(
      (e) =>
        `<path class="mm-edge kind-${escapeHtml(e.kind)} ${e.selected ? "is-lit" : ""}" d="${e.d}" fill="none" />`
    )
    .join("");

  const cards = layout.nodes
    .map((n) => {
      const selected = state.selectedRouteId === n.id;
      const onPath =
        selected ||
        (state.selectedRouteId &&
          (isRouteAncestor(n.id, state.selectedRouteId) ||
            isRouteAncestor(state.selectedRouteId, n.id)));
      const icon = MM_KIND_ICON[n.kind] || "•";
      const heat = Math.round(n.activity * 100);
      return `
        <div
          class="mm-card kind-${escapeHtml(n.kind)} ${selected ? "is-selected" : ""} ${onPath ? "on-path" : ""}"
          style="left:${n.x}px;top:${n.y}px;width:${n.w}px;--heat:${heat}%"
          data-select-route="${escapeHtml(n.id)}"
          role="button"
          tabindex="0"
          title="${escapeHtml(n.notes || n.label)}"
        >
          <div class="mm-card-glow" aria-hidden="true"></div>
          <div class="mm-card-top">
            <span class="mm-icon" aria-hidden="true">${icon}</span>
            <span class="mm-kind-tag">${escapeHtml(n.kind)}</span>
            ${
              n.hasKids
                ? `<button type="button" class="mm-fold" data-toggle-route="${escapeHtml(n.id)}" aria-label="${n.collapsed ? "Expand" : "Collapse"}">${n.collapsed ? "+" : "−"}</button>`
                : ""
            }
          </div>
          <div class="mm-card-title">${escapeHtml(n.label)}</div>
          <div class="mm-card-foot">
            ${
              marketRecordHasData(getMarketRecord(n.id))
                ? `<span class="mm-pill market" title="Has market data">MD</span>`
                : ""
            }
            ${
              n.projCount || n.acctCount
                ? `<span class="mm-pill projects" title="Projects on branch">${n.projCount} proj</span>
                   <span class="mm-pill accounts" title="Accounts on branch">${n.acctCount} acct</span>`
                : !marketRecordHasData(getMarketRecord(n.id))
                  ? `<span class="mm-pill quiet">No links</span>`
                  : ""
            }
            ${
              (n.products || []).slice(0, 2).length
                ? `<span class="mm-prod-dots">${(n.products || [])
                    .slice(0, 3)
                    .map((pr) => {
                      const cls = PRODUCT_CLASS[pr] || "";
                      return `<i class="mm-dot ${cls}" title="${escapeHtml(pr)}"></i>`;
                    })
                    .join("")}</span>`
                : ""
            }
          </div>
          ${
            state.routesEditMode
              ? `<div class="mm-edit-actions">
                  <button type="button" class="mm-act add" data-add-child-route="${escapeHtml(n.id)}" title="Add child">+</button>
                  ${
                    n.id !== "rtm-root"
                      ? `<button type="button" class="mm-act edit" data-edit-route="${escapeHtml(n.id)}" title="Edit">✎</button>
                         <button type="button" class="mm-act del" data-delete-route="${escapeHtml(n.id)}" title="Delete">×</button>`
                      : ""
                  }
                </div>`
              : ""
          }
          <div class="mm-heat" aria-hidden="true"></div>
        </div>`;
    })
    .join("");

  return `
    <div class="mm-canvas-wrap ${state.routesEditMode ? "edit-mode" : ""}" id="mm-canvas-wrap">
      <div class="mm-canvas" id="mm-canvas" style="width:${layout.width}px;height:${layout.height}px">
        <svg class="mm-svg" width="${layout.width}" height="${layout.height}" aria-hidden="true">
          <defs>
            <linearGradient id="mm-edge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="rgba(255,255,255,0.08)" />
              <stop offset="100%" stop-color="rgba(225,6,0,0.35)" />
            </linearGradient>
            <filter id="mm-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g class="mm-edges">${paths}</g>
        </svg>
        <div class="mm-cards">${cards}</div>
      </div>
    </div>
  `;
}

function routesSubTabsHtml() {
  return `
    <div class="subtabs" role="tablist" aria-label="Routes to market sections">
      <button type="button" class="subtab ${state.routesSubTab === "mindmap" ? "active" : ""}" data-routes-tab="mindmap" role="tab" aria-selected="${state.routesSubTab === "mindmap"}">Mindmap</button>
      <button type="button" class="subtab ${state.routesSubTab === "market-data" ? "active" : ""}" data-routes-tab="market-data" role="tab" aria-selected="${state.routesSubTab === "market-data"}">Market data</button>
    </div>
  `;
}

function bindRoutesSubTabs(el) {
  el.querySelectorAll("[data-routes-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.routesSubTab = btn.getAttribute("data-routes-tab");
      if (state.routesSubTab === "market-data") state.routesEditMode = false;
      const titles = {
        mindmap: "Mindmap from Routes to market.pptx — click a node to see linked projects & accounts",
        "market-data":
          "Market sizing & intelligence by channel, product, customer, segment and enabler",
      };
      document.getElementById("view-title").textContent = "Routes to market";
      document.getElementById("view-subtitle").textContent =
        titles[state.routesSubTab] || titles.mindmap;
      renderRoutes();
      bindDynamicHandlers();
    });
  });
}

function renderMarketDataForm(selected) {
  if (!selected || selected.id === "rtm-root") {
    return `<div class="empty mm-empty-hint">
      <div class="mm-empty-orb" aria-hidden="true"></div>
      <p>Select a <strong>channel</strong>, <strong>product</strong>, <strong>customer</strong>, <strong>segment</strong>, or <strong>enabler</strong> from the list to enter market data.</p>
    </div>`;
  }

  const rec = getMarketRecord(selected.id);
  const cat = marketDataCategory(selected);
  const currency = getCurrency();

  return `
    <form id="market-data-form" class="market-data-form" data-route-id="${escapeHtml(selected.id)}">
      <div class="market-form-head">
        <div>
          <h3 class="market-form-title">${escapeHtml(selected.label)}</h3>
          <p class="route-path">${escapeHtml(selected.pathLabel)}</p>
          <div class="tags" style="margin:0.5rem 0 0;display:flex;flex-wrap:wrap;gap:0.35rem">
            <span class="badge stage">${escapeHtml(cat)}</span>
            <span class="badge stage">${escapeHtml(selected.kind)}</span>
            ${(selected.products || []).map((pr) => productBadge(pr)).join("")}
          </div>
        </div>
        ${rec.updatedAt ? `<span class="muted" style="font-size:0.78rem">Updated ${escapeHtml(formatDate(rec.updatedAt))}</span>` : ""}
      </div>

      <div class="market-section">
        <h4>Market size</h4>
        <div class="grid-2">
          <label class="field">
            <span>TAM (${escapeHtml(currency)})</span>
            <input name="tam" type="number" min="0" step="1000" value="${rec.tam === "" ? "" : escapeHtml(String(rec.tam))}" placeholder="Total addressable market" />
          </label>
          <label class="field">
            <span>SAM (${escapeHtml(currency)})</span>
            <input name="sam" type="number" min="0" step="1000" value="${rec.sam === "" ? "" : escapeHtml(String(rec.sam))}" placeholder="Serviceable available market" />
          </label>
          <label class="field">
            <span>SOM (${escapeHtml(currency)})</span>
            <input name="som" type="number" min="0" step="1000" value="${rec.som === "" ? "" : escapeHtml(String(rec.som))}" placeholder="Serviceable obtainable market" />
          </label>
          <label class="field">
            <span>Avg deal size (${escapeHtml(currency)})</span>
            <input name="avgDeal" type="number" min="0" step="100" value="${rec.avgDeal === "" ? "" : escapeHtml(String(rec.avgDeal))}" placeholder="0" />
          </label>
        </div>
      </div>

      <div class="market-section">
        <h4>Volume & growth</h4>
        <div class="grid-2">
          <label class="field">
            <span>Market volume</span>
            <input name="volume" type="number" min="0" step="1" value="${rec.volume === "" ? "" : escapeHtml(String(rec.volume))}" placeholder="0" />
          </label>
          <label class="field">
            <span>Volume unit</span>
            <select name="volumeUnit">
              ${["installs/year", "sites", "MW", "MWh", "vehicles/year", "customers", "partners", "other"]
                .map(
                  (u) =>
                    `<option value="${u}" ${rec.volumeUnit === u ? "selected" : ""}>${u}</option>`
                )
                .join("")}
            </select>
          </label>
          <label class="field">
            <span>Growth rate %</span>
            <input name="growthRate" type="number" step="0.1" value="${rec.growthRate === "" ? "" : escapeHtml(String(rec.growthRate))}" placeholder="e.g. 12" />
          </label>
          <label class="field">
            <span>Share target %</span>
            <input name="shareTarget" type="number" min="0" max="100" step="0.1" value="${rec.shareTarget === "" ? "" : escapeHtml(String(rec.shareTarget))}" placeholder="e.g. 15" />
          </label>
        </div>
      </div>

      <div class="market-section">
        <h4>Positioning</h4>
        <div class="grid-2">
          <label class="field">
            <span>Maturity</span>
            <select name="maturity">
              <option value="">—</option>
              ${["Emerging", "Growth", "Mature", "Declining"]
                .map((m) => `<option value="${m}" ${rec.maturity === m ? "selected" : ""}>${m}</option>`)
                .join("")}
            </select>
          </label>
          <label class="field">
            <span>Competitive intensity</span>
            <select name="intensity">
              <option value="">—</option>
              ${["Low", "Medium", "High", "Very high"]
                .map((m) => `<option value="${m}" ${rec.intensity === m ? "selected" : ""}>${m}</option>`)
                .join("")}
            </select>
          </label>
          <label class="field">
            <span>Status</span>
            <select name="status">
              ${["Tracking", "Active pursuit", "Partnered", "Deprioritised", "Blocked"]
                .map((m) => `<option value="${m}" ${rec.status === m ? "selected" : ""}>${m}</option>`)
                .join("")}
            </select>
          </label>
          <label class="field">
            <span>Priority</span>
            <select name="priority">
              ${["P0", "P1", "P2", "P3"]
                .map((m) => `<option value="${m}" ${rec.priority === m ? "selected" : ""}>${m}</option>`)
                .join("")}
            </select>
          </label>
          <label class="field">
            <span>Geography / coverage</span>
            <input name="geography" value="${escapeHtml(rec.geography)}" placeholder="e.g. UK, EU-N, US-West" />
          </label>
          <label class="field">
            <span>Market owner</span>
            <input name="owner" value="${escapeHtml(rec.owner)}" placeholder="Internal owner" />
          </label>
          <label class="field">
            <span>Last reviewed</span>
            <input name="lastReviewed" type="date" value="${escapeHtml(rec.lastReviewed || todayISO())}" />
          </label>
        </div>
      </div>

      <div class="market-section">
        <h4>Intelligence</h4>
        <div class="grid-2">
          <label class="field span-2">
            <span>Sources</span>
            <input name="sources" value="${escapeHtml(rec.sources)}" placeholder="Reports, MCS list, internal models…" />
          </label>
          <label class="field span-2">
            <span>Insights & notes</span>
            <textarea name="insights" rows="4" placeholder="Key drivers, barriers, partner dynamics, regulatory notes…">${escapeHtml(rec.insights)}</textarea>
          </label>
        </div>
      </div>

      <div class="market-form-actions">
        <button type="button" class="btn danger ghost sm" id="clear-market-data-btn">Clear data</button>
        <div class="spacer"></div>
        <button type="button" class="btn secondary sm" id="goto-mindmap-node">View on mindmap</button>
        <button type="submit" class="btn primary">Save market data</button>
      </div>
    </form>
  `;
}

function renderMarketDataTab() {
  const entries = filteredMarketRouteEntries().sort((a, b) =>
    a.pathLabel.localeCompare(b.pathLabel)
  );
  const selected =
    state.selectedRouteId && state.selectedRouteId !== "rtm-root"
      ? routeById(state.selectedRouteId)
      : null;
  const coverage = marketDataCoverageStats();

  // If filter hides current selection, keep form but list may not highlight
  const listHtml = entries.length
    ? entries
        .map((e) => {
          const rec = getMarketRecord(e.id);
          const has = marketRecordHasData(rec);
          const cat = marketDataCategory(e);
          const active = state.selectedRouteId === e.id;
          return `
          <button type="button" class="md-list-item ${active ? "active" : ""} ${has ? "has-data" : ""}" data-select-route="${escapeHtml(e.id)}">
            <span class="md-list-main">
              <span class="md-list-name">${escapeHtml(e.label)}</span>
              <span class="md-list-path">${escapeHtml(e.pathLabel)}</span>
            </span>
            <span class="md-list-meta">
              <span class="badge stage kind-chip-${escapeHtml(cat)}">${escapeHtml(cat)}</span>
              ${has ? `<span class="md-dot" title="Has market data"></span>` : ""}
              ${rec.tam !== "" && rec.tam != null ? `<span class="md-tam money">${formatMoney(rec.tam)}</span>` : ""}
            </span>
          </button>`;
        })
        .join("")
    : `<div class="empty">No routes match this filter.</div>`;

  return `
    ${routesSubTabsHtml()}
    <div class="market-data-layout">
      <div class="panel md-list-panel">
        <div class="panel-header">
          <div>
            <h2>Route nodes</h2>
            <p class="muted" style="margin:0.2rem 0 0;font-size:0.78rem">
              ${coverage.filled} of ${coverage.total} with data
              ${coverage.tamSum ? ` · TAM total ${formatMoney(coverage.tamSum)}` : ""}
            </p>
          </div>
        </div>
        <div class="panel-body md-list-tools">
          <div class="md-kind-filters">
            ${MARKET_KIND_FILTERS.map(
              (f) =>
                `<button type="button" class="chip-btn ${state.marketDataKindFilter === f.id ? "active" : ""}" data-md-kind="${f.id}">${escapeHtml(f.label)}</button>`
            ).join("")}
          </div>
          <input type="search" id="md-search" class="md-search" placeholder="Search routes…" value="${escapeHtml(state.marketDataSearch)}" autocomplete="off" />
        </div>
        <div class="md-list-scroll">${listHtml}</div>
      </div>
      <div class="panel md-form-panel">
        <div class="panel-header"><h2>Market data input</h2></div>
        <div class="panel-body">${renderMarketDataForm(selected)}</div>
      </div>
    </div>
  `;
}

function bindMarketDataTab(el) {
  bindRoutesSubTabs(el);

  el.querySelectorAll("[data-md-kind]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.marketDataKindFilter = btn.getAttribute("data-md-kind");
      renderRoutes();
      bindDynamicHandlers();
    });
  });

  el.querySelector("#md-search")?.addEventListener("input", (e) => {
    state.marketDataSearch = e.target.value;
    // Re-render list only would be nicer; full re-render is OK for this app size
    const keep = e.target.selectionStart;
    renderRoutes();
    bindDynamicHandlers();
    const search = document.getElementById("md-search");
    if (search) {
      search.focus();
      try {
        search.setSelectionRange(keep, keep);
      } catch {
        /* ignore */
      }
    }
  });

  el.querySelector("#market-data-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const routeId = e.target.getAttribute("data-route-id");
    if (saveMarketRecordFromForm(e.target, routeId)) {
      renderRoutes();
      bindDynamicHandlers();
    }
  });

  el.querySelector("#clear-market-data-btn")?.addEventListener("click", () => {
    const routeId = el.querySelector("#market-data-form")?.getAttribute("data-route-id");
    if (routeId) {
      clearMarketRecord(routeId);
      renderRoutes();
      bindDynamicHandlers();
    }
  });

  el.querySelector("#goto-mindmap-node")?.addEventListener("click", () => {
    state.routesSubTab = "mindmap";
    renderRoutes();
    bindDynamicHandlers();
  });
}

function renderRoutesMindmapTab() {
  const map = rtm();
  const root = map.root;
  const selected = state.selectedRouteId ? routeById(state.selectedRouteId) : null;
  const linkedProjects = selected ? projectsForRoute(selected.id) : [];
  const linkedAccounts = selected ? accountsForRoute(selected.id) : [];
  const openLinked = linkedProjects.filter((p) => !["Won", "Lost"].includes(p.stage));
  const weighted = weightedPipeline(openLinked);

  const unlinkedProjects = filteredProjects().filter((p) => !p.routeId);
  const unlinkedAccounts = filteredAccounts().filter((a) => !a.routeId);

  const isCustomMap = !!localStorage.getItem(ROUTES_MAP_KEY);
  const marketRec = selected ? getMarketRecord(selected.id) : null;
  const hasMarket = marketRec && marketRecordHasData(marketRec);

  return `
    ${routesSubTabsHtml()}
    <div class="routes-layout visual ${state.routesEditMode ? "is-editing" : ""}">
      <div class="panel routes-map-panel visual-map">
        <div class="panel-header mm-header">
          <div>
            <h2>Routes mindmap</h2>
            <p class="muted" style="margin:0.25rem 0 0;font-size:0.78rem">
              Source: ${escapeHtml(map.source || "Routes to market.pptx")}
              ${map.mcsNote ? ` · ${escapeHtml(map.mcsNote)}` : ""}
              ${isCustomMap ? " · Custom map saved" : ""}
              · Drag to pan · Click a node to focus
            </p>
          </div>
          <div class="toolbar-row mm-toolbar" style="margin:0">
            <div class="mm-legend" aria-hidden="true">
              <span><i class="lg kind-product"></i>Product</span>
              <span><i class="lg kind-channel"></i>Channel</span>
              <span><i class="lg kind-segment"></i>Segment</span>
              <span><i class="lg kind-enabler"></i>Enabler</span>
            </div>
            <button type="button" class="btn sm ${state.routesEditMode ? "primary" : "secondary"}" id="mm-settings-btn">
              ${state.routesEditMode ? "Done editing" : "Settings"}
            </button>
            <button type="button" class="btn sm secondary" id="mm-expand-all">Expand all</button>
            <button type="button" class="btn sm secondary" id="mm-collapse-all">Collapse branches</button>
            <button type="button" class="btn sm secondary" id="mm-fit-btn">Fit view</button>
          </div>
        </div>
        ${
          state.routesEditMode
            ? `<div class="mm-settings-bar">
                <span class="mm-settings-label">Edit map</span>
                <button type="button" class="btn sm primary" id="mm-add-channel">+ Channel</button>
                <button type="button" class="btn sm secondary" id="mm-add-product">+ Product</button>
                <button type="button" class="btn sm secondary" id="mm-add-segment">+ Segment</button>
                <button type="button" class="btn sm secondary" id="mm-add-other">+ Other node</button>
                <button type="button" class="btn sm danger ghost" id="mm-reset-map">Reset to baseline</button>
                <span class="muted mm-settings-hint">Select a node, then add a child — or use + / ✎ / × on cards</span>
              </div>`
            : ""
        }
        <div class="panel-body mm-scroll visual-body">
          ${root ? renderVisualMindmap(root) : `<div class="empty">Routes map failed to load.</div>`}
        </div>
      </div>

      <div class="routes-detail">
        <div class="panel route-focus-card ${selected ? "has-selection" : ""}">
          <div class="panel-header">
            <h2>${selected ? escapeHtml(selected.label) : "Select a route"}</h2>
          </div>
          <div class="panel-body">
            ${
              selected
                ? `
              <p class="route-path">${escapeHtml(selected.pathLabel)}</p>
              <div class="tags" style="margin:0.65rem 0;display:flex;flex-wrap:wrap;gap:0.35rem">
                <span class="badge stage">${escapeHtml(selected.kind)}</span>
                ${(selected.products || []).map((pr) => productBadge(pr)).join("")}
              </div>
              ${selected.notes ? `<p class="muted" style="margin:0 0 0.75rem">${escapeHtml(selected.notes)}</p>` : ""}
              ${
                selected.meta?.certified
                  ? `<p class="muted" style="margin:0 0 0.75rem">${escapeHtml(selected.meta.certified)}</p>`
                  : ""
              }
              ${
                hasMarket
                  ? `<div class="market-snapshot">
                      <div class="ms-row"><span>TAM</span><strong class="money">${formatMoney(marketRec.tam)}</strong></div>
                      <div class="ms-row"><span>SAM</span><strong class="money">${formatMoney(marketRec.sam)}</strong></div>
                      <div class="ms-row"><span>SOM</span><strong class="money">${formatMoney(marketRec.som)}</strong></div>
                      ${marketRec.growthRate !== "" && marketRec.growthRate != null ? `<div class="ms-row"><span>Growth</span><strong>${escapeHtml(String(marketRec.growthRate))}%</strong></div>` : ""}
                      <button type="button" class="btn sm secondary" id="open-market-data-for-node" style="margin-top:0.5rem;width:100%">Edit market data</button>
                    </div>`
                  : selected.id !== "rtm-root"
                    ? `<button type="button" class="btn sm secondary" id="open-market-data-for-node" style="margin-bottom:0.75rem">+ Add market data</button>`
                    : ""
              }
              <div class="stats-grid" style="margin-bottom:0">
                <div class="stat-card">
                  <div class="label">Linked projects</div>
                  <div class="value">${linkedProjects.length}</div>
                  <div class="hint">${openLinked.length} open</div>
                </div>
                <div class="stat-card">
                  <div class="label">Weighted pipeline</div>
                  <div class="value money">${formatMoney(weighted)}</div>
                  <div class="hint">On this route branch</div>
                </div>
                <div class="stat-card">
                  <div class="label">Key accounts</div>
                  <div class="value">${linkedAccounts.length}</div>
                  <div class="hint">Primary route match</div>
                </div>
              </div>
              <div class="toolbar-row" style="margin-top:1rem;margin-bottom:0">
                <button type="button" class="btn primary sm" id="new-project-on-route">+ Project on this route</button>
                <button type="button" class="btn secondary sm" id="new-account-on-route">+ Account on this route</button>
              </div>
              ${
                state.routesEditMode
                  ? `<div class="toolbar-row route-edit-actions" style="margin-top:0.75rem;margin-bottom:0">
                      <button type="button" class="btn sm secondary" id="edit-selected-route">Edit node</button>
                      <button type="button" class="btn sm secondary" id="add-child-selected-route">+ Child node</button>
                      ${
                        selected.id !== "rtm-root"
                          ? `<button type="button" class="btn sm danger ghost" id="delete-selected-route">Delete node</button>`
                          : ""
                      }
                    </div>`
                  : ""
              }
            `
                : `<div class="empty mm-empty-hint">
                    <div class="mm-empty-orb" aria-hidden="true"></div>
                    <p>Click any node on the map to explore that route, see linked pipeline, and create projects or accounts.</p>
                    ${
                      state.routesEditMode
                        ? `<p class="muted" style="margin:0.5rem 0 0">Or use + Channel / + Product / + Segment in the settings bar.</p>`
                        : ""
                    }
                  </div>`
            }
          </div>
        </div>

        ${
          selected
            ? `
        <div class="panel">
          <div class="panel-header"><h2>Projects on route</h2></div>
          <div class="table-wrap">
            <table class="data">
              <thead>
                <tr><th>Project</th><th>Product</th><th>Stage</th><th>Value</th></tr>
              </thead>
              <tbody>
                ${
                  linkedProjects.length
                    ? linkedProjects
                        .map((p) => {
                          const acct = accountById(p.accountId);
                          return `<tr data-open-project="${p.id}">
                            <td class="name-cell">${escapeHtml(p.name)}
                              <span class="sub">${escapeHtml(acct?.name || "—")}</span>
                            </td>
                            <td>${productBadge(p.product)}</td>
                            <td><span class="badge stage stage-${escapeHtml(p.stage)}">${escapeHtml(p.stage)}</span></td>
                            <td class="money">${formatMoney(p.value)}</td>
                          </tr>`;
                        })
                        .join("")
                    : `<tr><td colspan="4" class="empty">No projects linked yet — use + Project on this route</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header"><h2>Key accounts on route</h2></div>
          <div class="panel-body">
            ${
              linkedAccounts.length
                ? `<div class="account-grid">
                ${linkedAccounts
                  .map(
                    (a) => `
                  <article class="account-card" data-open-account="${a.id}">
                    <h3>${escapeHtml(a.name)}</h3>
                    <div class="tags">
                      <span class="badge tier-${escapeHtml(a.tier)}">${escapeHtml(a.tier)}</span>
                    </div>
                    <div class="account-meta">
                      <div>${escapeHtml(a.segment)} · ${escapeHtml(a.owner)}</div>
                    </div>
                  </article>`
                  )
                  .join("")}
              </div>`
                : `<div class="empty">No key accounts with this primary route yet.</div>`
            }
          </div>
        </div>`
            : ""
        }

        <div class="panel">
          <div class="panel-header"><h2>Unlinked work</h2></div>
          <div class="panel-body">
            <p class="muted" style="margin:0 0 0.75rem;font-size:0.85rem">
              ${unlinkedProjects.length} project${unlinkedProjects.length === 1 ? "" : "s"} and
              ${unlinkedAccounts.length} account${unlinkedAccounts.length === 1 ? "" : "s"}
              have no route yet. Open them to attach a route from the mindmap.
            </p>
            ${
              unlinkedProjects
                .slice(0, 5)
                .map(
                  (p) =>
                    `<button type="button" class="btn sm secondary" style="margin:0 0.35rem 0.35rem 0" data-open-project="${p.id}">${escapeHtml(p.name)}</button>`
                )
                .join("") || ""
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindRoutesMindmapTab(el) {
  const map = rtm();
  bindRoutesSubTabs(el);

  el.querySelector("#mm-settings-btn")?.addEventListener("click", () => {
    state.routesEditMode = !state.routesEditMode;
    renderRoutes();
    bindDynamicHandlers();
    toast(state.routesEditMode ? "Map editing on — add or delete nodes" : "Map editing off");
  });
  el.querySelector("#mm-add-channel")?.addEventListener("click", () => {
    openRouteNodeModal({
      mode: "add",
      kind: "channel",
      parentId: state.selectedRouteId || "rtm-root",
    });
  });
  el.querySelector("#mm-add-product")?.addEventListener("click", () => {
    openRouteNodeModal({
      mode: "add",
      kind: "product",
      parentId: state.selectedRouteId || "rtm-root",
    });
  });
  el.querySelector("#mm-add-segment")?.addEventListener("click", () => {
    openRouteNodeModal({
      mode: "add",
      kind: "segment",
      parentId: state.selectedRouteId || "rtm-root",
    });
  });
  el.querySelector("#mm-add-other")?.addEventListener("click", () => {
    openRouteNodeModal({
      mode: "add",
      kind: "enabler",
      parentId: state.selectedRouteId || "rtm-root",
    });
  });
  el.querySelector("#mm-reset-map")?.addEventListener("click", () => {
    if (
      !confirm(
        "Reset the routes mindmap to the original PowerPoint baseline? Custom channels, products, and segments will be removed. Linked project/account routes that no longer exist will be cleared."
      )
    ) {
      return;
    }
    const beforeIds = new Set((rtm().list || []).map((r) => r.id));
    resetRoutesMapToDefault();
    const afterIds = new Set((rtm().list || []).map((r) => r.id));
    const removed = [...beforeIds].filter((id) => !afterIds.has(id));
    if (removed.length) unlinkRouteReferences(removed);
    state.selectedRouteId = null;
    renderRoutes();
    bindDynamicHandlers();
  });
  el.querySelector("#edit-selected-route")?.addEventListener("click", () => {
    if (state.selectedRouteId) openRouteNodeModal({ mode: "edit", nodeId: state.selectedRouteId });
  });
  el.querySelector("#add-child-selected-route")?.addEventListener("click", () => {
    openRouteNodeModal({
      mode: "add",
      kind: "channel",
      parentId: state.selectedRouteId || "rtm-root",
    });
  });
  el.querySelector("#delete-selected-route")?.addEventListener("click", () => {
    if (state.selectedRouteId && deleteRouteNode(state.selectedRouteId)) {
      renderRoutes();
      bindDynamicHandlers();
    }
  });
  el.querySelector("#open-market-data-for-node")?.addEventListener("click", () => {
    state.routesSubTab = "market-data";
    state.routesEditMode = false;
    document.getElementById("view-subtitle").textContent =
      "Market sizing & intelligence by channel, product, customer, segment and enabler";
    renderRoutes();
    bindDynamicHandlers();
  });
  el.querySelector("#mm-expand-all")?.addEventListener("click", () => {
    state.collapsedRoutes = new Set();
    renderRoutes();
    bindDynamicHandlers();
  });
  el.querySelector("#mm-collapse-all")?.addEventListener("click", () => {
    const all = new Set();
    (map.list || []).forEach((n) => {
      if (n.childIds?.length) all.add(n.id);
    });
    all.delete("rtm-root");
    (map.root?.children || []).forEach((c) => {
      if (c.children?.length) all.add(c.id);
      const walk = (node) => {
        (node.children || []).forEach((ch) => {
          if (ch.children?.length) all.add(ch.id);
          walk(ch);
        });
      };
      walk(c);
    });
    state.collapsedRoutes = all;
    renderRoutes();
    bindDynamicHandlers();
  });
  el.querySelector("#mm-fit-btn")?.addEventListener("click", () => fitMindmapView());
  el.querySelector("#new-project-on-route")?.addEventListener("click", () => {
    openProjectModal(null, { routeId: state.selectedRouteId });
  });
  el.querySelector("#new-account-on-route")?.addEventListener("click", () => {
    openAccountModal(null, { routeId: state.selectedRouteId });
  });

  initMindmapPan();
  requestAnimationFrame(() => {
    if (state.selectedRouteId) scrollMindmapToNode(state.selectedRouteId);
  });
}

function renderRoutes() {
  const el = document.getElementById("view-routes");
  if (!el) return;
  if (state.routesSubTab === "market-data") {
    el.innerHTML = renderMarketDataTab();
    bindMarketDataTab(el);
  } else {
    el.innerHTML = renderRoutesMindmapTab();
    bindRoutesMindmapTab(el);
  }
}

function fitMindmapView() {
  const wrap = document.getElementById("mm-canvas-wrap");
  const canvas = document.getElementById("mm-canvas");
  if (!wrap || !canvas) return;
  wrap.scrollLeft = Math.max(0, (canvas.offsetWidth - wrap.clientWidth) / 2);
  wrap.scrollTop = Math.max(0, (canvas.offsetHeight - wrap.clientHeight) / 2);
}

function scrollMindmapToNode(id) {
  const wrap = document.getElementById("mm-canvas-wrap");
  const card = wrap?.querySelector(`[data-select-route="${CSS.escape(id)}"]`);
  if (!wrap || !card) return;
  const cr = card.getBoundingClientRect();
  const wr = wrap.getBoundingClientRect();
  wrap.scrollLeft += cr.left - wr.left - wr.width / 2 + cr.width / 2;
  wrap.scrollTop += cr.top - wr.top - wr.height / 2 + cr.height / 2;
}

function initMindmapPan() {
  const wrap = document.getElementById("mm-canvas-wrap");
  if (!wrap || wrap.dataset.panReady === "1") return;
  wrap.dataset.panReady = "1";
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let scrollL = 0;
  let scrollT = 0;

  wrap.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".mm-card, .mm-fold, button")) return;
    dragging = true;
    wrap.classList.add("is-panning");
    startX = e.clientX;
    startY = e.clientY;
    scrollL = wrap.scrollLeft;
    scrollT = wrap.scrollTop;
    wrap.setPointerCapture?.(e.pointerId);
  });
  wrap.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    wrap.scrollLeft = scrollL - (e.clientX - startX);
    wrap.scrollTop = scrollT - (e.clientY - startY);
  });
  const end = () => {
    dragging = false;
    wrap.classList.remove("is-panning");
  };
  wrap.addEventListener("pointerup", end);
  wrap.addEventListener("pointercancel", end);
}

function installerAccountManagerName(account) {
  const mapApi = window.GPP_INSTALLER_MAP;
  if (mapApi?.accountManagerLabel) return mapApi.accountManagerLabel(account);
  const raw = String(account?.accountManager || account?.owner || "").trim();
  return raw || "Unassigned";
}

function listInstallerAccountManagers(source) {
  const names = new Set();
  const rows =
    source ||
    (state.installerCertSection === "non-certified"
      ? filteredMcsInstallerProspects()
      : filteredCertifiedInstallers());
  rows.forEach((a) => names.add(installerAccountManagerName(a)));
  return [...names].sort((a, b) => {
    if (a === "Unassigned") return 1;
    if (b === "Unassigned") return -1;
    return a.localeCompare(b);
  });
}

function getFilteredInstallerList() {
  const sync = inst()?.loadInstallerSync?.() || {};
  const newIds = new Set((sync.newThisWeek || []).map((n) => n.id).filter(Boolean));
  const section = state.installerCertSection || "certified";
  let list =
    section === "non-certified"
      ? filteredMcsInstallerProspects().sort((a, b) => a.name.localeCompare(b.name))
      : filteredCertifiedInstallers().sort((a, b) => a.name.localeCompare(b.name));
  if (state.installerRegion && state.installerRegion !== "all") {
    list = list.filter((a) => (a.region || "UK") === state.installerRegion);
  }
  if (state.installerAm && state.installerAm !== "all") {
    list = list.filter((a) => installerAccountManagerName(a) === state.installerAm);
  }
  // Preserve spaces while typing; only collapse internal runs for multi-token match
  const rawQ = state.installerSearch || "";
  const q = rawQ.toLowerCase().replace(/\s+/g, " ").trim();
  if (q) {
    const tokens = q.split(" ").filter(Boolean);
    list = list.filter((a) => {
      const own = [
        a.name,
        a.email,
        a.owner,
        a.accountManager,
        a.region,
        a.postcode,
        a.registeredPostcode,
        a.accountMasterId,
        a.installerCode,
        a.coverage,
        a.coverageScope,
        a.financePartner,
        a.trainingNotes,
        a.mcsCertNumber,
        a.matchType,
        a.technologies,
        a.address,
      ]
        .join(" ")
        .toLowerCase();
      if (tokens.every((t) => own.includes(t))) return true;
      const linked = accountsLinkingToInstaller(a)
        .map((x) => x.name)
        .join(" ")
        .toLowerCase();
      if (!linked) return false;
      return tokens.every((t) => own.includes(t) || linked.includes(t));
    });
  }
  let openTaskAccounts = null;
  if (state.installerFilter === "tasks") {
    openTaskAccounts = new Set();
    ensureTasksArray(state.data);
    for (const t of state.data.tasks || []) {
      if (t?.accountId && t.status !== "Done" && t.status !== "Cancelled") {
        openTaskAccounts.add(t.accountId);
      }
    }
  }
  if (section === "certified") {
    if (state.installerFilter === "new") {
      list = list.filter((a) => newIds.has(a.id));
    } else if (state.installerFilter === "tasks") {
      list = list.filter((a) => openTaskAccounts.has(a.id));
    } else if (state.installerFilter === "premium") {
      list = list.filter(
        (a) => a.tier === "Premium" || inst()?.isPremiumFlag?.(a.premiumInstaller)
      );
    } else if (state.installerFilter === "national") {
      list = list.filter((a) => String(a.coverageScope || "").toLowerCase() === "national");
    } else if (state.installerFilter === "regional") {
      list = list.filter((a) => String(a.coverageScope || "").toLowerCase() === "regional");
    }
  } else if (state.installerFilter === "tasks") {
    list = list.filter((a) => openTaskAccounts.has(a.id));
  }
  return { list, newIds, sync, section };
}

function installerCardHtml(a, newIds) {
  // List tiles stay slim. Identity, coverage, works-with, and pipeline stay on Open profile.
  const snap = installerActivitySnapshot(a, { links: false });
  const isPremium = a.tier === "Premium" || inst()?.isPremiumFlag?.(a.premiumInstaller);
  const isProspect = isMcsInstallerProspect(a);
  const scope = a.coverageScope || "";
  const postcode = a.registeredPostcode || a.postcode || "";
  const email = installerPrimaryEmail(a);
  const products = installerProductsHtml(a, { compact: true });
  const place = [a.region || "UK", postcode].filter(Boolean).join(" · ");
  return `
    <article class="account-card installer-card installer-card-rich ${newIds.has(a.id) ? "is-new" : ""} ${isPremium ? "is-premium" : ""} ${isProspect ? "is-prospect" : ""}">
      <div class="installer-card-top">
        <h3 data-open-account="${a.id}" class="clickable-title">${escapeHtml(a.name)}</h3>
        <div class="installer-card-badges">
          ${newIds.has(a.id) ? `<span class="badge badge-new">New</span>` : ""}
          ${isPremium ? `<span class="badge tier-Premium">Premium</span>` : ""}
          ${scope ? `<span class="badge">${escapeHtml(scope)}</span>` : ""}
        </div>
      </div>
      <div class="tags">
        ${
          isProspect
            ? `<span class="badge company-prospect">Prospect · Non-certified</span>`
            : `<span class="badge company-installer">Certified Installer</span>`
        }
        ${a.certificationStatus ? `<span class="badge tier-Certified">${escapeHtml(a.certificationStatus)}</span>` : ""}
        ${a.matchType ? `<span class="badge">${escapeHtml(a.matchType)}${a.matchProbability !== "" && a.matchProbability != null ? ` · ${escapeHtml(String(a.matchProbability))}%` : ""}</span>` : ""}
      </div>
      <div class="account-meta">
        <div>${escapeHtml(place)}</div>
        <div>AM: ${escapeHtml(a.accountManager || a.owner || "—")}</div>
        ${email ? `<div>${escapeHtml(email)}</div>` : ""}
      </div>
      ${products ? `<div class="muted small">${products}</div>` : ""}
      ${installerSalesInsightsHtml(a, { mode: "card", choice: installerListVolumeChoice() })}
      ${installerStatsStripHtml(snap)}
      ${
        snap.tasks.length
          ? `<ul class="installer-task-list">
          ${snap.tasks
            .slice(0, 2)
            .map((t) => {
              const d = t.dueDate ? daysUntil(t.dueDate) : null;
              const due =
                d == null ? "" : d < 0 ? `${Math.abs(d)}d overdue` : d === 0 ? "Due today" : `Due in ${d}d`;
              return `<li data-open-task="${escapeHtml(t.id)}">
                <span>${escapeHtml(t.title)}</span>
                <span class="muted">${escapeHtml(due)}</span>
              </li>`;
            })
            .join("")}
        </ul>`
          : ""
      }
      <div class="installer-card-actions">
        <button type="button" class="btn sm secondary" data-assign-task="${a.id}">Assign task</button>
        <button type="button" class="btn sm secondary" data-log-meeting-account="${a.id}">Log activity</button>
        <button type="button" class="btn sm ghost" data-open-account="${a.id}">Open profile</button>
      </div>
    </article>`;
}

function getTopInstallerRanking() {
  const basis = state.installerTopBasis === "installed" ? "installed" : "reported";
  const mode = installerTopEffectiveMode();
  const choice = installerVolumeYearChoice();
  // Rank certified installers only; reuse search / AM / region filters via filtered list
  const prevSection = state.installerCertSection;
  state.installerCertSection = "certified";
  const { list } = getFilteredInstallerList();
  state.installerCertSection = prevSection;

  const ranked = list
    .map((a) => {
      const v23 = installerVolumeNum(a.volume2023);
      const v24 = installerVolumeNum(a.volume2024);
      const v25 = installerVolumeNum(a.volume2025);
      const v26 = installerVolumeNum(installerDelivered2026(a));
      const combined = v23 + v24 + v25;
      const fleet = installerFleetSlice(a, choice);
      const score = basis === "installed" ? fleet.total : installerRankScore(a, mode);
      return {
        account: a,
        v23,
        v24,
        v25,
        v26,
        combined,
        pw3_count: fleet.pw3_count,
        pw3_dcx_count: fleet.pw3_dcx_count,
        total: fleet.total,
        installed: fleet.total,
        score,
      };
    })
    .filter((r) =>
      basis === "installed" ? r.total > 0 : (r.score > 0 || r.combined > 0 || r.v26 > 0)
    )
    .sort((a, b) => b.score - a.score || a.account.name.localeCompare(b.account.name));

  let rank = 0;
  let lastScore = null;
  return ranked.map((r, i) => {
    if (lastScore === null || r.score !== lastScore) {
      rank = i + 1;
      lastScore = r.score;
    }
    return { ...r, rank };
  });
}

function topInstallerBasisLabel(basis) {
  return basis === "installed" ? "Top by fleet installed" : "Top by reported volume";
}

function topInstallerRankModeLabel(mode) {
  if (mode === "2023") return "2023 reported volume";
  if (mode === "2024") return "2024 reported volume";
  if (mode === "2025") return "2025 reported volume";
  if (mode === "2026") return "2026 delivered volume";
  if (mode === "fleet" || mode === "installed") {
    const choice = installerVolumeYearChoice();
    const scope = choice.kind === "fleet" ? String(choice.year) : "all years";
    return `fleet total · ${scope}`;
  }
  return "2023–2025 combined reported volume";
}

function topInstallerColumnNumber(row, col) {
  if (col.key === "score") return row.score;
  if (col.key === "combined") return row.combined;
  if (col.key === "pw3_count") return row.pw3_count;
  if (col.key === "pw3_dcx_count") return row.pw3_dcx_count;
  if (col.key === "total") return row.total;
  if (col.kind === "delivered" || col.key === "2026") return row.v26;
  if (col.key === "2023") return row.v23;
  if (col.key === "2024") return row.v24;
  if (col.key === "2025") return row.v25;
  return 0;
}

function topInstallerColumns(choice, mode, basis) {
  if (basis === "installed") {
    return installerVolumeColumnSpec(choice).map((col) => ({
      ...col,
      rank: col.key === "total",
    }));
  }
  return [
    { key: "2023", header: "2023", headerNote: "reported", title: "Reported volume · 2023 · UK CI master list", kind: "reported", rank: mode === "2023" },
    { key: "2024", header: "2024", headerNote: "reported", title: "Reported volume · 2024 · UK CI master list", kind: "reported", rank: mode === "2024" },
    { key: "2025", header: "2025", headerNote: "reported", title: "Reported volume · 2025 · UK CI master list", kind: "reported", rank: mode === "2025" },
    { key: "2026", header: "2026", headerNote: "delivered", title: "2026 delivered units · Order to Forecast · Q1–Q4 to date", kind: "delivered", rank: mode === "2026" },
    { key: "combined", header: "3-yr reported", headerNote: "", title: "Reported volume · 2023–2025 combined · UK CI master list", kind: "reported", rank: mode === "combined" },
    { key: "score", header: "Rank score", headerNote: "", title: topInstallerRankModeLabel(mode), kind: "reported", rank: true },
  ];
}

function formatTopColumnNumber(col, n) {
  if (col.kind === "insights" || col.key === "insights") return formatInsightsNum(n) || "0";
  return formatInstallerVolume(n) || "0";
}

function formatTopInstallerMetric(n, insights) {
  const formatted = insights ? formatInsightsNum(n) : formatInstallerVolume(n);
  return formatted || "0";
}

function renderTopInstallersBody() {
  const body = document.getElementById("installer-list-body");
  const lead = document.getElementById("installer-lead-count");
  if (!body) return;
  const basis = state.installerTopBasis === "installed" ? "installed" : "reported";
  const choice = installerVolumeYearChoice();
  const mode = installerTopEffectiveMode();
  const ranked = getTopInstallerRanking();
  const pageSize = 100;
  const visible = ranked.slice(0, pageSize);
  const totalVol = visible.reduce((s, r) => s + r.score, 0);
  const portfolioVol = ranked.reduce((s, r) => s + r.score, 0);
  const fleetRank = basis === "installed";
  const fmt = (n) => formatTopInstallerMetric(n, false);
  const cols = topInstallerColumns(choice, mode, basis);

  if (lead) {
    lead.textContent = `${topInstallerBasisLabel(basis)} · ${choice.label} · ranked by ${topInstallerRankModeLabel(mode)} · ${ranked.length} with volume · ranking total ${fmt(portfolioVol)}`;
  }

  const basisBtns = [
    ["reported", "Top by reported volume"],
    ["installed", "Top by fleet installed"],
  ]
    .map(
      ([id, label]) =>
        `<button type="button" class="chip-btn ${basis === id ? "active" : ""}" data-top-basis="${id}">${label}</button>`
    )
    .join("");

  const modeBtns = [
    ["combined", "3-year combined"],
    ["2026", "2026"],
    ["2025", "2025"],
    ["2024", "2024"],
    ["2023", "2023"],
  ]
    .map(
      ([id, label]) =>
        `<button type="button" class="chip-btn ${mode === id ? "active" : ""}" data-top-rank-mode="${id}">${label}</button>`
    )
    .join("");

  const match = fleetMatchSummary();
  const hint = fleetRank
    ? `Fleet installed · ${choice.kind === "fleet" ? choice.year : "all years"} · total is pw3_count + pw3_dcx_count. Matched ${match.matched.toLocaleString("en-GB")} of ${match.certified.toLocaleString("en-GB")}. Not Tesla Insights. Not Order to Forecast.`
    : `Reported volume is from the UK CI Master List. 2026 is delivered units from Order to Forecast. Sorted by ${topInstallerRankModeLabel(mode)}.`;

  body.innerHTML = `
    <div class="top-installers-toolbar">
      <div class="top-installers-controls">
        <div class="filter-group" role="group" aria-label="Top installer ranking">
          ${basisBtns}
        </div>
        ${
          fleetRank
            ? ""
            : `<div class="filter-group" role="group" aria-label="Rank by">
          <span class="muted small top-rank-label">Rank by</span>
          ${modeBtns}
        </div>`
        }
      </div>
      <p class="muted small top-installers-hint">${escapeHtml(hint)}</p>
    </div>
    ${
      visible.length
        ? `<div class="table-wrap list-details-wrap top-installers-wrap">
        <table class="data-table list-details-table top-installers-table">
          <thead>
            <tr>
              <th class="col-rank">#</th>
              <th>Company</th>
              <th>Account manager</th>
              <th>Region</th>
              ${cols
                .map(
                  (col) =>
                    `<th class="num${col.rank ? " is-rank-col" : ""}" title="${escapeHtml(col.title)}">${escapeHtml(
                      col.header
                    )}${
                      col.headerNote
                        ? `<div class="muted small">${escapeHtml(col.headerNote)}</div>`
                        : ""
                    }</th>`
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${visible
              .map((r) => {
                const a = r.account;
                const medal =
                  r.rank === 1 ? "gold" : r.rank === 2 ? "silver" : r.rank === 3 ? "bronze" : "";
                return `
              <tr class="click-row ${medal ? `top-rank-${medal}` : ""}" data-open-account="${escapeHtml(a.id)}">
                <td class="col-rank"><span class="rank-badge ${medal ? `rank-${medal}` : ""}">${r.rank}</span></td>
                <td>
                  <strong>${escapeHtml(a.name)}</strong>
                  ${
                    a.tier === "Premium" || inst()?.isPremiumFlag?.(a.premiumInstaller)
                      ? ` <span class="badge tier-Premium">Premium</span>`
                      : ""
                  }
                </td>
                <td>${escapeHtml(a.accountManager || a.owner || "—")}</td>
                <td>${escapeHtml(a.region || "—")}</td>
                ${cols
                  .map((col) => {
                    const n = topInstallerColumnNumber(r, col, choice);
                    const text = formatTopColumnNumber(col, n);
                    return `<td class="num${col.rank ? " is-rank-col" : ""}" title="${escapeHtml(
                      col.title
                    )}">${col.key === "score" ? `<strong>${escapeHtml(text)}</strong>` : escapeHtml(text)}</td>`;
                  })
                  .join("")}
              </tr>`;
              })
              .join("")}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="4"><strong>Shown total (${visible.length})</strong></td>
              ${cols
                .map((col) => {
                  const n =
                    col.key === "score"
                      ? totalVol
                      : visible.reduce((s, r) => s + topInstallerColumnNumber(r, col, choice), 0);
                  return `<td class="num${col.rank ? " is-rank-col" : ""}">${
                    col.key === "score"
                      ? `<strong>${escapeHtml(fmt(n))}</strong>`
                      : escapeHtml(formatTopColumnNumber(col, n))
                  }</td>`;
                })
                .join("")}
            </tr>
          </tfoot>
        </table>
      </div>
      ${
        ranked.length > pageSize
          ? `<p class="muted" style="margin-top:1rem">Showing top ${pageSize} of ${ranked.length}. Refine search, account manager, or region to narrow the list.</p>`
          : ""
      }`
        : `<div class="empty panel panel-body">
        No certified installers with ${fleetRank ? "fleet installed units" : "volume"} match filters.
        <button type="button" class="linkish" id="installer-empty-sync">Reload MCS / master list</button>
        ${fleetRank ? "or clear search." : "to pull 2023–2025 totals by Tesla ID."}
      </div>`
    }
  `;

  body.querySelectorAll("[data-top-basis]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-top-basis") === "installed" ? "installed" : "reported";
      if (state.installerTopBasis === next) return;
      state.installerTopBasis = next;
      renderTopInstallersBody();
      bindDynamicHandlers();
    });
  });
  body.querySelectorAll("[data-top-rank-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.installerTopRankMode = btn.getAttribute("data-top-rank-mode") || "combined";
      renderTopInstallersBody();
      bindDynamicHandlers();
    });
  });
  body.querySelector("#installer-empty-sync")?.addEventListener("click", async () => {
    await loadCertifiedInstallersFromMasterFile({ force: true, quiet: false });
    await loadMcsProspectsFromBundle({ force: true, quiet: false });
    render();
  });
  bindDynamicHandlers();
}

const INSTALLER_LIST_PAGE_SIZE = 50;

function resetInstallerListWindow() {
  state.installerListLimit = INSTALLER_LIST_PAGE_SIZE;
}

function installerMatchLead(matchedCount) {
  const section = state.installerCertSection || "certified";
  const portfolioCount =
    section === "non-certified" ? nonCertifiedInstallerCount() : certifiedInstallers().length;
  const noun = section === "non-certified" ? "non-certified MCS prospect" : "Tesla certified installer";
  const n = Number(matchedCount) || 0;
  return `${n.toLocaleString("en-GB")} ${noun}${n === 1 ? "" : "s"} match filters (${portfolioCount.toLocaleString("en-GB")} in this section)`;
}

function renderInstallerListBody() {
  if (state.installerSubTab === "top") {
    renderTopInstallersBody();
    return;
  }
  const body = document.getElementById("installer-list-body");
  const lead = document.getElementById("installer-lead-count");
  if (!body) return;
  ensureTasksArray(state.data);
  const { list, newIds } = getFilteredInstallerList();
  const pageSize = INSTALLER_LIST_PAGE_SIZE;
  const limit = Math.max(pageSize, Number(state.installerListLimit) || pageSize);
  const totalMatched = list.length;
  const visible = list.slice(0, limit);
  const section = state.installerCertSection || "certified";
  const portfolioCount =
    section === "non-certified" ? nonCertifiedInstallerCount() : certifiedInstallers().length;
  const label = section === "non-certified" ? "non-certified MCS prospect" : "Tesla certified installer";
  if (lead) {
    lead.textContent = `Showing ${visible.length.toLocaleString("en-GB")} of ${totalMatched.toLocaleString("en-GB")} ${label}${totalMatched === 1 ? "" : "s"} (${portfolioCount.toLocaleString("en-GB")} in this section)`;
  }
  const more = totalMatched - visible.length;
  const pageNote =
    more > 0
      ? `<div class="installer-list-more">
          <p class="muted">Showing ${visible.length} of ${totalMatched}. Search and filters still apply to the full set.</p>
          <button type="button" class="btn secondary" id="installer-list-show-more">Show ${Math.min(pageSize, more)} more</button>
        </div>`
      : "";
  body.innerHTML = visible.length
    ? renderInstallerCollectionHtml(visible, newIds, pageNote)
    : `<div class="empty panel panel-body">
        No ${section === "non-certified" ? "non-certified MCS prospects" : "Tesla certified installers"} match filters.
        <button type="button" class="linkish" id="installer-empty-sync">Reload MCS / master list</button>
        or clear search.
      </div>`;
  body.querySelector("#installer-list-show-more")?.addEventListener("click", () => {
    state.installerListLimit = visible.length + pageSize;
    renderInstallerListBody();
  });
  body.querySelector("#installer-empty-sync")?.addEventListener("click", async () => {
    await loadCertifiedInstallersFromMasterFile({ force: true, quiet: false });
    await loadMcsProspectsFromBundle({ force: true, quiet: false });
    render();
  });
  bindDynamicHandlers();
}

function destroyInstallerMap() {
  const instMap = state.installerMapInstance;
  if (instMap) {
    try {
      if (instMap.type === "leaflet" && instMap.map) instMap.map.remove();
    } catch {
      /* ignore */
    }
  }
  state.installerMapInstance = null;
  const popup = document.getElementById("installer-map-popup");
  if (popup) {
    popup.hidden = true;
    popup.innerHTML = "";
  }
}

function installerMapPopupHtml(account) {
  const isPremium =
    account.tier === "Premium" || inst()?.isPremiumFlag?.(account.premiumInstaller);
  const isProspect = isMcsInstallerProspect(account);
  const pc = account.registeredPostcode || account.postcode || "";
  const email = installerPrimaryEmail(account);
  const phone = installerPrimaryPhone(account);
  const snap = installerActivitySnapshot(account);
  const products = installerProductsHtml(account, { compact: true });
  const ax = account.accountMasterId || account.installerCode || "";
  return `
    <div class="ci-map-popup-inner">
      <strong>${escapeHtml(account.name)}</strong>
      <div class="ci-map-popup-badges">
        ${
          isProspect
            ? `<span class="badge company-prospect">Prospect</span>`
            : `<span class="badge company-installer">CI</span>`
        }
        ${isPremium ? `<span class="badge tier-Premium">Premium</span>` : ""}
        ${
          account.certificationStatus
            ? `<span class="badge tier-Certified">${escapeHtml(account.certificationStatus)}</span>`
            : ""
        }
        ${account.coverageScope ? `<span class="badge">${escapeHtml(account.coverageScope)}</span>` : ""}
      </div>
      <div>${escapeHtml(account.region || "")}${pc ? " · " + escapeHtml(pc) : ""}</div>
      <div class="muted">AM: ${escapeHtml(account.accountManager || account.owner || "—")}</div>
      ${ax ? `<div class="mono-meta">AX: ${escapeHtml(ax)}</div>` : ""}
      ${products ? `<div>${products}</div>` : ""}
      ${
        account.financeOffer || account.financePartner
          ? `<div>Finance: ${escapeHtml(
              [account.financeOffer, account.financePartner].filter(Boolean).join(" · ")
            )}</div>`
          : ""
      }
      ${
        snap.linkedFrom.length
          ? `<div>Works with: ${escapeHtml(
              snap.linkedFrom.length === 1
                ? snap.linkedFrom[0].name
                : `${snap.linkedFrom.length} accounts`
            )}</div>`
          : ""
      }
      ${installerSalesInsightsHtml(account, { mode: "popup", choice: installerListVolumeChoice() })}
      ${installerStatsStripHtml(snap)}
      ${
        email
          ? `<div><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></div>`
          : ""
      }
      ${phone ? `<div>${escapeHtml(phone)}</div>` : ""}
      <div class="ci-map-popup-actions">
        <button type="button" class="btn sm secondary" data-map-open="${escapeHtml(account.id)}">Open</button>
        <button type="button" class="btn sm secondary" data-map-task="${escapeHtml(account.id)}">Task</button>
        <button type="button" class="btn sm secondary" data-map-meet="${escapeHtml(account.id)}">Activity</button>
      </div>
    </div>`;
}

function bindInstallerMapPopupActions(root, accountId) {
  root?.querySelector("[data-map-open]")?.addEventListener("click", () => openAccountModal(accountId));
  root?.querySelector("[data-map-task]")?.addEventListener("click", () =>
    openTaskModal(null, { accountId })
  );
  root?.querySelector("[data-map-meet]")?.addEventListener("click", () =>
    openMeetingModal({ accountId, lockAccount: true })
  );
}

function showInstallerMapPopup(account, anchorEl) {
  const popup = document.getElementById("installer-map-popup");
  const wrap =
    document.querySelector(".installer-nav-map-wrap") ||
    document.querySelector(".uk-offline-map-wrap") ||
    document.getElementById("installer-uk-map");
  if (!popup || !wrap || !account) return;
  popup.innerHTML = `
    <button type="button" class="uk-map-popup-close" aria-label="Close">×</button>
    ${installerMapPopupHtml(account)}
  `;
  popup.hidden = false;
  const wrapRect = wrap.getBoundingClientRect();
  const pinRect = anchorEl?.getBoundingClientRect?.() || {
    left: wrapRect.left + wrapRect.width / 2,
    top: wrapRect.top + 40,
    width: 0,
  };
  let left = pinRect.left - wrapRect.left + (pinRect.width || 0) / 2 - 180;
  left = Math.max(8, Math.min(left, wrapRect.width - 368));
  let top = pinRect.top - wrapRect.top + 16;
  if (top > wrapRect.height - 220) top = Math.max(8, pinRect.top - wrapRect.top - 200);
  popup.style.left = `${left}px`;
  popup.style.top = `${Math.max(8, top)}px`;
  popup.querySelector(".uk-map-popup-close")?.addEventListener("click", () => {
    popup.hidden = true;
  });
  bindInstallerMapPopupActions(popup, account.id);
}

/**
 * Installers to plot on the UK map.
 * Default max is high enough for the full certified portfolio (~2k) so accounts
 * are not missing until the user filters (previous 900-pin sample hid many names).
 * Sampling only applies if the filtered set exceeds maxPins (safety for huge lists).
 */
const INSTALLER_MAP_MAX_PINS = 5000;

function sampleInstallersForMap(list, maxPins = INSTALLER_MAP_MAX_PINS) {
  if (!list?.length) return { toPlot: [], sampled: false };
  if (list.length <= maxPins) return { toPlot: list, sampled: false };
  // Prefer premium, then fill remaining slots evenly so geography stays representative
  const premium = list.filter(
    (a) => a.tier === "Premium" || inst()?.isPremiumFlag?.(a.premiumInstaller)
  );
  const rest = list.filter((a) => !premium.includes(a));
  const need = Math.max(0, maxPins - premium.length);
  const step = need ? Math.ceil(rest.length / need) : rest.length + 1;
  const toPlot = [...premium, ...rest.filter((_, i) => i % step === 0)].slice(0, maxPins);
  return { toPlot, sampled: true };
}

function renderInstallerMapSide(sideEl, list, engineLabel) {
  if (!sideEl) return;
  const mapApi = window.GPP_INSTALLER_MAP;
  const counts = mapApi?.regionCounts?.(list) || {};
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const amMap = mapApi?.buildAmColorMap?.(list) || {};
  const amRanked = Object.values(amMap).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  sideEl.innerHTML = `
    <h3>By region</h3>
    <ul class="installer-map-region-list">
      ${
        ranked
          .map(
            ([r, c]) =>
              `<li>
              <button type="button" class="linkish" data-map-region="${escapeHtml(r)}">${escapeHtml(r)}</button>
              <span class="region-count-pill">${c}</span>
            </li>`
          )
          .join("") || "<li class='muted'>No installers in filter</li>"
      }
    </ul>
    <h3 class="installer-map-am-heading">By Account Manager</h3>
    <ul class="installer-map-am-list uk-map-legend">
      ${
        amRanked
          .map(
            (am) =>
              `<li class="${state.installerAm === am.label ? "is-active-am" : ""}">
                <span class="am-legend-row">
                  <i class="leg-pin" style="background:${escapeHtml(am.color)};border-color:#ecfdf5"></i>
                  <button type="button" class="linkish" data-map-am="${escapeHtml(am.label)}" title="Filter by this account manager">${escapeHtml(am.label)}</button>
                </span>
                <span class="region-count-pill">${am.count}</span>
              </li>`
          )
          .join("") || "<li class='muted'>No AMs in filter</li>"
      }
    </ul>
    ${
      state.installerAm && state.installerAm !== "all"
        ? `<button type="button" class="btn sm ghost" data-map-am="all" style="margin-top:0.35rem">Clear AM filter</button>`
        : ""
    }
    <p class="muted small">
      Map: <strong>${escapeHtml(engineLabel)}</strong>. Pins coloured by Account Manager.
      Locations use full UK postcode coordinates where known (not rough region centres).
      Region badges show installer counts.
    </p>
    <div class="installer-map-engine-switch">
      <button type="button" class="btn sm ghost" data-map-engine="google">Google</button>
      <button type="button" class="btn sm ghost" data-map-engine="leaflet">Street map</button>
      <button type="button" class="btn sm ghost" data-map-engine="offline">Simple</button>
    </div>
  `;
  sideEl.querySelectorAll("[data-map-region]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.installerRegion = btn.getAttribute("data-map-region");
      renderInstallers();
      bindDynamicHandlers();
    });
  });
  sideEl.querySelectorAll("[data-map-am]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const am = btn.getAttribute("data-map-am") || "all";
      state.installerAm = am || "all";
      const sel = document.getElementById("installer-am");
      if (sel) sel.value = state.installerAm;
      mountInstallerMap();
      const lead = document.getElementById("installer-lead-count");
      const { list } = getFilteredInstallerList();
      if (lead) {
        lead.textContent = installerMatchLead(list.length);
      }
      toast(am && am !== "all" ? `Filtered map to AM: ${am}` : "Showing all account managers");
    });
  });
  sideEl.querySelectorAll("[data-map-engine]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const eng = btn.getAttribute("data-map-engine");
      if (eng === "google" && !getGoogleMapsApiKey()) {
        toast("Add googleMapsApiKey in config.js to use Google Maps (Maps JavaScript API). Falling back if available…");
      }
      state.installerMapEngine = eng;
      mountInstallerMap();
    });
  });
}

function shortRegionLabel(id) {
  if (id === "Yorkshire and the Humber") return "Yorkshire";
  if (id === "Greater London") return "London";
  if (id === "East of England" || id === "East England") return "East Eng.";
  if (id === "Northern Ireland") return "N. Ireland";
  if (id === "Isle of Man") return "IoM";
  if (id === "West Midlands") return "W. Mids";
  if (id === "East Midlands") return "E. Mids";
  if (id === "South East") return "S. East";
  if (id === "South West") return "S. West";
  if (id === "North East") return "N. East";
  if (id === "North West") return "N. West";
  return id.length > 14 ? id.slice(0, 12) + "…" : id;
}

function addRegionCountOverlaysLeaflet(L, map, list) {
  const mapApi = window.GPP_INSTALLER_MAP;
  const labels = mapApi?.regionLabelEntries?.(list) || [];
  labels.forEach((lab) => {
    const icon = L.divIcon({
      className: "ci-region-count-marker",
      html: `<div class="ci-region-badge"><span class="ci-region-name">${escapeHtml(shortRegionLabel(lab.id))}</span><span class="ci-region-num">${lab.count}</span></div>`,
      iconSize: [110, 40],
      iconAnchor: [55, 20],
    });
    const m = L.marker([lab.lat, lab.lng], {
      icon,
      interactive: true,
      keyboard: false,
      zIndexOffset: 600,
    }).addTo(map);
    m.on("click", () => {
      state.installerRegion = lab.id;
      renderInstallers();
      bindDynamicHandlers();
    });
  });
}

function addRegionCountOverlaysGoogle(maps, map, list) {
  const mapApi = window.GPP_INSTALLER_MAP;
  const labels = mapApi?.regionLabelEntries?.(list) || [];
  labels.forEach((lab) => {
    const el = document.createElement("div");
    el.className = "ci-region-badge gmap-region-badge";
    el.innerHTML = `<span class="ci-region-name">${escapeHtml(shortRegionLabel(lab.id))}</span><span class="ci-region-num">${lab.count}</span>`;
    el.title = `${lab.id}: ${lab.count} installers`;
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      state.installerRegion = lab.id;
      renderInstallers();
      bindDynamicHandlers();
    });
    const overlay = new maps.OverlayView();
    overlay.onAdd = function () {
      this.getPanes().overlayMouseTarget.appendChild(el);
    };
    overlay.draw = function () {
      const proj = this.getProjection();
      if (!proj) return;
      const pt = proj.fromLatLngToDivPixel(new maps.LatLng(lab.lat, lab.lng));
      el.style.left = pt.x - el.offsetWidth / 2 + "px";
      el.style.top = pt.y - el.offsetHeight / 2 + "px";
      el.style.position = "absolute";
    };
    overlay.onRemove = function () {
      el.remove();
    };
    overlay.setMap(map);
  });
}

function getGoogleMapsApiKey() {
  return (getConfig().googleMapsApiKey || "").trim();
}

function loadGoogleMaps() {
  const key = getGoogleMapsApiKey();
  if (!key) return Promise.reject(new Error("No Google Maps API key"));
  if (window.google?.maps) return Promise.resolve(window.google.maps);
  return new Promise((resolve, reject) => {
    const cb = `__gppGoogleMapsReady_${Date.now()}`;
    const timeout = setTimeout(() => {
      reject(new Error("Google Maps load timeout"));
    }, 12000);
    window[cb] = () => {
      clearTimeout(timeout);
      try {
        delete window[cb];
      } catch {
        /* ignore */
      }
      if (window.google?.maps) resolve(window.google.maps);
      else reject(new Error("Google Maps unavailable"));
    };
    const existing = document.getElementById("gpp-google-maps");
    if (existing) {
      existing.addEventListener("load", () => window[cb]());
      existing.addEventListener("error", () => reject(new Error("Google Maps script blocked")));
      return;
    }
    const script = document.createElement("script");
    script.id = "gpp-google-maps";
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&callback=${cb}`;
    script.onerror = () => {
      clearTimeout(timeout);
      reject(new Error("Google Maps script blocked or invalid key"));
    };
    document.head.appendChild(script);
  });
}

function loadLocalLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  return new Promise((resolve, reject) => {
    if (!document.getElementById("gpp-leaflet-css")) {
      const link = document.createElement("link");
      link.id = "gpp-leaflet-css";
      link.rel = "stylesheet";
      link.href = "vendor/leaflet/leaflet.css";
      document.head.appendChild(link);
    }
    if (document.getElementById("gpp-leaflet-js")) {
      const wait = setInterval(() => {
        if (window.L) {
          clearInterval(wait);
          resolve(window.L);
        }
      }, 50);
      setTimeout(() => {
        clearInterval(wait);
        if (!window.L) reject(new Error("Leaflet load timeout"));
      }, 8000);
      return;
    }
    const script = document.createElement("script");
    script.id = "gpp-leaflet-js";
    script.src = "vendor/leaflet/leaflet.js";
    script.onload = () => {
      if (window.L) {
        try {
          delete L.Icon.Default.prototype._getIconUrl;
          L.Icon.Default.mergeOptions({
            iconRetinaUrl: "vendor/leaflet/images/marker-icon-2x.png",
            iconUrl: "vendor/leaflet/images/marker-icon.png",
            shadowUrl: "vendor/leaflet/images/marker-shadow.png",
          });
        } catch {
          /* ignore */
        }
        resolve(window.L);
      } else reject(new Error("Leaflet failed"));
    };
    script.onerror = () => reject(new Error("Leaflet vendor file missing"));
    document.head.appendChild(script);
  });
}

function mountGoogleInstallerMap(mapEl, list) {
  return loadGoogleMaps().then((maps) => {
    mapEl.innerHTML = `<div class="installer-nav-map-wrap"><div id="installer-gmap-canvas" class="installer-gmap-canvas"></div></div>`;
    const canvas = document.getElementById("installer-gmap-canvas");
    const map = new maps.Map(canvas, {
      center: { lat: 54.2, lng: -2.5 },
      zoom: 6,
      mapTypeControl: true,
      streetViewControl: false,
      fullscreenControl: true,
      zoomControl: true,
      gestureHandling: "greedy",
      styles: [
        { elementType: "geometry", stylers: [{ color: "#1d2c3d" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#1a3646" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#94a3b8" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#0b1220" }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#2a3a4d" }] },
        { featureType: "poi", stylers: [{ visibility: "off" }] },
      ],
    });
    const mapApi = window.GPP_INSTALLER_MAP;
    const amMap = mapApi.buildAmColorMap(list);
    const { toPlot, sampled } = sampleInstallersForMap(list);
    const bounds = new maps.LatLngBounds();
    const markers = [];

    toPlot.forEach((a) => {
      const pos = mapApi.positionForInstaller(a);
      if (!pos || !Number.isFinite(pos.lat) || !Number.isFinite(pos.lng)) return;
      const color = mapApi.colorForAccount(a, amMap);
      const am = mapApi.accountManagerLabel(a);
      const marker = new maps.Marker({
        position: { lat: pos.lat, lng: pos.lng },
        map,
        title: `${a.name} · AM: ${am}`,
        icon: {
          path: maps.SymbolPath.CIRCLE,
          scale: 6,
          fillColor: color,
          fillOpacity: 0.95,
          strokeColor: "#ecfdf5",
          strokeWeight: 1.5,
        },
      });
      bounds.extend(marker.getPosition());
      const info = new maps.InfoWindow({
        content: `<div class="ci-gmap-iw">${installerMapPopupHtml(a)}</div>`,
      });
      marker.addListener("click", () => {
        markers.forEach((m) => m.info.close());
        info.open({ map, anchor: marker });
        maps.event.addListenerOnce(info, "domready", () => {
          bindInstallerMapPopupActions(document.querySelector(".ci-gmap-iw"), a.id);
        });
      });
      marker.info = info;
      markers.push(marker);
    });

    addRegionCountOverlaysGoogle(maps, map, list);

    if (!bounds.isEmpty()) {
      map.fitBounds(bounds, 48);
      maps.event.addListenerOnce(map, "bounds_changed", () => {
        if (map.getZoom() > 10) map.setZoom(10);
      });
    }

    state.installerMapInstance = { type: "google", map, markers };
    return {
      engine: "Google Maps",
      plotted: markers.length,
      total: list.length,
      sampled,
    };
  });
}

function mountLeafletInstallerMap(mapEl, list) {
  return loadLocalLeaflet().then((L) => {
    mapEl.innerHTML = `<div class="installer-nav-map-wrap"><div id="installer-leaflet-canvas" class="installer-leaflet-canvas"></div></div>`;
    const canvas = document.getElementById("installer-leaflet-canvas");
    const map = L.map(canvas, {
      scrollWheelZoom: true,
      zoomControl: true,
    }).setView([54.2, -2.5], 6);

    const layers = [
      {
        name: "Streets",
        layer: L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
          {
            maxZoom: 18,
            attribution: "Tiles &copy; Esri",
          }
        ),
      },
      {
        name: "Light",
        layer: L.tileLayer(
          "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
          {
            maxZoom: 18,
            subdomains: "abcd",
            attribution: "&copy; OpenStreetMap &copy; CARTO",
          }
        ),
      },
      {
        name: "Satellite",
        layer: L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          {
            maxZoom: 18,
            attribution: "Tiles &copy; Esri",
          }
        ),
      },
    ];
    layers[0].layer.addTo(map);
    L.control
      .layers(
        Object.fromEntries(layers.map((x) => [x.name, x.layer])),
        null,
        { position: "topright" }
      )
      .addTo(map);

    const mapApi = window.GPP_INSTALLER_MAP;
    const amMap = mapApi.buildAmColorMap(list);
    const { toPlot, sampled } = sampleInstallersForMap(list);
    const bounds = [];
    const markers = [];

    toPlot.forEach((a) => {
      const pos = mapApi.positionForInstaller(a);
      if (!pos || !Number.isFinite(pos.lat) || !Number.isFinite(pos.lng)) return;
      const color = mapApi.colorForAccount(a, amMap);
      const am = mapApi.accountManagerLabel(a);
      const icon = L.divIcon({
        className: "ci-nav-marker",
        html: `<span style="background:${color}"></span>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      const marker = L.marker([pos.lat, pos.lng], {
        icon,
        title: `${a.name} · AM: ${am}`,
      }).addTo(map);
      bounds.push([pos.lat, pos.lng]);
      marker.bindPopup(installerMapPopupHtml(a), { maxWidth: 380, className: "ci-leaflet-popup" });
      marker.on("popupopen", () => {
        const el = marker.getPopup().getElement();
        bindInstallerMapPopupActions(el, a.id);
      });
      markers.push(marker);
    });

    addRegionCountOverlaysLeaflet(L, map, list);

    if (bounds.length) {
      try {
        map.fitBounds(bounds, { padding: [48, 48], maxZoom: 9 });
      } catch {
        /* ignore */
      }
    }
    setTimeout(() => map.invalidateSize(), 100);
    state.installerMapInstance = { type: "leaflet", map, markers };
    return {
      engine: "Street map (Esri / navigable)",
      plotted: markers.length,
      total: list.length,
      sampled,
    };
  });
}

function mountOfflineInstallerMap(mapEl, list) {
  const mapApi = window.GPP_INSTALLER_MAP;
  if (!mapApi?.buildOfflineMapSvg) {
    mapEl.innerHTML = `<p class="muted panel-body">Map module not loaded.</p>`;
    return Promise.resolve({ engine: "Offline", plotted: 0, total: list.length, sampled: false });
  }
  const amMap = mapApi.buildAmColorMap(list);
  const built = mapApi.buildOfflineMapSvg(list, {
    maxPins: INSTALLER_MAP_MAX_PINS,
    amMap,
  });
  mapEl.innerHTML = built.html;
  state.installerMapInstance = { type: "offline-svg" };
  const byId = new Map(list.map((a) => [a.id, a]));
  mapEl.querySelectorAll(".uk-pin").forEach((pin) => {
    const open = () => {
      const acct = byId.get(pin.getAttribute("data-id"));
      if (acct) showInstallerMapPopup(acct, pin);
    };
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      open();
    });
  });
  const filterRegion = (region) => {
    if (!region) return;
    state.installerRegion = region;
    renderInstallers();
    bindDynamicHandlers();
  };
  mapEl.querySelectorAll(".uk-region-blob, .uk-region-label").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      filterRegion(el.getAttribute("data-region"));
    });
  });
  return Promise.resolve({
    engine: "Simple offline outline",
    plotted: built.plotted,
    total: built.total,
    sampled: built.sampled,
  });
}

async function mountInstallerMap() {
  const mapEl = document.getElementById("installer-uk-map");
  const sideEl = document.getElementById("installer-map-side");
  if (!mapEl) return;

  destroyInstallerMap();
  const { list } = getFilteredInstallerList();
  const preferred =
    state.installerMapEngine ||
    getConfig().installerMapEngine ||
    "auto";

  mapEl.innerHTML = `<div class="installer-map-loading muted">Loading navigable map…</div>`;
  renderInstallerMapSide(sideEl, list, "…");

  const tryOrder =
    preferred === "google"
      ? ["google", "leaflet", "offline"]
      : preferred === "leaflet"
        ? ["leaflet", "google", "offline"]
        : preferred === "offline"
          ? ["offline"]
          : getGoogleMapsApiKey()
            ? ["google", "leaflet", "offline"]
            : ["leaflet", "google", "offline"];

  let result = null;
  let lastErr = null;
  for (const engine of tryOrder) {
    try {
      if (engine === "google") {
        if (!getGoogleMapsApiKey()) continue;
        result = await mountGoogleInstallerMap(mapEl, list);
        state.installerMapEngine = "google";
        break;
      }
      if (engine === "leaflet") {
        result = await mountLeafletInstallerMap(mapEl, list);
        state.installerMapEngine = "leaflet";
        break;
      }
      if (engine === "offline") {
        result = await mountOfflineInstallerMap(mapEl, list);
        state.installerMapEngine = "offline";
        break;
      }
    } catch (err) {
      lastErr = err;
      console.warn("Map engine " + engine + " failed", err);
    }
  }

  if (!result) {
    mapEl.innerHTML = `<div class="panel-body muted">Could not load a navigable map.${lastErr ? " " + escapeHtml(String(lastErr.message || lastErr)) : ""} Add a Google Maps API key in <code>config.js</code> (<code>googleMapsApiKey</code>), or use the Simple map.</div>`;
    renderInstallerMapSide(sideEl, list, "unavailable");
    return;
  }

  renderInstallerMapSide(sideEl, list, result.engine);
  const note = document.getElementById("installer-map-note");
  if (note) {
    if (result.sampled) {
      note.textContent = `${result.engine}: showing ${result.plotted} of ${result.total} installers (sampled for performance). Filter by region, AM, or search to focus.`;
    } else if (result.plotted < result.total) {
      note.textContent = `${result.engine}: ${result.plotted} of ${result.total} installers plotted (others lack a mappable location). Pan, zoom, and click pins for account actions.`;
    } else {
      note.textContent = `${result.engine}: ${result.plotted} installers. Pan, zoom, and click pins for account actions.`;
    }
  }
}

function bindInstallerVolumeYearControls(root) {
  (root || document).querySelectorAll("[data-installer-volume-year]").forEach((btn) => {
    if (btn.dataset.yearBound === "1") return;
    btn.dataset.yearBound = "1";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const next = btn.getAttribute("data-installer-volume-year") || "all";
      if ((state.installerVolumeYear || "all") === next) return;
      state.installerVolumeYear = next;
      refreshInstallerVolumeYearViews();
    });
  });
}

function refreshInstallerVolumeYearViews() {
  if (state.view === "installers" && state.installerSubTab === "map") {
    renderInstallers();
    bindDynamicHandlers();
  } else if (state.view === "installers") {
    const note = document.getElementById("installer-volume-year-note");
    if (note) note.textContent = installerVolumeYearNote();
    const active = installerVolumeYearId();
    document.querySelectorAll("#view-installers [data-installer-volume-year]").forEach((b) => {
      const on = b.getAttribute("data-installer-volume-year") === active;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    renderInstallerListBody();
  }
  const profile = document.getElementById("account-installer-profile");
  if (profile && !profile.hidden) {
    const a = accountById(profile.dataset.accountId || state.editingAccountId || "");
    if (a && (isCertifiedInstaller(a) || isMcsInstallerProspect(a))) {
      renderInstallerAccountProfilePanel(a);
    }
  }
}

function bindInstallerChrome(el) {
  bindInstallerVolumeYearControls(el);
  el.querySelectorAll("[data-installer-cert-section]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.installerCertSection = btn.getAttribute("data-installer-cert-section") || "certified";
      state.installerFilter = "all";
      resetInstallerListWindow();
      destroyInstallerMap();
      renderInstallers();
      bindDynamicHandlers();
    });
  });
  el.querySelectorAll("[data-installer-subtab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-installer-subtab") || "list";
      state.installerSubTab = next;
      resetInstallerListWindow();
      if (next === "top") {
        state.installerCertSection = "certified";
        state.installerFilter = "all";
      }
      destroyInstallerMap();
      renderInstallers();
      bindDynamicHandlers();
    });
  });
  el.querySelectorAll("[data-installer-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.installerFilter = btn.getAttribute("data-installer-filter");
      resetInstallerListWindow();
      if (state.installerSubTab === "map") {
        renderInstallers();
      } else {
        renderInstallerListBody();
        el.querySelectorAll("[data-installer-filter]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-installer-filter") === state.installerFilter);
        });
      }
      bindDynamicHandlers();
    });
  });

  const search = el.querySelector("#installer-search");
  if (search) {
    search.addEventListener("input", (e) => {
      // Keep spaces while typing — do not trim here
      state.installerSearch = e.target.value;
      resetInstallerListWindow();
      clearTimeout(state.installerSearchTimer);
      state.installerSearchTimer = setTimeout(() => {
        if (state.installerSubTab === "map") {
          mountInstallerMap();
          const lead = document.getElementById("installer-lead-count");
          const { list } = getFilteredInstallerList();
          if (lead) {
            lead.textContent = installerMatchLead(list.length);
          }
        } else {
          renderInstallerListBody();
        }
      }, 160);
    });
    // Prevent parent handlers from stealing focus / clearing spaces
    search.addEventListener("keydown", (e) => e.stopPropagation());
  }

  el.querySelector("#installer-region")?.addEventListener("change", (e) => {
    state.installerRegion = e.target.value;
    resetInstallerListWindow();
    if (state.installerSubTab === "map") {
      renderInstallers();
    } else {
      renderInstallerListBody();
    }
    bindDynamicHandlers();
  });
  el.querySelector("#installer-am")?.addEventListener("change", (e) => {
    state.installerAm = e.target.value;
    resetInstallerListWindow();
    if (state.installerSubTab === "map") {
      renderInstallers();
    } else if (state.installerSubTab === "top") {
      renderTopInstallersBody();
    } else {
      renderInstallerListBody();
    }
    bindDynamicHandlers();
  });
  el.querySelector("#installer-download-btn")?.addEventListener("click", () => downloadFilteredInstallerCsv());
  el.querySelector("#installer-sync-open-btn")?.addEventListener("click", () => openInstallerSyncModal());
  el.querySelector("#installer-reload-master-btn")?.addEventListener("click", async () => {
    toast("Reloading MCS / certified installer master list…");
    await loadCertifiedInstallersFromMasterFile({ force: true, quiet: false });
    await loadMcsProspectsFromBundle({ force: true, quiet: false });
    render();
  });
  el.querySelector("#new-installer-btn")?.addEventListener("click", () => {
    if (state.installerCertSection === "non-certified") {
      openAccountModal(null, {
        companyType: "Prospect Company",
        tier: "Prospect",
        segment: "Installer / Channel",
        installerCertification: "non-certified",
      });
    } else {
      openAccountModal(null, {
        companyType: "Certified Installer",
        tier: "Certified",
        segment: "Certified Installer",
      });
    }
  });
}

function csvField(value) {
  if (value == null) return "";
  const text = String(value);
  if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function downloadCsvFile(filename, header, rows) {
  const safeName = /\.csv$/i.test(String(filename || "")) ? filename : `${filename || "installers"}.csv`;
  const lines = [header, ...rows].map((cols) => cols.map(csvField).join(","));
  const csv = `\uFEFF${lines.join("\r\n")}\r\n`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = safeName;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

function installerDownloadYearSlug(choice) {
  return choice && choice.kind === "fleet" ? String(choice.year) : "all-years";
}

/** Identity plus the fleet figures for the installed-year control. Per-year columns only for All. */
function installerFleetDownloadColumns(choice) {
  const years = choice && choice.kind === "fleet" ? [] : fleetInstallYears();
  const header = [
    "company_name",
    "account_master_id",
    "region",
    "account_manager",
    "installed_year",
    "pw3_count",
    "pw3_dcx_count",
    "total",
  ];
  years.forEach((year) => {
    header.push(`pw3_count_${year}`, `pw3_dcx_count_${year}`, `total_${year}`);
  });
  return { years, header };
}

function installerFleetDownloadCells(account, choice, years) {
  const slice = installerFleetSlice(account, choice);
  const installedYear = choice && choice.kind === "fleet" ? String(choice.year) : "all";
  const cells = [
    account?.name || "",
    String(account?.accountMasterId || account?.installerCode || "").trim(),
    account?.region || "UK",
    installerAccountManagerName(account),
    installedYear,
  ];
  if (!slice.matched) {
    cells.push("", "", "");
    years.forEach(() => cells.push("", "", ""));
    return cells;
  }
  cells.push(slice.pw3_count, slice.pw3_dcx_count, slice.total);
  const byYear = new Map(slice.allYears.map((row) => [Number(row.year), row]));
  years.forEach((year) => {
    const row = byYear.get(Number(year));
    cells.push(row ? row.pw3_count : 0, row ? row.pw3_dcx_count : 0, row ? row.total : 0);
  });
  return cells;
}

const TOP_REPORTED_DOWNLOAD_HEADER = [
  "reported_2023",
  "reported_2024",
  "reported_2025",
  "delivered_2026",
  "reported_3yr",
  "rank_score",
];

/** Full filtered list, not the Show more window. Same rows as getFilteredInstallerList. */
function downloadInstallerListCsv() {
  const choice = installerListVolumeChoice();
  const { list } = getFilteredInstallerList();
  const { years, header } = installerFleetDownloadColumns(choice);
  const rows = list.map((account) => installerFleetDownloadCells(account, choice, years));
  const section = state.installerCertSection || "certified";
  const prefix = section === "non-certified" ? "non-certified-installers" : "certified-installers";
  const filename = `${prefix}-${installerDownloadYearSlug(choice)}.csv`;
  downloadCsvFile(filename, header, rows);
  toast(`Downloaded ${filename} · ${rows.length.toLocaleString("en-GB")} rows`);
}

/** Full Top Installers ranking for the active basis and installed year, not the first 100. */
function downloadTopInstallerCsv() {
  const choice = installerVolumeYearChoice();
  const basis = state.installerTopBasis === "installed" ? "installed" : "reported";
  const ranked = getTopInstallerRanking();
  const { years, header } = installerFleetDownloadColumns(choice);
  const columns = ["rank", ...header];
  if (basis !== "installed") columns.push(...TOP_REPORTED_DOWNLOAD_HEADER);
  const rows = ranked.map((row) => {
    const cells = [row.rank, ...installerFleetDownloadCells(row.account, choice, years)];
    if (basis !== "installed") {
      cells.push(row.v23, row.v24, row.v25, row.v26, row.combined, row.score);
    }
    return cells;
  });
  const basisSlug = basis === "installed" ? "fleet" : "reported";
  const filename = `top-installers-${basisSlug}-${installerDownloadYearSlug(choice)}.csv`;
  downloadCsvFile(filename, columns, rows);
  toast(`Downloaded ${filename} · ${rows.length.toLocaleString("en-GB")} rows`);
}

function downloadFilteredInstallerCsv() {
  if ((state.installerSubTab || "list") === "top") downloadTopInstallerCsv();
  else downloadInstallerListCsv();
}

function ukPacingSummaryHtml() {
  const rec = publishedPowerBiQ4PacingRecord() || (typeof window !== "undefined" && window.GPP_UK_ACTUAL_SALES) || loadUkSales();
  const units = publishedPowerBiQ4PacingUnits();
  if (units == null || !rec) return "";
  const forecast = parseTargetNum(rec.forecast);
  const hq = parseTargetNum(rec.hqTarget);
  const otf = rec.orderToForecast && typeof rec.orderToForecast === "object" ? rec.orderToForecast : null;
  const asOf = rec.updatedAt ? formatDate(String(rec.updatedAt).slice(0, 10)) : "";
  const quarter = ukSalesQuarterLabel(rec.quarter, rec.year);
  return `
    <div class="panel ci-pacing-panel">
      <div class="panel-header">
        <div>
          <h2>UK pacing · ${escapeHtml(quarter)}</h2>
          <p class="muted current-targets-sub">Sales Pacing, GB${asOf ? ` · data updated ${escapeHtml(asOf)}` : ""} · units, not GBP</p>
        </div>
      </div>
      <div class="panel-body">
        <div class="uk-sales-figures">
          <div class="uk-sales-figure">
            <div class="label">Power BI Q4 pacing</div>
            <div class="value">${escapeHtml(formatTargetUnits(units))}</div>
            <div class="hint">units · not a delivered actual</div>
          </div>
          <div class="uk-sales-figure">
            <div class="label">Forecast</div>
            <div class="value">${escapeHtml(formatTargetUnits(forecast))}</div>
            <div class="hint">${rec.forecastPct != null ? escapeHtml(String(rec.forecastPct)) + "% of forecast" : "report forecast"}</div>
          </div>
          <div class="uk-sales-figure">
            <div class="label">HQ target</div>
            <div class="value">${escapeHtml(formatTargetUnits(hq))}</div>
            <div class="hint">${rec.hqPacingPct != null ? escapeHtml(String(rec.hqPacingPct)) + "% of HQ" : "report HQ"}</div>
          </div>
          <div class="uk-sales-figure">
            <div class="label">Run-out</div>
            <div class="value">${escapeHtml(formatTargetUnits(rec.runOut))}</div>
            <div class="hint">R/O</div>
          </div>
        </div>
        ${
          otf && otf.pacing != null
            ? `<p class="muted small" style="margin:0.85rem 0 0">Order to Forecast, certified installer volume, UK ${escapeHtml(quarter)}: pacing ${escapeHtml(formatTargetUnits(otf.pacing))} vs forecast ${escapeHtml(formatTargetUnits(otf.forecast))} (${escapeHtml(String(otf.forecastPct ?? "—"))}%).</p>`
            : ""
        }
      </div>
    </div>`;
}

function renderInstallers() {
  const sub = state.installerSubTab || "list";
  const section = state.installerCertSection || "certified";
  let sync = inst()?.loadInstallerSync?.() || {};
  let mapMatchCount = 0;
  if (sub === "map") {
    const filtered = getFilteredInstallerList();
    sync = filtered.sync || sync;
    mapMatchCount = filtered.list.length;
  }
  const regionSource =
    section === "non-certified" ? filteredMcsInstallerProspects() : filteredCertifiedInstallers();
  const regions = [
    ...new Set(regionSource.map((a) => a.region || "UK").filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));
  const accountManagers = listInstallerAccountManagers(regionSource);
  // Keep selected AM in the dropdown even if filters hide their installers
  if (
    state.installerAm &&
    state.installerAm !== "all" &&
    !accountManagers.includes(state.installerAm)
  ) {
    accountManagers.push(state.installerAm);
    accountManagers.sort((a, b) => {
      if (a === "Unassigned") return 1;
      if (b === "Unassigned") return -1;
      return a.localeCompare(b);
    });
  }
  const certCount = certifiedInstallers().length;
  const prospectCount = nonCertifiedInstallerCount();

  ensureTasksArray(state.data);
  destroyInstallerMap();
  const el = document.getElementById("view-installers");
  el.innerHTML = `
    <div id="installer-book-stats-slot"></div>
    <div class="subtabs installer-cert-sections" role="tablist" aria-label="Installer certification">
      <button type="button" class="subtab ${section === "certified" ? "active" : ""}" data-installer-cert-section="certified">
        Tesla certified <span class="subtab-count">${formatTargetUnits(certCount)}</span>
      </button>
      <button type="button" class="subtab ${section === "non-certified" ? "active" : ""}" data-installer-cert-section="non-certified">
        Non-certified MCS prospects <span class="subtab-count">${formatTargetUnits(prospectCount)}</span>
      </button>
    </div>
    <div class="subtabs installer-subtabs">
      <button type="button" class="subtab ${sub === "list" ? "active" : ""}" data-installer-subtab="list">List</button>
      <button type="button" class="subtab ${sub === "map" ? "active" : ""}" data-installer-subtab="map">UK map</button>
      <button type="button" class="subtab ${sub === "top" ? "active" : ""}" data-installer-subtab="top">Top Installers</button>
    </div>
    <div class="toolbar installer-toolbar">
      ${
        sub === "top"
          ? ""
          : `<div class="filter-group">
        <button type="button" class="chip-btn ${state.installerFilter === "all" ? "active" : ""}" data-installer-filter="all">All</button>
        ${
          section === "certified"
            ? `
        <button type="button" class="chip-btn ${state.installerFilter === "new" ? "active" : ""}" data-installer-filter="new">New this week</button>
        <button type="button" class="chip-btn ${state.installerFilter === "premium" ? "active" : ""}" data-installer-filter="premium">Premium</button>
        <button type="button" class="chip-btn ${state.installerFilter === "national" ? "active" : ""}" data-installer-filter="national">National</button>
        <button type="button" class="chip-btn ${state.installerFilter === "regional" ? "active" : ""}" data-installer-filter="regional">Regional</button>
        `
            : ""
        }
        <button type="button" class="chip-btn ${state.installerFilter === "tasks" ? "active" : ""}" data-installer-filter="tasks">With open tasks</button>
      </div>
      ${sub === "list" ? listLayoutToggleHtml() : ""}`
      }
      <div class="toolbar-actions">
        <button type="button" class="btn secondary" id="installer-download-btn">Download CSV</button>
        <button type="button" class="btn secondary" id="installer-reload-master-btn">Reload MCS / master list</button>
        <button type="button" class="btn secondary" id="installer-sync-open-btn">Master list / weekly check</button>
        ${
          sub === "top"
            ? ""
            : `<button type="button" class="btn secondary" id="new-installer-btn">${
                section === "non-certified" ? "+ Prospect installer" : "+ Certified installer"
              }</button>`
        }
      </div>
    </div>
    <div class="installer-filters-row">
      <label class="field installer-filter-search">
        <span class="sr-only">Search installers</span>
        <input type="search" id="installer-search" placeholder="Search company, email, postcode… (spaces allowed)" value="${escapeHtml(state.installerSearch || "")}" autocomplete="off" spellcheck="false" />
      </label>
      <label class="field">
        <span class="sr-only">Account manager</span>
        <select id="installer-am" title="Account manager">
          <option value="all">All account managers</option>
          ${accountManagers
            .map(
              (am) =>
                `<option value="${escapeHtml(am)}" ${state.installerAm === am ? "selected" : ""}>${escapeHtml(am)}</option>`
            )
            .join("")}
        </select>
      </label>
      <label class="field">
        <span class="sr-only">Region</span>
        <select id="installer-region" title="Region">
          <option value="all">All regions</option>
          ${regions
            .map(
              (r) =>
                `<option value="${escapeHtml(r)}" ${state.installerRegion === r ? "selected" : ""}>${escapeHtml(r)}</option>`
            )
            .join("")}
        </select>
      </label>
    </div>
    ${section === "certified" || sub === "top" ? installerVolumeYearFilterHtml() : ""}
    <p class="muted installer-lead">
      <span id="installer-lead-count">${
        sub === "map"
          ? installerMatchLead(mapMatchCount)
          : sub === "top"
            ? ""
            : ""
      }</span>
      · Last check: ${sync.lastCheckAt ? escapeHtml(formatDate(String(sync.lastCheckAt).slice(0, 10))) : "never"}
      ${sync.lastCheckNote ? " · " + escapeHtml(sync.lastCheckNote) : ""}
      ·
      <a href="${escapeHtml(inst()?.getMasterListUrl?.() || "#")}" target="_blank" rel="noopener noreferrer">Open SharePoint master list</a>
    </p>
    ${
      sub === "map"
        ? `<div class="installer-map-layout">
            <div class="installer-map-main panel">
              <div id="installer-uk-map" class="installer-uk-map" role="img" aria-label="Map of UK certified installers"></div>
              <p class="muted small" id="installer-map-note" style="padding:0.5rem 0.85rem 0.75rem;margin:0"></p>
            </div>
            <aside class="installer-map-side panel panel-body" id="installer-map-side"></aside>
          </div>`
        : `<div id="installer-list-body"></div>`
    }
  `;

  bindInstallerChrome(el);
  if (sub !== "map" && sub !== "top") {
    bindListLayoutToggle(el, () => {
      resetInstallerListWindow();
      renderInstallerListBody();
      // Refresh active chips on layout toggle without full re-render
      el.querySelectorAll("[data-list-layout]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-list-layout") === state.listLayout);
      });
    });
  }
  scheduleInstallerHeavyPaint(sub);
}

let installerPaintGen = 0;

/**
 * Counts, Insights index, map pins, and rich-card HTML wait until after the
 * installer chrome has painted. First list window stays INSTALLER_LIST_PAGE_SIZE.
 */
function scheduleInstallerHeavyPaint(sub) {
  const gen = ++installerPaintGen;
  const run = () => {
    if (gen !== installerPaintGen || state.view !== "installers") return;
    if ((state.installerSubTab || "list") !== sub) return;
    const slot = document.getElementById("installer-book-stats-slot");
    if (slot) slot.innerHTML = installerBookStatsHtml();
    if (sub === "map") mountInstallerMap();
    else if (sub === "top") renderTopInstallersBody();
    else renderInstallerListBody();
  };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
  else setTimeout(run, 0);
}

function render() {
  invalidateInstallerInboundLinkIndex();
  if (state.view === "dashboard") renderDashboard();
  if (state.view === "routes") renderRoutes();
  if (state.view === "projects") renderProjects();
  if (state.view === "accounts") renderAccounts();
  if (state.view === "companies") renderCompanies();
  if (state.view === "installers") renderInstallers();
  if (state.view === "pipeline") renderPipeline();
  if (state.view === "calendar") renderCalendar();
  if (state.view === "market") renderMarketCategory();
  if (state.view === "workspace") renderWorkspace();
  bindDynamicHandlers();
}

function bindDynamicHandlers() {
  document.querySelectorAll("[data-open-project]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openProjectModal(el.getAttribute("data-open-project"));
    });
  });
  document.querySelectorAll("[data-open-opportunity]").forEach((el) => {
    const open = () => {
      openOpportunityWorkspace(
        el.getAttribute("data-open-opportunity"),
        el.getAttribute("data-opportunity-id")
      );
    };
    el.addEventListener("click", (e) => {
      const interactive = e.target.closest("button, a, input, select, label");
      if (interactive && interactive !== el) return;
      e.stopPropagation();
      open();
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
  document.querySelectorAll("[data-open-account]").forEach((el) => {
    const open = () => openAccountWorkspace(el.getAttribute("data-open-account"));
    el.addEventListener("click", (e) => {
      // Ignore nested controls inside a card/row — but allow when the
      // data-open-account element itself is the button/link (e.g. New Build CRM).
      const interactive = e.target.closest("button, a, input, select, label");
      if (interactive && interactive !== el) return;
      e.stopPropagation();
      open();
    });
    if (el.classList.contains("list-line")) {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    }
  });
  document.querySelectorAll("[data-open-milestone]").forEach((el) => {
    el.addEventListener("click", () => openMilestoneModal(el.getAttribute("data-open-milestone")));
  });
  document.querySelectorAll("[data-open-task]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openTaskModal(el.getAttribute("data-open-task"));
    });
  });
  document.querySelectorAll("[data-assign-task]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openTaskModal(null, { accountId: el.getAttribute("data-assign-task") });
    });
  });
  document.querySelectorAll("[data-log-meeting-account]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const accountId = el.getAttribute("data-log-meeting-account");
      openMeetingModal({ accountId, lockAccount: true });
    });
  });
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", () => setView(el.getAttribute("data-goto")));
  });
  document.getElementById("dash-log-meeting-btn")?.addEventListener("click", () => {
    const accountId = resolveMeetingAccountId({});
    openMeetingModal(
      accountId
        ? { accountId, lockAccount: true }
        : { lockAccount: false, browseCompany: true }
    );
  });
  document.getElementById("dash-targets-edit-btn")?.addEventListener("click", () => openTargetsProgressModal());
  document.getElementById("dash-uk-sales-refresh")?.addEventListener("click", () => openUkSalesReport());
  document.getElementById("dash-uk-sales-update")?.addEventListener("click", () => openUkSalesModal());
  document.querySelectorAll("[data-dash-sales-year]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const year = Number(btn.getAttribute("data-dash-sales-year"));
      if (!Number.isFinite(year) || state.dashboardSalesYear === year) return;
      state.dashboardSalesYear = year;
      render();
    });
  });
  document.querySelectorAll("[data-dash-sales-products]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.dashboardSalesProducts = !state.dashboardSalesProducts;
      render();
    });
  });
  document.getElementById("dash-installer-check-btn")?.addEventListener("click", () => openInstallerSyncModal());
  document.getElementById("dash-installer-sync-btn")?.addEventListener("click", () => openInstallerSyncModal());
  document.getElementById("dash-installer-sync-inline")?.addEventListener("click", () => openInstallerSyncModal());
  document.getElementById("dash-installer-dismiss-btn")?.addEventListener("click", () => {
    inst()?.dismissCheckDueForDays?.(1);
    toast("Installer check reminder snoozed until tomorrow");
    render();
  });
  document.querySelectorAll("[data-select-route]").forEach((el) => {
    const select = (e) => {
      if (e.target.closest("[data-toggle-route], [data-add-child-route], [data-edit-route], [data-delete-route]")) {
        return;
      }
      e.stopPropagation();
      state.selectedRouteId = el.getAttribute("data-select-route");
      renderRoutes();
      bindDynamicHandlers();
    };
    el.addEventListener("click", select);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select(e);
      }
    });
  });
  document.querySelectorAll("[data-toggle-route]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      const id = el.getAttribute("data-toggle-route");
      if (state.collapsedRoutes.has(id)) state.collapsedRoutes.delete(id);
      else state.collapsedRoutes.add(id);
      renderRoutes();
      bindDynamicHandlers();
    });
  });
  document.querySelectorAll("[data-add-child-route]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      openRouteNodeModal({
        mode: "add",
        kind: "channel",
        parentId: el.getAttribute("data-add-child-route"),
      });
    });
  });
  document.querySelectorAll("[data-edit-route]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      openRouteNodeModal({ mode: "edit", nodeId: el.getAttribute("data-edit-route") });
    });
  });
  document.querySelectorAll("[data-delete-route]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      if (deleteRouteNode(el.getAttribute("data-delete-route"))) {
        renderRoutes();
        bindDynamicHandlers();
      }
    });
  });
  document.querySelectorAll("[data-goto-route]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      state.selectedRouteId = el.getAttribute("data-goto-route");
      setView("routes");
    });
  });
}

/* ---------- Project CRUD ---------- */

function isProspectCompanyAccount(a) {
  if (!a) return false;
  if (isCertifiedInstaller(a)) return false;
  return (
    a.companyType === "Prospect Company" ||
    a.tier === "Prospect" ||
    isMcsInstallerProspect(a)
  );
}

function companyAccountBucket(a) {
  if (isCertifiedInstaller(a)) return "installer";
  if (isProspectCompanyAccount(a)) return "prospect";
  return "company";
}

function companyAccountOptionLabel(a) {
  const tag =
    companyAccountBucket(a) === "prospect"
      ? " · Prospect"
      : companyAccountBucket(a) === "installer"
        ? " · Installer"
        : "";
  return `${a.name}${tag}`;
}

function accountMatchesCompanyFilter(a, filterText) {
  const q = String(filterText || "")
    .trim()
    .toLowerCase();
  if (!q) return true;
  const hay = [
    a.name,
    a.companyType,
    a.segment,
    a.tier,
    a.region,
    a.owner,
    a.accountManager,
    a.registeredPostcode,
    a.postcode,
    a.accountMasterId,
    a.mcsInstallerId,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

/**
 * Build grouped <option> list: Companies, Prospect companies, Certified installers.
 * Includes all prospect companies (filter recommended when the list is large).
 */
function buildGroupedCompanyOptionsHtml(selectedId, filterText = "", opts = {}) {
  const { limitUnfiltered = 400, limitFiltered = 600 } = opts;
  const q = String(filterText || "").trim();
  const buckets = { company: [], prospect: [], installer: [] };
  for (const a of state.data.accounts || []) {
    if (!accountMatchesCompanyFilter(a, q)) continue;
    buckets[companyAccountBucket(a)].push(a);
  }
  for (const key of Object.keys(buckets)) {
    buckets[key].sort((a, b) => a.name.localeCompare(b.name));
  }

  const limit = q ? limitFiltered : limitUnfiltered;
  const total =
    buckets.company.length + buckets.prospect.length + buckets.installer.length;
  // Soft cap per group when unfiltered so huge MCS lists stay usable
  const perGroup = q ? limit : Math.max(80, Math.floor(limit / 3));
  const sliced = {
    company: buckets.company.slice(0, perGroup),
    prospect: buckets.prospect.slice(0, perGroup),
    installer: buckets.installer.slice(0, perGroup),
  };

  // Always keep the selected account visible
  if (selectedId) {
    const sel = accountById(selectedId);
    if (sel) {
      const b = companyAccountBucket(sel);
      if (!sliced[b].some((a) => a.id === selectedId)) {
        sliced[b].unshift(sel);
      }
    }
  }

  const groupMeta = [
    ["company", "Companies"],
    ["prospect", "Prospect companies"],
    ["installer", "Certified installers"],
  ];
  const parts = [`<option value="">— Select company —</option>`];
  let shown = 0;
  for (const [key, label] of groupMeta) {
    const full = buckets[key].length;
    const list = sliced[key];
    if (!list.length && !full) continue;
    const more =
      full > list.length ? ` (${list.length} of ${full} — type to filter)` : ` (${full})`;
    parts.push(`<optgroup label="${escapeHtml(label + more)}">`);
    for (const a of list) {
      parts.push(
        `<option value="${escapeHtml(a.id)}" ${a.id === selectedId ? "selected" : ""}>${escapeHtml(
          companyAccountOptionLabel(a)
        )}</option>`
      );
      shown++;
    }
    parts.push(`</optgroup>`);
  }
  if (!shown && !total) {
    return `<option value="">No accounts — create a Company or Prospect first</option>`;
  }
  if (!shown && total) {
    return (
      `<option value="">— No matches — try another filter —</option>` +
      (selectedId
        ? `<option value="${escapeHtml(selectedId)}" selected>${escapeHtml(
            companyAccountOptionLabel(accountById(selectedId) || { name: selectedId })
          )}</option>`
        : "")
    );
  }
  return parts.join("");
}

function fillAccountSelect(selectEl, selectedId) {
  if (!selectEl) return;
  selectEl.innerHTML = buildGroupedCompanyOptionsHtml(selectedId, "", {
    limitUnfiltered: 800,
    limitFiltered: 800,
  });
  if (selectedId) selectEl.value = selectedId;
}

/** Company + Prospect Company + Certified Installer for meeting logs. */
function fillMeetingCompanySelect(selectEl, selectedId) {
  if (!selectEl) return;
  selectEl.innerHTML = buildGroupedCompanyOptionsHtml(selectedId, "");
  if (selectedId && [...selectEl.options].some((o) => o.value === selectedId)) {
    selectEl.value = selectedId;
  } else if (!selectedId) {
    selectEl.value = "";
  }

  const total = (state.data.accounts || []).length;
  const prospects = (state.data.accounts || []).filter(isProspectCompanyAccount).length;
  updateMeetingCompanyHelp(total === 0, {
    total,
    prospects,
    shown: selectEl.options.length,
  });
}

function updateMeetingCompanyHelp(noCompanies, stats = {}) {
  const help = document.getElementById("meeting-company-help");
  if (!help) return;
  if (noCompanies) {
    help.innerHTML = `
      No company accounts yet.
      <a href="#create-prospect-company" id="create-prospect-company-link" class="linkish">Create a Prospect Company</a>
      to link this meeting, then continue logging.
    `;
    return;
  }
  const prospectNote =
    stats.prospects > 0
      ? ` Includes <strong>${stats.prospects}</strong> prospect compan${stats.prospects === 1 ? "y" : "ies"}.`
      : "";
  help.innerHTML = `
      Optional link to a Company, <strong>Prospect Company</strong>, or Certified Installer.${prospectNote}
      Prefer opening <strong>Log meeting</strong> from that account tab.
      Don’t see the right one?
      <a href="#create-prospect-company" id="create-prospect-company-link" class="linkish">Create a Prospect Company</a>
      first, then return here.
    `;
}

function openCreateProspectCompanyFromMeeting() {
  const form = document.getElementById("meeting-form");
  const topics = readSelectedMeetingTopics();
  const next = readMeetingNextSteps();
  const draft = form
    ? {
        meetingDate: form.meetingDate.value,
        meetingType: form.meetingType.value,
        projectId: form.projectId.value,
        product: form.product.value,
        routeId: form.routeId.value,
        subject: form.subject.value,
        attendees: form.attendees.value,
        notes: form.notes.value,
        topics: topics.topics,
        topicsOther: topics.topicsOther,
        contactIds: readSelectedMeetingContactIds(),
        teslaAttendees: readSelectedTeslaAttendees(),
        nextSteps: next.nextSteps,
        allocateTodo: next.allocateTodo,
        todoOwner: next.todoOwner,
        todoDueDate: next.todoDueDate,
        todoTitle: next.todoTitle,
      }
    : {};
  state.resumeMeetingAfterAccount = draft;
  // Stay in workspace flow — open prospect company as the next tab
  openAccountModal(null, {
    companyType: "Prospect Company",
    tier: "Prospect",
    fromMeeting: true,
    forceWorkspace: true,
  });
  toast("Create the Prospect Company, then you’ll return to log the meeting");
}

function fillRouteSelect(selectEl, selectedId) {
  if (!selectEl) return;
  const opts = (rtm().optionsGrouped?.() || [])
    .map(
      (r) =>
        `<option value="${escapeHtml(r.id)}" ${r.id === selectedId ? "selected" : ""}>${escapeHtml(r.pathLabel)}</option>`
    )
    .join("");
  selectEl.innerHTML = `<option value="">— Not linked —</option>${opts}`;
  if (selectedId) selectEl.value = selectedId;
}

function openProjectModal(id = null, presets = {}) {
  state.editingProjectId = id;
  const form = document.getElementById("project-form");
  const title = document.getElementById("project-modal-title");
  const delBtn = document.getElementById("delete-project-btn");
  fillAccountSelect(document.getElementById("project-account-select"));

  form.reset();
  form.id.value = "";
  setMarketCategoriesOnForm(form, []);

  if (id) {
    const p = projectById(id);
    if (!p) return;
    title.textContent = "Edit project";
    delBtn.hidden = false;
    Object.keys(p).forEach((key) => {
      if (
        form.elements[key] != null &&
        key !== "id" &&
        key !== "routeId" &&
        key !== "marketCategories"
      ) {
        form.elements[key].value = p[key] ?? "";
      }
    });
    form.id.value = p.id;
    form.accountId.value = p.accountId;
    fillRouteSelect(document.getElementById("project-route-select"), p.routeId || "");
    setMarketCategoriesOnForm(form, projectMarketCategories(p));
  } else {
    title.textContent = "New project";
    delBtn.hidden = true;
    form.probability.value = 50;
    form.stage.value = "Identify";
    form.priority.value = "P2";
    form.type.value = "Growth";
    form.product.value = "Powerwall";
    fillRouteSelect(document.getElementById("project-route-select"), presets.routeId || "");
    if (presets.routeId) {
      const node = routeById(presets.routeId);
      if (node?.products?.length) {
        const match = node.products.find((pr) => PRODUCTS.includes(pr));
        if (match) form.product.value = match;
      }
    }
    setMarketCategoriesOnForm(
      form,
      presets.marketCategories ||
        (state.view === "market" ? [state.marketCategory] : [])
    );
    defaultDateInputsToToday(form, ["targetClose", "nextActionDue"]);
  }

  openInPageWorkspace("project", {
    title: id ? "Edit project" : "New project",
    subtitle: "Growth and partnership initiative",
  });
}

function saveProjectFromForm(form) {
  const id = form.id.value || uid();
  const existing = projectById(id);
  const record = {
    id,
    name: form.name.value.trim(),
    product: form.product.value,
    type: form.type.value,
    accountId: form.accountId.value,
    stage: form.stage.value,
    owner: form.owner.value.trim(),
    priority: form.priority.value,
    targetClose: form.targetClose.value || "",
    value: form.value.value === "" ? 0 : Number(form.value.value),
    probability: form.probability.value === "" ? 0 : Number(form.probability.value),
    partner: form.partner.value.trim(),
    description: form.description.value.trim(),
    nextAction: form.nextAction.value.trim(),
    nextActionDue: form.nextActionDue.value || "",
    region: form.region.value.trim(),
    routeId: form.routeId?.value || "",
    marketCategories: readMarketCategoriesFromForm(form),
    updatedAt: todayISO(),
    createdAt: existing?.createdAt || todayISO(),
  };

  if (!record.accountId) {
    toast("Create a key account first");
    return false;
  }

  if (existing) {
    Object.assign(existing, record);
  } else {
    state.data.projects.push(record);
  }
  saveData();
  toast(existing ? "Project updated" : "Project created");
  return true;
}

function deleteProject(id) {
  if (!confirm("Delete this project and its milestones?")) return;
  state.data.projects = state.data.projects.filter((p) => p.id !== id);
  state.data.milestones = state.data.milestones.filter((m) => m.projectId !== id);
  saveData();
  closeWorkspaceOrModal("project");
  toast("Project deleted");
  if (state.view !== "workspace") render();
}

/* ---------- Account CRUD ---------- */

function toggleInstallerAccountFields(show) {
  document.querySelectorAll(".installer-only-field").forEach((el) => {
    el.hidden = !show;
  });
  // Linked CI editor is for market/company accounts; reverse links show on installers
  toggleLinkedInstallersSection(!show);
}

function toggleLinkedInstallersSection(showEditor) {
  const editor = document.getElementById("account-linked-installers-section");
  const reverse = document.getElementById("account-linked-from-section");
  if (editor) editor.hidden = !showEditor;
  if (reverse) reverse.hidden = showEditor;
}

function ensureDateAddedYearOptions() {
  const yearSel = document.getElementById("date-added-year");
  const daySel = document.getElementById("date-added-day");
  if (daySel && daySel.options.length <= 1) {
    for (let d = 1; d <= 31; d++) {
      const v = String(d).padStart(2, "0");
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = String(d);
      daySel.appendChild(opt);
    }
  }
  if (yearSel && yearSel.options.length <= 1) {
    const now = new Date().getFullYear();
    for (let y = now + 1; y >= 2015; y--) {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      yearSel.appendChild(opt);
    }
  }
}

/** Parse stored dateAdded into {day, month, year} (DD/MM/YYYY preferred). */
function parseAccountDateAdded(raw, fallbackYear) {
  const s = String(raw || "").trim();
  if (!s) {
    const y = String(fallbackYear || "").trim();
    if (/^\d{4}$/.test(y)) return { day: "", month: "", year: y };
    return { day: "", month: "", year: "" };
  }
  // DD/MM/YYYY or D/M/YYYY
  let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if (m) {
    return {
      day: m[1].padStart(2, "0"),
      month: m[2].padStart(2, "0"),
      year: m[3],
    };
  }
  // YYYY-MM-DD
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return { day: m[3], month: m[2], year: m[1] };
  // YYYY only
  if (/^\d{4}$/.test(s)) return { day: "", month: "", year: s };
  // Legacy YYYYWW (year + week)
  if (/^\d{6}$/.test(s)) return { day: "", month: "", year: s.slice(0, 4) };
  return { day: "", month: "", year: "" };
}

function setDateAddedOnForm(form, account) {
  ensureDateAddedYearOptions();
  if (!account) {
    // New company / installer — default Date added to today
    const [y, m, d] = todayISO().split("-");
    if (form.dateAddedDay) form.dateAddedDay.value = d;
    if (form.dateAddedMonth) form.dateAddedMonth.value = m;
    if (form.dateAddedYear) form.dateAddedYear.value = y;
    return;
  }
  const parsed = parseAccountDateAdded(account?.dateAdded, account?.yearAdded);
  if (form.dateAddedDay) form.dateAddedDay.value = parsed.day || "";
  if (form.dateAddedMonth) form.dateAddedMonth.value = parsed.month || "";
  if (form.dateAddedYear) form.dateAddedYear.value = parsed.year || "";
}

function readDateAddedFromForm(form) {
  const day = form.dateAddedDay?.value || "";
  const month = form.dateAddedMonth?.value || "";
  const year = form.dateAddedYear?.value || "";
  if (day && month && year) {
    return {
      filled: true,
      dateAdded: `${day}/${month}/${year}`,
      yearAdded: year,
      quarterAdded: `Q${Math.ceil(Number(month) / 3)}`,
      weekAdded: "",
    };
  }
  if (year && !day && !month) {
    return {
      filled: true,
      dateAdded: year,
      yearAdded: year,
      quarterAdded: "",
      weekAdded: "",
    };
  }
  // Empty or incomplete — keep existing values on save
  return { filled: false };
}

function fillAccountManagerSelect(selectEl, selected) {
  if (!selectEl) return;
  const names = listInstallerAccountManagers().filter((n) => n && n !== "Unassigned");
  const current = String(selected || "").trim();
  if (current && !names.includes(current)) names.unshift(current);
  names.sort((a, b) => a.localeCompare(b));
  selectEl.innerHTML =
    `<option value="">— Select account manager —</option>` +
    names.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join("");
  if (current) selectEl.value = current;
}

function premiumSelectValue(raw) {
  const s = String(raw || "").trim().toLowerCase();
  if (!s) return "";
  if (inst()?.isPremiumFlag?.(raw) || s === "yes" || s === "y" || s === "true" || s === "1") {
    return "Yes";
  }
  if (s === "no" || s === "n" || s === "false" || s === "0") return "No";
  return "";
}

function syncFocusProductUnitFields(form) {
  form?.querySelectorAll(".focus-product-row").forEach((row) => {
    const cb = row.querySelector('input[name="products"]');
    const units = row.querySelector(".focus-units-field");
    if (!units) return;
    const on = !!(cb && cb.checked);
    units.hidden = !on;
    if (!on) {
      const input = units.querySelector("input");
      if (input) input.value = "";
    }
  });
}

function setFocusProductsOnForm(form, products, unitsMap) {
  form.querySelectorAll('input[name="products"]').forEach((cb) => {
    cb.checked = false;
  });
  form.querySelectorAll("[data-product-units]").forEach((inp) => {
    inp.value = "";
  });
  const map = unitsMap && typeof unitsMap === "object" ? unitsMap : {};
  (products || []).forEach((pr) => {
    const cb = form.querySelector(`input[name="products"][value="${pr}"]`);
    if (cb) cb.checked = true;
    const inp = form.querySelector(`[data-product-units="${pr}"]`);
    if (inp && map[pr] != null && map[pr] !== "") {
      inp.value = String(map[pr]);
    }
  });
  syncFocusProductUnitFields(form);
}

function readProductMonthlyUnitsFromForm(form, products) {
  const out = {};
  (products || []).forEach((pr) => {
    const inp = form.querySelector(`[data-product-units="${pr}"]`);
    if (!inp) return;
    const raw = String(inp.value || "").trim();
    if (raw === "") return;
    const n = Number(raw);
    if (Number.isFinite(n) && n >= 0) out[pr] = n;
  });
  return out;
}

function emptyContactRow(overrides = {}) {
  return {
    id: overrides.id || uid(),
    name: overrides.name || "",
    role: overrides.role || "",
    email: overrides.email || "",
    phone: overrides.phone || "",
    linkedInUrl: overrides.linkedInUrl || "",
    notes: overrides.notes || "",
    emailHint: overrides.emailHint || "",
    source: overrides.source || "",
    primary: overrides.primary === true,
  };
}

/** Map target-list keyContacts → CRM contact rows. */
function contactsFromTargetKeyContacts(keyContacts) {
  if (!Array.isArray(keyContacts) || !keyContacts.length) return [];
  return keyContacts
    .map((c, i) =>
      normalizeContact({
        id: c.id || uid(),
        name: c.name || "",
        role: c.role || "",
        email: c.email || "",
        phone: c.phone || "",
        linkedInUrl: c.linkedInUrl || "",
        notes: [c.notes, c.emailHint ? `Email pattern hint: ${c.emailHint}` : ""]
          .filter(Boolean)
          .join(" · "),
        emailHint: c.emailHint || "",
        source: c.source || "target-list",
        primary: i === 0,
      })
    )
    .filter((c) => c && (c.name || c.role || c.email || c.linkedInUrl));
}

function targetKeyContacts(h) {
  if (Array.isArray(h?.keyContacts) && h.keyContacts.length) return h.keyContacts;
  // Legacy free-text decisionMakers → single research stub
  if (h?.decisionMakers) {
    return [
      {
        id: `${h.id || "t"}-dm`,
        name: "",
        role: String(h.decisionMakers).slice(0, 120),
        email: "",
        linkedInUrl: "",
        notes: String(h.decisionMakers),
        source: "legacy-decisionMakers",
      },
    ];
  }
  return [];
}

function targetContactsCellHtml(h, categoryId) {
  const contacts = targetKeyContacts(h);
  if (!contacts.length) return `<span class="muted">—</span>`;
  const named = contacts.filter((c) => c.name).length;
  const withEmail = contacts.filter((c) => c.email).length;
  const top = contacts.slice(0, 3);
  const rows = top
    .map((c) => {
      const label = c.name
        ? `<strong>${escapeHtml(c.name)}</strong>`
        : `<span class="muted">Name TBD</span>`;
      const role = c.role ? `<div class="muted small">${escapeHtml(c.role)}</div>` : "";
      const email = c.email
        ? `<div class="small"><a class="linkish" href="mailto:${escapeHtml(c.email)}" onclick="event.stopPropagation()">${escapeHtml(c.email)}</a></div>`
        : c.emailHint
          ? `<div class="muted small" title="Pattern only — verify before use">${escapeHtml(c.emailHint)}</div>`
          : "";
      const liLabel =
        c.source === "linkedin-sales-navigator-role-search" ? "Sales Nav search" : "LinkedIn";
      const li = c.linkedInUrl
        ? `<a class="linkish small" href="${escapeHtml(c.linkedInUrl)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" title="LinkedIn people search for this role. Open Sales Navigator, confirm the person, then paste name and work email.">${liLabel}</a>`
        : "";
      return `<div class="hb-contact-chip">${label}${role}${email}${li ? `<div>${li}</div>` : ""}</div>`;
    })
    .join("");
  const more =
    contacts.length > 3
      ? `<div class="muted small">+${contacts.length - 3} more roles</div>`
      : "";
  const meta = `<div class="muted small hb-contact-meta">${contacts.length} role${
    contacts.length === 1 ? "" : "s"
  }${named ? ` · ${named} named` : ""}${withEmail ? ` · ${withEmail} email` : " · emails via LinkedIn"}</div>`;
  return `<div class="hb-contacts-cell" data-target-contacts="${escapeHtml(h.id)}" data-target-market="${escapeHtml(
    categoryId
  )}">${meta}${rows}${more}</div>`;
}

function emptyBoltRow(overrides = {}) {
  return {
    id: overrides.id || uid(),
    formName: overrides.formName || getBoltFormLabel(),
    formUrl: overrides.formUrl || getBoltFormUrl(),
    submittedAt: overrides.submittedAt || todayISO(),
    status: overrides.status || "Submitted",
    reference: overrides.reference || "",
    notes: overrides.notes || "",
    submittedBy: overrides.submittedBy || "",
  };
}

function contactRowHtml(c) {
  const id = escapeHtml(c.id);
  const li = c.linkedInUrl
    ? `<a class="linkish small" href="${escapeHtml(c.linkedInUrl)}" target="_blank" rel="noopener noreferrer">Open LinkedIn search</a>`
    : "";
  const hint =
    c.emailHint && !c.email
      ? `<span class="field-hint">Pattern hint: ${escapeHtml(c.emailHint)} (verify)</span>`
      : "";
  return `
    <div class="account-contact-row" data-contact-id="${id}">
      <label class="field">
        <span>Name</span>
        <input data-c-field="name" value="${escapeHtml(c.name || "")}" placeholder="Full name (from LinkedIn)" maxlength="120" />
      </label>
      <label class="field">
        <span>Role / title</span>
        <input data-c-field="role" value="${escapeHtml(c.role || "")}" placeholder="e.g. Fleet Director" maxlength="120" />
      </label>
      <label class="field">
        <span>Email</span>
        <input data-c-field="email" type="email" value="${escapeHtml(c.email || "")}" placeholder="name@company.com" />
        ${hint}
      </label>
      <label class="field">
        <span>Phone</span>
        <input data-c-field="phone" value="${escapeHtml(c.phone || "")}" placeholder="+44…" />
      </label>
      <label class="field span-2">
        <span>LinkedIn</span>
        <input data-c-field="linkedInUrl" value="${escapeHtml(c.linkedInUrl || "")}" placeholder="https://www.linkedin.com/…" />
        ${li}
      </label>
      <div class="account-contact-row-actions">
        <label class="primary-toggle">
          <input type="radio" name="primaryContact" data-c-primary value="${id}" ${c.primary ? "checked" : ""} />
          <span>Primary</span>
        </label>
        <button type="button" class="btn sm ghost danger-text" data-remove-contact="${id}" title="Remove contact">Remove</button>
      </div>
    </div>`;
}

function boltRowHtml(s) {
  const id = escapeHtml(s.id);
  const statuses = ["Planned", "Submitted", "Linked"];
  return `
    <div class="account-bolt-row" data-bolt-id="${id}">
      <label class="field">
        <span>Form</span>
        <input data-b-field="formName" value="${escapeHtml(s.formName || "")}" placeholder="${escapeHtml(getBoltFormLabel())}" />
      </label>
      <label class="field">
        <span>Date</span>
        <input data-b-field="submittedAt" type="date" value="${escapeHtml(s.submittedAt || "")}" />
      </label>
      <label class="field">
        <span>Status</span>
        <select data-b-field="status">
          ${statuses
            .map(
              (st) =>
                `<option value="${escapeHtml(st)}" ${s.status === st ? "selected" : ""}>${escapeHtml(st)}</option>`
            )
            .join("")}
        </select>
      </label>
      <label class="field">
        <span>Reference / ticket</span>
        <input data-b-field="reference" value="${escapeHtml(s.reference || "")}" placeholder="Optional ID or confirmation" />
      </label>
      <label class="field span-2">
        <span>Form URL</span>
        <input data-b-field="formUrl" value="${escapeHtml(s.formUrl || "")}" placeholder="https://grid.tesla.com/forms/…" />
      </label>
      <label class="field">
        <span>Submitted by</span>
        <input data-b-field="submittedBy" value="${escapeHtml(s.submittedBy || "")}" placeholder="Internal name" />
      </label>
      <label class="field">
        <span>Notes</span>
        <input data-b-field="notes" value="${escapeHtml(s.notes || "")}" placeholder="Outcome, link to opportunity…" />
      </label>
      <div class="account-bolt-row-actions">
        <button type="button" class="btn sm secondary" data-open-bolt-url="${id}">Open form</button>
        <button type="button" class="btn sm ghost danger-text" data-remove-bolt="${id}">Remove</button>
      </div>
    </div>`;
}

function renderAccountContactsEditor(contacts) {
  const el = document.getElementById("account-contacts-list");
  if (!el) return;
  const list = Array.isArray(contacts) && contacts.length ? contacts : [emptyContactRow({ primary: true })];
  if (!list.some((c) => c.primary)) list[0].primary = true;
  el.innerHTML = list.map(contactRowHtml).join("");
  syncLegacyContactHiddenFields();
}

function certifiedInstallerSelectOptionsHtml(selectedId, excludeAccountId) {
  const list = certifiedInstallers()
    .filter((a) => a.id !== excludeAccountId)
    .slice()
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "en", { sensitivity: "base" }));
  const opts = [
    `<option value="">— Select certified installer —</option>`,
    ...list.map((a) => {
      const code = a.accountMasterId || a.installerCode || "";
      const label = code ? `${a.name} (${code})` : a.name;
      return `<option value="${escapeHtml(a.id)}" ${
        a.id === selectedId ? "selected" : ""
      }>${escapeHtml(label)}</option>`;
    }),
  ];
  return opts.join("");
}

function linkedInstallerRowHtml(row, excludeAccountId) {
  const id = escapeHtml(row.id);
  const resolved = resolveLinkedInstaller(row);
  const relOpts = LINKED_INSTALLER_RELATIONSHIPS.map(
    (r) =>
      `<option value="${escapeHtml(r.id)}" ${
        resolved.relationship === r.id ? "selected" : ""
      }>${escapeHtml(r.label)}</option>`
  ).join("");
  return `
    <div class="account-linked-installer-row" data-linked-installer-id="${id}">
      <label class="field span-2">
        <span>Certified installer</span>
        <select data-li-field="installerAccountId">
          ${certifiedInstallerSelectOptionsHtml(resolved.installerAccountId, excludeAccountId)}
        </select>
      </label>
      <label class="field">
        <span>Relationship</span>
        <select data-li-field="relationship">${relOpts}</select>
      </label>
      <label class="field">
        <span>Notes${resolved.relationship === "other" ? " (describe relationship)" : " (optional)"}</span>
        <input data-li-field="notes" value="${escapeHtml(resolved.notes || "")}" placeholder="e.g. regional preferred list, joint bid…" maxlength="240" />
      </label>
      <div class="account-linked-installer-row-actions">
        ${
          resolved.installerAccountId
            ? `<button type="button" class="btn sm ghost" data-open-linked-installer="${escapeHtml(
                resolved.installerAccountId
              )}">Open installer</button>`
            : ""
        }
        <button type="button" class="btn sm ghost danger-text" data-remove-linked-installer="${id}">Remove</button>
      </div>
    </div>`;
}

function renderAccountLinkedInstallersEditor(links, excludeAccountId) {
  const el = document.getElementById("account-linked-installers-list");
  if (!el) return;
  // Keep empty draft rows (fresh "+ Installer") so the picker can be filled;
  // normalizeLinkedInstallers strips those and made the button look broken.
  const list = (Array.isArray(links) ? links : []).map((raw) => {
    const normalized = normalizeLinkedInstaller(raw);
    if (normalized) return normalized;
    if (raw && typeof raw === "object") return emptyLinkedInstallerRow(raw);
    return null;
  }).filter(Boolean);
  const exclude =
    excludeAccountId ||
    document.getElementById("account-form")?.id?.value ||
    state.editingAccountId ||
    "";
  el.innerHTML = list.length
    ? list.map((row) => linkedInstallerRowHtml(row, exclude)).join("")
    : `<p class="muted small linked-installers-empty">No linked installers yet. Use <strong>+ Installer</strong> to connect certified installers this company employs or partners with.</p>`;
}

function renderAccountLinkedFromList(installerAccountId) {
  const el = document.getElementById("account-linked-from-list");
  if (!el) return;
  const installer = installerAccountId ? accountById(installerAccountId) : null;
  if (!installer) {
    el.innerHTML = `<p class="muted small linked-from-empty">Save this installer first to see which market accounts link to it.</p>`;
    return;
  }
  const linked = accountsLinkingToInstaller(installer);
  if (!linked.length) {
    el.innerHTML = `<p class="muted small linked-from-empty">No market accounts have linked this installer yet. Open an Energy Provider or other company and add them under Linked certified installers.</p>`;
    return;
  }
  el.innerHTML = linked
    .map((a) => {
      const match = accountLinkedInstallers(a).find(
        (l) =>
          l.installerAccountId === installer.id ||
          (installer.accountMasterId || installer.installerCode) === l.installerCode
      );
      const rel = match ? linkedInstallerRelationshipLabel(match.relationship) : "";
      const notes = match?.notes ? ` · ${match.notes}` : "";
      const cats = accountMarketCategories(a)
        .map((id) => marketCategoryById(id)?.label || id)
        .filter(Boolean)
        .join(", ");
      return `
        <div class="account-linked-from-row">
          <div class="linked-from-main span-2">
            <strong class="clickable-title" data-open-account="${escapeHtml(a.id)}">${escapeHtml(a.name)}</strong>
            <p class="linked-from-meta">
              ${escapeHtml(a.companyType || "Company")}${cats ? ` · ${escapeHtml(cats)}` : ""}
              ${rel ? ` · ${escapeHtml(rel)}` : ""}${notes ? escapeHtml(notes) : ""}
            </p>
          </div>
          <div class="account-linked-installer-row-actions">
            <button type="button" class="btn sm secondary" data-open-account="${escapeHtml(a.id)}">Open account</button>
          </div>
        </div>`;
    })
    .join("");
}

function readLinkedInstallersFromForm(opts = {}) {
  const includeDrafts = !!opts.includeDrafts;
  const root = document.getElementById("account-linked-installers-list");
  if (!root) return [];
  return [...root.querySelectorAll(".account-linked-installer-row")]
    .map((row) => {
      const id = row.getAttribute("data-linked-installer-id") || uid();
      const installerAccountId =
        row.querySelector('[data-li-field="installerAccountId"]')?.value?.trim() || "";
      const relationship =
        row.querySelector('[data-li-field="relationship"]')?.value?.trim() || "partnership";
      const notes = row.querySelector('[data-li-field="notes"]')?.value?.trim() || "";
      const ci = installerAccountId ? accountById(installerAccountId) : null;
      const payload = {
        id,
        installerAccountId,
        installerCode: ci?.accountMasterId || ci?.installerCode || "",
        name: ci?.name || "",
        relationship,
        notes,
      };
      const normalized = normalizeLinkedInstaller(payload);
      if (normalized) return normalized;
      // Editor re-reads must keep unpicked rows; save path drops them.
      return includeDrafts ? emptyLinkedInstallerRow(payload) : null;
    })
    .filter(Boolean);
}

function addLinkedInstallerRow() {
  const current = readLinkedInstallersFromForm({ includeDrafts: true });
  current.push(emptyLinkedInstallerRow());
  renderAccountLinkedInstallersEditor(current);
  const list = document.getElementById("account-linked-installers-list");
  list?.querySelector(".account-linked-installer-row:last-child")?.scrollIntoView?.({
    behavior: "smooth",
    block: "nearest",
  });
}

function removeLinkedInstallerRow(id) {
  const current = readLinkedInstallersFromForm({ includeDrafts: true }).filter((r) => r.id !== id);
  renderAccountLinkedInstallersEditor(current);
}

function renderAccountBoltEditor(submissions) {
  const el = document.getElementById("account-bolt-list");
  if (!el) return;
  const list = Array.isArray(submissions) ? submissions : [];
  el.innerHTML = list.length
    ? list.map(boltRowHtml).join("")
    : `<p class="muted small bolt-empty">No Grid forms on this company yet. Use <strong>+ Submission (open Grid)</strong> to save one here and open the sales activity form (company must be saved first).</p>`;
}

function opportunityLineRowHtml(line, priceTier, allowedFamilies = null) {
  const id = escapeHtml(line.id);
  const p = teslaPricingProductById(line.productId);
  const listPrice = teslaUnitPrice(line.productId, priceTier);
  const lineVal = Math.round(Number(line.units || 0) * Number(line.unitPrice || 0) * 100) / 100;
  const pipelineProd = skuFamilyToPipelineProduct(line.productId);
  return `
    <div class="opp-line-row" data-opp-line-id="${id}">
      <label class="field">
        <span>SKU / product</span>
        <select data-ol-field="productId">${teslaProductOptionsHtml(
          line.productId,
          allowedFamilies
        )}</select>
        <span class="field-hint muted small">Pipeline: ${escapeHtml(pipelineProd)}</span>
      </label>
      <label class="field">
        <span>Units</span>
        <input data-ol-field="units" type="number" min="0" step="1" inputmode="numeric" value="${escapeHtml(
          String(line.units ?? 1)
        )}" />
      </label>
      <label class="field">
        <span>Unit price (£ ex-VAT)</span>
        <input data-ol-field="unitPrice" type="number" min="0" step="0.01" inputmode="decimal" value="${escapeHtml(
          String(line.unitPrice ?? listPrice)
        )}" title="List: £${listPrice}" />
        <span class="field-hint muted small">${
          p ? escapeHtml(p.partCode || "") + (p.moq ? ` · MOQ ${p.moq}` : "") : ""
        }</span>
      </label>
      <label class="field">
        <span>Line value</span>
        <input data-ol-field="lineValue" type="text" readonly tabindex="-1" value="${escapeHtml(
          formatMoney(lineVal)
        )}" />
      </label>
      <div class="opp-line-actions">
        <button type="button" class="btn sm ghost" data-opp-reset-price="${id}" title="Reset to list price for selected tier">List price</button>
        <button type="button" class="btn sm ghost danger-text" data-opp-remove-line="${id}">Remove</button>
      </div>
    </div>`;
}

function opportunityRowHtml(o) {
  const id = escapeHtml(o.id);
  const priceTier = o.priceTier != null ? o.priceTier : teslaPricingCatalog()?.defaultPwTier || 3;
  const productTypes = opportunityProductTypes(o);
  const lines = Array.isArray(o.lines) && o.lines.length ? o.lines : [emptyOpportunityLine({ priceTier })];
  const pot = lines.reduce((s, l) => s + Number(l.units || 0) * Number(l.unitPrice || 0), 0);
  const pricingNote = teslaPricingCatalog()?.updatedLabel || "Tesla UK price list";
  const probability = o.probability != null && o.probability !== "" ? o.probability : 50;
  const allowedFamilies = productTypes.filter(
    (t) => t === "Powerwall" || t === "Wall Connector" || t === "Full Ecosystem"
  );
  return `
    <div class="account-opportunity-row" data-opportunity-id="${id}">
      <label class="field span-2">
        <span>Project name</span>
        <input data-o-field="projectName" value="${escapeHtml(o.projectName || "")}" placeholder="e.g. Phase 1 depot Powerwall rollout" maxlength="160" />
      </label>
      ${opportunityProductTypesFieldHtml(o, o.id)}
      <label class="field">
        <span>Status</span>
        <select data-o-field="status" title="Same stages as Projects / Pipeline board">
          ${OPPORTUNITY_STAGES.map((st) => {
            const cur = normalizeOpportunityStatus(o.status);
            return `<option value="${escapeHtml(st)}" ${
              cur === st ? "selected" : ""
            }>${escapeHtml(st)}</option>`;
          }).join("")}
        </select>
      </label>
      <label class="field">
        <span>Probability %</span>
        <input data-o-field="probability" type="number" min="0" max="100" step="5" value="${escapeHtml(
          String(probability)
        )}" title="Used for weighted pipeline (same as projects)" />
      </label>
      <label class="field">
        <span>PW partner tier</span>
        <select data-o-field="priceTier" title="Applies to PW3 / PW3X list prices">${teslaTierOptionsHtml(
          priceTier
        )}</select>
        <span class="field-hint">${escapeHtml(pricingNote)}</span>
      </label>
      <div class="opp-lines span-2" data-opp-lines>
        <div class="opp-lines-head">
          <strong class="small">Product lines — add multiple SKUs (PW3, PW3X, Gateway, Wall Connector, TRM…)</strong>
          <button type="button" class="btn sm secondary" data-opp-add-line="${id}">+ Product line</button>
        </div>
        ${lines.map((l) => opportunityLineRowHtml(l, priceTier, allowedFamilies)).join("")}
      </div>
      <label class="field">
        <span>Potential value (£ ex-VAT)</span>
        <input data-o-field="potentialValue" type="number" min="0" step="0.01" value="${escapeHtml(
          String(Math.round(pot * 100) / 100)
        )}" title="Sum of line values; edit to override" />
      </label>
      <label class="field span-2">
        <span>Notes</span>
        <input data-o-field="notes" value="${escapeHtml(o.notes || "")}" placeholder="Site mix, delivery phasing, commercial terms…" />
      </label>
      <div class="account-opportunity-row-actions">
        <span class="muted small opp-value-display">${formatMoney(pot)} potential · ${escapeHtml(
          productTypes.join(", ") || "—"
        )}</span>
        <button type="button" class="btn sm ghost danger-text" data-remove-opportunity="${id}">Remove opportunity</button>
      </div>
    </div>`;
}

function renderAccountOpportunitiesEditor(opportunities) {
  const el = document.getElementById("account-opportunities-list");
  if (!el) return;
  const list = Array.isArray(opportunities) ? opportunities : [];
  if (!teslaPricingProducts().length) {
    el.innerHTML = `<p class="muted small">Pricing catalog not loaded. Ensure <code>data/tesla-pricing-aug26.js</code> is included.</p>`;
    return;
  }
  el.innerHTML = list.length
    ? list.map(opportunityRowHtml).join("")
    : `<p class="muted small opp-empty">No opportunities yet. Use <strong>+ Opportunity</strong> to add a project with PW3 / PW3X / Gateway or Wall Connector + TRM units and auto-valued potential.</p>`;
}

function recalcOpportunityRow(row) {
  if (!row) return;
  const priceTier = row.querySelector('[data-o-field="priceTier"]')?.value;
  let sum = 0;
  row.querySelectorAll(".opp-line-row").forEach((lineEl) => {
    const units = Number(lineEl.querySelector('[data-ol-field="units"]')?.value) || 0;
    const unitPrice = Number(lineEl.querySelector('[data-ol-field="unitPrice"]')?.value) || 0;
    const lineVal = Math.round(units * unitPrice * 100) / 100;
    sum += lineVal;
    const lv = lineEl.querySelector('[data-ol-field="lineValue"]');
    if (lv) lv.value = formatMoney(lineVal);
  });
  sum = Math.round(sum * 100) / 100;
  const pot = row.querySelector('[data-o-field="potentialValue"]');
  if (pot && !pot.dataset.manualOverride) pot.value = String(sum);
  const disp = row.querySelector(".opp-value-display");
  if (disp) disp.textContent = `${formatMoney(Number(pot?.value) || sum)} potential`;
}

function applyListPricesToOpportunityRow(row) {
  if (!row) return;
  const priceTier = row.querySelector('[data-o-field="priceTier"]')?.value;
  row.querySelectorAll(".opp-line-row").forEach((lineEl) => {
    const productId = lineEl.querySelector('[data-ol-field="productId"]')?.value;
    const up = lineEl.querySelector('[data-ol-field="unitPrice"]');
    if (up && productId) up.value = String(teslaUnitPrice(productId, priceTier));
  });
  const pot = row.querySelector('[data-o-field="potentialValue"]');
  if (pot) delete pot.dataset.manualOverride;
  recalcOpportunityRow(row);
}

function readOpportunitiesFromForm() {
  const root = document.getElementById("account-opportunities-list");
  if (!root) return [];
  return [...root.querySelectorAll(".account-opportunity-row")]
    .map((row) => {
      const id = row.getAttribute("data-opportunity-id") || uid();
      const priceTier = row.querySelector('[data-o-field="priceTier"]')?.value || 3;
      const lines = [...row.querySelectorAll(".opp-line-row")]
        .map((lineEl) => {
          const productId = lineEl.querySelector('[data-ol-field="productId"]')?.value || "pw3";
          const units = Number(lineEl.querySelector('[data-ol-field="units"]')?.value);
          const unitPrice = Number(lineEl.querySelector('[data-ol-field="unitPrice"]')?.value);
          return normalizeOpportunityLine(
            {
              id: lineEl.getAttribute("data-opp-line-id") || uid(),
              productId,
              units: Number.isFinite(units) ? units : 0,
              unitPrice: Number.isFinite(unitPrice) ? unitPrice : teslaUnitPrice(productId, priceTier),
            },
            priceTier
          );
        })
        .filter((l) => l && (l.units > 0 || l.productId));
      const projectName = row.querySelector('[data-o-field="projectName"]')?.value?.trim() || "";
      if (!projectName && !lines.some((l) => l.units > 0)) return null;
      let potentialValue = Number(row.querySelector('[data-o-field="potentialValue"]')?.value);
      if (!Number.isFinite(potentialValue)) {
        potentialValue = lines.reduce((s, l) => s + Number(l.lineValue || 0), 0);
      }
      const productTypes = [
        ...row.querySelectorAll("[data-o-product-type]:checked"),
      ].map((cb) => cb.value);
      let probability = Number(row.querySelector('[data-o-field="probability"]')?.value);
      if (!Number.isFinite(probability)) probability = 50;
      return normalizeOpportunity({
        id,
        projectName: projectName || "Untitled opportunity",
        productTypes: productTypes.length ? productTypes : undefined,
        priceTier,
        lines,
        potentialValue,
        probability,
        status: normalizeOpportunityStatus(
          row.querySelector('[data-o-field="status"]')?.value || "Identify"
        ),
        notes: row.querySelector('[data-o-field="notes"]')?.value?.trim() || "",
        projectId: row.getAttribute("data-linked-project-id") || "",
      });
    })
    .filter(Boolean);
}

function readContactsFromForm() {
  const root = document.getElementById("account-contacts-list");
  if (!root) return [];
  const primaryId =
    root.querySelector('input[name="primaryContact"]:checked')?.value ||
    root.querySelector("[data-contact-id]")?.getAttribute("data-contact-id") ||
    "";
  const contacts = [...root.querySelectorAll(".account-contact-row")].map((row) => {
    const id = row.getAttribute("data-contact-id") || uid();
    return normalizeContact({
      id,
      name: row.querySelector('[data-c-field="name"]')?.value || "",
      role: row.querySelector('[data-c-field="role"]')?.value || "",
      email: row.querySelector('[data-c-field="email"]')?.value || "",
      phone: row.querySelector('[data-c-field="phone"]')?.value || "",
      linkedInUrl: row.querySelector('[data-c-field="linkedInUrl"]')?.value || "",
      primary: id === primaryId,
    });
  }).filter(Boolean);
  // Drop fully empty rows
  const cleaned = contacts.filter(
    (c) => c.name || c.email || c.phone || c.role || c.linkedInUrl
  );
  if (cleaned.length && !cleaned.some((c) => c.primary)) cleaned[0].primary = true;
  return cleaned;
}

function readBoltSubmissionsFromForm() {
  const root = document.getElementById("account-bolt-list");
  if (!root) return [];
  return [...root.querySelectorAll(".account-bolt-row")]
    .map((row) =>
      normalizeBoltSubmission({
        id: row.getAttribute("data-bolt-id") || uid(),
        formName: row.querySelector('[data-b-field="formName"]')?.value || "",
        formUrl: row.querySelector('[data-b-field="formUrl"]')?.value || "",
        submittedAt: row.querySelector('[data-b-field="submittedAt"]')?.value || "",
        status: row.querySelector('[data-b-field="status"]')?.value || "Submitted",
        reference: row.querySelector('[data-b-field="reference"]')?.value || "",
        notes: row.querySelector('[data-b-field="notes"]')?.value || "",
        submittedBy: row.querySelector('[data-b-field="submittedBy"]')?.value || "",
      })
    )
    .filter((s) => s && (s.formName || s.reference || s.notes || s.formUrl));
}

function syncLegacyContactHiddenFields() {
  const form = document.getElementById("account-form");
  if (!form) return;
  const contacts = readContactsFromForm();
  const primary = contacts.find((c) => c.primary) || contacts[0];
  if (form.contact) form.contact.value = primary?.name || "";
  if (form.email) form.email.value = primary?.email || "";
}

function addAccountContactRow() {
  const current = readContactsFromForm();
  current.push(emptyContactRow({ primary: current.length === 0 }));
  renderAccountContactsEditor(current);
}

function removeAccountContactRow(id) {
  let current = readContactsFromForm().filter((c) => c.id !== id);
  if (!current.length) current = [emptyContactRow({ primary: true })];
  else if (!current.some((c) => c.primary)) current[0].primary = true;
  renderAccountContactsEditor(current);
}

function addAccountOpportunityRow(seed = {}) {
  const current = readOpportunitiesFromForm();
  current.push(
    emptyOpportunityRow({
      projectName: seed.projectName || "",
      productTypes: seed.productTypes || ["Powerwall"],
      probability: seed.probability ?? 50,
      lines: seed.lines || [
        emptyOpportunityLine({ productId: "pw3", units: 1 }),
        emptyOpportunityLine({ productId: "gateway", units: 1 }),
      ],
      ...seed,
    })
  );
  renderAccountOpportunitiesEditor(current);
  const list = document.getElementById("account-opportunities-list");
  list?.querySelector(".account-opportunity-row:last-child")?.scrollIntoView?.({
    behavior: "smooth",
    block: "nearest",
  });
}

function removeAccountOpportunityRow(id) {
  const current = readOpportunitiesFromForm().filter((o) => o.id !== id);
  renderAccountOpportunitiesEditor(current);
}

function addOpportunityProductLine(opportunityId) {
  const current = readOpportunitiesFromForm();
  const o = current.find((x) => x.id === opportunityId);
  if (!o) return;
  o.lines = o.lines || [];
  o.lines.push(emptyOpportunityLine({ productId: "pw3x", units: 1, priceTier: o.priceTier }));
  renderAccountOpportunitiesEditor(current);
}

function removeOpportunityProductLine(opportunityId, lineId) {
  const current = readOpportunitiesFromForm();
  const o = current.find((x) => x.id === opportunityId);
  if (!o) return;
  o.lines = (o.lines || []).filter((l) => l.id !== lineId);
  if (!o.lines.length) o.lines = [emptyOpportunityLine({ priceTier: o.priceTier })];
  renderAccountOpportunitiesEditor(current);
}

function addBoltSubmissionRow(overrides = {}, { openForm = false } = {}) {
  const current = readBoltSubmissionsFromForm();
  const row = emptyBoltRow({
    formName: getBoltFormLabel(),
    formUrl: getBoltFormUrl(),
    status: "Submitted",
    submittedAt: todayISO(),
    ...overrides,
  });
  // Always target the configured Grid / Bolt sales activity form unless a custom URL is set
  if (!String(row.formUrl || "").trim()) row.formUrl = getBoltFormUrl();
  if (!String(row.formName || "").trim()) row.formName = getBoltFormLabel();
  current.unshift(row);
  renderAccountBoltEditor(current);
  if (openForm) openBoltFormUrl(row.formUrl || getBoltFormUrl());
  return row;
}

function removeBoltSubmissionRow(id) {
  const current = readBoltSubmissionsFromForm().filter((s) => s.id !== id);
  renderAccountBoltEditor(current);
}

/** Build paste-ready context for the Grid sales activity form. */
function buildBoltFormContextSummary() {
  const form = document.getElementById("account-form");
  const name = form?.name?.value?.trim() || "";
  const region = form?.region?.value?.trim() || "";
  const segment = form?.segment?.value || "";
  const owner = form?.owner?.value?.trim() || "";
  const contacts = readContactsFromForm();
  const primary = contacts.find((c) => c.primary) || contacts[0];
  const lines = [
    "CRM account → Bolt / Grid sales activity",
    name ? `Company: ${name}` : "",
    segment ? `Segment: ${segment}` : "",
    region ? `Region: ${region}` : "",
    owner ? `Account manager: ${owner}` : "",
    primary?.name ? `Primary contact: ${primary.name}` : "",
    primary?.email ? `Contact email: ${primary.email}` : "",
    primary?.phone ? `Contact phone: ${primary.phone}` : "",
    primary?.role ? `Contact role: ${primary.role}` : "",
    `Form: ${getBoltFormLabel()}`,
    `URL: ${getBoltFormUrl()}`,
    "Logged via Tesla Energy Growth & Partnerships Portal.",
  ].filter(Boolean);
  return lines.join("\n");
}

function openBoltFormUrl(url) {
  const href = String(url || getBoltFormUrl()).trim() || getBoltFormUrl();
  const win = window.open(href, "_blank", "noopener,noreferrer");
  if (!win) {
    toast("Popup blocked — allow popups to open the Bolt form on grid.tesla.com");
    return false;
  }
  return true;
}

/**
 * Record a Grid / Bolt form on the portal (assigned to the company) and open grid.tesla.com for SSO submit.
 * Cross-origin + SSO prevent auto-posting; the portal stores the assignment and activity trail.
 */
async function startBoltFormSubmission(overrides = {}) {
  const accountId = resolveAccountIdForGridForm();
  const form = document.getElementById("account-form");
  const companyName = form?.name?.value?.trim() || "";

  if (!accountId) {
    toast("Save the company first so the Grid form can be added to the portal and assigned to it");
    return null;
  }
  const company = accountById(accountId);
  if (!company) {
    toast("Company not found — save the company, then open the Grid form again");
    return null;
  }

  const summary = overrides.summary || buildBoltFormContextSummary();
  const submissionId = overrides.id || uid();
  const rec = recordGridSubmission({
    id: submissionId,
    accountId,
    companyName: company.name || companyName,
    companyType: company.companyType || "Company",
    formName: overrides.formName || getBoltFormLabel(),
    formUrl: overrides.formUrl || getBoltFormUrl(),
    submittedAt: overrides.submittedAt || todayISO(),
    status: overrides.status || "Opened on Grid",
    subject: overrides.subject || `${getBoltFormLabel()} — ${company.name}`,
    notes:
      overrides.notes ||
      "Opened Sales Activity form on Grid — complete and submit on grid.tesla.com (SSO)",
    summary,
    submittedBy: overrides.submittedBy || company.accountManager || company.owner || "",
    source: "bolt",
    gridSubmitted: true,
    ...overrides,
    accountId,
    id: submissionId,
  });

  renderAccountBoltEditor(boltRowsForAccount(company));
  openBoltFormUrl(rec.formUrl || getBoltFormUrl());

  try {
    await navigator.clipboard.writeText(summary);
    toast(
      `Grid form saved on ${company.name} — form opened; paste context if useful, then submit on Grid`
    );
  } catch {
    toast(`Grid form saved on ${company.name} — complete and submit on grid.tesla.com (SSO)`);
  }
  return rec;
}

function setAccountLogMeetingButtonsVisible(visible) {
  [
    "account-log-meeting-btn",
    "account-log-meeting-footer-btn",
    "market-account-log-meeting-btn",
    "account-section-log-meeting-btn",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.hidden = !visible;
  });
}

/** Account form hidden id (avoid form.id clashing with the form element id attribute). */
function accountFormRecordId() {
  const form = document.getElementById("account-form");
  const el = form?.elements?.namedItem?.("id");
  return String(el?.value || "").trim();
}

/**
 * Account id for the open company / prospect / installer tab (saved records only).
 * Prefer the live form id, then editing / market workspace context.
 */
function resolveAccountIdFromAccountTab() {
  let id =
    accountFormRecordId() ||
    state.editingAccountId ||
    (state.marketAccountId && state.marketAccountId !== "new" ? state.marketAccountId : "") ||
    state.meetingReturnToAccountId ||
    "";
  if (id === "new") id = "";
  if (!id) return "";
  return accountById(id) ? id : "";
}

/**
 * Resolve company for Log meeting: explicit preset, else open account/prospect context.
 */
function resolveMeetingAccountId(presets = {}) {
  const candidates = [
    presets.accountId,
    presets.meeting?.accountId,
    resolveAccountIdFromAccountTab(),
    state.meetingReturnToAccountId,
    state.editingAccountId,
    state.marketAccountId && state.marketAccountId !== "new" ? state.marketAccountId : "",
  ];
  for (const raw of candidates) {
    const id = String(raw || "").trim();
    if (id && id !== "new" && accountById(id)) return id;
  }
  return "";
}

/**
 * Force company select + compact linked UI so submit always has the account.
 */
function applyMeetingAccountSelection(accountId, { locked = true, browsing = false } = {}) {
  const id = String(accountId || "").trim();
  const company = id ? accountById(id) : null;
  const select = document.getElementById("meeting-account-select");
  if (!company || !id) {
    setMeetingCompanyUi("", { locked: false, browsing: true });
    return false;
  }
  fillMeetingCompanySelect(select, id);
  if (select) {
    select.value = id;
    if (select.value !== id) {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = companyAccountOptionLabel(company);
      opt.selected = true;
      select.appendChild(opt);
      select.value = id;
    }
    select.required = false;
  }
  setMeetingCompanyUi(id, {
    locked: locked && !browsing,
    browsing: !!browsing,
  });
  state.meetingReturnToAccountId = locked && !browsing ? id : state.meetingReturnToAccountId;
  return select?.value === id;
}

/**
 * Log meeting from the company / prospect tab — auto-links that account.
 */
function logMeetingFromAccountTab() {
  const accountId = resolveAccountIdFromAccountTab();
  if (!accountId) {
    toast("Save the company or prospect first, then log a meeting");
    return;
  }
  const company = accountById(accountId);
  if (!company) {
    toast("Company not found — save and try again");
    return;
  }
  state.meetingReturnToAccountId = accountId;
  openMeetingModal({
    accountId,
    routeId: company.routeId || "",
    product: (company.products || []).find((p) => PRODUCTS.includes(p)) || "Powerwall",
    lockAccount: true,
    fromAccountTab: true,
    subject: "",
  });
}

/** Fixed Tesla Growth & Partnerships attendees always offered on Log meeting. */
const FIXED_TESLA_ATTENDEES = [
  "Amanda Tamalavicius Bahl",
  "Dan Utting",
  "Lucifer Clark",
  "Chris Penders",
  "Leah Dorman",
];

/**
 * Default Tesla attendee names to hide (case/punctuation-insensitive).
 * Applied to fixed + portfolio AM sources only — custom adds still allowed.
 */
const BLOCKED_TESLA_ATTENDEE_NAMES = [
  "A Gourhant",
  "A Rivera",
  "C Arwight",
  "E Sargent",
  "Emma Bradley",
  "hbehnke",
  "H Behnke",
  "Henriette",
  "J Morales",
  "S Patel",
  "UK Powerwall Channel",
];

function normalizeTeslaAttendeeKey(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/[._,/-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isBlockedTeslaAttendee(name) {
  const key = normalizeTeslaAttendeeKey(name);
  if (!key) return false;
  const compact = key.replace(/\s+/g, "");
  for (const blocked of BLOCKED_TESLA_ATTENDEE_NAMES) {
    const b = normalizeTeslaAttendeeKey(blocked);
    if (!b) continue;
    if (key === b || compact === b.replace(/\s+/g, "")) return true;
    // First-name-only blocks (e.g. "Henriette" → "Henriette Behnke")
    if (!b.includes(" ") && (key === b || key.startsWith(`${b} `))) return true;
  }
  return false;
}

const CUSTOM_TESLA_ATTENDEES_KEY = "tesla-energy-gpp-custom-tesla-attendees-v1";

function loadCustomTeslaAttendees() {
  try {
    const raw = localStorage.getItem(CUSTOM_TESLA_ATTENDEES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.map((n) => String(n || "").trim()).filter(Boolean)
      : [];
  } catch {
    return [];
  }
}

function saveCustomTeslaAttendees(names) {
  try {
    localStorage.setItem(CUSTOM_TESLA_ATTENDEES_KEY, JSON.stringify(names || []));
  } catch {
    /* ignore */
  }
}

/** Account managers across portfolio + installer book (for Tesla attendees). */
function listPortfolioAccountManagers() {
  const names = new Set();
  (state.data?.accounts || []).forEach((a) => {
    const n = String(a.accountManager || a.owner || "").trim();
    if (n && n !== "Unassigned") names.add(n);
  });
  try {
    listInstallerAccountManagers().forEach((n) => {
      if (n && n !== "Unassigned") names.add(n);
    });
  } catch {
    /* ignore */
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}

function listTeslaAttendeeOptions() {
  const names = new Set();
  FIXED_TESLA_ATTENDEES.forEach((n) => {
    if (!isBlockedTeslaAttendee(n)) names.add(n);
  });
  listPortfolioAccountManagers().forEach((n) => {
    if (!isBlockedTeslaAttendee(n)) names.add(n);
  });
  loadCustomTeslaAttendees().forEach((n) => names.add(n));
  (state.meetingSessionTeslaAttendees || []).forEach((n) => names.add(n));
  return [...names].sort((a, b) => a.localeCompare(b));
}

function contactDisplayLabel(c) {
  if (!c) return "";
  const name = String(c.name || "").trim();
  const role = String(c.role || "").trim();
  const email = String(c.email || "").trim();
  if (name && role) return `${name} (${role})`;
  if (name) return name;
  if (email) return email;
  return role || "Contact";
}

function accountContactsForMeeting(accountId) {
  const a = accountId ? accountById(accountId) : null;
  if (!a) return [];
  const contacts = Array.isArray(a.contacts) ? a.contacts.map(normalizeContact).filter(Boolean) : [];
  if (contacts.length) return contacts;
  if (a.contact || a.email || a.phone) {
    const migrated = normalizeContact(null, {
      name: a.contact,
      email: a.email,
      phone: a.phone,
      primary: true,
    });
    return migrated ? [migrated] : [];
  }
  return [];
}

function meetingPersonChipHtml({ value, label, meta = "", checked = false, dataAttr }) {
  const metaHtml = meta
    ? `<span class="muted small">${escapeHtml(meta)}</span>`
    : "";
  return `<label class="meeting-person-chip">
    <input type="checkbox" ${dataAttr} value="${escapeHtml(value)}" ${checked ? "checked" : ""} />
    <span class="meeting-person-chip-text">
      <strong>${escapeHtml(label)}</strong>
      ${metaHtml}
    </span>
  </label>`;
}

function renderMeetingContactsList(accountId, selectedIds = []) {
  const root = document.getElementById("meeting-contacts-list");
  const hint = document.getElementById("meeting-contacts-hint");
  if (!root) return;
  const selected = new Set((selectedIds || []).map(String));
  const contacts = accountContactsForMeeting(accountId);

  if (!accountId) {
    root.innerHTML = `<p class="muted small meeting-people-empty">Select a company first…</p>`;
    if (hint) hint.textContent = "Tap chips to multi-select";
    return;
  }

  if (!contacts.length) {
    root.innerHTML = `<p class="muted small meeting-people-empty">No contacts yet — use + Create as contact</p>`;
    if (hint) hint.textContent = "Add contacts, then tap to select";
    return;
  }

  if (hint) hint.textContent = "Tap to select · multi OK";
  root.innerHTML = contacts
    .map((c) =>
      meetingPersonChipHtml({
        value: c.id,
        label: contactDisplayLabel(c),
        meta: [c.email, c.phone].filter(Boolean).join(" · "),
        checked: selected.has(String(c.id)),
        dataAttr: `data-meeting-contact-id name="meetingContact"`,
      })
    )
    .join("");
}

function renderMeetingTeslaAttendeesList(selectedNames = []) {
  const root = document.getElementById("meeting-tesla-attendees-list");
  if (!root) return;

  const options = listTeslaAttendeeOptions();
  const selected = new Set((selectedNames || []).map((n) => String(n).trim()).filter(Boolean));
  const fixed = new Set(FIXED_TESLA_ATTENDEES);
  const ams = new Set(listPortfolioAccountManagers());
  const customs = new Set([
    ...loadCustomTeslaAttendees(),
    ...(state.meetingSessionTeslaAttendees || []),
  ]);

  const chip = (n) =>
    meetingPersonChipHtml({
      value: n,
      label: n,
      checked: selected.has(n),
      dataAttr: `data-meeting-tesla-attendee name="meetingTeslaAttendee"`,
    });

  const group = (title, names) => {
    if (!names.length) return "";
    return `<div class="meeting-people-group">
      <div class="meeting-people-group-label">${escapeHtml(title)}</div>
      ${names.map(chip).join("")}
    </div>`;
  };

  if (!options.length) {
    root.innerHTML = `<p class="muted small meeting-people-empty">No Tesla names yet — add a custom attendee below</p>`;
    return;
  }

  const fixedNames = options.filter((n) => fixed.has(n));
  const amNames = options.filter((n) => ams.has(n) && !fixed.has(n));
  const customNames = options.filter((n) => customs.has(n) && !fixed.has(n) && !ams.has(n));
  const other = options.filter((n) => !fixed.has(n) && !ams.has(n) && !customs.has(n));

  root.innerHTML = [
    group("Growth & Partnerships", fixedNames),
    group("Account managers", amNames),
    group("Custom", customNames),
    group("Other", other),
  ]
    .filter(Boolean)
    .join("");
}

function readSelectedMeetingContactIds() {
  return [...document.querySelectorAll("#meeting-contacts-list [data-meeting-contact-id]:checked")]
    .map((el) => el.value)
    .filter(Boolean);
}

function readSelectedMeetingContactLabels(accountId) {
  const ids = new Set(readSelectedMeetingContactIds());
  return accountContactsForMeeting(accountId)
    .filter((c) => ids.has(String(c.id)))
    .map((c) => contactDisplayLabel(c));
}

function readSelectedTeslaAttendees() {
  return [...document.querySelectorAll("#meeting-tesla-attendees-list [data-meeting-tesla-attendee]:checked")]
    .map((el) => el.value.trim())
    .filter(Boolean);
}

function fillMeetingTodoOwnerSelect(selected = "") {
  const select = document.getElementById("meeting-todo-owner");
  if (!select) return;
  const names = listTeslaAttendeeOptions();
  const opts = names
    .map(
      (n) =>
        `<option value="${escapeHtml(n)}" ${n === selected ? "selected" : ""}>${escapeHtml(n)}</option>`
    )
    .join("");
  select.innerHTML = `<option value="">— Select employee —</option>${opts}`;
  if (selected && [...select.options].some((o) => o.value === selected)) {
    select.value = selected;
  }
}

function syncMeetingTodoFieldsVisibility() {
  const on = !!document.getElementById("meeting-allocate-todo")?.checked;
  const fields = document.getElementById("meeting-todo-fields");
  if (fields) fields.hidden = !on;
  const owner = document.getElementById("meeting-todo-owner");
  const due = document.getElementById("meeting-todo-due");
  if (owner) owner.required = on;
  if (due && on && !due.value) due.value = todayISO();
}

function readMeetingNextSteps() {
  const nextSteps = (document.getElementById("meeting-next-steps")?.value || "").trim();
  const allocateTodo = !!document.getElementById("meeting-allocate-todo")?.checked;
  const todoOwner = (document.getElementById("meeting-todo-owner")?.value || "").trim();
  const todoDueDate = (document.getElementById("meeting-todo-due")?.value || "").trim();
  const todoTitle = (document.getElementById("meeting-todo-title")?.value || "").trim();
  return { nextSteps, allocateTodo, todoOwner, todoDueDate, todoTitle };
}

function setMeetingNextSteps(presets = {}) {
  const nextEl = document.getElementById("meeting-next-steps");
  const allocEl = document.getElementById("meeting-allocate-todo");
  const titleEl = document.getElementById("meeting-todo-title");
  const dueEl = document.getElementById("meeting-todo-due");
  if (nextEl) nextEl.value = presets.nextSteps || "";
  if (allocEl) allocEl.checked = !!presets.allocateTodo;
  if (titleEl) titleEl.value = presets.todoTitle || "";
  if (dueEl) dueEl.value = presets.todoDueDate || "";
  fillMeetingTodoOwnerSelect(presets.todoOwner || "");
  syncMeetingTodoFieldsVisibility();
}

function createTaskFromMeeting(meetingRecord, next) {
  if (!next?.allocateTodo) return null;
  ensureTasksArray(state.data);
  const title =
    next.todoTitle ||
    next.nextSteps ||
    (meetingRecord.subject ? `Follow-up: ${meetingRecord.subject}` : "Meeting follow-up");
  const task = {
    id: uid(),
    accountId: meetingRecord.accountId,
    title: String(title).slice(0, 200),
    dueDate: next.todoDueDate || todayISO(),
    status: "Open",
    owner: next.todoOwner,
    priority: "P2",
    notes: [
      `From meeting: ${meetingRecord.subject || "(no subject)"}`,
      meetingRecord.meetingDate ? `Meeting date: ${meetingRecord.meetingDate}` : "",
      next.nextSteps ? `Next steps: ${next.nextSteps}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    meetingId: meetingRecord.id,
    source: "meeting",
    createdAt: todayISO(),
    updatedAt: todayISO(),
  };
  state.data.tasks.unshift(task);
  return task;
}

function syncMeetingAttendeesSummary() {
  const form = document.getElementById("meeting-form");
  if (!form?.attendees) return;
  const accountId = form.accountId?.value || state.meetingLockedAccountId || "";
  const companyPeople = readSelectedMeetingContactLabels(accountId);
  const teslaPeople = readSelectedTeslaAttendees();
  const bits = [];
  if (companyPeople.length) bits.push(`Company: ${companyPeople.join(", ")}`);
  if (teslaPeople.length) bits.push(`Tesla: ${teslaPeople.join(", ")}`);
  form.attendees.value = bits.join(" · ");
  refreshMeetingSummary();
}

function populateMeetingPeoplePickers(accountId, opts = {}) {
  renderMeetingContactsList(accountId, opts.contactIds || []);
  renderMeetingTeslaAttendeesList(opts.teslaAttendees || []);
  const panel = document.getElementById("meeting-new-contact-panel");
  if (panel) panel.hidden = true;
  const nameIn = document.getElementById("meeting-new-contact-name");
  const roleIn = document.getElementById("meeting-new-contact-role");
  const emailIn = document.getElementById("meeting-new-contact-email");
  if (nameIn) nameIn.value = "";
  if (roleIn) roleIn.value = "";
  if (emailIn) emailIn.value = "";
  syncMeetingAttendeesSummary();
}

function addContactFromMeetingForm() {
  const form = document.getElementById("meeting-form");
  const accountId = form?.accountId?.value || state.meetingLockedAccountId || "";
  if (!accountId) {
    toast("Select a company first");
    return;
  }
  const a = accountById(accountId);
  if (!a) {
    toast("Company not found");
    return;
  }
  const name = document.getElementById("meeting-new-contact-name")?.value?.trim() || "";
  const role = document.getElementById("meeting-new-contact-role")?.value?.trim() || "";
  const email = document.getElementById("meeting-new-contact-email")?.value?.trim() || "";
  if (!name && !email) {
    toast("Enter a contact name or email");
    return;
  }
  const contact = normalizeContact({
    name,
    role,
    email,
    primary: !(a.contacts && a.contacts.length),
  });
  if (!contact) {
    toast("Could not create contact");
    return;
  }
  const contacts = normalizeAccountContacts({
    ...a,
    contacts: [...(a.contacts || []), contact],
  });
  Object.assign(a, contacts);
  // Keep legacy single fields in sync
  const primary = (a.contacts || []).find((c) => c.primary) || a.contacts[0];
  if (primary) {
    a.contact = primary.name || a.contact || "";
    a.email = primary.email || a.email || "";
    a.phone = primary.phone || a.phone || "";
  }
  saveData();
  const selected = [...readSelectedMeetingContactIds(), contact.id];
  renderMeetingContactsList(accountId, selected);
  const panel = document.getElementById("meeting-new-contact-panel");
  if (panel) panel.hidden = true;
  toast(`Contact ${contactDisplayLabel(contact)} added to ${a.name}`);
  syncMeetingAttendeesSummary();
}

function addCustomTeslaAttendeeFromMeeting() {
  const input = document.getElementById("meeting-custom-tesla-name");
  const name = input?.value?.trim() || "";
  if (!name) {
    toast("Enter a Tesla attendee name");
    return;
  }
  const custom = loadCustomTeslaAttendees();
  if (!custom.includes(name) && !FIXED_TESLA_ATTENDEES.includes(name)) {
    custom.push(name);
    custom.sort((a, b) => a.localeCompare(b));
    saveCustomTeslaAttendees(custom);
  }
  if (!Array.isArray(state.meetingSessionTeslaAttendees)) state.meetingSessionTeslaAttendees = [];
  if (!state.meetingSessionTeslaAttendees.includes(name)) {
    state.meetingSessionTeslaAttendees.push(name);
  }
  const selected = [...readSelectedTeslaAttendees(), name];
  renderMeetingTeslaAttendeesList(selected);
  fillMeetingTodoOwnerSelect(document.getElementById("meeting-todo-owner")?.value || "");
  if (input) input.value = "";
  syncMeetingAttendeesSummary();
  toast(`${name} added as Tesla attendee`);
}

function meetingCompanyTypeLabel(company) {
  if (!company) return "";
  if (company.companyType === "Prospect Company" || isProspectCompanyAccount(company)) {
    return "Prospect Company";
  }
  if (isCertifiedInstaller(company)) return "Certified Installer";
  return company.companyType || "Company";
}

/**
 * Company is auto-linked from account/prospect context — no required field.
 * Locked: hide company UI (value stays on the select + workspace title).
 * Chosen (not locked): compact summary with Change.
 * Browsing / none: optional single-line picker only.
 */
function setMeetingCompanyUi(accountId, { locked = false, browsing = false } = {}) {
  const chosen = document.getElementById("meeting-chosen-company");
  const chosenName = document.getElementById("meeting-chosen-company-name");
  const chosenMeta = document.getElementById("meeting-chosen-company-meta");
  const picker = document.getElementById("meeting-company-picker");
  const help = document.getElementById("meeting-company-help");
  const select = document.getElementById("meeting-account-select");
  const company = accountId ? accountById(accountId) : null;

  state.meetingLockedAccountId = locked && accountId ? accountId : null;
  state.meetingCompanyBrowsing = !!browsing;

  if (select) {
    select.required = false;
    select.removeAttribute("size");
    if (accountId) {
      fillMeetingCompanySelect(select, accountId);
      select.value = accountId;
    }
  }

  const hideCompanyUi = !!(locked && company && accountId && !browsing);
  const showChosen = !!(!hideCompanyUi && company && accountId && !browsing);
  const showPicker = !hideCompanyUi && !showChosen;

  if (chosen) chosen.hidden = !showChosen;
  if (picker) picker.hidden = !showPicker;

  if (hideCompanyUi || showChosen) {
    if (showChosen) {
      if (chosenName) chosenName.textContent = company.name;
      if (chosenMeta) {
        const bits = [meetingCompanyTypeLabel(company)];
        if (company.segment) bits.push(company.segment);
        chosenMeta.textContent = bits.filter(Boolean).join(" · ");
      }
    }
    if (select) {
      select.classList.add("is-compact");
      select.setAttribute("aria-hidden", "true");
      select.tabIndex = -1;
    }
    if (help) help.hidden = true;
  } else {
    if (select) {
      select.classList.remove("is-compact");
      select.removeAttribute("aria-hidden");
      select.tabIndex = 0;
    }
    if (help) help.hidden = false;
    if (accountId && select) select.value = accountId;
  }
}

function setMeetingAccountLocked(accountId, locked) {
  // Locked from company tab → compact chosen account only
  setMeetingCompanyUi(accountId, { locked: !!locked && !!accountId, browsing: false });
}

function populateAccountForm(id = null, presets = {}) {
  state.editingAccountId = id;
  const form = document.getElementById("account-form");
  const title = document.getElementById("account-modal-title");
  const delBtn = document.getElementById("delete-account-btn");
  if (!form) return;
  form.reset();
  form.id.value = "";
  ensureDateAddedYearOptions();
  setMarketCategoriesOnForm(form, []);
  setFocusProductsOnForm(form, [], {});
  setDateAddedOnForm(form, null);
  renderAccountContactsEditor([]);
  renderAccountOpportunitiesEditor([]);
  renderAccountBoltEditor([]);
  renderAccountMeetingsList("");
  renderAccountLinkedInstallersEditor([]);
  renderAccountLinkedFromList("");
  renderInstallerAccountProfilePanel(null);
  renderAccountPacingPanel(null);
  renderAccountCdpPanel(null);
  setAccountLogMeetingButtonsVisible(false);

  if (id) {
    const a = accountById(id);
    if (!a) return;
    const isInst = isCertifiedInstaller(a);
    const isMcsP = isMcsInstallerProspect(a);
    title.textContent = isInst
      ? "Edit certified installer"
      : isMcsP
        ? "Edit non-certified installer (Prospect)"
        : a.companyType === "Prospect Company"
          ? "Edit Prospect Company"
          : "Edit company";
    delBtn.hidden = false;
    setAccountLogMeetingButtonsVisible(true);
    form.id.value = a.id;
    form.name.value = a.name;
    form.companyType.value = a.companyType || "Company";
    form.segment.value = a.segment;
    form.tier.value = a.tier;
    setMarketCategoriesOnForm(form, accountMarketCategories(a));
    renderAccountContactsEditor(
      a.contacts?.length
        ? a.contacts
        : a.contact || a.email || a.phone
          ? [emptyContactRow({ name: a.contact, email: a.email, phone: a.phone, primary: true })]
          : [emptyContactRow({ primary: true })]
    );
    renderAccountLinkedInstallersEditor(a.linkedInstallers || [], a.id);
    renderAccountLinkedFromList(isInst || isMcsP ? a.id : "");
    renderAccountOpportunitiesEditor(a.opportunities || []);
    renderAccountBoltEditor(boltRowsForAccount(a));
    renderAccountMeetingsList(a.id);
    fillAccountManagerSelect(
      document.getElementById("account-owner-select"),
      a.accountManager || a.owner || ""
    );
    form.region.value = a.region || "";
    form.notes.value = a.notes || "";
    if (form.accountMasterId) form.accountMasterId.value = a.accountMasterId || a.installerCode || "";
    if (form.certificationStatus) form.certificationStatus.value = a.certificationStatus || "";
    if (form.registeredPostcode)
      form.registeredPostcode.value = a.registeredPostcode || a.postcode || "";
    if (form.premiumInstaller) form.premiumInstaller.value = premiumSelectValue(a.premiumInstaller);
    setDateAddedOnForm(form, a);
    if (form.coverage) form.coverage.value = a.coverage || "";
    if (form.coverageScope) form.coverageScope.value = a.coverageScope || "";
    if (form.financeOffer) form.financeOffer.value = a.financeOffer || "";
    if (form.financePartner) form.financePartner.value = a.financePartner || "";
    if (form.trainingNotes)
      form.trainingNotes.value = a.trainingNotes || a.trainingDateLucifer || "";
    if (form.website) form.website.value = a.website || "";
    if (form.phone) form.phone.value = a.phone || installerPrimaryPhone(a) || "";
    if (form.volume2023) form.volume2023.value = a.volume2023 === "" || a.volume2023 == null ? "" : String(a.volume2023);
    if (form.volume2024) form.volume2024.value = a.volume2024 === "" || a.volume2024 == null ? "" : String(a.volume2024);
    if (form.volume2025) form.volume2025.value = a.volume2025 === "" || a.volume2025 == null ? "" : String(a.volume2025);
    fillRouteSelect(document.getElementById("account-route-select"), a.routeId || "");
    setFocusProductsOnForm(form, a.products || [], a.productMonthlyUnits || {});
    toggleInstallerAccountFields(isInst || isMcsP);
    if (isInst || isMcsP) renderInstallerAccountProfilePanel(a);
    renderAccountPacingPanel(a);
    renderAccountCdpPanel(a);
  } else {
    const isProspect = presets.companyType === "Prospect Company";
    const isInst = presets.companyType === "Certified Installer";
    const isMcsP = presets.installerCertification === "non-certified" || isProspect;
    title.textContent = isInst
      ? "New certified installer"
      : isMcsP
        ? "New non-certified installer (Prospect)"
        : isProspect
          ? "New Prospect Company"
          : "New company";
    delBtn.hidden = true;
    form.companyType.value = presets.companyType || "Company";
    form.tier.value = presets.tier || (isInst ? "Certified" : isProspect ? "Prospect" : "Growth");
    if (presets.segment) form.segment.value = presets.segment;
    else if (isInst) form.segment.value = "Certified Installer";
    if (form.region && (isInst || isMcsP)) form.region.value = presets.region || "UK";
    if (form.coverageScope) form.coverageScope.value = presets.coverageScope || "";
    fillAccountManagerSelect(
      document.getElementById("account-owner-select"),
      presets.owner || presets.accountManager || ""
    );
    fillRouteSelect(
      document.getElementById("account-route-select"),
      presets.routeId || (isInst || isMcsP ? "rtm-mcs" : "")
    );
    let seedProducts = [];
    if (Array.isArray(presets.products) && presets.products.length) {
      seedProducts = [...presets.products];
    } else if (presets.routeId) {
      const node = routeById(presets.routeId);
      seedProducts = [...(node?.products || [])];
    } else if (isProspect || isInst) {
      seedProducts = isInst
        ? ["Powerwall", "Wall Connector", "Tesla Electric"]
        : ["Powerwall", "Wall Connector", "Tesla Electric"];
    }
    setFocusProductsOnForm(form, seedProducts, {});
    setMarketCategoriesOnForm(
      form,
      presets.marketCategories ||
        (state.view === "market" ? [state.marketCategory] : [])
    );
    if (presets.name && form.name) form.name.value = presets.name;
    if (presets.region && form.region) form.region.value = presets.region;
    if (presets.notes && form.notes) form.notes.value = presets.notes;
    if (presets.owner || presets.accountManager) {
      fillAccountManagerSelect(
        document.getElementById("account-owner-select"),
        presets.owner || presets.accountManager || ""
      );
    }
    if (Array.isArray(presets.contacts) && presets.contacts.length) {
      renderAccountContactsEditor(
        presets.contacts.map((c, i) =>
          emptyContactRow({
            ...c,
            primary: i === 0 || c.primary === true,
          })
        )
      );
    } else if (presets.contact || presets.email || presets.phone) {
      renderAccountContactsEditor([
        emptyContactRow({
          name: presets.contact || "",
          email: presets.email || "",
          phone: presets.phone || "",
          linkedInUrl: presets.linkedInUrl || "",
          primary: true,
        }),
      ]);
    } else {
      renderAccountContactsEditor([emptyContactRow({ primary: true })]);
    }
    renderAccountOpportunitiesEditor(presets.opportunities || []);
    renderAccountBoltEditor(presets.boltSubmissions || []);
    renderAccountLinkedInstallersEditor(presets.linkedInstallers || []);
    renderAccountLinkedFromList("");
    // Only real installer / MCS prospect flows hide market CI links (not all Prospect Companies)
    const showInstallerFields =
      isInst ||
      presets.installerCertification === "non-certified" ||
      !!presets.mcsInstallerId;
    toggleInstallerAccountFields(showInstallerFields);
    renderInstallerAccountProfilePanel(null);
    renderAccountPacingPanel(null);
    if (form.accountMasterId && presets.accountMasterId) {
      form.accountMasterId.value = presets.accountMasterId;
    }
    renderAccountCdpPanel(null, presets);
  }
}

function openAccountModal(id = null, presets = {}) {
  // Prefer market Company tab when already on a market category view
  if (state.view === "market" && !presets.forceModal && !presets.forceWorkspace) {
    openMarketAccountTab(id, presets);
    return;
  }
  if (presets.forceModal) {
    restoreFormToHome("account");
    populateAccountForm(id, presets);
    openModal("account-modal");
    return;
  }
  populateAccountForm(id, presets);
  const a = id ? accountById(id) : null;
  const title = a
    ? a.name
    : presets.companyType === "Prospect Company"
      ? "New Prospect Company"
      : presets.companyType === "Certified Installer"
        ? "New certified installer"
        : "New company";
  openInPageWorkspace("account", {
    title,
    subtitle: presets.fromMeeting
      ? "Save the prospect, then you’ll return to log the meeting"
      : WORKSPACE_FORMS.account.subtitle,
  });
}

function saveAccountFromForm(form) {
  const id = form.id.value || uid();
  const existing = accountById(id);
  const products = [...form.querySelectorAll('input[name="products"]:checked')].map((cb) => cb.value);
  if (!products.length) {
    toast("Select at least one focus product");
    return false;
  }
  if (!form.owner?.value?.trim()) {
    toast("Select an account manager");
    return false;
  }

  let companyType = form.companyType?.value || "Company";
  let segment = form.segment.value;
  let tier = form.tier.value;
  if (companyType === "Prospect Company" && !tier) tier = "Prospect";
  if (companyType === "Certified Installer") {
    segment = "Certified Installer";
    if (!tier || tier === "Growth") tier = "Certified";
  }

  const accountMasterId =
    form.accountMasterId?.value?.trim() ||
    existing?.accountMasterId ||
    existing?.installerCode ||
    "";
  const dateParts = readDateAddedFromForm(form);
  let dateAdded = existing?.dateAdded || "";
  let yearAdded = existing?.yearAdded || "";
  let quarterAdded = existing?.quarterAdded || "";
  let weekAdded = existing?.weekAdded || "";
  if (dateParts.filled) {
    dateAdded = dateParts.dateAdded;
    yearAdded = dateParts.yearAdded;
    quarterAdded = dateParts.quarterAdded;
    weekAdded = dateParts.weekAdded;
  }

  const premiumRaw = form.premiumInstaller?.value?.trim() || "";
  if (
    companyType === "Certified Installer" &&
    (inst()?.isPremiumFlag?.(premiumRaw) || premiumRaw === "Yes" || tier === "Premium")
  ) {
    tier = "Premium";
  }
  if (companyType === "Certified Installer" && premiumRaw === "No" && tier === "Premium") {
    tier = "Certified";
  }

  const productMonthlyUnits = readProductMonthlyUnitsFromForm(form, products);
  const owner = form.owner.value.trim();
  const contacts = readContactsFromForm();
  const primaryContact = contacts.find((c) => c.primary) || contacts[0] || null;
  const boltSubmissions = readBoltSubmissionsFromForm();
  const opportunities = readOpportunitiesFromForm();
  // Outbound CI links are edited on market/company accounts only (section may be hidden for installers)
  const linkedInstallersSection = document.getElementById("account-linked-installers-section");
  const linkedInstallers =
    linkedInstallersSection && !linkedInstallersSection.hidden
      ? readLinkedInstallersFromForm()
      : normalizeLinkedInstallers(existing?.linkedInstallers);
  syncLegacyContactHiddenFields();

  const record = {
    id,
    name: form.name.value.trim(),
    companyType,
    segment,
    tier,
    contacts,
    contact: primaryContact?.name || form.contact?.value?.trim() || "",
    email: primaryContact?.email || form.email?.value?.trim() || "",
    phone:
      form.phone?.value?.trim() ||
      primaryContact?.phone ||
      existing?.phone ||
      "",
    website: form.website?.value?.trim() || existing?.website || "",
    opportunities,
    boltSubmissions,
    linkedInstallers,
    owner,
    accountManager: owner,
    region: form.region.value.trim(),
    accountMasterId,
    installerCode: accountMasterId,
    certificationStatus:
      form.certificationStatus?.value?.trim() ||
      existing?.certificationStatus ||
      (companyType === "Certified Installer" ? "Certified" : ""),
    registeredPostcode: form.registeredPostcode?.value?.trim() || existing?.registeredPostcode || "",
    postcode: form.registeredPostcode?.value?.trim() || existing?.postcode || "",
    premiumInstaller: premiumRaw || existing?.premiumInstaller || "",
    dateAdded,
    yearAdded,
    quarterAdded,
    weekAdded,
    trainingNotes:
      form.trainingNotes?.value?.trim() ||
      existing?.trainingNotes ||
      existing?.trainingDateLucifer ||
      "",
    trainingDateLucifer:
      form.trainingNotes?.value?.trim() ||
      existing?.trainingDateLucifer ||
      existing?.trainingNotes ||
      "",
    coverage: form.coverage?.value?.trim() || existing?.coverage || "",
    coverageScope: form.coverageScope?.value?.trim() || existing?.coverageScope || "",
    financeOffer: form.financeOffer?.value?.trim() || existing?.financeOffer || "",
    financePartner: form.financePartner?.value?.trim() || existing?.financePartner || "",
    volume2023: (() => {
      const raw = form.volume2023?.value?.trim();
      if (raw === "" || raw == null) return existing?.volume2023 ?? "";
      const n = Number(raw);
      return Number.isFinite(n) ? n : existing?.volume2023 ?? "";
    })(),
    volume2024: (() => {
      const raw = form.volume2024?.value?.trim();
      if (raw === "" || raw == null) return existing?.volume2024 ?? "";
      const n = Number(raw);
      return Number.isFinite(n) ? n : existing?.volume2024 ?? "";
    })(),
    volume2025: (() => {
      const raw = form.volume2025?.value?.trim();
      if (raw === "" || raw == null) return existing?.volume2025 ?? "";
      const n = Number(raw);
      return Number.isFinite(n) ? n : existing?.volume2025 ?? "";
    })(),
    volume: (() => {
      const raw25 = form.volume2025?.value?.trim();
      const raw24 = form.volume2024?.value?.trim();
      const raw23 = form.volume2023?.value?.trim();
      if (raw25 !== "" && raw25 != null && Number.isFinite(Number(raw25))) return Number(raw25);
      if (raw24 !== "" && raw24 != null && Number.isFinite(Number(raw24))) return Number(raw24);
      if (raw23 !== "" && raw23 != null && Number.isFinite(Number(raw23))) return Number(raw23);
      return existing?.volume ?? "";
    })(),
    volumeUnit: "installs/year",
    masterListSource: existing?.masterListSource || "",
    installerCertification:
      companyType === "Certified Installer"
        ? "certified"
        : existing?.installerCertification ||
          (companyType === "Prospect Company" &&
          (existing?.mcsInstallerId || existing?.installerCertification === "non-certified")
            ? "non-certified"
            : existing?.installerCertification || ""),
    mcsInstallerId: existing?.mcsInstallerId || "",
    mcsCertNumber: existing?.mcsCertNumber || "",
    matchType: existing?.matchType || "",
    matchProbability: existing?.matchProbability ?? "",
    localEdited:
      companyType === "Prospect Company" &&
      (existing?.installerCertification === "non-certified" ||
        existing?.mcsInstallerId ||
        form.companyType?.value === "Prospect Company")
        ? true
        : existing?.localEdited || false,
    routeId: form.routeId?.value || "",
    products,
    productMonthlyUnits,
    marketCategories: readMarketCategoriesFromForm(form),
    notes: form.notes.value.trim(),
    sourceKey: existing?.sourceKey || "",
    createdAt: existing?.createdAt || todayISO(),
  };

  if (
    companyType === "Prospect Company" &&
    (record.installerCertification === "non-certified" || existing?.mcsInstallerId)
  ) {
    record.installerCertification = "non-certified";
    record.localEdited = true;
  }

  if (existing) Object.assign(existing, record);
  else state.data.accounts.push(record);

  // Assign / refresh Grid form submissions on the portal for this company
  syncAccountBoltRowsToGrid(id, record.name, companyType, boltSubmissions);
  const saved = accountById(id);
  if (saved) saved.boltSubmissions = boltSubmissions;

  if (companyType === "Certified Installer" && inst()?.seedKnownKeysFromAccounts) {
    inst().seedKnownKeysFromAccounts(state.data.accounts);
  }

  saveData();
  toast(
    existing
      ? companyType === "Certified Installer"
        ? "Installer updated"
        : "Company updated"
      : companyType === "Prospect Company"
        ? "Prospect Company created"
        : companyType === "Certified Installer"
          ? "Certified installer created"
          : "Company created"
  );

  // Keep market company tab on the saved account
  if (isAccountFormInPage() || state.marketAccountId != null) {
    state.marketAccountId = id;
    state.marketAccountPresets = null;
  }

  // Resume meeting log after creating company from the meeting flow
  if (!existing && state.resumeMeetingAfterAccount) {
    const draft = state.resumeMeetingAfterAccount;
    state.resumeMeetingAfterAccount = null;
    closeMarketAccountWorkspace({ restoreOnly: true });
    restoreFormToHome("account");
    closeModal("account-modal");
    openMeetingModal({
      ...draft,
      accountId: id,
      lockAccount: true,
    });
    toast("Prospect Company linked — finish logging the meeting");
    return "resumed-meeting";
  }

  // Enable Log meeting once the company exists in the portal
  setAccountLogMeetingButtonsVisible(true);
  return true;
}

function finishAccountFormClose() {
  if (state.marketAccountId != null && !isFormInWorkspace("account")) {
    closeMarketAccountWorkspace();
    render();
    return;
  }
  if (state.workspace?.kind === "account" || isFormInWorkspace("account")) {
    closeWorkspace();
    return;
  }
  closeModal("account-modal");
}

function deleteAccount(id) {
  const linked = state.data.projects.filter((p) => p.accountId === id);
  if (linked.length) {
    toast("Reassign or delete linked projects first");
    return;
  }
  const linkedMeetings = (state.data.meetings || []).filter((m) => m.accountId === id);
  if (linkedMeetings.length) {
    toast("This company has meeting logs — remove or reassign them first");
    return;
  }
  const linkedTasks = (state.data.tasks || []).filter((t) => t.accountId === id);
  if (linkedTasks.length) {
    toast("This account has tasks — complete or delete them first");
    return;
  }
  if (!confirm("Delete this account?")) return;
  const doomed = accountById(id);
  if (doomed && isMcsInstallerProspect(doomed)) hideMcsProspectId(id);
  state.data.accounts = state.data.accounts.filter((a) => a.id !== id);
  saveData();
  toast("Account deleted");
  finishAccountFormClose();
}

/* ---------- Account tasks ---------- */

function fillTaskAccountSelect(selectEl, selectedId) {
  if (!selectEl) return;
  selectEl.innerHTML = buildGroupedCompanyOptionsHtml(selectedId, "", {
    limitUnfiltered: 800,
    limitFiltered: 800,
  });
  if (selectedId) selectEl.value = selectedId;
}

function openTaskModal(id = null, presets = {}) {
  ensureTasksArray(state.data);
  state.editingTaskId = id;
  const form = document.getElementById("task-form");
  if (!form) return;
  const title = document.getElementById("task-modal-title");
  const delBtn = document.getElementById("delete-task-btn");
  form.reset();
  form.id.value = "";

  const t = id ? state.data.tasks.find((x) => x.id === id) : null;
  fillTaskAccountSelect(
    document.getElementById("task-account-select"),
    t?.accountId || presets.accountId || ""
  );

  if (t) {
    title.textContent = "Edit task";
    delBtn.hidden = false;
    form.id.value = t.id;
    form.title.value = t.title;
    form.dueDate.value = t.dueDate || "";
    form.status.value = t.status || "Open";
    form.owner.value = t.owner || "";
    form.priority.value = t.priority || "P2";
    form.notes.value = t.notes || "";
  } else {
    title.textContent = "Assign task";
    delBtn.hidden = true;
    form.status.value = "Open";
    form.priority.value = "P2";
    form.dueDate.value = todayISO();
    const acct = presets.accountId ? accountById(presets.accountId) : null;
    if (acct?.owner) form.owner.value = acct.owner;
  }

  openInPageWorkspace("task", {
    title: t ? "Edit task" : "Assign task",
    subtitle: "Task on a company, prospect, or installer account",
  });
}

function saveTaskFromForm(form) {
  ensureTasksArray(state.data);
  const id = form.id.value || uid();
  const existing = state.data.tasks.find((t) => t.id === id);
  const accountId = form.accountId.value;
  if (!accountId) {
    toast("Select a company account");
    return false;
  }
  const record = {
    id,
    accountId,
    title: form.title.value.trim(),
    dueDate: form.dueDate.value,
    status: form.status.value,
    owner: form.owner.value.trim(),
    priority: form.priority.value || "P2",
    notes: form.notes.value.trim(),
    createdAt: existing?.createdAt || todayISO(),
    updatedAt: todayISO(),
  };
  if (!record.title) {
    toast("Add a task title");
    return false;
  }
  if (existing) Object.assign(existing, record);
  else state.data.tasks.push(record);
  saveData();
  toast(existing ? "Task updated" : "Task assigned");
  return true;
}

function deleteTask(id) {
  if (!confirm("Delete this task?")) return;
  ensureTasksArray(state.data);
  state.data.tasks = state.data.tasks.filter((t) => t.id !== id);
  saveData();
  closeWorkspaceOrModal("task");
  toast("Task deleted");
  if (state.view !== "workspace") render();
}

/* ---------- Certified installer sync ---------- */

function openInstallerSyncModal() {
  const link = document.getElementById("installer-master-list-link");
  const url = inst()?.getMasterListUrl?.() || "#";
  if (link) {
    link.href = url;
  }
  const insightsLink = document.getElementById("installer-insights-link");
  const insightsUrl = inst()?.getInsightsAllsitesUrl?.() || "https://tesla-insights.tesla.com/allsites";
  if (insightsLink) insightsLink.href = insightsUrl;

  const sync = inst()?.loadInstallerSync?.() || {};
  const status = document.getElementById("installer-sync-status");
  if (status) {
    const due = inst()?.isWeeklyCheckDue?.(sync);
    status.innerHTML = `
      ${due ? "<strong>Weekly check due.</strong> " : ""}
      Last check: <strong>${sync.lastCheckAt ? escapeHtml(formatDate(String(sync.lastCheckAt).slice(0, 10))) : "never"}</strong>
      ${sync.lastCheckNote ? " · " + escapeHtml(sync.lastCheckNote) : ""}.
      ${ (sync.newThisWeek || []).length ? ` <strong>${sync.newThisWeek.length}</strong> new installer(s) in the current window.` : "" }
    `;
  }
  refreshInstallerInsightsStatus();
  openModal("installer-sync-modal");
}

function refreshInstallerInsightsStatus() {
  const el = document.getElementById("installer-insights-status");
  if (!el) return;
  const meta = inst()?.insightsBundleMeta?.() || { hasData: false, count: 0 };
  if (!meta.hasData) {
    el.innerHTML = `
      <strong>No Insights site data loaded.</strong>
      Export UK sites from Tesla Insights allsites, then import below
      (or run <code>scripts/import-ci-insights-allsites.py</code> and reload).
      Metrics match Certified Installers by Account Master ID (AX / Tesla ID).
    `;
    return;
  }
  el.innerHTML = `
    Insights UK aggregates: <strong>${meta.count}</strong> installer(s)
    ${meta.siteRowCount ? ` · <strong>${meta.siteRowCount}</strong> site rows` : ""}
    ${
      meta.updatedAt
        ? ` · updated <strong>${escapeHtml(formatDate(String(meta.updatedAt).slice(0, 10)))}</strong>`
        : ""
    }.
    Matched on master ID — shown on cards, profile, and details table.
  `;
}

async function importInstallerInsightsFile(file) {
  if (!file || !inst()?.parseInsightsPayload) {
    toast("Installer Insights module not loaded");
    return;
  }
  try {
    const text = await file.text();
    const payload = inst().parseInsightsPayload(text, file.name);
    const count = Object.keys(payload.byMasterId || {}).length;
    if (!count) {
      toast(
        "No installer site metrics found — need Account Master ID / AX ID column and UK site rows (or a GPP_CI_INSIGHTS JSON bundle)"
      );
      return;
    }
    inst().setCiInsightsBundle(payload, { persist: true });
    refreshInstallerInsightsStatus();
    toast(
      `Insights import: ${count} installer(s)${
        payload.siteRowCount ? ` from ${payload.siteRowCount} site rows` : ""
      }`
    );
    if (state.view === "installers") renderInstallers();
    else render();
  } catch (err) {
    console.error(err);
    toast("Could not parse Insights sites file");
  }
}

async function importInstallerFile(file) {
  if (!file || !inst()) {
    toast("Installer module not loaded");
    return;
  }
  try {
    const text = await file.text();
    const rows = inst().parseInstallerPayload(text, file.name);
    if (!rows.length) {
      toast("No installer rows found — check column headers (Company Name, etc.)");
      return;
    }
    const result = inst().mergeInstallerRows(rows, state.data, {
      recordAsNew: true,
      source: file.name,
    });
    saveData();
    try {
      localStorage.setItem(CI_MASTER_LOADED_KEY, new Date().toISOString());
    } catch {
      /* ignore */
    }
    closeModal("installer-sync-modal");
    toast(
      `Import complete: ${result.added.length} new, ${result.updated} updated (${rows.length} rows)`
    );
    setView("installers");
  } catch (err) {
    console.error(err);
    toast("Could not parse installer file");
  }
}

/**
 * Patch volume2024 / volume2025 onto existing CI accounts by Tesla / AX ID
 * without a full master-list re-seed (keeps local CRM edits).
 */
function applyInstallerVolumesFromMaster() {
  const payload = window.GPP_CI_MASTER;
  if (!payload || !inst()?.parseVolumeValue) return { updated: 0 };
  const list = Array.isArray(payload) ? payload : payload.installers || [];
  if (!list.length) return { updated: 0 };

  const byId = new Map();
  for (const row of list) {
    const id = String(row.accountMasterId || row.installerCode || "")
      .trim()
      .toLowerCase();
    if (!id) continue;
    byId.set(id, {
      volume2023: inst().parseVolumeValue(row.volume2023),
      volume2024: inst().parseVolumeValue(row.volume2024),
      volume2025: inst().parseVolumeValue(row.volume2025),
    });
  }

  let updated = 0;
  for (const a of state.data.accounts || []) {
    if (!isCertifiedInstaller(a)) continue;
    const id = String(a.accountMasterId || a.installerCode || "")
      .trim()
      .toLowerCase();
    if (!id || !byId.has(id)) continue;
    const src = byId.get(id);
    let changed = false;
    for (const key of ["volume2023", "volume2024", "volume2025"]) {
      if (src[key] !== "" && a[key] !== src[key]) {
        a[key] = src[key];
        changed = true;
      }
    }
    if (!changed) continue;
    if (src.volume2025 !== "") {
      a.volume = src.volume2025;
      a.volumeUnit = "installs/year";
    } else if (src.volume2024 !== "") {
      a.volume = src.volume2024;
      a.volumeUnit = "installs/year";
    } else if (src.volume2023 !== "") {
      a.volume = src.volume2023;
      a.volumeUnit = "installs/year";
    }
    updated++;
  }
  if (updated) saveData();
  return { updated };
}

/**
 * Load Full CI List Master export (data/uk-certified-installers.json) into accounts.
 * First load seeds all accounts without marking them as "new this week".
 */
async function loadCertifiedInstallersFromMasterFile(opts = {}) {
  const { force = false, quiet = false } = opts;
  if (!inst()) return { status: "error", message: "Installer module missing" };

  const existingCi = certifiedInstallers().length;
  let alreadyLoaded = false;
  try {
    alreadyLoaded = !!localStorage.getItem(CI_MASTER_LOADED_KEY);
  } catch {
    /* ignore */
  }
  if (!force && alreadyLoaded && existingCi > 100) {
    const vol = applyInstallerVolumesFromMaster();
    return {
      status: "ok",
      message: "Master list already loaded",
      volumeUpdated: vol.updated,
    };
  }

  function rowsFromMasterPayload(payload, sourceLabel) {
    if (!payload) return [];
    if (Array.isArray(payload)) return inst().parseInstallerPayload(JSON.stringify(payload), sourceLabel);
    return inst().parseInstallerPayload(JSON.stringify(payload), sourceLabel);
  }

  let rows = [];
  let source = "uk-certified-installers";

  // Prefer embedded bundle (works on file://)
  if (window.GPP_CI_MASTER) {
    rows = rowsFromMasterPayload(window.GPP_CI_MASTER, "uk-certified-installers-data.js");
    source = "uk-certified-installers-data.js";
  }

  if (!rows.length) {
    const url = inst().getInstallerDataUrl() || "./data/uk-certified-installers.json";
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      rows = inst().parseInstallerPayload(text, url);
      source = url;
    } catch (err) {
      console.warn("loadCertifiedInstallersFromMasterFile fetch failed", err);
      if (!quiet) {
        toast(
          "Could not auto-load master list. Open Certified Installers → Import CSV/JSON, or ensure data/uk-certified-installers-data.js is present."
        );
      }
      return { status: "error", message: String(err?.message || err) };
    }
  }

  // Certified Installers view is Solar PV and/or Battery MCS only.
  rows = rows.filter((row) => isSolarPvOrBatteryMcsInstaller(row));

  if (!rows.length) {
    if (!quiet) toast("Master list is empty");
    return { status: "error", message: "Empty installer file" };
  }

  const firstSeed = existingCi < 50;
  // addOnly on routine load: skip names already in the portal. Force reload refreshes fields.
  const result = inst().mergeInstallerRows(rows, state.data, {
    recordAsNew: !firstSeed,
    addOnly: !firstSeed && !force,
    source,
  });
  saveData();
  try {
    localStorage.setItem(CI_MASTER_LOADED_KEY, new Date().toISOString());
  } catch {
    /* ignore */
  }
  if (!quiet) {
    toast(
      firstSeed
        ? `Loaded ${result.added.length + result.updated} certified installers from master list`
        : force
          ? `Master list sync: ${result.added.length} new, ${result.updated} refreshed`
          : `Master list sync: ${result.added.length} new certified (existing ignored)`
    );
  }
  return { status: "synced", ...result };
}

/**
 * Load MCS non-exact matches as Prospect / non-certified installers.
 * Existing names and IDs are skipped (add-only).
 */
async function loadMcsProspectsFromBundle(opts = {}) {
  const { force = false, quiet = false } = opts;
  if (!inst()?.mergeMcsProspectRows && !window.GPP_MCS_PROSPECTS) {
    return { status: "error", message: "MCS prospects bundle missing" };
  }

  let already = false;
  try {
    already = !!localStorage.getItem(MCS_PROSPECTS_LOADED_KEY);
  } catch {
    /* ignore */
  }
  const existingP = nonCertifiedInstallerCount();
  if (!force && already && existingP > 100) {
    return { status: "ok", message: "MCS prospects already loaded" };
  }

  const payload = window.GPP_MCS_PROSPECTS;
  let rows = Array.isArray(payload?.prospects)
    ? payload.prospects
    : Array.isArray(payload?.installers)
      ? payload.installers
      : [];

  if (!rows.length) {
    try {
      const res = await fetch("./data/mcs-installer-prospects.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        rows = data.prospects || data.installers || [];
      }
    } catch (err) {
      if (!quiet) console.warn("loadMcsProspectsFromBundle fetch failed", err);
    }
  }

  if (!rows.length) {
    if (!quiet) toast("MCS prospects file is empty or missing");
    return { status: "error", message: "Empty MCS prospects" };
  }

  // Prefer full hydrate from bundle (memory) so localStorage stays small
  hydrateMcsProspectsIntoData(state.data);
  try {
    localStorage.setItem(MCS_PROSPECTS_LOADED_KEY, new Date().toISOString());
  } catch {
    /* ignore */
  }
  const count = nonCertifiedInstallerCount();
  if (!quiet) toast(`Non-certified MCS prospects ready: ${count.toLocaleString()}`);
  return { status: "synced", count };
}

async function runInstallerWeeklyCheckNow(force = true, opts = {}) {
  const quiet = !!opts.quiet;
  if (!inst()) {
    if (!quiet) toast("Installer module not loaded");
    return;
  }
  const result = await inst().runWeeklyInstallerCheck(state.data, { force, quiet });
  if (result.status === "synced") {
    saveData();
    if (!quiet) toast(result.message || "Installer list synced");
    closeModal("installer-sync-modal");
    render();
    return;
  }
  if (result.status === "manual") {
    if (!quiet) {
      toast(result.message || "Import the master list export to finish the check");
      openInstallerSyncModal();
    } else {
      render();
    }
    return;
  }
  if (!quiet) toast(result.message || "Installer check complete");
  render();
}

/* ---------- Milestone CRUD ---------- */

function fillProjectSelect(selectEl, selectedId) {
  const opts = filteredProjects()
    .concat(
      state.data.projects.filter(
        (p) => p.id === selectedId && !filteredProjects().some((x) => x.id === p.id)
      )
    )
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(
      (p) =>
        `<option value="${p.id}" ${p.id === selectedId ? "selected" : ""}>${escapeHtml(p.name)} (${escapeHtml(p.product)})</option>`
    );
  selectEl.innerHTML = opts.join("") || `<option value="">No projects available</option>`;
}

function openMilestoneModal(id = null) {
  state.editingMilestoneId = id;
  const form = document.getElementById("milestone-form");
  const title = document.getElementById("milestone-modal-title");
  const delBtn = document.getElementById("delete-milestone-btn");
  form.reset();
  form.id.value = "";

  const m = id ? state.data.milestones.find((x) => x.id === id) : null;
  fillProjectSelect(document.getElementById("milestone-project-select"), m?.projectId);

  if (m) {
    title.textContent = "Edit milestone";
    delBtn.hidden = false;
    form.id.value = m.id;
    form.title.value = m.title;
    form.projectId.value = m.projectId;
    form.dueDate.value = m.dueDate;
    form.status.value = m.status;
    form.owner.value = m.owner || "";
    form.notes.value = m.notes || "";
  } else {
    title.textContent = "Add milestone";
    delBtn.hidden = true;
    form.status.value = "Upcoming";
    form.dueDate.value = todayISO();
  }

  openInPageWorkspace("milestone", {
    title: m ? "Edit milestone" : "Add milestone",
    subtitle: "Project commitment or checkpoint",
  });
}

function saveMilestoneFromForm(form) {
  const id = form.id.value || uid();
  const existing = state.data.milestones.find((m) => m.id === id);
  const record = {
    id,
    title: form.title.value.trim(),
    projectId: form.projectId.value,
    dueDate: form.dueDate.value,
    status: form.status.value,
    owner: form.owner.value.trim(),
    notes: form.notes.value.trim(),
  };
  if (!record.projectId) {
    toast("Select a project");
    return false;
  }
  if (existing) Object.assign(existing, record);
  else state.data.milestones.push(record);
  saveData();
  toast(existing ? "Milestone updated" : "Milestone added");
  return true;
}

function deleteMilestone(id) {
  if (!confirm("Delete this milestone?")) return;
  state.data.milestones = state.data.milestones.filter((m) => m.id !== id);
  saveData();
  closeWorkspaceOrModal("milestone");
  toast("Milestone deleted");
  if (state.view !== "workspace") render();
}

/* ---------- Import / Export ---------- */

function exportJson() {
  const payload = {
    ...state.data,
    updatedAt: todayISO(),
    updatedBy: "",
    notes:
      state.data.notes ||
      "Publish as data/team-portfolio.json on your internal host so colleagues can Sync team data.",
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `team-portfolio.json`;
  a.click();
  URL.revokeObjectURL(url);
  toast("Exported team-portfolio.json — upload to replace the shared file");
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      applyPortfolio(parsed, { fromTeam: false });
      toast("Import complete");
    } catch {
      toast("Could not import file");
    }
  };
  reader.readAsText(file);
}

/* ---------- Meeting log (Tesla Grid) ---------- */

function fillMeetingProjectSelect(selectEl, accountId, selectedId) {
  if (!selectEl) return;
  let list = state.data.projects.slice().sort((a, b) => a.name.localeCompare(b.name));
  if (accountId) list = list.filter((p) => p.accountId === accountId);
  const opts = list.map(
    (p) =>
      `<option value="${escapeHtml(p.id)}" ${p.id === selectedId ? "selected" : ""}>${escapeHtml(p.name)}</option>`
  );
  selectEl.innerHTML = `<option value="">— Optional —</option>${opts.join("")}`;
  if (selectedId) selectEl.value = selectedId;
}

function readSelectedMeetingTopics() {
  const boxes = [...document.querySelectorAll('#meeting-topics-grid input[name="meetingTopic"]:checked')];
  const topics = boxes.map((el) => el.value).filter(Boolean);
  const otherOn = topics.includes("Other");
  const topicsOther = otherOn
    ? (document.getElementById("meeting-topics-other")?.value || "").trim()
    : "";
  return { topics, topicsOther };
}

function formatMeetingTopicsLine(topics, topicsOther) {
  const list = Array.isArray(topics) ? topics.filter(Boolean) : [];
  if (!list.length) return "";
  return list
    .map((t) => (t === "Other" && topicsOther ? `Other (${topicsOther})` : t))
    .join("; ");
}

function setMeetingTopics(topics = [], topicsOther = "") {
  const want = new Set((topics || []).map(String));
  document.querySelectorAll('#meeting-topics-grid input[name="meetingTopic"]').forEach((el) => {
    el.checked = want.has(el.value);
  });
  const otherInput = document.getElementById("meeting-topics-other");
  if (otherInput) otherInput.value = topicsOther || "";
  syncMeetingTopicOtherVisibility();
}

function syncMeetingTopicOtherVisibility() {
  const otherCb = document.getElementById("meeting-topic-other");
  const field = document.getElementById("meeting-topic-other-field");
  if (!field) return;
  const on = !!otherCb?.checked;
  field.hidden = !on;
  if (on) {
    const input = document.getElementById("meeting-topics-other");
    if (input && document.activeElement !== input) {
      // keep focus where user is; only auto-focus when newly revealed via change handler
    }
  } else if (document.getElementById("meeting-topics-other")) {
    // leave text so unchecking/rechecking does not wipe draft unless reset
  }
}

function buildMeetingSummary(form) {
  const account = form.accountId.value ? accountById(form.accountId.value) : null;
  const project = form.projectId.value ? projectById(form.projectId.value) : null;
  const route = form.routeId.value ? routePathLabel(form.routeId.value) : "";
  const { topics, topicsOther } = readSelectedMeetingTopics();
  const topicsLine = formatMeetingTopicsLine(topics, topicsOther);
  const lines = [
    `Meeting: ${form.subject.value.trim() || "(no subject)"}`,
    `Date: ${form.meetingDate.value || "—"}`,
    `Type: ${form.meetingType.value || "—"}`,
  ];
  if (account) {
    lines.push(
      `Company account: ${account.name} (${account.companyType || "Company"})`,
      account.segment ? `Segment: ${account.segment}` : null
    );
  } else {
    lines.push("Company account: (not selected)");
  }
  if (project) lines.push(`Project: ${project.name}`);
  if (form.product.value) lines.push(`Product: ${form.product.value}`);
  if (route) lines.push(`Route to market: ${route}`);
  if (topicsLine) lines.push(`Topics covered: ${topicsLine}`);
  const companyContacts = readSelectedMeetingContactLabels(
    form.accountId?.value || state.meetingLockedAccountId || ""
  );
  const teslaAttendees = readSelectedTeslaAttendees();
  if (companyContacts.length) {
    lines.push(`Company contacts: ${companyContacts.join(", ")}`);
  }
  if (teslaAttendees.length) {
    lines.push(`Tesla attendees: ${teslaAttendees.join(", ")}`);
  }
  if (form.attendees.value.trim() && !companyContacts.length && !teslaAttendees.length) {
    lines.push(`Attendees: ${form.attendees.value.trim()}`);
  }
  if (form.notes.value.trim()) {
    lines.push("", "Notes / outcome:", form.notes.value.trim());
  }
  const next = readMeetingNextSteps();
  if (next.nextSteps) {
    lines.push("", "Next steps:", next.nextSteps);
  }
  if (next.allocateTodo && next.todoOwner) {
    const due = next.todoDueDate ? ` · due ${next.todoDueDate}` : "";
    const tTitle = next.todoTitle ? ` “${next.todoTitle}”` : "";
    lines.push(`To-do allocated to: ${next.todoOwner}${due}${tTitle}`);
  }
  lines.push(
    "",
    "Logged via Tesla Energy Growth & Partnerships Portal → Sales Activity Resi Powerwall Channel (Grid)."
  );
  return lines.filter((l) => l != null).join("\n");
}

function refreshMeetingSummary() {
  const form = document.getElementById("meeting-form");
  const summary = document.getElementById("meeting-summary");
  if (!form || !summary) return;
  summary.value = buildMeetingSummary(form);
}

function meetingById(id) {
  if (!id) return null;
  return (state.data.meetings || []).find((m) => m.id === id) || null;
}

function meetingsForAccount(accountId) {
  if (!accountId) return [];
  return (state.data.meetings || [])
    .filter((m) => m.accountId === accountId)
    .slice()
    .sort((a, b) =>
      String(b.meetingDate || b.updatedAt || b.createdAt || "").localeCompare(
        String(a.meetingDate || a.updatedAt || a.createdAt || "")
      )
    );
}

function allLoggedMeetingsSorted() {
  return (state.data.meetings || [])
    .slice()
    .sort((a, b) =>
      String(b.meetingDate || b.updatedAt || b.createdAt || "").localeCompare(
        String(a.meetingDate || a.updatedAt || a.createdAt || "")
      )
    );
}

function meetingSummaryText(m) {
  if (!m) return "";
  if (m.summary && String(m.summary).trim()) return String(m.summary).trim();
  const bits = [
    m.subject ? `Meeting: ${m.subject}` : null,
    m.meetingDate ? `Date: ${m.meetingDate}` : null,
    m.meetingType ? `Type: ${m.meetingType}` : null,
    m.companyName ? `Company: ${m.companyName}` : null,
    m.product ? `Product: ${m.product}` : null,
    Array.isArray(m.topics) && m.topics.length
      ? `Topics: ${formatMeetingTopicsLine(m.topics, m.topicsOther)}`
      : null,
    m.attendees ? `Attendees: ${m.attendees}` : null,
    m.notes ? `Notes:\n${m.notes}` : null,
    m.nextSteps ? `Next steps:\n${m.nextSteps}` : null,
  ].filter(Boolean);
  return bits.join("\n");
}

function meetingGridStatusLabel(m) {
  if (m?.gridSubmitted) return { text: "Opened on Grid", cls: "is-grid" };
  return { text: "Saved on portal", cls: "is-saved" };
}

function accountMeetingRowHtml(m) {
  const id = escapeHtml(m.id);
  const status = meetingGridStatusLabel(m);
  const topics =
    Array.isArray(m.topics) && m.topics.length
      ? formatMeetingTopicsLine(m.topics, m.topicsOther)
      : "";
  const meta = [
    formatDate(m.meetingDate || m.createdAt),
    m.meetingType,
    m.product,
    topics ? topics.slice(0, 80) + (topics.length > 80 ? "…" : "") : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return `<div class="account-meeting-row" data-meeting-id="${id}">
    <div class="account-meeting-main">
      <div class="account-meeting-title">${escapeHtml(m.subject || "(no subject)")}</div>
      <p class="account-meeting-meta">${escapeHtml(meta)}
        <span class="meeting-status-pill ${status.cls}">${escapeHtml(status.text)}</span>
      </p>
    </div>
    <div class="account-meeting-actions">
      <button type="button" class="btn sm ghost" data-edit-meeting="${id}">Edit</button>
      <button type="button" class="btn sm secondary" data-copy-meeting="${id}">Copy</button>
      <button type="button" class="btn sm primary" data-grid-meeting="${id}">Open Grid</button>
      <button type="button" class="btn sm ghost danger-text" data-delete-meeting="${id}">Delete</button>
    </div>
  </div>`;
}

function renderAccountMeetingsList(accountId) {
  const el = document.getElementById("account-meetings-list");
  if (!el) return;
  const list = meetingsForAccount(accountId);
  el.innerHTML = list.length
    ? list.map(accountMeetingRowHtml).join("")
    : `<p class="muted small meetings-empty">No meetings logged on this company yet. Use <strong>+ Log meeting</strong> or the footer <strong>Log meeting</strong> button.</p>`;
}

/**
 * Structured meeting → Grid Sales Activity field map.
 * Used for clipboard, URL hash, and the on-Grid fill script.
 */
function buildMeetingGridPrefill(m) {
  if (!m) return null;
  const company =
    m.companyName || accountById(m.accountId)?.name || "";
  const topics = formatMeetingTopicsLine(m.topics, m.topicsOther);
  const companyContacts = Array.isArray(m.companyContacts)
    ? m.companyContacts.filter(Boolean).join(", ")
    : "";
  const teslaAttendees = Array.isArray(m.teslaAttendees)
    ? m.teslaAttendees.filter(Boolean).join(", ")
    : "";
  const attendeesParts = [
    companyContacts ? `Company: ${companyContacts}` : "",
    teslaAttendees ? `Tesla: ${teslaAttendees}` : "",
    m.attendees || "",
  ].filter(Boolean);
  const notesParts = [
    m.notes || "",
    topics ? `Topics covered: ${topics}` : "",
    m.nextSteps ? `Next steps: ${m.nextSteps}` : "",
    m.allocateTodo && m.todoOwner
      ? `To-do: ${m.todoOwner}${m.todoDueDate ? ` (due ${m.todoDueDate})` : ""}${
          m.todoTitle ? ` — ${m.todoTitle}` : ""
        }`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  const summary = meetingSummaryText(m);
  const subject =
    m.subject ||
    (company ? `Meeting · ${company}` : "Channel / partner meeting");
  return {
    v: 1,
    source: "gpp-portal",
    form: "SalesActivityResiPowerwallChannel",
    formid: "a4926d5a-87cf-40a7-812c-c671eae07837",
    subject: String(subject).slice(0, 255),
    date: m.meetingDate || "",
    meetingType: m.meetingType || "",
    company: company,
    companyType: m.companyType || "",
    product: m.product || "",
    project: m.projectId ? projectById(m.projectId)?.name || "" : "",
    route: m.routeId ? routePathLabel(m.routeId) : "",
    topics: topics,
    attendees: attendeesParts.join(" · "),
    companyContacts,
    teslaAttendees,
    notes: notesParts,
    nextSteps: m.nextSteps || "",
    summary,
  };
}

function utf8ToBase64Url(str) {
  const bytes = new TextEncoder().encode(String(str || ""));
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function compactGridPrefillForUrl(prefill) {
  if (!prefill) return null;
  const maxNotes = 1200;
  const notes = String(prefill.notes || prefill.summary || "");
  return {
    v: 1,
    subject: prefill.subject || "",
    date: prefill.date || "",
    meetingType: prefill.meetingType || "",
    company: prefill.company || "",
    product: prefill.product || "",
    topics: prefill.topics || "",
    attendees: prefill.attendees || "",
    notes: notes.length > maxNotes ? notes.slice(0, maxNotes - 1) + "…" : notes,
    nextSteps: String(prefill.nextSteps || "").slice(0, 400),
  };
}

function meetingGridFormUrlWithPrefill(baseUrl, prefill) {
  const base = String(baseUrl || getMeetingLogFormUrl()).split("#")[0];
  const compact = compactGridPrefillForUrl(prefill);
  if (!compact) return base;
  try {
    const encoded = utf8ToBase64Url(JSON.stringify(compact));
    // Keep under typical URL length; if huge, skip hash (clipboard still works)
    if (encoded.length > 3500) return base;
    return `${base}#gpp-fill=${encoded}`;
  } catch {
    return base;
  }
}

/**
 * Engine that runs on grid.tesla.com to populate Sales Activity fields.
 * Matches by label / name / id / placeholder — Grid DOM varies by framework.
 */
function gridFormFillEngineSource() {
  // Keep as one expression string for bookmarklet / console paste
  return `function gppFillGrid(D){if(!D||typeof D!=="object"){alert("GPP: no meeting data");return 0;}
function norm(s){return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();}
function setVal(el,v){if(!el||v==null||v==="")return false;v=String(v);try{el.focus();}catch(e){}
var proto=el.tagName==="TEXTAREA"?window.HTMLTextAreaElement&&HTMLTextAreaElement.prototype:window.HTMLInputElement&&HTMLInputElement.prototype;
var desc=proto&&Object.getOwnPropertyDescriptor(proto,"value");
if(desc&&desc.set)desc.set.call(el,v);else el.value=v;
if(el.isContentEditable)el.textContent=v;
["input","change","blur","keyup"].forEach(function(t){el.dispatchEvent(new Event(t,{bubbles:true}));});
try{el.dispatchEvent(new InputEvent("input",{bubbles:true,data:v}));}catch(e){}
return true;}
function labelText(el){var t="";if(el.id){var l=document.querySelector('label[for="'+el.id.replace(/"/g,'\\\\"')+'"]');if(l)t+=" "+l.textContent;}
var p=el.closest("label,.slds-form-element,.form-group,.field,lightning-input,lightning-textarea,lightning-combobox,[class*='form']");
if(p)t+=" "+(p.innerText||p.textContent||"");
t+=" "+(el.getAttribute("aria-label")||"")+" "+(el.name||"")+" "+(el.id||"")+" "+(el.placeholder||"")+" "+(el.getAttribute("data-field")||"");
return norm(t);}
function score(lab,keys){var s=0;keys.forEach(function(k){k=norm(k);if(!k)return;if(lab===k)s+=8;else if(lab.indexOf(k)>=0)s+=4;else if(k.split(" ").every(function(w){return w&&lab.indexOf(w)>=0;}))s+=2;});return s;}
function candidates(){return Array.prototype.slice.call(document.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable=true],lightning-input,lightning-textarea,lightning-combobox"));}
function resolveEl(node){if(!node)return null;if(node.shadowRoot){var inner=node.shadowRoot.querySelector("input,textarea,select");if(inner)return inner;}return node;}
function fill(keys,value){if(value==null||value==="")return false;var best=null,bestS=-1;
candidates().forEach(function(raw){var el=resolveEl(raw);if(!el||el.disabled||el.readOnly)return;var sc=score(labelText(raw)+" "+labelText(el),keys);if(sc>bestS){bestS=sc;best=el;}});
return bestS>=2&&setVal(best,value);}
var n=0;
if(fill(["subject","activity subject","activity name","meeting subject","title","name of activity"],D.subject))n++;
if(fill(["activity date","meeting date","date of activity","date","start date"],D.date))n++;
if(fill(["activity type","meeting type","type of meeting","type"],D.meetingType))n++;
if(fill(["account name","company name","partner name","customer name","account","company","partner"],D.company))n++;
if(fill(["product","product line","product interest","offering"],D.product))n++;
if(fill(["attendees","participants","who attended","contacts","people"],D.attendees))n++;
if(fill(["topics","topics covered","agenda","discussion topics"],D.topics))n++;
if(fill(["next steps","follow up","follow-up","action items","actions"],D.nextSteps))n++;
var body=D.notes||D.summary||"";
if(fill(["description","notes","outcome","details","comments","activity notes","meeting notes","summary","what was discussed"],body))n++;
else if(body){var tas=candidates().filter(function(el){return (resolveEl(el)||el).tagName==="TEXTAREA";});if(tas[0]&&setVal(resolveEl(tas[0])||tas[0],body))n++;}
if(!n){alert("GPP: opened on Grid but no matching fields found yet. Paste the summary manually, or wait for the form to finish loading and run Fill again.");}
else{try{console.log("GPP filled "+n+" field(s)");}catch(e){}alert("GPP: filled "+n+" field(s). Review on Grid, then submit there.");}
return n;}`;
}

function buildGridFormFillScript(prefill) {
  // Embed meeting payload so fill works even if clipboard/hash is unavailable
  const dataJson = JSON.stringify(prefill || {}).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
  return `(function(){${gridFormFillEngineSource()}
function gppLoadD(D){
  function fromHash(){try{var h=(location.hash||"").match(/gpp-fill=([^&]+)/);if(!h)return null;var b=h[1].replace(/-/g,"+").replace(/_/g,"/");while(b.length%4)b+="=";return JSON.parse(decodeURIComponent(escape(atob(b))));}catch(e){return null;}}
  function fromClipText(t){try{var s=String(t||"");var i=s.indexOf("GPP_GRID_FILL:");if(i<0)return null;var rest=s.slice(i+14);var end=rest.indexOf("\\n\\n---");if(end>=0)rest=rest.slice(0,end);return JSON.parse(rest.trim());}catch(e){return null;}}
  if(D&&(D.subject||D.notes||D.summary||D.company)){gppFillGrid(D);return;}
  var H=fromHash();if(H){gppFillGrid(H);return;}
  if(navigator.clipboard&&navigator.clipboard.readText){
    navigator.clipboard.readText().then(function(t){var C=fromClipText(t);gppFillGrid(C||D||{});}).catch(function(){gppFillGrid(D||{});});
    return;
  }
  gppFillGrid(D||{});
}
gppLoadD(${dataJson});})();`;
}

function buildGridFormFillBookmarklet(prefill) {
  // javascript: URLs must be URI-encoded; spaces left readable where safe
  return `javascript:${encodeURIComponent(buildGridFormFillScript(prefill))}`;
}

function buildGridFormFillClipboardPayload(prefill) {
  const summary = prefill?.summary || "";
  const json = JSON.stringify(prefill || {});
  return `GPP_GRID_FILL:${json}\n\n--- Meeting summary (manual paste if needed) ---\n${summary}`;
}

function renderGridPrefillMap(prefill) {
  const el = document.getElementById("grid-prefill-map");
  if (!el) return;
  if (!prefill) {
    el.innerHTML = "";
    return;
  }
  const rows = [
    ["Subject", prefill.subject],
    ["Date", prefill.date],
    ["Type", prefill.meetingType],
    ["Company", prefill.company],
    ["Product", prefill.product],
    ["Attendees", prefill.attendees],
    ["Topics", prefill.topics],
    ["Notes / next steps", prefill.notes || prefill.nextSteps],
  ].filter(([, v]) => v && String(v).trim());
  el.innerHTML = rows
    .map(
      ([k, v]) =>
        `<div class="gpm-key">${escapeHtml(k)}</div><div class="gpm-val">${escapeHtml(
          String(v).length > 220 ? String(v).slice(0, 218) + "…" : v
        )}</div>`
    )
    .join("");
}

/**
 * Best-effort Grid handoff: package meeting fields, open Sales Activity, assist fill on Grid tab.
 * Cannot write into or submit grid.tesla.com from this origin (SSO + browser cross-origin rules).
 */
async function handoffMeetingToGrid(meetingOrId, { showAssist = true } = {}) {
  const m = typeof meetingOrId === "string" ? meetingById(meetingOrId) : meetingOrId;
  if (!m) {
    toast("Meeting not found");
    return false;
  }
  const prefill = buildMeetingGridPrefill(m);
  const summary = prefill.summary || meetingSummaryText(m);
  const baseUrl = m.gridFormUrl || getMeetingLogFormUrl();
  const url = meetingGridFormUrlWithPrefill(baseUrl, prefill);
  const clip = buildGridFormFillClipboardPayload(prefill);

  try {
    await navigator.clipboard.writeText(clip);
  } catch {
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      /* assist still shows data */
    }
  }

  if (!Array.isArray(state.data.meetings)) state.data.meetings = [];
  const stored = meetingById(m.id);
  if (stored) {
    stored.gridSubmitted = true;
    stored.gridFormUrl = baseUrl;
    stored.gridPrefill = prefill;
    stored.submittedAt = stored.submittedAt || new Date().toISOString();
    stored.updatedAt = todayISO();
  }

  recordGridSubmission({
    id: `grid-from-meeting-${m.id}`,
    accountId: m.accountId,
    companyName: m.companyName || accountById(m.accountId)?.name || "",
    companyType: m.companyType || "",
    formName: getBoltFormLabel(),
    formUrl: baseUrl,
    submittedAt: m.meetingDate || todayISO(),
    status: "Opened on Grid",
    subject: m.subject || "",
    meetingType: m.meetingType || "",
    product: m.product || "",
    projectId: m.projectId || "",
    routeId: m.routeId || "",
    notes: m.notes || "",
    summary,
    attendees: m.attendees || "",
    topics: m.topics || [],
    topicsOther: m.topicsOther || "",
    source: "meeting",
    meetingId: m.id,
    gridSubmitted: true,
    openedAt: new Date().toISOString(),
  });

  if (showAssist) {
    openGridPasteAssist(m, summary, url, prefill);
  } else {
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) {
      toast("Popup blocked — allow popups, or use Open Grid from the meeting list");
      openGridPasteAssist(m, summary, url, prefill);
      return false;
    }
    toast("Grid opened — run Fill on the Grid tab, check fields, then submit there");
  }
  return true;
}

function openGridPasteAssist(meeting, summary, url, prefill) {
  const data = prefill || buildMeetingGridPrefill(meeting);
  const ta = document.getElementById("grid-paste-summary");
  const meta = document.getElementById("grid-paste-meeting-meta");
  const status = document.getElementById("grid-paste-status");
  const bm = document.getElementById("grid-fill-bookmarklet");
  if (ta) ta.value = summary || data?.summary || "";
  if (meta) {
    const company = meeting.companyName || accountById(meeting.accountId)?.name || "—";
    meta.textContent = [
      company,
      meeting.subject || "Meeting",
      meeting.meetingDate ? formatDate(meeting.meetingDate) : "",
    ]
      .filter(Boolean)
      .join(" · ");
  }
  renderGridPrefillMap(data);
  if (bm) {
    bm.href = buildGridFormFillBookmarklet(data);
    bm.onclick = (e) => {
      // Running on portal does nothing useful — guide user to use on Grid tab
      e.preventDefault();
      toast(
        "Drag “Fill GPP → Grid” to your bookmarks bar, open the Grid tab, then click the bookmark"
      );
    };
  }
  if (status) {
    status.textContent =
      "Prefill packaged on clipboard. Open Grid → on that tab run Fill (bookmark or Copy fill script) → check → submit on Grid.";
  }
  state.gridPasteContext = {
    meetingId: meeting.id,
    url: url || getMeetingLogFormUrl(),
    prefill: data,
    fillScript: buildGridFormFillScript(data),
  };
  openModal("grid-paste-modal");
  setTimeout(() => {
    window.open(url || getMeetingLogFormUrl(), "_blank", "noopener,noreferrer");
  }, 250);
}

function deleteMeeting(id) {
  if (!id || !meetingById(id)) return;
  if (!confirm("Delete this logged meeting from the portal?")) return;
  state.data.meetings = (state.data.meetings || []).filter((m) => m.id !== id);
  // Keep Grid submission history; only drop if it was never opened? keep it.
  saveData();
  toast("Meeting deleted");
  const accountId =
    state.editingAccountId ||
    (state.marketAccountId && state.marketAccountId !== "new" ? state.marketAccountId : "");
  if (accountId) renderAccountMeetingsList(accountId);
  if (state.view === "dashboard") render();
}

function meetingRecordIdInput(form) {
  return (
    form?.elements?.namedItem?.("id") ||
    document.getElementById("meeting-record-id") ||
    null
  );
}

function getMeetingRecordId(form) {
  const el = meetingRecordIdInput(form);
  return String(el?.value || state.editingMeetingId || "").trim();
}

function setMeetingRecordId(form, id) {
  const el = meetingRecordIdInput(form);
  if (el) el.value = id || "";
  state.editingMeetingId = id || null;
}

function openMeetingModal(presets = {}) {
  const form = document.getElementById("meeting-form");
  if (!form) return;
  form.reset();

  const existing =
    presets.meeting ||
    (presets.id || presets.meetingId ? meetingById(presets.id || presets.meetingId) : null);
  const src = existing
    ? {
        ...existing,
        ...presets,
        accountId: presets.accountId || existing.accountId,
        lockAccount: presets.lockAccount !== undefined ? presets.lockAccount : true,
      }
    : { ...presets };

  setMeetingRecordId(form, existing?.id || "");

  form.meetingDate.value = src.meetingDate || todayISO();
  form.meetingType.value = src.meetingType || "Partner / channel";
  form.product.value = src.product || "Powerwall";
  if (src.subject) form.subject.value = src.subject;
  if (src.notes) form.notes.value = src.notes;
  setMeetingTopics(src.topics || [], src.topicsOther || "");
  setMeetingNextSteps({
    nextSteps: src.nextSteps || "",
    allocateTodo: !!src.allocateTodo,
    todoOwner: src.todoOwner || "",
    todoDueDate: src.todoDueDate || "",
    todoTitle: src.todoTitle || "",
  });
  // attendees summary is rebuilt from contact / Tesla pickers

  // Auto-allocate company from open prospect/account when not explicitly choosing another
  const accountId = resolveMeetingAccountId({
    ...src,
    accountId: src.accountId || presets.accountId || "",
    meeting: existing || null,
  });
  const company = accountId ? accountById(accountId) : null;
  // Lock whenever we resolved a company (from tab or preset), unless user asked to browse
  const lockAccount = !!(
    company &&
    src.browseCompany !== true &&
    src.lockAccount !== false
  );

  if (lockAccount) state.meetingReturnToAccountId = accountId;
  else if (!src.keepReturnAccount && !accountId) state.meetingReturnToAccountId = null;

  fillMeetingProjectSelect(
    document.getElementById("meeting-project-select"),
    accountId || "",
    src.projectId || ""
  );
  fillRouteSelect(
    document.getElementById("meeting-route-select"),
    src.routeId || company?.routeId || ""
  );

  if (company) {
    applyMeetingAccountSelection(accountId, {
      locked: lockAccount,
      browsing: src.browseCompany === true,
    });
    if (!src.product && Array.isArray(company.products)) {
      const prod = company.products.find((p) => PRODUCTS.includes(p));
      if (prod) form.product.value = prod;
    }
  } else {
    fillMeetingCompanySelect(document.getElementById("meeting-account-select"), "");
    setMeetingCompanyUi("", { locked: false, browsing: true });
  }

  populateMeetingPeoplePickers(accountId || "", {
    contactIds: src.contactIds || [],
    teslaAttendees: src.teslaAttendees || [],
  });
  if (src.attendees && form.attendees && !src.contactIds && !src.teslaAttendees) {
    form.attendees.value = src.attendees;
  }

  refreshMeetingSummary();
  const editing = !!existing;
  const kindLabel = company
    ? company.companyType === "Prospect Company" || isProspectCompanyAccount(company)
      ? "prospect"
      : isCertifiedInstaller(company)
        ? "installer"
        : "company"
    : "";
  openInPageWorkspace("meeting", {
    title: company
      ? `${editing ? "Edit meeting" : "Log meeting"} · ${company.name}`
      : editing
        ? "Edit meeting"
        : "Log meeting",
    subtitle: company
      ? editing
        ? `Update activity on ${company.name} — Save & Update stores on the portal`
        : `Linked to this ${kindLabel} — Save & Update stores on the portal`
      : "Open from a company or prospect tab to auto-link, or optionally pick a company",
  });

  // Re-apply after mount (form move can drop select value in some browsers)
  if (company) {
    requestAnimationFrame(() => {
      applyMeetingAccountSelection(accountId, {
        locked: lockAccount,
        browsing: src.browseCompany === true,
      });
      populateMeetingPeoplePickers(accountId, {
        contactIds: src.contactIds || readSelectedMeetingContactIds(),
        teslaAttendees: src.teslaAttendees || readSelectedTeslaAttendees(),
      });
      refreshMeetingSummary();
    });
  }
}

/**
 * Validate + build meeting fields from the log-meeting form.
 * @returns {{ ok: false } | { ok: true, company, summary, next, fields }}
 */
function readMeetingFormPayload(form) {
  const subject = form.subject.value.trim();
  if (!subject) {
    toast("Add a meeting subject");
    return { ok: false };
  }
  if (!form.meetingDate.value) {
    toast("Set a meeting date");
    return { ok: false };
  }
  // Prefer select value; fall back to locked/context company (auto-allocated — no required UI field)
  let accountId =
    form.accountId?.value ||
    document.getElementById("meeting-account-select")?.value ||
    state.meetingLockedAccountId ||
    state.meetingReturnToAccountId ||
    resolveMeetingAccountId({}) ||
    "";
  if (accountId && !accountById(accountId)) accountId = "";
  if (!accountId) {
    toast("Link a company: open Log meeting from an account tab, or pick one below");
    setMeetingCompanyUi("", { locked: false, browsing: true });
    document.getElementById("meeting-account-select")?.focus();
    return { ok: false };
  }
  // Keep select in sync for subsequent saves
  const select = document.getElementById("meeting-account-select");
  if (select && select.value !== accountId) {
    applyMeetingAccountSelection(accountId, {
      locked: !!state.meetingLockedAccountId,
      browsing: false,
    });
  }
  const company = accountById(accountId);
  if (!company) {
    toast("Company account not found — create a Prospect Company first");
    return { ok: false };
  }

  const summary = buildMeetingSummary(form);
  form.summary.value = summary;

  syncMeetingAttendeesSummary();
  const contactIds = readSelectedMeetingContactIds();
  const companyContactLabels = readSelectedMeetingContactLabels(accountId);
  const teslaAttendees = readSelectedTeslaAttendees();
  const { topics, topicsOther } = readSelectedMeetingTopics();
  if (topics.includes("Other") && !topicsOther) {
    toast("Describe the Other topic, or uncheck Other");
    document.getElementById("meeting-topics-other")?.focus();
    return { ok: false };
  }
  const next = readMeetingNextSteps();
  if (next.allocateTodo) {
    if (!next.todoOwner) {
      toast("Select a Tesla employee for the to-do");
      document.getElementById("meeting-todo-owner")?.focus();
      return { ok: false };
    }
    if (!next.todoDueDate) {
      toast("Set a due date for the to-do");
      document.getElementById("meeting-todo-due")?.focus();
      return { ok: false };
    }
    if (!next.nextSteps && !next.todoTitle) {
      toast("Add next steps or a to-do title");
      document.getElementById("meeting-next-steps")?.focus();
      return { ok: false };
    }
  }

  return {
    ok: true,
    company,
    summary,
    next,
    fields: {
      meetingDate: form.meetingDate.value,
      meetingType: form.meetingType.value,
      accountId,
      companyName: company.name,
      companyType: company.companyType || "Company",
      projectId: form.projectId.value || "",
      product: form.product.value || "",
      routeId: form.routeId.value || "",
      subject,
      topics,
      topicsOther: topics.includes("Other") ? topicsOther : "",
      contactIds,
      companyContacts: companyContactLabels,
      teslaAttendees,
      attendees: form.attendees.value.trim(),
      notes: form.notes.value.trim(),
      nextSteps: next.nextSteps,
      allocateTodo: next.allocateTodo,
      todoOwner: next.allocateTodo ? next.todoOwner : "",
      todoDueDate: next.allocateTodo ? next.todoDueDate : "",
      todoTitle: next.allocateTodo ? next.todoTitle : "",
      summary,
      gridFormUrl: getMeetingLogFormUrl(),
    },
  };
}

function syncTaskFromMeeting(record, next, existingTaskId) {
  if (!next?.allocateTodo) return existingTaskId || "";
  ensureTasksArray(state.data);
  const title =
    next.todoTitle ||
    next.nextSteps ||
    (record.subject ? `Follow-up: ${record.subject}` : "Meeting follow-up");
  const notes = [
    `From meeting: ${record.subject || "(no subject)"}`,
    record.meetingDate ? `Meeting date: ${record.meetingDate}` : "",
    next.nextSteps ? `Next steps: ${next.nextSteps}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  if (existingTaskId) {
    const task = state.data.tasks.find((t) => t.id === existingTaskId);
    if (task) {
      Object.assign(task, {
        accountId: record.accountId,
        title: String(title).slice(0, 200),
        dueDate: next.todoDueDate || task.dueDate || todayISO(),
        owner: next.todoOwner || task.owner,
        notes,
        meetingId: record.id,
        updatedAt: todayISO(),
      });
      return task.id;
    }
  }
  const created = createTaskFromMeeting(record, next);
  return created?.id || "";
}

/**
 * Persist meeting on the portal. Optionally open Tesla Grid after save.
 * @param {HTMLFormElement} form
 * @param {{ openGrid?: boolean, closeAfter?: boolean }} opts
 */
function saveMeetingFromForm(form, opts = {}) {
  const openGrid = opts.openGrid === true;
  const payload = readMeetingFormPayload(form);
  if (!payload.ok) return false;

  const { company, summary, next, fields } = payload;
  if (!Array.isArray(state.data.meetings)) state.data.meetings = [];

  const existingId = getMeetingRecordId(form);
  const existing = existingId ? meetingById(existingId) : null;
  const nowIso = new Date().toISOString();

  const record = {
    ...(existing || {}),
    ...fields,
    id: existing?.id || uid(),
    gridSubmitted: openGrid ? true : !!(existing && existing.gridSubmitted),
    submittedAt: openGrid ? nowIso : existing?.submittedAt || "",
    createdAt: existing?.createdAt || todayISO(),
    updatedAt: todayISO(),
    taskId: existing?.taskId || "",
  };

  if (existing) {
    Object.assign(existing, record);
  } else {
    state.data.meetings.unshift(record);
  }

  const stored = meetingById(record.id) || record;
  const taskId = syncTaskFromMeeting(stored, next, stored.taskId || "");
  if (taskId) {
    stored.taskId = taskId;
    if (existing) existing.taskId = taskId;
  }

  setMeetingRecordId(form, stored.id);

  const todoNote = taskId
    ? ` · to-do for ${(state.data.tasks || []).find((t) => t.id === taskId)?.owner || next.todoOwner || "Tesla"}`
    : "";

  saveData();

  if (stored.accountId) renderAccountMeetingsList(stored.accountId);

  if (openGrid) {
    // Handoff: clipboard + assist + open form (cannot auto-submit grid.tesla.com)
    return handoffMeetingToGrid(stored, { showAssist: true }).then(() => {
      toast(
        `${existing ? "Updated" : "Saved"} on ${company.name}${todoNote} — on Grid tab run Fill, check fields, then submit`
      );
      return true;
    });
  }

  toast(
    existing
      ? `Meeting updated on ${company.name}${todoNote}`
      : `Meeting saved on ${company.name}${todoNote}`
  );

  if (state.workspace?.kind === "meeting") {
    state.workspace.title = `Edit meeting · ${company.name}`;
    state.workspace.subtitle = `Saved on the portal — edit and Save & Update again anytime`;
    renderWorkspace();
  }
  return true;
}

function submitMeetingToGrid(form) {
  return saveMeetingFromForm(form, { openGrid: true });
}

/* ---------- Init ---------- */

function updateProductFilterSummary() {
  const summary = document.getElementById("product-filter-summary");
  if (!summary) return;
  const boxes = [...document.querySelectorAll("#product-filters input[type='checkbox']")];
  const checked = boxes.filter((cb) => cb.checked).map((cb) => cb.value);
  if (!checked.length) {
    summary.textContent = "None selected";
  } else if (checked.length === boxes.length) {
    summary.textContent = "All products";
  } else if (checked.length <= 2) {
    summary.textContent = checked.join(", ");
  } else {
    summary.textContent = `${checked.length} of ${boxes.length} products`;
  }
}

function applyProductFilterFromDom() {
  const checked = [...document.querySelectorAll("#product-filters input[type='checkbox']:checked")].map(
    (x) => x.value
  );
  state.products = new Set(checked.length ? checked : []);
  updateProductFilterSummary();
  render();
}

function setProductFilterDropdownOpen(open) {
  const btn = document.getElementById("product-filter-btn");
  const panel = document.getElementById("product-filter-panel");
  if (!btn || !panel) return;
  btn.setAttribute("aria-expanded", open ? "true" : "false");
  panel.hidden = !open;
}

function initProductFilterDropdown() {
  const root = document.getElementById("product-filters");
  const btn = document.getElementById("product-filter-btn");
  const panel = document.getElementById("product-filter-panel");
  if (!root || !btn || !panel) return;

  // Sync checkboxes to current state
  root.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.checked = state.products.has(cb.value);
  });
  updateProductFilterSummary();

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = btn.getAttribute("aria-expanded") !== "true";
    setProductFilterDropdownOpen(open);
  });

  root.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", () => applyProductFilterFromDom());
  });

  document.getElementById("product-filter-all")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    root.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.checked = true;
    });
    applyProductFilterFromDom();
  });

  document.getElementById("product-filter-none")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    root.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.checked = false;
    });
    applyProductFilterFromDom();
  });

  document.addEventListener("click", (e) => {
    if (!root.contains(e.target)) setProductFilterDropdownOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setProductFilterDropdownOpen(false);
  });
}

function init() {
  initRoutesMap();

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const opts = {};
      if (btn.dataset.marketCategory) opts.marketCategory = btn.dataset.marketCategory;
      setView(btn.dataset.view, opts);
    });
  });

  document.querySelector(".brand-logo-link")?.addEventListener("click", (e) => {
    e.preventDefault();
    setView("dashboard");
  });

  document.getElementById("currency-select")?.addEventListener("change", (e) => {
    setCurrency(e.target.value);
  });
  syncCurrencyUI();

  const dataMenuBtn = document.getElementById("data-menu-btn");
  const dataMenuPanel = document.getElementById("data-menu-panel");
  const closeDataMenu = () => {
    if (!dataMenuPanel) return;
    dataMenuPanel.hidden = true;
    dataMenuBtn?.setAttribute("aria-expanded", "false");
  };
  dataMenuBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!dataMenuPanel) return;
    const open = dataMenuPanel.hidden;
    dataMenuPanel.hidden = !open;
    dataMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.addEventListener("click", (e) => {
    if (!dataMenuPanel || dataMenuPanel.hidden) return;
    if (e.target.closest?.(".topbar-data-menu")) return;
    closeDataMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDataMenu();
  });

  document.getElementById("share-team-btn")?.addEventListener("click", () => {
    closeDataMenu();
    openShareModal();
  });
  document.getElementById("sync-team-btn")?.addEventListener("click", () => {
    closeDataMenu();
    syncTeamData({ quiet: false, force: false });
  });

  document.getElementById("copy-invite-btn").addEventListener("click", async () => {
    refreshInviteMessage();
    const text = document.getElementById("invite-message")?.value || buildInviteMessage();
    try {
      await navigator.clipboard.writeText(text);
      toast("Invite copied — paste into Teams or email");
    } catch {
      document.getElementById("invite-message")?.select();
      toast("Select the message and copy manually (Ctrl+C)");
    }
  });

  document.getElementById("save-team-url-btn").addEventListener("click", async () => {
    const input = document.getElementById("team-data-url-input");
    setTeamDataUrl(input?.value || "");
    refreshInviteMessage();
    closeModal("share-modal");
    toast("Team data URL saved");
    await syncTeamData({ quiet: false, force: false });
  });

  document.getElementById("open-deploy-docs-btn").addEventListener("click", () => {
    window.open("INTERNAL_DEPLOYMENT.md", "_blank", "noopener,noreferrer");
  });

  document.getElementById("team-data-url-input")?.addEventListener("input", () => {
    refreshInviteMessage();
  });

  document.getElementById("new-project-btn").addEventListener("click", () => openProjectModal());
  document.getElementById("new-account-btn").addEventListener("click", () => openAccountModal());

  document.getElementById("account-log-meeting-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    logMeetingFromAccountTab();
  });
  document.getElementById("account-log-meeting-footer-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    logMeetingFromAccountTab();
  });
  document.getElementById("account-section-log-meeting-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    logMeetingFromAccountTab();
  });

  // Logged meetings list (dashboard + account): edit / copy / Grid / delete
  document.addEventListener("click", (e) => {
    const editBtn = e.target.closest?.("[data-edit-meeting]");
    if (editBtn) {
      e.preventDefault();
      e.stopPropagation();
      const mid = editBtn.getAttribute("data-edit-meeting");
      const m = meetingById(mid);
      if (!m) {
        toast("Meeting not found");
        return;
      }
      openMeetingModal({
        meetingId: mid,
        accountId: m.accountId,
        lockAccount: true,
      });
      return;
    }
    const copyBtn = e.target.closest?.("[data-copy-meeting]");
    if (copyBtn) {
      e.preventDefault();
      e.stopPropagation();
      const m = meetingById(copyBtn.getAttribute("data-copy-meeting"));
      const text = meetingSummaryText(m);
      if (!text) {
        toast("Nothing to copy");
        return;
      }
      navigator.clipboard.writeText(text).then(
        () => toast("Meeting summary copied"),
        () => toast("Could not copy — open the meeting and use Copy summary")
      );
      return;
    }
    const gridBtn = e.target.closest?.("[data-grid-meeting]");
    if (gridBtn) {
      e.preventDefault();
      e.stopPropagation();
      handoffMeetingToGrid(gridBtn.getAttribute("data-grid-meeting"), { showAssist: true });
      return;
    }
    const delBtn = e.target.closest?.("[data-delete-meeting]");
    if (delBtn) {
      e.preventDefault();
      e.stopPropagation();
      deleteMeeting(delBtn.getAttribute("data-delete-meeting"));
    }
  });

  document.getElementById("grid-paste-copy-btn")?.addEventListener("click", async () => {
    const prefill = state.gridPasteContext?.prefill;
    const text =
      (prefill && buildGridFormFillClipboardPayload(prefill)) ||
      document.getElementById("grid-paste-summary")?.value ||
      "";
    const status = document.getElementById("grid-paste-status");
    try {
      await navigator.clipboard.writeText(text);
      if (status)
        status.textContent =
          "Prefill + summary on clipboard. On the Grid tab, run Fill (bookmark) or paste into notes.";
      toast("Meeting prefill copied");
    } catch {
      document.getElementById("grid-paste-summary")?.select();
      if (status) status.textContent = "Select the summary and copy manually (Ctrl+C / ⌘C).";
    }
  });
  document.getElementById("grid-paste-copy-script-btn")?.addEventListener("click", async () => {
    const script =
      state.gridPasteContext?.fillScript ||
      buildGridFormFillScript(state.gridPasteContext?.prefill);
    const status = document.getElementById("grid-paste-status");
    try {
      await navigator.clipboard.writeText(script);
      if (status)
        status.textContent =
          "Fill script copied. On the Grid tab: F12 → Console → paste → Enter. Review fields, then submit on Grid.";
      toast("Fill script copied — paste in Grid console");
    } catch {
      if (status) status.textContent = "Could not copy script — use the bookmarklet instead.";
      toast("Could not copy fill script");
    }
  });
  document.getElementById("grid-paste-open-btn")?.addEventListener("click", () => {
    const url = state.gridPasteContext?.url || getMeetingLogFormUrl();
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) toast("Popup blocked — allow popups for grid.tesla.com");
  });
  document.getElementById("meeting-change-company-btn")?.addEventListener("click", () => {
    const select = document.getElementById("meeting-account-select");
    const id = select?.value || state.meetingLockedAccountId || "";
    state.meetingReturnToAccountId = null;
    state.meetingLockedAccountId = null;
    setMeetingCompanyUi(id, { locked: false, browsing: true });
    if (state.workspace?.kind === "meeting") {
      state.workspace.subtitle = "Optionally pick a company or prospect, then Save & Update";
      renderWorkspace();
    }
    document.getElementById("meeting-account-select")?.focus();
    refreshMeetingSummary();
  });

  document.getElementById("meeting-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    Promise.resolve(submitMeetingToGrid(e.target)).then((ok) => {
      if (!ok) return;
      closeWorkspaceOrModal("meeting");
      if (state.view !== "workspace") render();
    });
  });

  document.getElementById("save-meeting-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    const form = document.getElementById("meeting-form");
    if (!form) return;
    if (saveMeetingFromForm(form, { openGrid: false })) {
      // Stay open so further edits can Save & Update again
      if (state.view !== "workspace") render();
    }
  });

  document.getElementById("copy-meeting-summary-btn")?.addEventListener("click", async () => {
    refreshMeetingSummary();
    const text = document.getElementById("meeting-summary")?.value || "";
    try {
      await navigator.clipboard.writeText(text);
      toast("Summary copied to clipboard");
    } catch {
      document.getElementById("meeting-summary")?.select();
      toast("Select summary and copy (Ctrl+C)");
    }
  });

  const meetingForm = document.getElementById("meeting-form");
  meetingForm?.addEventListener("input", refreshMeetingSummary);
  meetingForm?.addEventListener("change", refreshMeetingSummary);

  document.getElementById("meeting-account-select")?.addEventListener("change", (e) => {
    const id = e.target.value || "";
    fillMeetingProjectSelect(document.getElementById("meeting-project-select"), id, "");
    populateMeetingPeoplePickers(id, {});
    // Collapse optional picker to a one-line chosen account once selected
    if (id) {
      setMeetingCompanyUi(id, { locked: false, browsing: false });
    } else {
      setMeetingCompanyUi("", { locked: false, browsing: true });
    }
    refreshMeetingSummary();
  });

  document.getElementById("meeting-contacts-list")?.addEventListener("change", () => {
    syncMeetingAttendeesSummary();
  });
  document.getElementById("meeting-tesla-attendees-list")?.addEventListener("change", () => {
    syncMeetingAttendeesSummary();
  });

  document.getElementById("meeting-allocate-todo")?.addEventListener("change", () => {
    syncMeetingTodoFieldsVisibility();
    // Prefer Tesla attendees already selected as default assignee
    const owner = document.getElementById("meeting-todo-owner");
    if (document.getElementById("meeting-allocate-todo")?.checked && owner && !owner.value) {
      const attendees = readSelectedTeslaAttendees();
      if (attendees.length === 1) owner.value = attendees[0];
    }
    refreshMeetingSummary();
  });

  document.getElementById("meeting-topics-grid")?.addEventListener("change", (e) => {
    if (e.target?.name !== "meetingTopic") return;
    const wasOther = e.target.value === "Other";
    syncMeetingTopicOtherVisibility();
    if (wasOther && e.target.checked) {
      document.getElementById("meeting-topics-other")?.focus();
    }
    refreshMeetingSummary();
  });
  document.getElementById("meeting-topics-other")?.addEventListener("input", () => {
    refreshMeetingSummary();
  });

  document.getElementById("meeting-toggle-new-contact-btn")?.addEventListener("click", () => {
    const accountId =
      document.getElementById("meeting-form")?.accountId?.value ||
      state.meetingLockedAccountId ||
      "";
    if (!accountId) {
      toast("Select a company first");
      return;
    }
    const panel = document.getElementById("meeting-new-contact-panel");
    if (!panel) return;
    panel.hidden = !panel.hidden;
    if (!panel.hidden) document.getElementById("meeting-new-contact-name")?.focus();
  });
  document.getElementById("meeting-cancel-new-contact-btn")?.addEventListener("click", () => {
    const panel = document.getElementById("meeting-new-contact-panel");
    if (panel) panel.hidden = true;
  });
  document.getElementById("meeting-save-new-contact-btn")?.addEventListener("click", () => {
    addContactFromMeetingForm();
  });
  document.getElementById("meeting-add-custom-tesla-btn")?.addEventListener("click", () => {
    addCustomTeslaAttendeeFromMeeting();
  });
  document.getElementById("meeting-custom-tesla-name")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomTeslaAttendeeFromMeeting();
    }
  });

  // Prospect Company create link (delegated — help text is re-rendered)
  document.getElementById("meeting-form")?.addEventListener("click", (e) => {
    const link = e.target.closest("#create-prospect-company-link, a[href='#create-prospect-company']");
    if (!link) return;
    e.preventDefault();
    openCreateProspectCompanyFromMeeting();
  });

  document.getElementById("workspace-back-btn")?.addEventListener("click", () => {
    if (state.workspace?.kind === "account" && state.resumeMeetingAfterAccount) {
      const draft = state.resumeMeetingAfterAccount;
      state.resumeMeetingAfterAccount = null;
      openMeetingModal(draft);
      return;
    }
    closeWorkspace();
  });

  document.getElementById("account-form")?.companyType?.addEventListener("change", (e) => {
    const form = document.getElementById("account-form");
    if (!form) return;
    if (e.target.value === "Prospect Company") {
      form.tier.value = "Prospect";
      toggleInstallerAccountFields(false);
      renderAccountLinkedFromList("");
      const aid = form.id?.value || state.editingAccountId || "";
      const existing = aid ? accountById(aid) : null;
      renderInstallerAccountProfilePanel(
        existing && isMcsInstallerProspect(existing) ? existing : null
      );
      renderAccountPacingPanel(null);
    } else if (e.target.value === "Certified Installer") {
      form.tier.value = "Certified";
      form.segment.value = "Certified Installer";
      if (!form.region.value) form.region.value = "UK";
      toggleInstallerAccountFields(true);
      const aid = form.id?.value || state.editingAccountId || "";
      renderAccountLinkedFromList(aid);
      renderInstallerAccountProfilePanel(aid ? accountById(aid) : null);
      renderAccountPacingPanel(null);
      const seed = ["Powerwall", "Wall Connector", "Tesla Electric"];
      const units = readProductMonthlyUnitsFromForm(
        form,
        [...form.querySelectorAll('input[name="products"]:checked')].map((cb) => cb.value)
      );
      const current = [...form.querySelectorAll('input[name="products"]:checked')].map((cb) => cb.value);
      setFocusProductsOnForm(form, current.length ? current : seed, units);
    } else {
      toggleInstallerAccountFields(false);
      renderAccountLinkedFromList("");
      renderInstallerAccountProfilePanel(null);
      renderAccountPacingPanel(accountById(form.id?.value || state.editingAccountId || ""));
    }
  });

  document.getElementById("account-form")?.addEventListener("change", (e) => {
    const t = e.target;
    if (t?.matches?.('input[name="products"][data-focus-product]')) {
      syncFocusProductUnitFields(document.getElementById("account-form"));
    }
    if (t?.matches?.("[data-c-field], [data-c-primary]")) {
      syncLegacyContactHiddenFields();
    }
  });

  document.getElementById("account-form")?.addEventListener("input", (e) => {
    if (e.target?.matches?.("[data-c-field]")) syncLegacyContactHiddenFields();
  });

  document.getElementById("add-account-contact-btn")?.addEventListener("click", () => {
    addAccountContactRow();
  });

  document.getElementById("add-linked-installer-btn")?.addEventListener("click", () => {
    addLinkedInstallerRow();
  });

  document.getElementById("account-linked-installers-list")?.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-remove-linked-installer]");
    if (rm) {
      e.preventDefault();
      removeLinkedInstallerRow(rm.getAttribute("data-remove-linked-installer"));
      return;
    }
    const open = e.target.closest("[data-open-linked-installer]");
    if (open) {
      e.preventDefault();
      const installerId = open.getAttribute("data-open-linked-installer");
      if (installerId) openAccountWorkspace(installerId);
    }
  });

  document.getElementById("account-linked-installers-list")?.addEventListener("change", (e) => {
    if (!e.target?.matches?.('[data-li-field="installerAccountId"]')) return;
    // Refresh row actions (Open installer) after pick; keep any unpicked draft rows
    const current = readLinkedInstallersFromForm({ includeDrafts: true });
    renderAccountLinkedInstallersEditor(current);
  });

  document.getElementById("account-linked-from-list")?.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open-account]");
    if (!open) return;
    e.preventDefault();
    const accountId = open.getAttribute("data-open-account");
    if (accountId) openAccountWorkspace(accountId);
  });

  document.getElementById("add-account-opportunity-btn")?.addEventListener("click", () => {
    addAccountOpportunityRow();
  });

  document.getElementById("add-bolt-submission-btn")?.addEventListener("click", () => {
    startBoltFormSubmission();
  });

  document.getElementById("open-bolt-form-btn")?.addEventListener("click", () => {
    startBoltFormSubmission();
  });

  document.getElementById("account-contacts-list")?.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-remove-contact]");
    if (!rm) return;
    e.preventDefault();
    removeAccountContactRow(rm.getAttribute("data-remove-contact"));
  });

  document.getElementById("account-opportunities-list")?.addEventListener("click", (e) => {
    const rmOpp = e.target.closest("[data-remove-opportunity]");
    if (rmOpp) {
      e.preventDefault();
      removeAccountOpportunityRow(rmOpp.getAttribute("data-remove-opportunity"));
      return;
    }
    const addLine = e.target.closest("[data-opp-add-line]");
    if (addLine) {
      e.preventDefault();
      addOpportunityProductLine(addLine.getAttribute("data-opp-add-line"));
      return;
    }
    const rmLine = e.target.closest("[data-opp-remove-line]");
    if (rmLine) {
      e.preventDefault();
      const lineId = rmLine.getAttribute("data-opp-remove-line");
      const row = rmLine.closest(".account-opportunity-row");
      const oppId = row?.getAttribute("data-opportunity-id");
      if (oppId) removeOpportunityProductLine(oppId, lineId);
      return;
    }
    const reset = e.target.closest("[data-opp-reset-price]");
    if (reset) {
      e.preventDefault();
      const lineEl = reset.closest(".opp-line-row");
      const row = reset.closest(".account-opportunity-row");
      const priceTier = row?.querySelector('[data-o-field="priceTier"]')?.value;
      const productId = lineEl?.querySelector('[data-ol-field="productId"]')?.value;
      const up = lineEl?.querySelector('[data-ol-field="unitPrice"]');
      if (up && productId) {
        up.value = String(teslaUnitPrice(productId, priceTier));
        const pot = row?.querySelector('[data-o-field="potentialValue"]');
        if (pot) delete pot.dataset.manualOverride;
        recalcOpportunityRow(row);
      }
    }
  });

  document.getElementById("account-opportunities-list")?.addEventListener("change", (e) => {
    const row = e.target.closest?.(".account-opportunity-row");
    if (!row) return;
    if (e.target.matches?.("[data-o-product-type]")) {
      // Keep at least one product opportunity type selected
      const checked = row.querySelectorAll("[data-o-product-type]:checked");
      if (!checked.length) {
        e.target.checked = true;
        toast("Select at least one product opportunity type");
        return;
      }
      // Refresh SKU filters / labels from latest form state
      const all = readOpportunitiesFromForm();
      renderAccountOpportunitiesEditor(all);
      return;
    }
    if (e.target.matches?.('[data-o-field="priceTier"]')) {
      applyListPricesToOpportunityRow(row);
      return;
    }
    if (e.target.matches?.('[data-ol-field="productId"]')) {
      const lineEl = e.target.closest(".opp-line-row");
      const priceTier = row.querySelector('[data-o-field="priceTier"]')?.value;
      const up = lineEl?.querySelector('[data-ol-field="unitPrice"]');
      if (up) up.value = String(teslaUnitPrice(e.target.value, priceTier));
      // Update pipeline family hint under SKU select
      const hint = lineEl?.querySelector(".field-hint");
      if (hint) {
        hint.textContent = `Pipeline: ${skuFamilyToPipelineProduct(e.target.value)}`;
      }
      const pot = row.querySelector('[data-o-field="potentialValue"]');
      if (pot) delete pot.dataset.manualOverride;
      recalcOpportunityRow(row);
      return;
    }
    if (e.target.matches?.('[data-o-field="status"]')) return;
    recalcOpportunityRow(row);
  });

  document.getElementById("account-opportunities-list")?.addEventListener("input", (e) => {
    const row = e.target.closest?.(".account-opportunity-row");
    if (!row) return;
    if (e.target.matches?.('[data-o-field="potentialValue"]')) {
      e.target.dataset.manualOverride = "1";
      const disp = row.querySelector(".opp-value-display");
      if (disp) disp.textContent = `${formatMoney(Number(e.target.value) || 0)} potential`;
      return;
    }
    if (
      e.target.matches?.('[data-ol-field="units"], [data-ol-field="unitPrice"]')
    ) {
      const pot = row.querySelector('[data-o-field="potentialValue"]');
      if (pot) delete pot.dataset.manualOverride;
      recalcOpportunityRow(row);
    }
  });

  document.getElementById("account-bolt-list")?.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-remove-bolt]");
    if (rm) {
      e.preventDefault();
      removeBoltSubmissionRow(rm.getAttribute("data-remove-bolt"));
      return;
    }
    const openBtn = e.target.closest("[data-open-bolt-url]");
    if (openBtn) {
      e.preventDefault();
      const id = openBtn.getAttribute("data-open-bolt-url");
      const row = [...document.querySelectorAll(".account-bolt-row")].find(
        (r) => r.getAttribute("data-bolt-id") === id
      );
      const url =
        row?.querySelector('[data-b-field="formUrl"]')?.value?.trim() || getBoltFormUrl();
      openBoltFormUrl(url);
    }
  });

  document.getElementById("task-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (saveTaskFromForm(e.target)) {
      closeWorkspaceOrModal("task");
      if (state.view !== "workspace") render();
    }
  });
  document.getElementById("delete-task-btn")?.addEventListener("click", () => {
    if (state.editingTaskId) deleteTask(state.editingTaskId);
  });

  document.getElementById("installer-import-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) importInstallerFile(file);
    e.target.value = "";
  });
  document.getElementById("installer-insights-import-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) importInstallerInsightsFile(file);
    e.target.value = "";
  });
  document.getElementById("installer-insights-clear-btn")?.addEventListener("click", () => {
    if (!confirm("Clear imported Insights site data from this browser and restore the bundled file?")) {
      return;
    }
    inst()?.resetCiInsightsBundle?.() || inst()?.clearInsightsOverride?.();
    refreshInstallerInsightsStatus();
    toast("Cleared browser Insights import");
    if (state.view === "installers") renderInstallers();
    else render();
  });
  document.getElementById("installer-run-check-btn")?.addEventListener("click", () => {
    runInstallerWeeklyCheckNow(true);
  });
  document.getElementById("installer-ack-check-btn")?.addEventListener("click", () => {
    inst()?.markCheckCompleteWithoutImport?.();
    toast("Weekly installer check marked complete");
    closeModal("installer-sync-modal");
    render();
  });

  document.getElementById("global-search").addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });

  initProductFilterDropdown();

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-close");
      const kind = MODAL_TO_WORKSPACE_KIND[target];

      if (target === "account-modal" && (isAccountFormInPage() || state.marketAccountId != null)) {
        const draft = state.resumeMeetingAfterAccount;
        state.resumeMeetingAfterAccount = null;
        finishAccountFormClose();
        if (draft) setTimeout(() => openMeetingModal(draft), 0);
        return;
      }

      if (kind && (state.workspace?.kind === kind || isFormInWorkspace(kind))) {
        if (kind === "account" && state.resumeMeetingAfterAccount) {
          const draft = state.resumeMeetingAfterAccount;
          state.resumeMeetingAfterAccount = null;
          openMeetingModal(draft);
          return;
        }
        closeWorkspace();
        return;
      }

      closeModal(target);
      if (target === "account-modal" && state.resumeMeetingAfterAccount) {
        const draft = state.resumeMeetingAfterAccount;
        state.resumeMeetingAfterAccount = null;
        setTimeout(() => openMeetingModal(draft), 0);
      }
    });
  });

  document.getElementById("project-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (saveProjectFromForm(e.target)) {
      closeWorkspaceOrModal("project");
      if (state.view !== "workspace") render();
    }
  });

  document.getElementById("account-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const inPage = isAccountFormInPage() || state.marketAccountId != null;
    const result = saveAccountFromForm(e.target);
    if (result === "resumed-meeting") return;
    if (result) {
      if (inPage) {
        // Stay on Company tab / workspace with the saved account
        if (state.workspace?.kind === "account") {
          const a = accountById(document.getElementById("account-form")?.id?.value);
          if (a && state.workspace) state.workspace.title = a.name;
        }
        render();
      } else {
        closeModal("account-modal");
        render();
      }
    }
  });

  document.getElementById("milestone-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (saveMilestoneFromForm(e.target)) {
      closeWorkspaceOrModal("milestone");
      if (state.view !== "workspace") render();
    }
  });

  document.getElementById("targets-progress-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (saveTargetsProgressFromForm(e.target)) {
      closeModal("targets-progress-modal");
      if (state.view === "dashboard") {
        renderDashboard();
        bindDynamicHandlers();
      } else {
        render();
      }
    }
  });

  document.getElementById("uk-sales-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const result = ukSalesRecordFromForm(e.target);
    if (result.error || !result.record) {
      toast(result.error || "Could not save UK actual sales");
      return;
    }
    if (!saveUkSales(result.record)) {
      toast("Quarter, year, and a numeric actual are required");
      return;
    }
    closeModal("uk-sales-modal");
    toast(`UK actual saved for ${ukSalesQuarterLabel(result.record.quarter, result.record.year)}`);
    if (state.view === "dashboard") {
      renderDashboard();
      bindDynamicHandlers();
    } else {
      render();
    }
  });
  document.getElementById("uk-sales-apply-paste-btn")?.addEventListener("click", () => {
    const form = document.getElementById("uk-sales-form");
    const parsed = parseUkSalesPayload(form?.paste?.value || "");
    if (parsed.error) {
      toast(parsed.error);
      return;
    }
    const complete = applyParsedUkSalesToForm(parsed);
    toast(complete ? "Paste applied — review and save" : "Paste applied — add quarter, year, and the actual if missing");
  });
  document.getElementById("uk-sales-file")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const form = document.getElementById("uk-sales-form");
      if (form?.paste) form.paste.value = String(reader.result || "");
      const parsed = parseUkSalesPayload(form?.paste?.value || "");
      if (parsed.error) {
        toast(parsed.error);
        return;
      }
      applyParsedUkSalesToForm(parsed);
      toast("File loaded — review and save");
    };
    reader.onerror = () => toast("Could not read that file");
    reader.readAsText(file);
  });
  document.getElementById("uk-sales-open-report-btn")?.addEventListener("click", () => openUkSalesReport());
  document.getElementById("uk-sales-clear-btn")?.addEventListener("click", () => {
    clearUkSales();
    fillUkSalesForm(emptyUkSalesRecord());
    closeModal("uk-sales-modal");
    toast("Saved UK actual cleared");
    if (state.view === "dashboard") {
      renderDashboard();
      bindDynamicHandlers();
    } else {
      render();
    }
  });

  document.getElementById("delete-project-btn").addEventListener("click", () => {
    if (state.editingProjectId) deleteProject(state.editingProjectId);
  });
  document.getElementById("delete-account-btn").addEventListener("click", () => {
    if (state.editingAccountId) deleteAccount(state.editingAccountId);
  });
  document.getElementById("delete-milestone-btn").addEventListener("click", () => {
    if (state.editingMilestoneId) deleteMilestone(state.editingMilestoneId);
  });

  document.getElementById("export-btn")?.addEventListener("click", () => {
    closeDataMenu();
    exportJson();
  });
  document.getElementById("import-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    closeDataMenu();
    if (file) importJson(file);
    e.target.value = "";
  });

  // Prevent dialog form default dismiss quirks on backdrop
  document.getElementById("route-node-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (saveRouteNodeFromForm(e.target)) {
      closeModal("route-node-modal");
      if (state.view === "routes") {
        renderRoutes();
        bindDynamicHandlers();
      } else {
        render();
      }
    }
  });

  document.getElementById("link-ci-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (saveLinkCiFromForm(e.target)) {
      closeModal("link-ci-modal");
      if (state.view === "market") {
        renderMarketCategory();
        bindDynamicHandlers();
      } else {
        render();
      }
    }
  });
  document.getElementById("link-ci-open-account-btn")?.addEventListener("click", () => {
    const accountId = document.getElementById("link-ci-account-id")?.value?.trim();
    if (!accountId) return;
    closeModal("link-ci-modal");
    openAccountWorkspace(accountId, { forceMarketTab: true });
  });

  [
    "project-modal",
    "account-modal",
    "milestone-modal",
    "share-modal",
    "route-node-modal",
    "meeting-modal",
    "task-modal",
    "installer-sync-modal",
    "targets-progress-modal",
    "uk-sales-modal",
    "link-ci-modal",
  ].forEach((id) => {
    const dlg = document.getElementById(id);
    if (!dlg) return;
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  adoptUkSalesIfNewer(window.GPP_UK_ACTUAL_SALES);
  setView("dashboard");

  const cfg = getConfig();
  const isFile = window.location.protocol === "file:";
  if (isFile) {
    updateTeamStatus("Local file — publish internally for Tesla-wide access");
  } else if (getTeamDataUrl()) {
    updateTeamStatus("Team data URL ready — Sync when you need a refresh");
  } else {
    updateTeamStatus("Configure team sharing to roll out inside Tesla");
  }

  // Soft-merge shared team-portfolio (Barratt Redrow etc.) without wiping local CRM.
  // Full replace remains available via explicit "Sync team data".
  if (cfg.autoLoadTeamData !== false) {
    hydrateTeamPortfolioSeed({ quiet: true }).catch(() => {});
  }

  loadPublishedUkActualSales();

  // Dashboard paints before the ~13MB CI / Insights / MCS bundles parse.
  schedulePortalBulkData();
}

const PORTAL_DEFERRED_SCRIPTS = [
  "data/uk-certified-installers-data.js",
  "data/uk-ci-insights-sites-data.js",
  "data/mcs-installer-prospects-data.js",
];

let portalBulkDataStarted = false;

function deferredScriptAlreadyPresent(src) {
  if (src.indexOf("uk-certified-installers-data") !== -1 && window.GPP_CI_MASTER) return true;
  if (src.indexOf("uk-ci-insights-sites-data") !== -1 && window.GPP_CI_INSIGHTS) return true;
  if (src.indexOf("mcs-installer-prospects-data") !== -1 && window.GPP_MCS_PROSPECTS) return true;
  return false;
}

function loadScriptOnce(src) {
  return new Promise((resolve) => {
    if (deferredScriptAlreadyPresent(src)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => {
      console.warn("Deferred data script failed", src);
      resolve();
    };
    document.body.appendChild(s);
  });
}

function afterNextPaint(fn) {
  if (typeof requestAnimationFrame !== "function") {
    setTimeout(fn, 0);
    return;
  }
  requestAnimationFrame(() => requestAnimationFrame(fn));
}

/** Parse large installer bundles only after the dashboard has painted. */
function schedulePortalBulkData() {
  if (portalBulkDataStarted) return;
  portalBulkDataStarted = true;
  afterNextPaint(() => {
    let chain = Promise.resolve();
    PORTAL_DEFERRED_SCRIPTS.forEach((src) => {
      chain = chain.then(() => loadScriptOnce(src));
    });
    chain
      .then(() => {
        inst()?.seedKnownKeysFromAccounts?.(state.data.accounts);
        hydrateMcsProspectsIntoData(state.data);
        return loadCertifiedInstallersFromMasterFile({ force: false, quiet: true });
      })
      .then((result) => {
        return loadMcsProspectsFromBundle({ force: false, quiet: true }).then((pr) => {
          if (
            result?.status === "synced" ||
            pr?.status === "synced" ||
            state.view === "installers" ||
            state.view === "companies"
          ) {
            render();
          }
          const syncState = inst()?.loadInstallerSync?.();
          if (inst()?.isWeeklyCheckDue?.(syncState)) {
            return runInstallerWeeklyCheckNow(false, { quiet: true });
          }
        });
      })
      .catch(() => {});
  });
}

init();
