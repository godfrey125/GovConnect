/**
 * IDCIS mock data layer.
 *
 * Shapes here mirror the REST contract the FastAPI backend will expose
 * (/api/v1/companies, /alerts, /investigations, ...). Swap the functions in
 * src/lib/api.ts for real fetch calls without touching components.
 */

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type Severity = "Low" | "Medium" | "High" | "Critical";

export interface Company {
  id: string;
  name: string;
  tin: string;
  brela: string;
  businessCode: string;
  classification: string;
  nature: string;
  address: string;
  region: string;
  district: string;
  sector: string;
  riskScore: number;
  riskLevel: RiskLevel;
  status: string;
  registeredOn: string;
  lat: number;
  lng: number;
}

export interface Alert {
  id: string;
  companyId: string;
  company: string;
  tin: string;
  riskScore: number;
  type: string;
  evidence: string;
  severity: Severity;
  officer: string;
  status: string;
  created: string;
  region: string;
  sector: string;
}

export interface Investigation {
  id: string;
  companyId: string;
  company: string;
  officer: string;
  riskScore: number;
  status: string;
  opened: string;
  due: string;
  region: string;
  documents: number;
  notes: number;
}

export interface DataSource {
  id: string;
  code: string;
  name: string;
  domain: string;
  status: "Connected" | "Degraded" | "Offline";
  lastSync: string;
  recordsImported: number;
  recordsUpdated: number;
  errors: number;
  frequency: string;
  mode: "API" | "SFTP File" | "Batch File";
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  entity: string;
  previous: string;
  next: string;
  ip: string;
  session: string;
  reason: string;
}

export const SYSTEM = {
  status: "Operational",
  lastSync: "25 Aug 2026, 21:42 EAT",
  lastSyncRelative: "2 min ago",
  lastLogin: "25 Aug 2026, 18:04 EAT",
  release: "IDCIS v4.2.1 · Build 20260825.3",
  officer: {
    name: "J. Mushi",
    fullName: "Joseph Mushi",
    role: "Compliance Officer",
    unit: "National Compliance Directorate",
    id: "OFC-4471",
  },
};

export const ROLES = [
  "Super Administrator",
  "System Administrator",
  "Compliance Officer",
  "Tax Officer",
  "Audit Officer",
  "Investigation Officer",
  "Data Officer",
  "Senior Management",
] as const;

export type Role = (typeof ROLES)[number];

export const KPIS = [
  { label: "Registered Companies", value: "24,816", delta: "+312 this quarter", tone: "neutral" },
  { label: "High-Risk Companies", value: "1,284", delta: "+48 vs last month", tone: "high" },
  { label: "Critical Alerts", value: "87", delta: "12 unassigned", tone: "critical" },
  { label: "Active Investigations", value: "214", delta: "37 in field verification", tone: "neutral" },
  { label: "Data Sources", value: "11", delta: "10 connected · 1 degraded", tone: "neutral" },
  { label: "Last Synchronization", value: "2 min ago", delta: "25 Aug 2026, 21:42 EAT", tone: "low" },
] as const;

export const RISK_DISTRIBUTION = [
  { level: "LOW" as RiskLevel, label: "Low Risk", percent: 68, count: 16875 },
  { level: "MEDIUM" as RiskLevel, label: "Medium Risk", percent: 21, count: 5211 },
  { level: "HIGH" as RiskLevel, label: "High Risk", percent: 8, count: 1985 },
  { level: "CRITICAL" as RiskLevel, label: "Critical", percent: 3, count: 745 },
];

export const RISK_FACTORS = [
  { factor: "Import-to-Industry Gap", weight: 30, contribution: 0.29, note: "Raw material volume inconsistent with declared wholesale activity" },
  { factor: "Utility Signature", weight: 25, contribution: 0.24, note: "Industrial-grade electricity profile on a non-industrial tariff" },
  { factor: "Employment Mismatch", weight: 20, contribution: 0.17, note: "NSSF headcount below estimated production workforce" },
  { factor: "Permit Gap", weight: 15, contribution: 0.12, note: "No production licence or TBS certification on record" },
  { factor: "Tax Anomaly", weight: 10, contribution: 0.05, note: "EFD sales exceed declared revenue by a factor of eight" },
];

export const RISK_TREND = [
  { month: "Sep", low: 70, medium: 20, high: 7, critical: 3, alerts: 54 },
  { month: "Oct", low: 70, medium: 20, high: 7, critical: 3, alerts: 61 },
  { month: "Nov", low: 69, medium: 21, high: 7, critical: 3, alerts: 58 },
  { month: "Dec", low: 69, medium: 21, high: 7, critical: 3, alerts: 66 },
  { month: "Jan", low: 69, medium: 21, high: 8, critical: 2, alerts: 72 },
  { month: "Feb", low: 68, medium: 21, high: 8, critical: 3, alerts: 78 },
  { month: "Mar", low: 68, medium: 21, high: 8, critical: 3, alerts: 74 },
  { month: "Apr", low: 68, medium: 21, high: 8, critical: 3, alerts: 81 },
  { month: "May", low: 68, medium: 21, high: 8, critical: 3, alerts: 79 },
  { month: "Jun", low: 68, medium: 21, high: 8, critical: 3, alerts: 84 },
  { month: "Jul", low: 68, medium: 21, high: 8, critical: 3, alerts: 88 },
  { month: "Aug", low: 68, medium: 21, high: 8, critical: 3, alerts: 87 },
];

export const SECTOR_RISK = [
  { sector: "Wholesale", companies: 5210, high: 412, critical: 121 },
  { sector: "Manufacturing", companies: 3184, high: 386, critical: 168 },
  { sector: "Construction", companies: 2740, high: 214, critical: 87 },
  { sector: "Agro-processing", companies: 1962, high: 168, critical: 61 },
  { sector: "Chemicals", companies: 884, high: 142, critical: 74 },
  { sector: "Textiles", companies: 1121, high: 118, critical: 44 },
];

