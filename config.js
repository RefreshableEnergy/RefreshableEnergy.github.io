/**
 * Team / deployment configuration for Tesla internal use.
 *
 * Edit this file (or override via the in-app Team share settings) before
 * publishing to SharePoint, IIS, or an internal static host.
 *
 * Do not host commercial pipeline data on the public internet.
 */
window.GPP_CONFIG = {
  /** Short name shown in the UI */
  appName: "Tesla Energy Growth & Partnerships Portal",

  /**
   * Optional URL to a shared portfolio JSON file your team maintains
   * (e.g. SharePoint-hosted file, internal CDN, or git raw URL on Tesla network).
   * Example: "./data/team-portfolio.json"
   * Leave empty to use local browser storage only until someone imports data.
   */
  teamDataUrl: "./data/team-portfolio.json",

  /**
   * When true and the visitor has no local data yet, load teamDataUrl automatically.
   * Edits still save only in the visitor's browser unless they export and re-publish.
   */
  autoLoadTeamData: true,

  /**
   * Optional link for “Request access / IT ticket” shown in the Share dialog.
   * Replace with your internal service desk or Confluence page.
   */
  supportUrl: "",

  /**
   * Optional internal docs URL (runbook, RACI, data classification).
   */
  docsUrl: "",

  /** Suggested internal owner / DL for the tool */
  ownerHint: "Energy · Key Account Growth & Partnerships",

  /**
   * Tesla Grid form for logging sales / channel meeting activity.
   * Opens in a new tab (SSO). The portal packages meeting fields for pre-fill;
   * fill runs on the Grid tab via bookmarklet/console (browsers block cross-origin form write).
   * User always reviews and submits on grid.tesla.com.
   */
  meetingLogFormUrl:
    "https://grid.tesla.com/forms/serialNumber/SalesActivityResiPowerwallChannel/new?formid=a4926d5a-87cf-40a7-812c-c671eae07837",

  /**
   * Default Bolt / Grid form opened from CRM accounts (“Open Bolt form”).
   * Defaults to the same sales activity form; override if your team uses another Bolt form.
   */
  boltFormUrl:
    "https://grid.tesla.com/forms/serialNumber/SalesActivityResiPowerwallChannel/new?formid=a4926d5a-87cf-40a7-812c-c671eae07837",

  /** Display name for the default Bolt form on CRM accounts */
  boltFormLabel: "Sales Activity — Resi Powerwall Channel",

  /**
   * UK Certified Installer Master List (SharePoint). Opened for review;
   * browsers cannot read the live XLSX without SSO — export CSV/JSON and Import,
   * or publish a weekly file to certifiedInstallerDataUrl.
   */
  certifiedInstallerMasterListUrl:
    "https://teslamotorsinc.sharepoint.com/:x:/r/sites/UKPowerwall/Shared%20Documents/UK%20Certified%20Installer%20Master%20List/UK%20Certified%20Installer%20Master%20List.xlsx?d=wb46bd0661c90477f9de85bb0a0256cb7&csf=1&web=1&e=dZLcyn",

  /**
   * Optional weekly published export (JSON or CSV) next to the app.
   * When present and reachable, the portal auto-checks every 7 days for new installers.
   */
  certifiedInstallerDataUrl: "./data/uk-certified-installers.json",

  /**
   * Tesla Insights allsites (SSO). Opened for export; browsers cannot scrape live data.
   * Filter Country = UK, export CSV/JSON, then import in Certified Installers sync
   * or run scripts/import-ci-insights-allsites.py → data/uk-ci-insights-sites-data.js.
   */
  teslaInsightsAllsitesUrl: "https://tesla-insights.tesla.com/allsites",

  /**
   * Optional published Insights UK aggregates (by Account Master ID).
   * Prefer the sibling *-data.js bundle for file:// loads.
   */
  ciInsightsDataUrl: "./data/uk-ci-insights-sites.json",

  /**
   * UK actual sales Power BI app (Tesla SSO). The static portal cannot read it live.
   * Q4 2026 GB pacing is published in data/uk-actual-sales.json (units, not GBP).
   */
  ukActualSalesReportUrl:
    "https://app.powerbi.com/groups/me/apps/00c62f12-b162-4609-a9f9-46ed607fdb56/reports/41211d46-2842-464b-8df3-e051f0447c5c/d6e9fb307096305235c6?redirectedFromSignup=1&experience=power-bi",

  /**
   * Optional published UK quarter actual. Leave actualSales null until a real figure
   * is exported from the report — do not invent a number.
   */
  ukActualSalesDataUrl: "./data/uk-actual-sales.json",

  /**
   * Google Maps JavaScript API key for the Certified Installers UK map
   * (pan / zoom / satellite). Create a key in Google Cloud Console with
   * Maps JavaScript API enabled, restrict to your internal host if required.
   * Leave empty to use the built-in navigable street map (Esri / similar).
   * Example: "AIza…"
   */
  googleMapsApiKey: "",

  /**
   * Map engine preference when multiple options work:
   * "auto" | "google" | "leaflet" | "offline"
   */
  installerMapEngine: "auto",

  /**
   * Current commercial targets shown on the Dashboard.
   * Progress actuals can be updated in-app (saved in browser local storage).
   */
  currentTargets: {
    updatedAt: "2026-10-26",
    q4_2026: {
      id: "q4-2026-units",
      title: "Q4 2026 volume",
      period: "Q4 2026",
      unit: "units",
      hqTarget: 8100,
      forecastTarget: 7200,
      description: "HQ commitment vs internal forecast for Q4 deliveries / installs.",
    },
    q1_2027_pipeline: {
      id: "q1-2027-pipeline",
      title: "Q1 2027 pipeline",
      period: "Q1 2027",
      targetPct: 75,
      description: "Secure 75% of the Q1 2027 pipeline (committed / high-confidence coverage).",
    },
    eon_next_q3: {
      id: "eon-next-q3",
      title: "E.ON Next Services",
      period: "Q3",
      partner: "E.ON Next Services",
      targetInstalls: 150,
      description: "Grow deployments past 150 installations in Q3.",
    },
  },
};
