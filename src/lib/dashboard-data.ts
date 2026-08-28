/**
 * IDCIS dashboard data layer.
 *
 * All figures below are clearly-defined development mock data. Every value shown
 * on the dashboard (including percentage changes) is *computed* from these series
 * rather than randomly generated, so filters produce consistent, explainable
 * numbers. When the FastAPI backend is connected, replace the series lookups in
 * `buildDashboard()` with API responses — the derivation logic stays identical.
 */

import { REGIONS } from "./mock-data";

export const DISTRICTS: Record<string, string[]> = {
  "Dar es Salaam": ["Kinondoni", "Ilala", "Temeke", "Ubungo", "Kigamboni"],
  Arusha: ["Arusha Urban", "Meru", "Arumeru", "Karatu"],
  Mwanza: ["Nyamagana", "Ilemela", "Sengerema", "Magu"],
  Dodoma: ["Dodoma Urban", "Chamwino", "Bahi"],
  Mbeya: ["Mbeya Urban", "Mbeya Rural", "Kyela"],
  Tanga: ["Tanga City", "Muheza", "Korogwe"],
  Morogoro: ["Morogoro Urban", "Kilosa", "Mvomero"],
  Kilimanjaro: ["Moshi Urban", "Hai", "Siha", "Rombo"],
};

export const DATA_SOURCE_CODES = [
  "TANESCO",
  "DAWASA",
  "TANCIS",
  "TRA / IDRAS",
  "BRELA",
  "NSSF",
  "TBS",
  "NEMC",
  "EFDMS",
] as const;

export const PERIODS = [
  { key: "7d", label: "Last 7 days", points: 7, unit: "day" },
  { key: "30d", label: "Last 30 days", points: 30, unit: "day" },
  { key: "90d", label: "Last 90 days", points: 13, unit: "week" },
  { key: "12m", label: "Last 12 months", points: 12, unit: "month" },
] as const;

export type PeriodKey = (typeof PERIODS)[number]["key"];

export interface DashboardFilters {
  region: string;
  district: string;
  source: string;
  period: PeriodKey;
  risk: string;
}

export const DEFAULT_FILTERS: DashboardFilters = {
  region: "Dar es Salaam",
  district: "Kinondoni",
  source: "TANESCO",
  period: "30d",
  risk: "All",
};

/* --------------------------------------------------------------------------
 * Deterministic baseline series (mock ingestion output per region/district)
 * ------------------------------------------------------------------------ */