export const REGIONS = [
  "Dar es Salaam",
  "Arusha",
  "Mwanza",
  "Dodoma",
  "Mbeya",
  "Tanga",
  "Morogoro",
  "Kilimanjaro",
];

export const SECTORS = ["Wholesale", "Manufacturing", "Construction", "Agro-processing", "Chemicals", "Textiles"];

export const OFFICERS = ["J. Mushi", "A. Kileo", "R. Massawe", "S. Nyerere", "F. Chuwa", "P. Mgeni", "Unassigned"];

export const ALERT_TYPES = [
  "Production License Gap",
  "Utility Signature Anomaly",
  "Employment Mismatch",
  "Import-to-Industry Gap",
  "Tax Revenue Gap",
  "Unregistered Production Site",
  "Environmental Permit Gap",
  "Standards Certification Gap",
];

export const companies: Company[] = [
  {
    id: "CMP-000412",
    name: "XYZ Traders Ltd",
    tin: "101-234-567",
    brela: "BRELA-118472",
    businessCode: "G4610",
    classification: "Wholesale",
    nature: "Wholesale trade of construction and chemical inputs",
    address: "Plot 42, Nyerere Road, Temeke Industrial Area, Dar es Salaam",
    region: "Dar es Salaam",
    district: "Temeke",
    sector: "Wholesale",
    riskScore: 0.87,
    riskLevel: "CRITICAL",
    status: "Under Investigation",
    registeredOn: "14 Mar 2018",
    lat: -6.86,
    lng: 39.27,
  },
  {
    id: "CMP-000871",
    name: "Kilimanjaro Agro Mills Ltd",
    tin: "112-908-334",
    brela: "BRELA-204118",
    businessCode: "C1061",
    classification: "Manufacturing",
    nature: "Grain milling and packaging",
    address: "Industrial Road 7, Moshi, Kilimanjaro",
    region: "Kilimanjaro",
    district: "Moshi Urban",
    sector: "Agro-processing",
    riskScore: 0.74,
    riskLevel: "HIGH",
    status: "Active Monitoring",
    registeredOn: "02 Aug 2015",
    lat: -3.35,
    lng: 37.34,
  },
  {
    id: "CMP-001204",
    name: "Coastal Chemicals & Solvents Co.",
    tin: "128-441-020",
    brela: "BRELA-330991",
    businessCode: "C2011",
    classification: "Manufacturing",
    nature: "Blending of industrial solvents",
    address: "Mikocheni Light Industrial Zone, Kinondoni, Dar es Salaam",
    region: "Dar es Salaam",
    district: "Kinondoni",
    sector: "Chemicals",
    riskScore: 0.91,
    riskLevel: "CRITICAL",
    status: "Field Verification",
    registeredOn: "19 Nov 2019",
    lat: -6.76,
    lng: 39.25,
  },
  {
    id: "CMP-001655",
    name: "Mwanza Steel Fabricators Ltd",
    tin: "134-772-118",
    brela: "BRELA-411203",
    businessCode: "C2511",
    classification: "Manufacturing",
    nature: "Structural metal fabrication",
    address: "Nyakato Industrial Area, Ilemela, Mwanza",
    region: "Mwanza",
    district: "Ilemela",
    sector: "Manufacturing",
    riskScore: 0.62,
    riskLevel: "HIGH",
    status: "Active Monitoring",
    registeredOn: "07 Jun 2016",
    lat: -2.47,
    lng: 32.92,
  },
  {
    id: "CMP-002019",
    name: "Arusha Textile Works Ltd",
    tin: "141-330-905",
    brela: "BRELA-500114",
    businessCode: "C1311",
    classification: "Manufacturing",
    nature: "Cotton spinning and finishing",
    address: "Unga Ltd Road, Arusha City",
    region: "Arusha",
    district: "Arusha Urban",
    sector: "Textiles",
    riskScore: 0.41,
    riskLevel: "MEDIUM",
    status: "Compliant",
    registeredOn: "23 Jan 2012",
    lat: -3.37,
    lng: 36.68,
  },
  {
    id: "CMP-002344",
    name: "Dodoma Cement Distributors Ltd",
    tin: "150-118-772",
    brela: "BRELA-561220",
    businessCode: "G4663",
    classification: "Wholesale",
    nature: "Distribution of cement and aggregates",
    address: "Area C, Dodoma City",
    region: "Dodoma",
    district: "Dodoma Urban",
    sector: "Construction",
    riskScore: 0.29,
    riskLevel: "LOW",
    status: "Compliant",
    registeredOn: "11 Sep 2020",
    lat: -6.17,
    lng: 35.74,
  },
  {
    id: "CMP-002810",
    name: "Mbeya Highland Packers Ltd",
    tin: "158-902-441",
    brela: "BRELA-604417",
    businessCode: "C1030",
    classification: "Manufacturing",
    nature: "Fruit and vegetable processing",
    address: "Iyunga Industrial Estate, Mbeya",
    region: "Mbeya",
    district: "Mbeya City",
    sector: "Agro-processing",
    riskScore: 0.55,
    riskLevel: "MEDIUM",
    status: "Active Monitoring",
    registeredOn: "30 Apr 2017",
    lat: -8.91,
    lng: 33.46,
  },
  {
    id: "CMP-003077",
    name: "Tanga Marine Supplies Ltd",
    tin: "163-220-118",
    brela: "BRELA-660882",
    businessCode: "G4669",
    classification: "Wholesale",
    nature: "Marine equipment and lubricants",
    address: "Port Road, Tanga City",
    region: "Tanga",
    district: "Tanga City",
    sector: "Wholesale",
    riskScore: 0.68,
    riskLevel: "HIGH",
    status: "Under Investigation",
    registeredOn: "16 Feb 2019",
    lat: -5.07,
    lng: 39.1,
  },
  {
    id: "CMP-003511",
    name: "Morogoro Plastics Industries Ltd",
    tin: "170-441-336",
    brela: "BRELA-712004",
    businessCode: "C2220",
    classification: "Manufacturing",
    nature: "Plastic packaging manufacture",
    address: "Kihonda Industrial Area, Morogoro",
    region: "Morogoro",
    district: "Morogoro Urban",
    sector: "Manufacturing",
    riskScore: 0.83,
    riskLevel: "CRITICAL",
    status: "Under Investigation",
    registeredOn: "05 Jul 2014",
    lat: -6.82,
    lng: 37.66,
  },
  {
    id: "CMP-003982",
    name: "Uhuru Construction Holdings Ltd",
    tin: "178-118-004",
    brela: "BRELA-780551",
    businessCode: "F4100",
    classification: "Construction",
    nature: "Civil works contracting",
    address: "Ubungo, Dar es Salaam",
    region: "Dar es Salaam",
    district: "Ubungo",
    sector: "Construction",
    riskScore: 0.36,
    riskLevel: "MEDIUM",
    status: "Compliant",
    registeredOn: "28 Oct 2013",
    lat: -6.79,
    lng: 39.21,
  },
  {
    id: "CMP-004120",
    name: "Serengeti Beverages Co. Ltd",
    tin: "182-556-991",
    brela: "BRELA-800213",
    businessCode: "C1104",
    classification: "Manufacturing",
    nature: "Soft drink bottling",
    address: "Nyakato Road, Mwanza",
    region: "Mwanza",
    district: "Nyamagana",
    sector: "Manufacturing",
    riskScore: 0.22,
    riskLevel: "LOW",
    status: "Compliant",
    registeredOn: "09 Dec 2011",
    lat: -2.52,
    lng: 32.9,
  },
  {
    id: "CMP-004488",
    name: "Pwani Timber & Board Ltd",
    tin: "190-004-221",
    brela: "BRELA-844190",
    businessCode: "C1621",
    classification: "Manufacturing",
    nature: "Plywood and board manufacture",
    address: "Kibaha, Pwani",
    region: "Dar es Salaam",
    district: "Kibaha",
    sector: "Manufacturing",
    riskScore: 0.79,
    riskLevel: "HIGH",
    status: "Pending Review",
    registeredOn: "21 May 2018",
    lat: -6.77,
    lng: 38.92,
  },
];

