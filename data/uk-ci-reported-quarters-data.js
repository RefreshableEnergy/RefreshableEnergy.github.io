/* Reported volume from the UK CI master list. Not delivered units. Not 2026 pace.
   One row per Account Master ID (the fuller row kept when an ID was duplicated).
   2023 has no quarter columns. Direct 2023 Volume and Segen 2023 Volume are annual only.
   Duplicate account ids do not change the 2023 sums. No PW3 / PW3X actuals on this sheet. */
window.GPP_CI_REPORTED_QUARTERS = {
  version: 2,
  updatedAt: "2026-11-13",
  source: "C:\\Users\\jrugg\\OneDrive - Tesla\\UK Certified Installer Master List Jan 2026.xlsx",
  sheet: "Full CI List Master",
  byYear: {
    2023: {
      total: 10812,
      direct: 7104,
      distribution: 3708,
      annualOnly: true,
      columns: {
        total: ["2023 Total"],
        direct: ["Direct 2023 Volume"],
        distribution: ["Segen 2023 Volume"],
      },
    },
    2024: {
      total: 10540,
      direct: 6611,
      distribution: 3929,
      columns: {
        total: ["Q1 2024 (Dis and Direct)", "Q2 24 (Dis and Direct)", "Q3 24 (Dis and Direct)", "Q4 24 (Dis and Direct)"],
        direct: ["Q1 Direct 2024", "Q2 Direct 2024", "Q3 Direct 2024", "Q4 Direct 2024"],
        distribution: [
          "Q1 2024 (Distribution)",
          "Q2 2024  (Distribution)",
          "Q3 2024  (Distribution)",
          "Q4 2024  (Distribution)",
        ],
      },
      quarters: {
        q1: { total: 2545, direct: 1290, distribution: 1255 },
        q2: { total: 2386, direct: 1392, distribution: 994 },
        q3: { total: 2255, direct: 1350, distribution: 905 },
        q4: { total: 3354, direct: 2579, distribution: 775 },
      },
    },
    2025: {
      total: 12616,
      direct: 10551,
      distribution: 2065,
      columns: {
        total: ["2025 Q1 Total", "Q2 Total Direct & Dis", "Q3 Total Direct + Dis", "Q4 Total Direct + Dis"],
        direct: ["2025 Q1 Direct", "Q2 2025 Direct", "Q3 Direct", "Q4 25 Direct"],
        distribution: ["2025 Q1 Distribution", "Q2 2025  Distribution", "Q3 Distribution", "Q4 2025 Distribution"],
      },
      quarters: {
        q1: { total: 3123, direct: 2425, distribution: 698 },
        q2: { total: 3552, direct: 2792, distribution: 760 },
        q3: { total: 3413, direct: 3154, distribution: 259 },
        q4: { total: 2528, direct: 2180, distribution: 348 },
      },
    },
  },
};
