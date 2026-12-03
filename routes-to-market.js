/**
 * Routes to Market tree and indexing helper for Tesla Energy UK Portal.
 * Exposes window.ROUTES_TO_MARKET_DEFAULT, window.ROUTES_TO_MARKET,
 * and window.rebuildRoutesIndex(map).
 */
(function () {
  const DEFAULT_TREE = {
    source: "Routes to market.pptx (UK Energy Growth & Partnerships)",
    mcsNote: "UK certified installer & strategic channel taxonomy",
    root: {
      id: "rtm-root",
      label: "Routes to Market",
      kind: "root",
      products: ["Powerwall", "Wall Connector", "Tesla Electric", "VPP", "Motors", "Full Ecosystem"],
      notes: "UK Energy Growth & Partnerships channel architecture",
      children: [
        {
          id: "rtm-mcs",
          label: "Certified Installers (MCS)",
          kind: "channel",
          products: ["Powerwall", "Wall Connector", "Tesla Electric"],
          notes: "UK Tesla Certified Installers and MCS Solar PV / Battery installer channel",
          children: [
            {
              id: "rtm-mcs-large",
              label: "National & High-Volume Installers",
              kind: "segment",
              products: ["Powerwall", "Wall Connector", "Tesla Electric", "Full Ecosystem"],
              notes: "Tier 1/2 national and multi-region residential installers",
              children: [],
            },
            {
              id: "rtm-mcs-regional",
              label: "Regional & Local Installers",
              kind: "segment",
              products: ["Powerwall", "Wall Connector"],
              notes: "Regional MCS PV & storage installers across UK regions",
              children: [],
            },
          ],
        },
        {
          id: "rtm-distributors",
          label: "Distributors & Wholesale",
          kind: "channel",
          products: ["Powerwall", "Wall Connector"],
          notes: "Electrical wholesalers, solar PV distributors (e.g. Segen, CCL), and trade merchants",
          children: [],
        },
        {
          id: "rtm-newbuild",
          label: "New Build & Housebuilders",
          kind: "channel",
          products: ["Powerwall", "Wall Connector", "Full Ecosystem"],
          notes: "UK national & regional housebuilders, developers, Future Homes Standard attach",
          children: [
            {
              id: "rtm-residential",
              label: "Residential Developers",
              kind: "segment",
              products: ["Powerwall", "Wall Connector"],
              notes: "Show-home & plot-level solar/storage/EV specification",
              children: [],
            },
            {
              id: "rtm-commercial",
              label: "Multifamily & BTR",
              kind: "segment",
              products: ["Wall Connector", "Powerwall"],
              notes: "Build-to-rent, mixed-use, and commercial residential portfolios",
              children: [],
            },
          ],
        },
        {
          id: "rtm-gov",
          label: "Social Housing & Public Sector",
          kind: "channel",
          products: ["Powerwall", "Wall Connector", "Tesla Electric"],
          notes: "Housing associations, local authorities, SHDF / Warm Homes programmes",
          children: [
            {
              id: "rtm-warmer-homes",
              label: "Warmer Homes Plan & Finance",
              kind: "enabler",
              products: ["Powerwall", "Wall Connector", "Tesla Electric"],
              notes: "Warm Homes Loan Scheme lenders and green home finance partners",
              children: [],
            },
          ],
        },
        {
          id: "rtm-electric-home",
          label: "Energy Providers, VPP & DNO",
          kind: "product",
          products: ["Tesla Electric", "VPP", "Powerwall"],
          notes: "Energy suppliers, Virtual Power Plant aggregation, and UK DNOs",
          children: [
            {
              id: "rtm-grid-ops",
              label: "DNO & Grid Flexibility",
              kind: "enabler",
              products: ["VPP", "Powerwall", "Tesla Electric"],
              notes: "UK Distribution Network Operators, DER connections, flexibility markets",
              children: [],
            },
          ],
        },
        {
          id: "rtm-retailers",
          label: "Retailers & Consumer Channels",
          kind: "channel",
          products: ["Powerwall", "Wall Connector", "Full Ecosystem"],
          notes: "DIY, electrical retail, telecoms, and consumer partnerships",
          children: [
            {
              id: "rtm-customers",
              label: "Direct & Consumer Ecosystem",
              kind: "segment",
              products: ["Powerwall", "Wall Connector", "Tesla Electric", "Full Ecosystem"],
              notes: "Direct residential demand and cross-sell into Tesla owners",
              children: [],
            },
          ],
        },
        {
          id: "rtm-motors",
          label: "Motors B2B & Fleet",
          kind: "product",
          products: ["Motors", "Wall Connector", "Full Ecosystem"],
          notes: "Fleet, leasing, commercial mobility, and workplace/home EV + Energy bundles",
          children: [
            {
              id: "rtm-b2b",
              label: "B2B Fleet & Leasing",
              kind: "segment",
              products: ["Motors", "Wall Connector", "Tesla Electric"],
              notes: "Corporate fleet, salary sacrifice, and leasing partners",
              children: [],
            },
          ],
        },
      ],
    },
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function rebuildRoutesIndex(map) {
    if (!map || !map.root) return map;
    const byId = {};
    const list = [];

    function walk(node, parentId, pathParts, depth) {
      if (!node || !node.id) return;
      const nextParts = depth === 0 ? [node.label] : [...pathParts, node.label];
      const pathLabel =
        depth === 0 ? node.label : nextParts.slice(1).join(" › ");
      const descendants = [];

      const entry = {
        id: node.id,
        label: node.label || "",
        kind: node.kind || "channel",
        parentId: parentId || null,
        depth,
        pathLabel,
        products: Array.isArray(node.products) ? [...node.products] : [],
        notes: node.notes || "",
        meta: node.meta || {},
        descendants,
        node,
      };
      byId[node.id] = entry;
      if (node.id !== "rtm-root") list.push(entry);

      for (const child of node.children || []) {
        const childEntry = walk(child, node.id, nextParts, depth + 1);
        if (childEntry) {
          descendants.push(childEntry.id, ...childEntry.descendants);
        }
      }
      return entry;
    }

    walk(map.root, null, [], 0);

    map.byId = byId;
    map.list = list;
    map.getLabel = (id) => (byId[id] ? byId[id].label : "");
    map.getPathLabel = (id) => (byId[id] ? byId[id].pathLabel : "");
    map.optionsGrouped = () => list.slice();
    return map;
  }

  window.rebuildRoutesIndex = rebuildRoutesIndex;
  window.ROUTES_TO_MARKET_DEFAULT = clone(DEFAULT_TREE);
  window.ROUTES_TO_MARKET = rebuildRoutesIndex(clone(DEFAULT_TREE));
})();