export const alerts: Alert[] = [
  { id: "ALT-2026-001", companyId: "CMP-000412", company: "XYZ Traders Ltd", tin: "101-234-567", riskScore: 0.87, type: "Production License Gap", evidence: "Multiple indicators", severity: "Critical", officer: "J. Mushi", status: "Open", created: "25 Aug 2026", region: "Dar es Salaam", sector: "Wholesale" },
  { id: "ALT-2026-002", companyId: "CMP-001204", company: "Coastal Chemicals & Solvents Co.", tin: "128-441-020", riskScore: 0.91, type: "Environmental Permit Gap", evidence: "NEMC + utility", severity: "Critical", officer: "A. Kileo", status: "Under Investigation", created: "25 Aug 2026", region: "Dar es Salaam", sector: "Chemicals" },
  { id: "ALT-2026-003", companyId: "CMP-003511", company: "Morogoro Plastics Industries Ltd", tin: "170-441-336", riskScore: 0.83, type: "Tax Revenue Gap", evidence: "EFD vs returns", severity: "Critical", officer: "R. Massawe", status: "Assigned", created: "24 Aug 2026", region: "Morogoro", sector: "Manufacturing" },
  { id: "ALT-2026-004", companyId: "CMP-004488", company: "Pwani Timber & Board Ltd", tin: "190-004-221", riskScore: 0.79, type: "Utility Signature Anomaly", evidence: "TANESCO profile", severity: "High", officer: "S. Nyerere", status: "Open", created: "24 Aug 2026", region: "Dar es Salaam", sector: "Manufacturing" },
  { id: "ALT-2026-005", companyId: "CMP-000871", company: "Kilimanjaro Agro Mills Ltd", tin: "112-908-334", riskScore: 0.74, type: "Employment Mismatch", evidence: "NSSF vs output", severity: "High", officer: "F. Chuwa", status: "Under Investigation", created: "23 Aug 2026", region: "Kilimanjaro", sector: "Agro-processing" },
  { id: "ALT-2026-006", companyId: "CMP-003077", company: "Tanga Marine Supplies Ltd", tin: "163-220-118", riskScore: 0.68, type: "Import-to-Industry Gap", evidence: "TANCIS declarations", severity: "High", officer: "Unassigned", status: "Open", created: "23 Aug 2026", region: "Tanga", sector: "Wholesale" },
  { id: "ALT-2026-007", companyId: "CMP-001655", company: "Mwanza Steel Fabricators Ltd", tin: "134-772-118", riskScore: 0.62, type: "Standards Certification Gap", evidence: "TBS registry", severity: "High", officer: "P. Mgeni", status: "Pending Review", created: "22 Aug 2026", region: "Mwanza", sector: "Manufacturing" },
  { id: "ALT-2026-008", companyId: "CMP-002810", company: "Mbeya Highland Packers Ltd", tin: "158-902-441", riskScore: 0.55, type: "Utility Signature Anomaly", evidence: "DAWASA + TANESCO", severity: "Medium", officer: "A. Kileo", status: "Assigned", created: "22 Aug 2026", region: "Mbeya", sector: "Agro-processing" },
  { id: "ALT-2026-009", companyId: "CMP-002019", company: "Arusha Textile Works Ltd", tin: "141-330-905", riskScore: 0.41, type: "Import-to-Industry Gap", evidence: "HS code drift", severity: "Medium", officer: "J. Mushi", status: "Resolved", created: "21 Aug 2026", region: "Arusha", sector: "Textiles" },
  { id: "ALT-2026-010", companyId: "CMP-003982", company: "Uhuru Construction Holdings Ltd", tin: "178-118-004", riskScore: 0.36, type: "Employment Mismatch", evidence: "NSSF filings", severity: "Medium", officer: "R. Massawe", status: "Resolved", created: "20 Aug 2026", region: "Dar es Salaam", sector: "Construction" },
  { id: "ALT-2026-011", companyId: "CMP-002344", company: "Dodoma Cement Distributors Ltd", tin: "150-118-772", riskScore: 0.29, type: "Tax Revenue Gap", evidence: "Return variance", severity: "Low", officer: "F. Chuwa", status: "Closed", created: "19 Aug 2026", region: "Dodoma", sector: "Construction" },
  { id: "ALT-2026-012", companyId: "CMP-004120", company: "Serengeti Beverages Co. Ltd", tin: "182-556-991", riskScore: 0.22, type: "Unregistered Production Site", evidence: "Geospatial overlay", severity: "Low", officer: "P. Mgeni", status: "Closed", created: "18 Aug 2026", region: "Mwanza", sector: "Manufacturing" },
];

