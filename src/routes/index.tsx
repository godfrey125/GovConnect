import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
} from "recharts";
import { Activity, ArrowUpRight, Database, Download, RefreshCw } from "lucide-react";
import {
  Panel,
  KpiCard,
  ChangeChip,
  FilterSelect,
  SourceDot,
  RiskBadge,
  SeverityBadge,
  StatusPill,
  ScoreCell,
  TableShell,
  Th,
  Td,
  Tr,
} from "@/components/idcis/primitives";
import { SYSTEM, alerts } from "@/lib/mock-data";
import {
  DEFAULT_FILTERS,
  PERIODS,
  REGION_OPTIONS,
  RISK_OPTIONS,
  RISK_MONITOR,
  SOURCE_OPTIONS,
  SOURCE_STATUS,
  buildDashboard,
  districtsFor,
  type DashboardFilters,
  type PeriodKey,
} from "@/lib/dashboard-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Operations Dashboard — IDCIS" },
      {
        name: "description",
        content:
          "Live national compliance monitoring: utility consumption, registered entities, high-risk companies, critical alerts and government data source status.",
      },
      { property: "og:title", content: "Operations Dashboard — IDCIS" },
      {
        property: "og:description",
        content: "Operational monitoring across utilities, imports, taxation, employment and permits.",
      },
    ],
  }),
  component: Dashboard,
});

const axis = {
  stroke: "var(--color-border)",
  tick: { fontSize: 10, fill: "var(--color-muted-foreground)" },
  tickLine: false,
  axisLine: false,
};

const tooltipStyle = {
  contentStyle: {
    background: "var(--color-card)",
    border: "1px solid var(--color-border)",
    borderRadius: 4,
    fontSize: 11,
    color: "var(--color-foreground)",
  },
  labelStyle: { color: "var(--color-muted-foreground)", fontSize: 10 },
};

