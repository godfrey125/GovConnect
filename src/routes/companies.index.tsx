import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import {
  PageHeader,
  Panel,
  RiskBadge,
  StatusPill,
  ScoreCell,
  TableShell,
  Th,
  Td,
  Tr,
} from "@/components/idcis/primitives";
import { companies, REGIONS, SECTORS, type RiskLevel } from "@/lib/mock-data";

export const Route = createFileRoute("/companies/")({
  head: () => ({
    meta: [
      { title: "Company Register — IDCIS" },
      {
        name: "description",
        content:
          "Search and filter the national register of industrial and trading entities by region, sector, risk band and compliance status.",
      },
      { property: "og:title", content: "Company Register — IDCIS" },
      { property: "og:description", content: "National register of entities with computed compliance risk bands." },
    ],
  }),
  component: CompaniesPage,
});

const RISK_LEVELS: RiskLevel[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

function selectClass() {
  return "h-8 rounded-sm border border-input bg-card px-2 text-[12px] text-foreground outline-none focus:border-ring focus:ring-1 focus:ring-ring";
}

function CompaniesPage() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("");
  const [sector, setSector] = useState("");
  const [risk, setRisk] = useState("");

  const rows = useMemo(
    () =>
      companies.filter(
        (c) =>
          (!q ||
            c.name.toLowerCase().includes(q.toLowerCase()) ||
            c.tin.includes(q) ||
            c.id.toLowerCase().includes(q.toLowerCase())) &&
          (!region || c.region === region) &&
          (!sector || c.sector === sector) &&
          (!risk || c.riskLevel === risk),
      ),
    [q, region, sector, risk],
  );

  return (
    <>
      <PageHeader
        title="Company Register"
        subtitle="Consolidated entity register reconciled across BRELA, TRA, TANCIS, NSSF and local authority records."
        meta={
          <>
            <span className="tabular">24,816 registered entities</span>
            <span>Source of record: BRELA · Reconciled 25 Aug 2026</span>
          </>
        }
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-sm border border-input bg-card px-2.5 py-1.5 text-[12px] font-medium text-foreground hover:bg-surface">
            <Download className="size-3.5" strokeWidth={1.75} /> Export register
          </button>
        }
      />

      <Panel bodyClassName="p-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Company name, TIN or entity ID"
              className="h-8 w-full rounded-sm border border-input bg-card pl-8 pr-3 text-[12px] outline-none focus:border-ring focus:ring-1 focus:ring-ring"
            />
          </div>
          <select className={selectClass()} value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">All regions</option>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <select className={selectClass()} value={sector} onChange={(e) => setSector(e.target.value)}>
            <option value="">All sectors</option>
            {SECTORS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select className={selectClass()} value={risk} onChange={(e) => setRisk(e.target.value)}>
            <option value="">All risk bands</option>
            {RISK_LEVELS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <button
            onClick={() => {
              setQ("");
              setRegion("");
              setSector("");
              setRisk("");
            }}
            className="h-8 rounded-sm border border-input bg-card px-2.5 text-[12px] text-muted-foreground hover:bg-surface"
          >
            Reset
          </button>
        </div>
      </Panel>

      <Panel className="mt-4" bodyClassName="p-0" footer={`${rows.length} entities matching current filters`}>
        <TableShell>
          <thead>
            <tr>
              <Th>Entity ID</Th>
              <Th>Company</Th>
              <Th>TIN</Th>
              <Th>Classification</Th>
              <Th>Sector</Th>
              <Th>Region</Th>
              <Th>Risk Score</Th>
              <Th>Risk Level</Th>
              <Th>Status</Th>
              <Th className="text-right">Action</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <Tr key={c.id}>
                <Td className="tabular text-muted-foreground">{c.id}</Td>
                <Td>
                  <Link
                    to="/companies/$companyId"
                    params={{ companyId: c.id }}
                    className="font-medium text-primary hover:underline"
                  >
                    {c.name}
                  </Link>
                </Td>
                <Td className="tabular">{c.tin}</Td>
                <Td>{c.classification}</Td>
                <Td>{c.sector}</Td>
                <Td>{c.region}</Td>
                <Td>
                  <ScoreCell score={c.riskScore} />
                </Td>
                <Td>
                  <RiskBadge level={c.riskLevel} />
                </Td>
                <Td>
                  <StatusPill status={c.status} />
                </Td>
                <Td className="text-right">
                  <Link
                    to="/companies/$companyId"
                    params={{ companyId: c.id }}
                    className="text-[12px] font-medium text-primary hover:underline"
                  >
                    Inspect
                  </Link>
                </Td>
              </Tr>
            ))}
            {!rows.length && (
              <tr>
                <Td className="py-6 text-center text-muted-foreground">No entities match the current filters.</Td>
              </tr>
            )}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