export const investigations: Investigation[] = [
  { id: "INV-2026-0012", companyId: "CMP-000412", company: "XYZ Traders Ltd", officer: "J. Mushi", riskScore: 0.87, status: "Field Verification", opened: "20 Aug 2026", due: "01 Sep 2026", region: "Dar es Salaam", documents: 14, notes: 9 },
  { id: "INV-2026-0013", companyId: "CMP-001204", company: "Coastal Chemicals & Solvents Co.", officer: "A. Kileo", riskScore: 0.91, status: "Under Investigation", opened: "21 Aug 2026", due: "03 Sep 2026", region: "Dar es Salaam", documents: 11, notes: 6 },
  { id: "INV-2026-0014", companyId: "CMP-003511", company: "Morogoro Plastics Industries Ltd", officer: "R. Massawe", riskScore: 0.83, status: "Assigned", opened: "22 Aug 2026", due: "05 Sep 2026", region: "Morogoro", documents: 5, notes: 2 },
  { id: "INV-2026-0015", companyId: "CMP-003077", company: "Tanga Marine Supplies Ltd", officer: "S. Nyerere", riskScore: 0.68, status: "New", opened: "24 Aug 2026", due: "07 Sep 2026", region: "Tanga", documents: 2, notes: 0 },
  { id: "INV-2026-0016", companyId: "CMP-000871", company: "Kilimanjaro Agro Mills Ltd", officer: "F. Chuwa", riskScore: 0.74, status: "Pending Review", opened: "12 Aug 2026", due: "29 Aug 2026", region: "Kilimanjaro", documents: 18, notes: 12 },
  { id: "INV-2026-0017", companyId: "CMP-001655", company: "Mwanza Steel Fabricators Ltd", officer: "P. Mgeni", riskScore: 0.62, status: "Resolved", opened: "02 Aug 2026", due: "24 Aug 2026", region: "Mwanza", documents: 22, notes: 15 },
  { id: "INV-2026-0018", companyId: "CMP-002810", company: "Mbeya Highland Packers Ltd", officer: "A. Kileo", riskScore: 0.55, status: "Closed", opened: "18 Jul 2026", due: "08 Aug 2026", region: "Mbeya", documents: 26, notes: 19 },
];

export const INVESTIGATION_STATUSES = [
  "New",
  "Assigned",
  "Under Investigation",
  "Field Verification",
  "Pending Review",
  "Resolved",
  "Closed",
];

export const dataSources: DataSource[] = [
  { id: "DS-01", code: "TRA / IDRAS", name: "Tanzania Revenue Authority", domain: "Taxation", status: "Connected", lastSync: "25 Aug 2026 21:42", recordsImported: 1284221, recordsUpdated: 18442, errors: 0, frequency: "Every 15 minutes", mode: "API" },
  { id: "DS-02", code: "TANCIS", name: "Customs Integrated System", domain: "Imports", status: "Connected", lastSync: "25 Aug 2026 21:40", recordsImported: 884190, recordsUpdated: 9120, errors: 3, frequency: "Hourly", mode: "API" },
  { id: "DS-03", code: "TANESCO", name: "National Electricity Supply", domain: "Utilities", status: "Connected", lastSync: "25 Aug 2026 21:30", recordsImported: 2210448, recordsUpdated: 41208, errors: 12, frequency: "Daily 02:00", mode: "SFTP File" },
  { id: "DS-04", code: "DAWASA", name: "Water & Sanitation Authority", domain: "Utilities", status: "Connected", lastSync: "25 Aug 2026 20:15", recordsImported: 640882, recordsUpdated: 7314, errors: 1, frequency: "Daily 02:00", mode: "SFTP File" },
  { id: "DS-05", code: "TPDC", name: "Petroleum Development Corp.", domain: "Fuel", status: "Degraded", lastSync: "25 Aug 2026 14:02", recordsImported: 118004, recordsUpdated: 902, errors: 148, frequency: "Every 6 hours", mode: "API" },
  { id: "DS-06", code: "BRELA", name: "Business Registrations Agency", domain: "Registration", status: "Connected", lastSync: "25 Aug 2026 21:12", recordsImported: 424118, recordsUpdated: 3120, errors: 0, frequency: "Daily 01:00", mode: "API" },
  { id: "DS-07", code: "Halmashauri", name: "Local Government Councils", domain: "Permits", status: "Connected", lastSync: "25 Aug 2026 19:48", recordsImported: 208441, recordsUpdated: 1884, errors: 7, frequency: "Weekly", mode: "Batch File" },
  { id: "DS-08", code: "NSSF", name: "National Social Security Fund", domain: "Employment", status: "Connected", lastSync: "25 Aug 2026 21:05", recordsImported: 1911204, recordsUpdated: 22410, errors: 2, frequency: "Daily 03:00", mode: "API" },
  { id: "DS-09", code: "NEMC", name: "Environment Management Council", domain: "Environment", status: "Connected", lastSync: "25 Aug 2026 18:30", recordsImported: 94112, recordsUpdated: 640, errors: 0, frequency: "Weekly", mode: "API" },
  { id: "DS-10", code: "TBS", name: "Bureau of Standards", domain: "Standards", status: "Connected", lastSync: "25 Aug 2026 20:50", recordsImported: 132880, recordsUpdated: 1120, errors: 4, frequency: "Daily 04:00", mode: "API" },
  { id: "DS-11", code: "EFDMS", name: "Electronic Fiscal Device System", domain: "Sales", status: "Connected", lastSync: "25 Aug 2026 21:42", recordsImported: 8442190, recordsUpdated: 220144, errors: 31, frequency: "Every 5 minutes", mode: "API" },
];