function Dashboard() {
  const [filters, setFilters] = useState<DashboardFilters>(DEFAULT_FILTERS);
  const data = useMemo(() => buildDashboard(filters), [filters]);
  const set = (patch: Partial<DashboardFilters>) => setFilters((f) => ({ ...f, ...patch }));

  const priorityAlerts = alerts
    .filter((a) => a.severity === "Critical" || a.severity === "High" || a.severity === "Medium")
    .slice(0, 6);

  return (
    <div className="space-y-3">
      {/* Live monitoring context */}
      <section className="rounded-md border border-border bg-card">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-3 py-2.5 sm:flex sm:justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <Activity className="size-4 shrink-0 text-primary" strokeWidth={1.75} />
            <div className="min-w-0">
              <h1 className="truncate text-[13.5px] font-semibold text-foreground">
                Live {filters.source === "All sources" ? "Multi-Source" : filters.source} Monitoring
              </h1>
              <p className="truncate text-[11px] text-muted-foreground">
                {filters.district === "All districts" ? filters.region : `${filters.district}, ${filters.region}`} ·{" "}
                {data.period.label}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-1.5 text-[11.5px] text-muted-foreground md:flex">
              <RefreshCw className="size-3.5" strokeWidth={1.75} /> Synced {SYSTEM.lastSyncRelative}
            </span>
            <button className="inline-flex items-center gap-1.5 rounded-sm border border-input bg-surface px-2 py-1.5 text-[11.5px] font-medium text-foreground hover:bg-accent">
              <Download className="size-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Export briefing</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 px-3 py-2.5">
          <FilterSelect
            label="Region"
            value={filters.region}
            options={REGION_OPTIONS}
            onChange={(v) => set({ region: v, district: districtsFor(v)[0]! })}
          />
          <FilterSelect
            label="District"
            value={filters.district}
            options={districtsFor(filters.region)}
            onChange={(v) => set({ district: v })}
          />
          <FilterSelect
            label="Data Source"
            value={filters.source}
            options={SOURCE_OPTIONS}
            onChange={(v) => set({ source: v })}
          />
          <FilterSelect
            label="Period"
            value={data.period.label}
            options={PERIODS.map((p) => p.label)}
            onChange={(v) => set({ period: (PERIODS.find((p) => p.label === v)?.key ?? "30d") as PeriodKey })}
          />
          <FilterSelect label="Risk" value={filters.risk} options={RISK_OPTIONS} onChange={(v) => set({ risk: v })} />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border bg-surface px-3 py-1.5 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-risk-low" /> Pipeline {SYSTEM.status}
          </span>
          <span className="tabular">{data.totalRecords.toLocaleString()} records processed</span>
          <span className="tabular">{data.activeAlerts} active alerts in scope</span>
          <span className="tabular">Last updated {SYSTEM.lastSync}</span>
        </div>
      </section>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {data.kpis.map((k) => (
          <KpiCard
            key={k.key}
            label={k.label}
            value={k.value}
            unit={k.unit}
            change={k.change}
            context={k.context}
            spark={k.spark}
            tone={k.tone}
          />
        ))}
      </div>

      {/* Trends + risk monitoring */}
      <div className="grid gap-3 xl:grid-cols-3">
        <Panel
          title="Utility Consumption Trend"
          description={`Observed vs expected profile · ${data.period.label}`}
          className="xl:col-span-2"
          bodyClassName="p-3"
        >
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.utilityTrend} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                <XAxis dataKey="label" {...axis} interval="preserveStartEnd" />
                <YAxis {...axis} width={46} tickFormatter={(v: number) => `${Math.round(v / 1000)}k`} />
                <Tooltip {...tooltipStyle} />
                <Area
                  isAnimationActive={false}
                  type="monotone"
                  dataKey="consumption"
                  name="Observed kWh"
                  stroke="var(--color-primary)"
                  fill="var(--color-primary)"
                  fillOpacity={0.14}
                  strokeWidth={1.75}
                />
                <Area
                  isAnimationActive={false}
                  type="monotone"
                  dataKey="expected"
                  name="Expected kWh"
                  stroke="var(--color-risk-inactive)"
                  fill="transparent"
                  strokeDasharray="3 3"
                  strokeWidth={1.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Risk Monitoring" description="Highest scoring entities in current scope" bodyClassName="p-3">
          <div className="space-y-3">
            {RISK_MONITOR.map((r) => (
              <div key={r.companyId} className="rounded-sm border border-border bg-surface px-2.5 py-2">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                  <Link
                    to="/companies/$companyId"
                    params={{ companyId: r.companyId }}
                    className="truncate text-[12.5px] font-medium text-primary hover:underline"
                  >
                    {r.company}
                  </Link>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="tabular text-[12.5px] font-semibold text-foreground">{r.score.toFixed(2)}</span>
                    <RiskBadge level={r.level} />
                  </div>
                </div>
                <div className="mt-2 space-y-1.5">
                  {r.indicators.map((ind) => (
                    <div key={ind.label} className="grid grid-cols-[110px_minmax(0,1fr)_32px] items-center gap-2">
                      <span className="truncate text-[11px] text-muted-foreground">{ind.label}</span>
                      <span className="h-1.5 overflow-hidden rounded-sm bg-muted">
                        <span
                          className={
                            ind.value >= 80
                              ? "block h-full bg-risk-critical"
                              : ind.value >= 60
                                ? "block h-full bg-risk-high"
                                : ind.value >= 40
                                  ? "block h-full bg-risk-medium"
                                  : "block h-full bg-risk-low"
                          }
                          style={{ width: `${ind.value}%` }}
                        />
                      </span>
                      <span className="tabular text-right text-[11px] text-muted-foreground">{ind.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Secondary trends */}
      <div className="grid gap-3 lg:grid-cols-3">
        <Panel title="Import Activity" description="Declared value, TZS millions" bodyClassName="p-3">
          <div className="h-[150px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.importTrend} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                <XAxis dataKey="label" {...axis} interval="preserveStartEnd" />
                <YAxis {...axis} width={38} />
                <Tooltip {...tooltipStyle} cursor={{ fill: "var(--color-surface)" }} />
                <Bar isAnimationActive={false} dataKey="value" name="TZS M" fill="var(--color-primary)" barSize={9} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Tax Declaration Gap" description="EFD sales vs declared revenue, TZS millions" bodyClassName="p-3">
          <div className="h-[150px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.taxTrend} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                <XAxis dataKey="label" {...axis} interval="preserveStartEnd" />
                <YAxis {...axis} width={38} />
                <Tooltip {...tooltipStyle} />
                <Line isAnimationActive={false} type="monotone" dataKey="efd" name="EFD sales" stroke="var(--color-risk-high)" strokeWidth={1.75} dot={false} />
                <Line isAnimationActive={false} type="monotone" dataKey="declared" name="Declared" stroke="var(--color-risk-low)" strokeWidth={1.75} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Employment" description="NSSF headcount vs classification estimate" bodyClassName="p-3">
          <div className="h-[150px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.employmentTrend} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                <XAxis dataKey="label" {...axis} interval="preserveStartEnd" />
                <YAxis {...axis} width={38} />
                <Tooltip {...tooltipStyle} />
                <Line isAnimationActive={false} type="monotone" dataKey="nssf" name="NSSF" stroke="var(--color-primary)" strokeWidth={1.75} dot={false} />
                <Line isAnimationActive={false} type="monotone" dataKey="expected" name="Expected" stroke="var(--color-risk-medium)" strokeDasharray="3 3" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      {/* Regional activity + data sources */}
      <div className="grid gap-3 xl:grid-cols-3">
        <Panel
          title="Regional Activity"
          description={`District breakdown · ${filters.region === "All regions" ? "Dar es Salaam" : filters.region}`}
          className="xl:col-span-2"
          bodyClassName="p-0"
          footer={`${data.regional.length} districts in scope · Source: ${filters.source}`}
        >
          <div className="overflow-x-auto">
            <TableShell>
              <thead>
                <tr>
                  <Th>District</Th>
                  <Th className="text-right">Electricity (kWh)</Th>
                  <Th className="text-right">Companies</Th>
                  <Th className="text-right">Imports (TZS k)</Th>
                  <Th className="text-right">Employees</Th>
                  <Th>Risk Score</Th>
                  <Th className="text-right">Alerts</Th>
                </tr>
              </thead>
              <tbody>
                {data.regional.map((r) => (
                  <Tr key={r.district}>
                    <Td className="whitespace-nowrap font-medium">{r.district}</Td>
                    <Td className="tabular text-right">{r.electricity.toLocaleString()}</Td>
                    <Td className="tabular text-right">{r.companies.toLocaleString()}</Td>
                    <Td className="tabular text-right">{r.imports.toLocaleString()}</Td>
                    <Td className="tabular text-right">{r.employees.toLocaleString()}</Td>
                    <Td>
                      <ScoreCell score={r.riskScore} />
                    </Td>
                    <Td className="tabular text-right">{r.alerts}</Td>
                  </Tr>
                ))}
              </tbody>
            </TableShell>
          </div>
        </Panel>

        <Panel
          title="Data Sources"
          description="Government ingestion connectivity"
          bodyClassName="p-3"
          actions={
            <Link to="/data-sources" className="text-[11.5px] font-medium text-primary hover:underline">
              <Database className="mr-1 inline size-3.5" />
              Administer
            </Link>
          }
        >
          <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2 xl:grid-cols-1">
            {SOURCE_STATUS.map((s) => (
              <li key={s.code} className="flex items-center justify-between gap-2 border-b border-border/60 pb-1.5 last:border-0">
                <span className="flex min-w-0 items-center gap-2">
                  <SourceDot status={s.status} />
                  <span className="truncate text-[12px] text-foreground">{s.code}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-[11px] text-muted-foreground">{s.status}</span>
                  <span className="tabular text-[10.5px] text-muted-foreground">{s.latency}</span>
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Priority alerts */}
      <Panel
        title="Priority Alerts"
        description="Ranked by risk score and deviation magnitude"
        bodyClassName="p-0"
        actions={
          <Link to="/alerts" className="inline-flex items-center gap-1 text-[11.5px] font-medium text-primary hover:underline">
            Alert management <ArrowUpRight className="size-3.5" />
          </Link>
        }
        footer={`${priorityAlerts.length} of ${alerts.length} alerts shown`}
      >
        {/* Mobile: compact rows */}
        <ul className="divide-y divide-border lg:hidden">
          {priorityAlerts.map((a, idx) => (
            <li key={a.id} className="px-3 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <SeverityBadge severity={a.severity} />
                <ChangeChip change={[125, 82, 25, 46, 18, 12][idx] ?? 15} />
              </div>
              <Link
                to="/companies/$companyId"
                params={{ companyId: a.companyId }}
                className="mt-1.5 block truncate text-[13px] font-medium text-primary hover:underline"
              >
                {a.company}
              </Link>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">{a.evidence}</p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="tabular text-[11.5px] text-muted-foreground">Risk {a.riskScore.toFixed(2)}</span>
                <Link
                  to="/investigations"
                  className="rounded-sm border border-input px-2 py-1 text-[11.5px] font-medium text-foreground hover:bg-surface"
                >
                  View investigation
                </Link>
              </div>
            </li>
          ))}
        </ul>

        {/* Desktop: dense table */}
        <div className="hidden overflow-x-auto lg:block">
          <TableShell>
            <thead>
              <tr>
                <Th>Alert ID</Th>
                <Th>Company</Th>
                <Th>Risk</Th>
                <Th>Alert Type</Th>
                <Th>Evidence</Th>
                <Th>Deviation</Th>
                <Th>Severity</Th>
                <Th>Officer</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {priorityAlerts.map((a, idx) => (
                <Tr key={a.id}>
                  <Td className="tabular whitespace-nowrap font-medium">{a.id}</Td>
                  <Td className="whitespace-nowrap">
                    <Link
                      to="/companies/$companyId"
                      params={{ companyId: a.companyId }}
                      className="font-medium text-primary hover:underline"
                    >
                      {a.company}
                    </Link>
                  </Td>
                  <Td>
                    <ScoreCell score={a.riskScore} />
                  </Td>
                  <Td className="whitespace-nowrap">{a.type}</Td>
                  <Td className="text-muted-foreground">{a.evidence}</Td>
                  <Td>
                    <ChangeChip change={[125, 82, 25, 46, 18, 12][idx] ?? 15} />
                  </Td>
                  <Td>
                    <SeverityBadge severity={a.severity} />
                  </Td>
                  <Td className="whitespace-nowrap">{a.officer}</Td>
                  <Td>
                    <StatusPill status={a.status} />
                  </Td>
                </Tr>
              ))}
            </tbody>
          </TableShell>
        </div>
      </Panel>
    </div>
  );
}
