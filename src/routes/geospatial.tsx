import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader, Panel, RiskBadge, TableShell, Th, Td, Tr, MetricCard } from "@/components/idcis/primitives";
import { companies, REGIONS, SECTORS, INVESTIGATION_STATUSES, type RiskLevel } from "@/lib/mock-data";

export const Route = createFileRoute("/geospatial")({
  head: () => ({
    meta: [
      { title: "Geospatial Intelligence — IDCIS" },
      {
        name: "description",
        content:
          "Spatial view of registered entities, high-risk companies, critical alerts, industrial clusters and utility anomalies across regions and districts.",
      },
      { property: "og:title", content: "Geospatial Intelligence — IDCIS" },
      { property: "og:description", content: "Regional and district spatial distribution of compliance risk." },
    ],
  }),
  component: GeospatialPage,
});

const BOUNDS = { minLat: -11.8, maxLat: -0.9, minLng: 29.3, maxLng: 40.6 };

const RISK_COLOR: Record<RiskLevel, string> = {
  LOW: "var(--color-risk-low)",
  MEDIUM: "var(--color-risk-medium)",
  HIGH: "var(--color-risk-high)",
  CRITICAL: "var(--color-risk-critical)",
};

const sel = "h-8 rounded-sm border border-input bg-card px-2 text-[12px] outline-none focus:border-ring focus:ring-1 focus:ring-ring";

function project(lat: number, lng: number) {
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * 100;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * 100;
  return { x, y };
}

function GeospatialPage() {
  const [region, setRegion] = useState("");
  const [sector, setSector] = useState("");
  const [risk, setRisk] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState<string | null>("CMP-000412");

  const points = useMemo(
    () =>
      companies.filter(
        (c) =>
          (!region || c.region === region) &&
          (!sector || c.sector === sector) &&
          (!risk || c.riskLevel === risk) &&
          (!status || c.status === status),
      ),
    [region, sector, risk, status],
  );

  const active = companies.find((c) => c.id === selected);

  return (
    <>
      <PageHeader
        title="Geospatial Intelligence"
        subtitle="Spatial distribution of registered entities, risk concentration, industrial clusters and active investigations."
        meta={
          <>
            <span>Projection: WGS 84 · PostGIS backed</span>
            <span className="tabular">Administrative boundaries: NBS 2022</span>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Mapped Entities" value="24,102" delta="97.1% geocoded" />
        <MetricCard label="Industrial Clusters" value="38" delta="Density ≥ 25 entities/km²" />
        <MetricCard label="High-Risk Concentrations" value="12" delta="Temeke and Kinondoni lead" tone="high" />
        <MetricCard label="Active Field Verifications" value="37" tone="medium" />
      </div>

      <Panel className="mt-4" bodyClassName="p-3">
        <div className="flex flex-wrap items-center gap-2">
          <select className={sel} value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">All regions</option>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <select className={sel} value={sector} onChange={(e) => setSector(e.target.value)}>
            <option value="">All industries</option>
            {SECTORS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select className={sel} value={risk} onChange={(e) => setRisk(e.target.value)}>
            <option value="">All risk levels</option>
            {(["LOW", "MEDIUM", "HIGH", "CRITICAL"] as RiskLevel[]).map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <select className={sel} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All investigation statuses</option>
            {INVESTIGATION_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button
            onClick={() => {
              setRegion("");
              setSector("");
              setRisk("");
              setStatus("");
            }}
            className="h-8 rounded-sm border border-input bg-card px-2.5 text-[12px] text-muted-foreground hover:bg-surface"
          >
            Reset
          </button>
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Panel
          title="National Entity Map"
          description="Marker colour denotes computed risk band"
          className="xl:col-span-2"
          bodyClassName="p-0"
          footer={`${points.length} entities plotted · Click a marker to inspect`}
        >
          <div className="relative aspect-[4/3] w-full bg-surface">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <defs>
                <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
                  <path d="M5 0 L0 0 0 5" fill="none" stroke="var(--color-border)" strokeWidth="0.15" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
              <path
                d="M18 12 L46 8 L58 14 L70 12 L82 22 L88 40 L84 58 L74 74 L66 88 L48 92 L34 86 L22 70 L14 48 L16 28 Z"
                fill="var(--color-card)"
                stroke="var(--color-muted-foreground)"
                strokeWidth="0.4"
              />
            </svg>
            {points.map((c) => {
              const { x, y } = project(c.lat, c.lng);
              const isActive = c.id === selected;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelected(c.id)}
                  title={`${c.name} · ${c.riskLevel}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-sm border transition-transform hover:scale-125"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    width: isActive ? 13 : 9,
                    height: isActive ? 13 : 9,
                    background: RISK_COLOR[c.riskLevel],
                    borderColor: "var(--color-card)",
                  }}
                  aria-label={c.name}
                />
              );
            })}
            <div className="absolute bottom-2 left-2 rounded-sm border border-border bg-card/95 px-2.5 py-2">
              <p className="label-caps">Risk band</p>
              <div className="mt-1 space-y-0.5">
                {(["LOW", "MEDIUM", "HIGH", "CRITICAL"] as RiskLevel[]).map((r) => (
                  <div key={r} className="flex items-center gap-1.5 text-[11px]">
                    <span className="size-2 rounded-sm" style={{ background: RISK_COLOR[r] }} />
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel title="Selected Entity" description={active ? active.region : "None selected"}>
            {active ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[14px] font-semibold">{active.name}</p>
                    <p className="tabular text-[11.5px] text-muted-foreground">
                      TIN {active.tin} · {active.district}
                    </p>
                  </div>
                  <RiskBadge level={active.riskLevel} />
                </div>
                <p className="mt-2 text-[12px] text-muted-foreground">{active.address}</p>
                <p className="tabular mt-2 text-[11.5px] text-muted-foreground">
                  {active.lat.toFixed(3)}, {active.lng.toFixed(3)}
                </p>
                <Link
                  to="/companies/$companyId"
                  params={{ companyId: active.id }}
                  className="mt-3 inline-block rounded-sm border border-input px-2 py-1 text-[12px] font-medium text-primary hover:bg-surface"
                >
                  Open company intelligence
                </Link>
              </>
            ) : (
              <p className="text-[12.5px] text-muted-foreground">Select a marker to inspect an entity.</p>
            )}
          </Panel>

          <Panel title="Regional Concentration" bodyClassName="p-0">
            <TableShell>
              <thead>
                <tr>
                  <Th>Region</Th>
                  <Th className="text-right">Entities</Th>
                  <Th className="text-right">Critical</Th>
                </tr>
              </thead>
              <tbody>
                {REGIONS.map((r) => {
                  const inRegion = companies.filter((c) => c.region === r);
                  return (
                    <Tr key={r}>
                      <Td>{r}</Td>
                      <Td className="tabular text-right">{inRegion.length}</Td>
                      <Td className="tabular text-right">
                        {inRegion.filter((c) => c.riskLevel === "CRITICAL").length}
                      </Td>
                    </Tr>
                  );
                })}
              </tbody>
            </TableShell>
          </Panel>
        </div>
      </div>
    </>
  );
}