export const INGESTION_STAGES = [
  { stage: "Received", records: 1284221, percent: 100 },
  { stage: "Validated", records: 1278004, percent: 99.5 },
  { stage: "Normalized", records: 1271882, percent: 99 },
  { stage: "Deduplicated", records: 1204118, percent: 93.8 },
  { stage: "Entity Matched", records: 1188442, percent: 92.5 },
  { stage: "Stored", records: 1188120, percent: 92.5 },
  { stage: "Processed", records: 1187904, percent: 92.5 },
  { stage: "Failed", records: 6317, percent: 0.5 },
];

export const INGESTION_BATCHES = [
  { id: "BATCH-20260825-114", source: "EFDMS", received: 244118, processed: 243902, duplicates: 118, errors: 98, matched: 241004, duration: "04m 12s", status: "Completed" },
  { id: "BATCH-20260825-113", source: "TRA / IDRAS", received: 188442, processed: 188400, duplicates: 22, errors: 20, matched: 187112, duration: "03m 44s", status: "Completed" },
  { id: "BATCH-20260825-112", source: "TANESCO", received: 412008, processed: 409884, duplicates: 1204, errors: 920, matched: 402118, duration: "11m 08s", status: "Completed with errors" },
  { id: "BATCH-20260825-111", source: "TPDC", received: 18004, processed: 12118, duplicates: 44, errors: 5842, matched: 11884, duration: "06m 51s", status: "Failed" },
  { id: "BATCH-20260825-110", source: "NSSF", received: 220144, processed: 220102, duplicates: 12, errors: 30, matched: 219004, duration: "05m 22s", status: "Completed" },
  { id: "BATCH-20260825-109", source: "TANCIS", received: 91204, processed: 91180, duplicates: 8, errors: 16, matched: 90884, duration: "02m 18s", status: "Completed" },
];

export const ENTITY_CANDIDATES = [
  { id: "ER-88412", source: "TRA", identifier: "TIN 101-234-567", name: "XYZ TRADERS LIMITED", tin: "101-234-567", registration: "—", address: "Plot 42 Nyerere Rd, Temeke", confidence: 0.99, decision: "Confirmed" },
  { id: "ER-88413", source: "BRELA", identifier: "REG 118472", name: "X.Y.Z Traders Ltd", tin: "101-234-567", registration: "BRELA-118472", address: "Plot 42, Nyerere Road, Temeke", confidence: 0.96, decision: "Confirmed" },
  { id: "ER-88414", source: "TANCIS", identifier: "IMP 4471902", name: "XYZ TRADERS", tin: "101234567", registration: "—", address: "Nyerere Rd, DSM", confidence: 0.88, decision: "Pending" },
  { id: "ER-88415", source: "TANESCO", identifier: "MTR 8841-2290", name: "XYZ Traders (Temeke)", tin: "—", registration: "—", address: "Plot 42 Temeke Ind. Area", confidence: 0.72, decision: "Pending" },
  { id: "ER-88416", source: "NSSF", identifier: "EMP 220-4471", name: "XYZ Traders Co Ltd", tin: "101-234-567", registration: "—", address: "Temeke, Dar es Salaam", confidence: 0.81, decision: "Pending" },
  { id: "ER-88417", source: "TBS", identifier: "CERT —", name: "XYZ Trading Ltd", tin: "101-234-999", registration: "BRELA-118902", address: "Kurasini, Dar es Salaam", confidence: 0.34, decision: "Rejected" },
  { id: "ER-88418", source: "NEMC", identifier: "ENV 90112", name: "XYZ Traders Limited", tin: "—", registration: "BRELA-118472", address: "Temeke Industrial Area", confidence: 0.77, decision: "Pending" },
];

export const auditTrail: AuditEntry[] = [
  { id: "AUD-991204", timestamp: "25 Aug 2026 21:42", user: "Officer J. Mushi", role: "Compliance Officer", action: "Updated Investigation Status", entity: "Case: INV-2026-0012", previous: "Under Investigation", next: "Field Verification", ip: "10.22.4.118", session: "SES-4471-A", reason: "Field team dispatched to Temeke site" },
  { id: "AUD-991203", timestamp: "25 Aug 2026 21:18", user: "Officer A. Kileo", role: "Investigation Officer", action: "Attached Evidence Document", entity: "Case: INV-2026-0013", previous: "10 documents", next: "11 documents", ip: "10.22.4.204", session: "SES-2210-B", reason: "NEMC inspection report received" },
  { id: "AUD-991202", timestamp: "25 Aug 2026 20:55", user: "System", role: "System Administrator", action: "Data Source Synchronisation", entity: "Source: EFDMS", previous: "Last sync 20:50", next: "Last sync 20:55", ip: "127.0.0.1", session: "SES-SYS-01", reason: "Scheduled 5-minute interval" },
  { id: "AUD-991201", timestamp: "25 Aug 2026 20:31", user: "Officer R. Massawe", role: "Tax Officer", action: "Reassigned Alert", entity: "Alert: ALT-2026-003", previous: "Unassigned", next: "R. Massawe", ip: "10.22.5.71", session: "SES-8841-C", reason: "Sector caseload rebalancing" },
  { id: "AUD-991200", timestamp: "25 Aug 2026 19:44", user: "Officer S. Nyerere", role: "Compliance Officer", action: "Confirmed Entity Match", entity: "Record: ER-88413", previous: "Pending", next: "Confirmed", ip: "10.22.4.15", session: "SES-1120-D", reason: "Registration number and address corroborated" },
  { id: "AUD-991199", timestamp: "25 Aug 2026 18:20", user: "Administrator M. Lyimo", role: "Super Administrator", action: "Modified Role Permission", entity: "Role: Data Officer", previous: "Reports: read", next: "Reports: read, export", ip: "10.22.1.2", session: "SES-0001-Z", reason: "Directorate memo 2026/08/14" },
  { id: "AUD-991198", timestamp: "25 Aug 2026 17:02", user: "Officer F. Chuwa", role: "Audit Officer", action: "Generated Report", entity: "Report: Regional Intelligence — Mbeya", previous: "—", next: "RPT-2026-0884 (PDF)", ip: "10.22.6.33", session: "SES-6620-E", reason: "Quarterly directorate submission" },
  { id: "AUD-991197", timestamp: "25 Aug 2026 16:41", user: "Officer J. Mushi", role: "Compliance Officer", action: "Recorded Risk Override", entity: "Company: CMP-004488", previous: "0.71", next: "0.79", ip: "10.22.4.118", session: "SES-4471-A", reason: "Manual utility anomaly confirmation" },
];