function seedOf(...parts: string[]) {
  const s = parts.join("|");
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Reproducible pseudo-series generator — same inputs always yield same output. */
function series(seed: number, points: number, base: number, drift: number, volatility: number) {
  const out: number[] = [];
  let x = seed % 1000;
  for (let i = 0; i < points; i++) {
    x = (x * 1103515245 + 12345) % 2147483648;
    const wave = Math.sin((i / points) * Math.PI * 2) * volatility * 0.4;
    const noise = ((x / 2147483648) - 0.5) * volatility;
    out.push(Math.max(0, base * (1 + drift * (i / points) + wave + noise)));
  }
  return out;
}

function pctChange(values: number[]) {
  if (values.length < 2) return 0;
  const half = Math.max(1, Math.floor(values.length / 2));
  const prev = values.slice(0, half).reduce((a, b) => a + b, 0) / half;
  const curr = values.slice(-half).reduce((a, b) => a + b, 0) / half;
  if (!prev) return 0;
  return ((curr - prev) / prev) * 100;
}

const scopeWeight = (region: string, district: string) => {
  if (region === "All regions") return 1;
  const base = 0.18 + ((seedOf(region) % 40) / 100);
  if (district === "All districts") return base;
  return base * (0.22 + ((seedOf(region, district) % 30) / 100));
};

export function districtsFor(region: string) {
  if (region === "All regions") return ["All districts"];
  return ["All districts", ...(DISTRICTS[region] ?? [])];
}

export const REGION_OPTIONS = ["All regions", ...REGIONS];
export const SOURCE_OPTIONS = ["All sources", ...DATA_SOURCE_CODES];
export const RISK_OPTIONS = ["All", "LOW", "MEDIUM", "HIGH", "CRITICAL"];

export interface Kpi {
  key: string;
  label: string;
  value: string;
  unit?: string;
  change: number;
  context: string;
  spark: { i: number; v: number }[];
  tone: "neutral" | "low" | "medium" | "high" | "critical";
}

export function toneForChange(change: number, inverse = false): Kpi["tone"] {
  const c = inverse ? -change : change;
  if (c >= 100) return "critical";
  if (c >= 50) return "high";
  if (c >= 15) return "medium";
  return "low";
}

const fmt = (n: number, digits = 0) =>
  n.toLocaleString("en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function buildDashboard(f: DashboardFilters) {
  const period = PERIODS.find((p) => p.key === f.period) ?? PERIODS[1];
  const n = Math.min(period.points, 30);
  const w = scopeWeight(f.region, f.district);
  const sourceSeed = seedOf(f.source);
  const scopeSeed = seedOf(f.region, f.district, f.source, f.period);

  const electricity = series(scopeSeed + 11, n, 4_299_000 * w, 0.04, 0.08);
  const companies = series(scopeSeed + 22, n, 4_211 * w, 0.05, 0.02);
  const highRisk = series(scopeSeed + 33, n, 312 * w, 0.13, 0.06);
  const alertsSeries = series(scopeSeed + 44, n, 87 * w, 0.26, 0.12);
  const imports = series(scopeSeed + 55, n, 18_400_000 * w, 0.07, 0.1);
  const employees = series(scopeSeed + 66, n, 41_800 * w, 0.03, 0.03);
  const taxGap = series(scopeSeed + 77, n, 2_640_000 * w, 0.09, 0.09);

  const riskFactor =
    f.risk === "CRITICAL" ? 0.18 : f.risk === "HIGH" ? 0.34 : f.risk === "MEDIUM" ? 0.61 : f.risk === "LOW" ? 0.82 : 1;

  const last = (a: number[]) => a[a.length - 1] ?? 0;
  const spark = (a: number[]) => a.map((v, i) => ({ i, v: Math.round(v) }));

  const kpis: Kpi[] = [
    {
      key: "electricity",
      label: "Electricity Consumption",
      value: fmt(Math.round(last(electricity))),
      unit: "kWh",
      change: pctChange(electricity),
      context: period.label,
      spark: spark(electricity),
      tone: "neutral",
    },
    {
      key: "companies",
      label: "Registered Companies",
      value: fmt(Math.round(last(companies) * riskFactor)),
      change: pctChange(companies),
      context: `${f.district === "All districts" ? f.region : f.district} register`,
      spark: spark(companies),
      tone: "neutral",
    },
    {
      key: "highRisk",
      label: "High Risk Entities",
      value: fmt(Math.round(last(highRisk) * (f.risk === "All" ? 1 : riskFactor))),
      change: pctChange(highRisk),
      context: "Score ≥ 0.60",
      spark: spark(highRisk),
      tone: toneForChange(pctChange(highRisk)),
    },
    {
      key: "alerts",
      label: "Critical Alerts",
      value: fmt(Math.round(last(alertsSeries))),
      change: pctChange(alertsSeries),
      context: "Awaiting officer action",
      spark: spark(alertsSeries),
      tone: toneForChange(pctChange(alertsSeries)),
    },
    {
      key: "imports",
      label: "Declared Import Value",
      value: `TZS ${fmt(last(imports) / 1_000_000, 1)}M`,
      change: pctChange(imports),
      context: "TANCIS declarations",
      spark: spark(imports),
      tone: "neutral",
    },
    {
      key: "taxgap",
      label: "Tax Declaration Gap",
      value: `TZS ${fmt(last(taxGap) / 1_000_000, 1)}M`,
      change: pctChange(taxGap),
      context: "EFD sales vs declared",
      spark: spark(taxGap),
      tone: toneForChange(pctChange(taxGap)),
    },
  ];

  const labelFor = (i: number) => {
    if (period.unit === "month") {
      const months = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
      return months[i % 12];
    }
    if (period.unit === "week") return `W${i + 1}`;
    return `D${i + 1}`;
  };

  const utilityTrend = electricity.map((v, i) => ({
    label: labelFor(i),
    consumption: Math.round(v),
    expected: Math.round(v * (0.86 + ((sourceSeed + i) % 9) / 100)),
  }));

  const importTrend = imports.map((v, i) => ({
    label: labelFor(i),
    value: Math.round(v / 1_000_000),
  }));

  const taxTrend = taxGap.map((v, i) => ({
    label: labelFor(i),
    efd: Math.round((v * 3.4) / 1_000_000),
    declared: Math.round((v * 2.1) / 1_000_000),
  }));

  const employmentTrend = employees.map((v, i) => ({
    label: labelFor(i),
    nssf: Math.round(v),
    expected: Math.round(v * 1.24),
  }));

  const regional = (DISTRICTS[f.region === "All regions" ? "Dar es Salaam" : f.region] ?? []).map((d) => {
    const s = seedOf(f.region, d, f.source);
    const dw = scopeWeight(f.region === "All regions" ? "Dar es Salaam" : f.region, d);
    return {
      district: d,
      electricity: Math.round(4_299_000 * dw),
      companies: Math.round(4_211 * dw),
      imports: Math.round((18_400_000 * dw) / 1000),
      employees: Math.round(41_800 * dw),
      riskScore: Number((0.34 + ((s % 55) / 100)).toFixed(2)),
      alerts: Math.round(87 * dw) + (s % 5),
    };
  });

  const totalRecords = Math.round(1_284_221 * (0.4 + w));

  return {
    period,
    kpis,
    utilityTrend,
    importTrend,
    taxTrend,
    employmentTrend,
    regional,
    totalRecords,
    activeAlerts: Math.round(last(alertsSeries)),
  };
}

/** Data source connectivity — mock ingestion registry state. */
export const SOURCE_STATUS: { code: string; status: "Connected" | "Syncing" | "Offline"; latency: string }[] = [
  { code: "TANCIS", status: "Connected", latency: "1 min" },
  { code: "TANESCO", status: "Connected", latency: "2 min" },
  { code: "DAWASA", status: "Connected", latency: "6 min" },
  { code: "TRA / IDRAS", status: "Connected", latency: "3 min" },
  { code: "BRELA", status: "Connected", latency: "12 min" },
  { code: "NSSF", status: "Syncing", latency: "running" },
  { code: "TBS", status: "Connected", latency: "18 min" },
  { code: "NEMC", status: "Connected", latency: "24 min" },
  { code: "EFDMS", status: "Connected", latency: "4 min" },
];

/** Risk indicator breakdown used by the compact risk monitoring panel. */
export const RISK_MONITOR = [
  {
    company: "XYZ Traders Ltd",
    companyId: "CMP-000412",
    score: 0.87,
    level: "CRITICAL" as const,
    indicators: [
      { label: "Import gap", value: 92 },
      { label: "Utility anomaly", value: 84 },
      { label: "Tax mismatch", value: 66 },
      { label: "Employment mismatch", value: 48 },
    ],
  },
  {
    company: "ABC Manufacturing Co.",
    companyId: "CMP-000871",
    score: 0.74,
    level: "HIGH" as const,
    indicators: [
      { label: "Licence gap", value: 88 },
      { label: "Utility anomaly", value: 71 },
      { label: "Import gap", value: 54 },
      { label: "Tax mismatch", value: 39 },
    ],
  },
];