/* ---- Company intelligence detail (XYZ Traders Ltd baseline) ---- */

export const importSeries = [
  { month: "Sep 25", value: 22, containers: 8, rawMaterial: 18 },
  { month: "Oct 25", value: 28, containers: 11, rawMaterial: 24 },
  { month: "Nov 25", value: 31, containers: 12, rawMaterial: 27 },
  { month: "Dec 25", value: 40, containers: 15, rawMaterial: 36 },
  { month: "Jan 26", value: 36, containers: 14, rawMaterial: 31 },
  { month: "Feb 26", value: 44, containers: 17, rawMaterial: 39 },
  { month: "Mar 26", value: 39, containers: 15, rawMaterial: 34 },
  { month: "Apr 26", value: 42, containers: 16, rawMaterial: 37 },
  { month: "May 26", value: 38, containers: 14, rawMaterial: 33 },
  { month: "Jun 26", value: 45, containers: 18, rawMaterial: 41 },
  { month: "Jul 26", value: 48, containers: 19, rawMaterial: 43 },
  { month: "Aug 26", value: 37, containers: 15, rawMaterial: 32 },
];

export const hsCodes = [
  { code: "3902.10", description: "Polypropylene, primary form", value: "TZS 118.4M", containers: 42, share: "26%" },
  { code: "2523.29", description: "Portland cement, other", value: "TZS 96.2M", containers: 38, share: "21%" },
  { code: "3208.90", description: "Paints and varnishes, other", value: "TZS 74.8M", containers: 21, share: "17%" },
  { code: "7208.51", description: "Flat-rolled iron, hot-rolled", value: "TZS 63.1M", containers: 27, share: "14%" },
  { code: "2811.19", description: "Inorganic acids, other", value: "TZS 51.9M", containers: 14, share: "12%" },
  { code: "3506.91", description: "Adhesives, prepared", value: "TZS 45.6M", containers: 12, share: "10%" },
];

export const utilitySeries = [
  { month: "Sep 25", electricity: 38200, water: 1180, fuel: 8200, cost: 21.4 },
  { month: "Oct 25", electricity: 39800, water: 1240, fuel: 8600, cost: 22.1 },
  { month: "Nov 25", electricity: 41200, water: 1290, fuel: 9100, cost: 23.0 },
  { month: "Dec 25", electricity: 44100, water: 1380, fuel: 9800, cost: 24.6 },
  { month: "Jan 26", electricity: 42600, water: 1320, fuel: 9400, cost: 23.8 },
  { month: "Feb 26", electricity: 45300, water: 1410, fuel: 10100, cost: 25.2 },
  { month: "Mar 26", electricity: 43900, water: 1360, fuel: 9700, cost: 24.4 },
  { month: "Apr 26", electricity: 46100, water: 1440, fuel: 10400, cost: 25.9 },
  { month: "May 26", electricity: 44800, water: 1400, fuel: 10000, cost: 25.1 },
  { month: "Jun 26", electricity: 47200, water: 1470, fuel: 10800, cost: 26.5 },
  { month: "Jul 26", electricity: 46400, water: 1450, fuel: 10500, cost: 26.0 },
  { month: "Aug 26", electricity: 45000, water: 1420, fuel: 10200, cost: 25.4 },
];

export const taxSeries = [
  { month: "Mar 26", efd: 112, declared: 14, vat: 2.5 },
  { month: "Apr 26", efd: 118, declared: 15, vat: 2.7 },
  { month: "May 26", efd: 121, declared: 14, vat: 2.5 },
  { month: "Jun 26", efd: 126, declared: 16, vat: 2.9 },
  { month: "Jul 26", efd: 124, declared: 15, vat: 2.7 },
  { month: "Aug 26", efd: 120, declared: 15, vat: 2.7 },
];

export const EVIDENCE = [
  { label: "Raw material imports", value: "TZS 450M", source: "TANCIS", period: "12 months", flag: "high" as const },
  { label: "TANESCO consumption", value: "45,000 kWh/month", source: "TANESCO", period: "Aug 2026", flag: "high" as const },
  { label: "NSSF employees", value: "34", source: "NSSF", period: "Aug 2026", flag: "medium" as const },
  { label: "Production license", value: "Not found", source: "Halmashauri", period: "Current", flag: "critical" as const },
  { label: "TBS certification", value: "Not found", source: "TBS", period: "Current", flag: "critical" as const },
  { label: "EFD sales", value: "TZS 120M/month", source: "EFDMS", period: "Aug 2026", flag: "high" as const },
  { label: "Declared revenue", value: "TZS 15M/month", source: "TRA / IDRAS", period: "Aug 2026", flag: "critical" as const },
];

export const RECOMMENDED_ACTION = {
  action: "Field audit within 7 days",
  rule: "RULE-IND-014 — Industrial activity without production authorisation",
  owner: "Compliance Officer, Temeke District",
  deadline: "01 Sep 2026",
  steps: [
    "Dispatch field verification team to Plot 42, Nyerere Road, Temeke.",
    "Verify presence of production machinery and raw material stock.",
    "Request production licence and TBS certification documentation on site.",
    "Reconcile EFD terminal records against declared VAT returns for 12 months.",
    "Record findings and attach photographic evidence to case INV-2026-0012.",
  ],
};

export const REPORT_TYPES = [
  { id: "RPT-COMP", name: "Compliance Report", scope: "National / Regional", frequency: "Monthly", lastRun: "01 Aug 2026", owner: "Compliance Directorate" },
  { id: "RPT-RISK", name: "Risk Report", scope: "National", frequency: "Weekly", lastRun: "24 Aug 2026", owner: "Risk Intelligence Unit" },
  { id: "RPT-REGI", name: "Regional Intelligence Report", scope: "Per region", frequency: "Monthly", lastRun: "01 Aug 2026", owner: "Regional Offices" },
  { id: "RPT-SECT", name: "Sector Analysis", scope: "Per ISIC sector", frequency: "Quarterly", lastRun: "01 Jul 2026", owner: "Policy & Analysis" },
  { id: "RPT-IMPT", name: "Import Analysis", scope: "TANCIS declarations", frequency: "Monthly", lastRun: "01 Aug 2026", owner: "Customs Liaison" },
  { id: "RPT-TAXA", name: "Tax Anomaly Report", scope: "EFD vs returns", frequency: "Weekly", lastRun: "24 Aug 2026", owner: "Tax Directorate" },
  { id: "RPT-UTIL", name: "Utility Anomaly Report", scope: "TANESCO / DAWASA / TPDC", frequency: "Monthly", lastRun: "01 Aug 2026", owner: "Utilities Liaison" },
  { id: "RPT-INVS", name: "Investigation Report", scope: "Per case", frequency: "On demand", lastRun: "25 Aug 2026", owner: "Investigation Directorate" },
  { id: "RPT-AUDT", name: "Audit Report", scope: "System-wide", frequency: "Quarterly", lastRun: "01 Jul 2026", owner: "Internal Audit" },
];

export const GENERATED_REPORTS = [
  { id: "RPT-2026-0884", name: "Regional Intelligence — Mbeya", generated: "25 Aug 2026 17:02", by: "F. Chuwa", format: "PDF", size: "2.4 MB", status: "Available" },
  { id: "RPT-2026-0883", name: "Tax Anomaly — Week 34", generated: "24 Aug 2026 08:15", by: "R. Massawe", format: "Excel", size: "1.1 MB", status: "Available" },
  { id: "RPT-2026-0882", name: "Risk Report — National", generated: "24 Aug 2026 06:00", by: "System", format: "PDF", size: "5.8 MB", status: "Available" },
  { id: "RPT-2026-0881", name: "Utility Anomaly — Dar es Salaam", generated: "22 Aug 2026 11:40", by: "A. Kileo", format: "CSV", size: "640 KB", status: "Available" },
  { id: "RPT-2026-0880", name: "Investigation Report — INV-2026-0017", generated: "21 Aug 2026 15:22", by: "P. Mgeni", format: "PDF", size: "3.2 MB", status: "Archived" },
];

export const ROLE_MATRIX = [
  { role: "Super Administrator", modules: "All modules", sensitive: "Full", actions: "Create, read, update, delete, configure", users: 2 },
  { role: "System Administrator", modules: "Administration, Data Sources, Imports, Audit", sensitive: "Restricted", actions: "Configure, monitor, reprocess", users: 6 },
  { role: "Compliance Officer", modules: "Dashboard, Companies, Risk, Alerts, Investigations, Reports", sensitive: "Case-scoped", actions: "Review, assign, record action", users: 148 },
  { role: "Tax Officer", modules: "Dashboard, Companies, Tax Intelligence, Alerts, Reports", sensitive: "Tax records", actions: "Review, escalate", users: 92 },
  { role: "Audit Officer", modules: "Audit Trail, Reports, Companies (read)", sensitive: "Full read", actions: "Read, export", users: 21 },
  { role: "Investigation Officer", modules: "Investigations, Alerts, Companies, Geospatial", sensitive: "Case-scoped", actions: "Investigate, attach evidence, resolve", users: 64 },
  { role: "Data Officer", modules: "Data Sources, Imports, Entity Resolution", sensitive: "None", actions: "Ingest, reprocess, resolve entities", users: 18 },
  { role: "Senior Management", modules: "Dashboard, Reports, Risk Intelligence", sensitive: "Aggregate only", actions: "Read, export", users: 11 },
];

export const SESSION_LOG = [
  { user: "J. Mushi", role: "Compliance Officer", ip: "10.22.4.118", started: "25 Aug 2026 18:04", status: "Active", mfa: "Verified" },
  { user: "A. Kileo", role: "Investigation Officer", ip: "10.22.4.204", started: "25 Aug 2026 17:12", status: "Active", mfa: "Verified" },
  { user: "M. Lyimo", role: "Super Administrator", ip: "10.22.1.2", started: "25 Aug 2026 16:40", status: "Active", mfa: "Verified" },
  { user: "R. Massawe", role: "Tax Officer", ip: "10.22.5.71", started: "25 Aug 2026 14:02", status: "Expired", mfa: "Verified" },
  { user: "F. Chuwa", role: "Audit Officer", ip: "10.22.6.33", started: "25 Aug 2026 09:18", status: "Signed out", mfa: "Verified" },
];

export const UTILITY_ANOMALIES = [
  { id: "UTA-4471", company: "XYZ Traders Ltd", utility: "Electricity", tariff: "T2 Commercial", observed: "45,000 kWh/mo", expected: "6,500 kWh/mo", deviation: "+592%", severity: "Critical" as Severity },
  { id: "UTA-4472", company: "Coastal Chemicals & Solvents Co.", utility: "Water", tariff: "Commercial", observed: "3,980 m³/mo", expected: "820 m³/mo", deviation: "+385%", severity: "Critical" as Severity },
  { id: "UTA-4473", company: "Pwani Timber & Board Ltd", utility: "Electricity", tariff: "T1 Domestic", observed: "18,400 kWh/mo", expected: "2,100 kWh/mo", deviation: "+776%", severity: "High" as Severity },
  { id: "UTA-4474", company: "Mbeya Highland Packers Ltd", utility: "Fuel", tariff: "Bulk industrial", observed: "22,100 L/mo", expected: "14,000 L/mo", deviation: "+58%", severity: "Medium" as Severity },
  { id: "UTA-4475", company: "Mwanza Steel Fabricators Ltd", utility: "Electricity", tariff: "T3 Industrial", observed: "88,200 kWh/mo", expected: "76,000 kWh/mo", deviation: "+16%", severity: "Low" as Severity },
];

export const TAX_ANOMALIES = [
  { id: "TXA-9012", company: "XYZ Traders Ltd", tin: "101-234-567", efd: "TZS 120M", declared: "TZS 15M", gap: "TZS 105M", vat: "TZS 2.7M", returns: "12 / 12 filed", severity: "Critical" as Severity },
  { id: "TXA-9013", company: "Morogoro Plastics Industries Ltd", tin: "170-441-336", efd: "TZS 88M", declared: "TZS 31M", gap: "TZS 57M", vat: "TZS 5.6M", returns: "11 / 12 filed", severity: "Critical" as Severity },
  { id: "TXA-9014", company: "Tanga Marine Supplies Ltd", tin: "163-220-118", efd: "TZS 54M", declared: "TZS 33M", gap: "TZS 21M", vat: "TZS 5.9M", returns: "12 / 12 filed", severity: "High" as Severity },
  { id: "TXA-9015", company: "Kilimanjaro Agro Mills Ltd", tin: "112-908-334", efd: "TZS 47M", declared: "TZS 36M", gap: "TZS 11M", vat: "TZS 6.5M", returns: "12 / 12 filed", severity: "Medium" as Severity },
  { id: "TXA-9016", company: "Dodoma Cement Distributors Ltd", tin: "150-118-772", efd: "TZS 39M", declared: "TZS 37M", gap: "TZS 2M", vat: "TZS 6.7M", returns: "12 / 12 filed", severity: "Low" as Severity },
];

export const LICENSES = [
  { id: "LIC-11204", company: "XYZ Traders Ltd", type: "Production Licence", authority: "Halmashauri — Temeke", number: "—", issued: "—", expires: "—", status: "Not found" },
  { id: "LIC-11205", company: "XYZ Traders Ltd", type: "Business Licence", authority: "Halmashauri — Temeke", number: "BL-2018-4471", issued: "14 Mar 2018", expires: "31 Dec 2026", status: "Valid" },
  { id: "LIC-11206", company: "XYZ Traders Ltd", type: "TBS Certification", authority: "TBS", number: "—", issued: "—", expires: "—", status: "Not found" },
  { id: "LIC-11207", company: "Coastal Chemicals & Solvents Co.", type: "NEMC EIA Certificate", authority: "NEMC", number: "—", issued: "—", expires: "—", status: "Expired" },
  { id: "LIC-11208", company: "Morogoro Plastics Industries Ltd", type: "Production Licence", authority: "Halmashauri — Morogoro", number: "PL-2014-8812", issued: "05 Jul 2014", expires: "04 Jul 2026", status: "Expired" },
  { id: "LIC-11209", company: "Mwanza Steel Fabricators Ltd", type: "TBS Certification", authority: "TBS", number: "TBS-2021-3390", issued: "12 Feb 2021", expires: "11 Feb 2027", status: "Valid" },
  { id: "LIC-11210", company: "Arusha Textile Works Ltd", type: "Production Licence", authority: "Halmashauri — Arusha", number: "PL-2012-1120", issued: "23 Jan 2012", expires: "22 Jan 2027", status: "Valid" },
];

export const EMPLOYMENT_RECORDS = [
  { company: "XYZ Traders Ltd", nssf: 34, declared: 40, estimated: 180, classification: "Wholesale (declared)", mismatch: "Severe", severity: "Critical" as Severity },
  { company: "Coastal Chemicals & Solvents Co.", nssf: 52, declared: 55, estimated: 210, classification: "Manufacturing", mismatch: "Severe", severity: "Critical" as Severity },
  { company: "Morogoro Plastics Industries Ltd", nssf: 88, declared: 90, estimated: 240, classification: "Manufacturing", mismatch: "Significant", severity: "High" as Severity },
  { company: "Kilimanjaro Agro Mills Ltd", nssf: 121, declared: 124, estimated: 190, classification: "Agro-processing", mismatch: "Moderate", severity: "Medium" as Severity },
  { company: "Arusha Textile Works Ltd", nssf: 302, declared: 305, estimated: 318, classification: "Textiles", mismatch: "Within tolerance", severity: "Low" as Severity },
  { company: "Serengeti Beverages Co. Ltd", nssf: 411, declared: 411, estimated: 420, classification: "Manufacturing", mismatch: "Within tolerance", severity: "Low" as Severity },
];

export const employmentSeries = [
  { month: "Mar 26", nssf: 31, estimated: 172 },
  { month: "Apr 26", nssf: 32, estimated: 176 },
  { month: "May 26", nssf: 33, estimated: 178 },
  { month: "Jun 26", nssf: 33, estimated: 181 },
  { month: "Jul 26", nssf: 34, estimated: 179 },
  { month: "Aug 26", nssf: 34, estimated: 180 },
];

export function riskLevelOf(score: number): RiskLevel {
  if (score >= 0.8) return "CRITICAL";
  if (score >= 0.6) return "HIGH";
  if (score >= 0.4) return "MEDIUM";
  return "LOW";
}
