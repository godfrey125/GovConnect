import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  PageHeader,
  Panel,
  RiskBadge,
  StatusPill,
  Field,
  TableShell,
  Th,
  Td,
  Tr,
  MetricCard,
} from "@/components/idcis/primitives";
import {
  companies,
  hsCodes,
  importSeries,
  utilitySeries,
  taxSeries,
  employmentSeries,
  EVIDENCE,
  RECOMMENDED_ACTION,
  RISK_FACTORS,
  LICENSES,
  auditTrail,
} from "@/lib/mock-data";

export const Route = createFileRoute("/companies/$companyId")({
  loader: ({ params }) => {
    const company = companies.find((c) => c.id === params.companyId);
    if (!company) throw notFound();
    return { company };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Entity unavailable — IDCIS" }, { name: "robots", content: "noindex" }] };
    }
    const { company } = loaderData;
    return {
      meta: [
        { title: `${company.name} — Company Intelligence · IDCIS` },
        {
          name: "description",
          content: `Consolidated compliance profile for ${company.name} (TIN ${company.tin}): imports, utilities, tax, employment, licences and risk analysis.`,
        },
        { property: "og:title", content: `${company.name} — Company Intelligence` },
        { property: "og:description", content: `Risk score ${company.riskScore.toFixed(2)} · ${company.riskLevel} · ${company.status}` },
      ],
    };
  },
  component: CompanyDetail,
});

const axis = {
  stroke: "var(--color-border)",
  tick: { fontSize: 11, fill: "var(--color-muted-foreground)" },
  tickLine: false,
};
const tip = {
  contentStyle: {
    background: "var(--color-card)",
    border: "1px solid var(--color-border)",
    borderRadius: 4,
    fontSize: 12,
  },
};

const TABS = [
  "Overview",
  "Imports",
  "Utilities",
  "Tax",
  "Employment",
  "Licenses",
  "Environment",
  "Standards",
  "Risk Analysis",
  "Audit History",
];

const flagClass = { critical: "text-risk-critical", high: "text-risk-high", medium: "text-risk-medium" } as const;

function CompanyDetail() {
  const { company } = Route.useLoaderData();

  return (
    <>
      <PageHeader
        title={company.name}
        subtitle={company.nature}
        meta={
          <>
            <span className="tabular">TIN: {company.tin}</span>
            <span>Classification: {company.classification}</span>
            <span>{company.region} · {company.district}</span>
            <span className="tabular">Registered: {company.registeredOn}</span>
          </>
        }
        actions={
          <>
            <StatusPill status={company.status} />
            <button className="rounded-sm border border-input bg-card px-2.5 py-1.5 text-[12px] font-medium hover:bg-surface">
              Open case
            </button>
            <button className="rounded-sm bg-primary px-2.5 py-1.5 text-[12px] font-medium text-primary-foreground hover:bg-primary/90">
              Export dossier
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <MetricCard label="Risk Score" value={company.riskScore.toFixed(2)} delta={company.riskLevel} tone="critical" />
        <MetricCard label="Imports — 12 Months" value="TZS 450M" delta="188 containers" tone="high" />
        <MetricCard label="Electricity" value="45,000 kWh" delta="Monthly average" tone="high" />
        <MetricCard label="NSSF Employees" value="34" delta="Estimated workforce 180" tone="medium" />
        <MetricCard label="EFD Sales" value="TZS 120M" delta="Declared TZS 15M" tone="critical" />
        <MetricCard label="Open Alerts" value="4" delta="1 critical" tone="critical" />
      </div>

      <Tabs defaultValue="Overview" className="mt-4">
        <TabsList className="h-auto w-full flex-wrap justify-start gap-0 rounded-sm border border-border bg-card p-0">
          {TABS.map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              className="rounded-none border-b-2 border-transparent px-3 py-2 text-[12.5px] font-medium text-muted-foreground data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ---------------- Overview ---------------- */}
        <TabsContent value="Overview" className="mt-4">
          <div className="grid gap-4 xl:grid-cols-3">
            <Panel title="Registration" description="Source of record: BRELA · TRA">
              <dl>
                <Field label="Company name" value={company.name} />
                <Field label="TIN" value={company.tin} mono />
                <Field label="BRELA registration" value={company.brela} mono />
                <Field label="Business code" value={`${company.businessCode} — ${company.classification}`} />
                <Field label="Registered address" value={company.address} />
                <Field label="Business nature" value={company.nature} />
              </dl>
            </Panel>

            <Panel title="Risk Summary" description="Composite score from 41 active rules">
              <div className="flex items-end gap-4">
                <p className="tabular text-[40px] font-semibold leading-none text-risk-critical">
                  {company.riskScore.toFixed(2)}
                </p>
                <div className="pb-1">
                  <RiskBadge level={company.riskLevel} />
                </div>
              </div>
              <div className="mt-4 space-y-2.5">
                {RISK_FACTORS.map((f) => (
                  <div key={f.factor}>
                    <div className="flex justify-between text-[12px]">
                      <span>{f.factor}</span>
                      <span className="tabular font-semibold">{f.weight}%</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-sm bg-muted">
                      <div className="h-full bg-primary" style={{ width: `${(f.weight / 30) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel title="Evidence" description="Corroborated across 7 sources" bodyClassName="p-0">
              <TableShell>
                <tbody>
                  {EVIDENCE.map((e) => (
                    <Tr key={e.label}>
                      <Td className="text-muted-foreground">{e.label}</Td>
                      <Td className={`tabular text-right font-semibold ${flagClass[e.flag]}`}>{e.value}</Td>
                    </Tr>
                  ))}
                </tbody>
              </TableShell>
              <div className="border-t border-border bg-risk-critical-surface px-4 py-2.5">
                <p className="label-caps text-risk-critical">Recommended action</p>
                <p className="text-[13px] font-semibold text-risk-critical">{RECOMMENDED_ACTION.action}</p>
              </div>
            </Panel>
          </div>
        </TabsContent>

        {/* ---------------- Imports ---------------- */}
        <TabsContent value="Imports" className="mt-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <MetricCard label="Total Imports — 12 Months" value="TZS 450M" tone="high" />
            <MetricCard label="Raw Material Imports" value="TZS 395M" delta="87.8% of total" tone="high" />
            <MetricCard label="Distinct HS Codes" value="18" />
            <MetricCard label="Container Count" value="188" delta="Avg 15.7 per month" />
            <MetricCard label="Arrival Frequency" value="1.3 / week" delta="Port of Dar es Salaam" />
          </div>
          <div className="mt-4 grid gap-4 xl:grid-cols-3">
            <Panel title="Import Value — Monthly (TZS millions)" className="xl:col-span-2">
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={importSeries} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                    <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                    <XAxis dataKey="month" {...axis} />
                    <YAxis {...axis} width={40} />
                    <Tooltip {...tip} />
                    <Area isAnimationActive={false} type="monotone" dataKey="value" name="Total value" stroke="var(--color-primary)" fill="var(--color-accent)" strokeWidth={1.75} />
                    <Area isAnimationActive={false} type="monotone" dataKey="rawMaterial" name="Raw material" stroke="var(--color-risk-high)" fill="var(--color-risk-high-surface)" strokeWidth={1.75} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Panel>
            <Panel title="Container Volume">
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={importSeries} margin={{ top: 4, right: 8, left: -22, bottom: 0 }}>
                    <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                    <XAxis dataKey="month" {...axis} interval={1} />
                    <YAxis {...axis} width={34} />
                    <Tooltip {...tip} cursor={{ fill: "var(--color-surface)" }} />
                    <Bar isAnimationActive={false} dataKey="containers" name="Containers" fill="var(--color-primary)" barSize={11} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Panel>
          </div>
          <Panel className="mt-4" title="Declared HS Codes" description="TANCIS declarations, rolling 12 months" bodyClassName="p-0">
            <TableShell>
              <thead>
                <tr>
                  <Th>HS Code</Th>
                  <Th>Description</Th>
                  <Th className="text-right">Import Value</Th>
                  <Th className="text-right">Containers</Th>
                  <Th className="text-right">Share</Th>
                </tr>
              </thead>
              <tbody>
                {hsCodes.map((h) => (
                  <Tr key={h.code}>
                    <Td className="tabular font-medium">{h.code}</Td>
                    <Td>{h.description}</Td>
                    <Td className="tabular text-right">{h.value}</Td>
                    <Td className="tabular text-right">{h.containers}</Td>
                    <Td className="tabular text-right">{h.share}</Td>
                  </Tr>
                ))}
              </tbody>
            </TableShell>
          </Panel>
        </TabsContent>

        {/* ---------------- Utilities ---------------- */}
        <TabsContent value="Utilities" className="mt-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <MetricCard label="Electricity" value="45,000 kWh" delta="Monthly, TANESCO" tone="high" />
            <MetricCard label="Water" value="1,420 m³" delta="Monthly, DAWASA" tone="medium" />
            <MetricCard label="Fuel" value="10,200 L" delta="Monthly, TPDC" tone="medium" />
            <MetricCard label="Monthly Cost" value="TZS 25.4M" delta="+18.7% year on year" />
            <MetricCard label="Tariff Classification" value="T2" delta="Commercial — industrial profile" tone="critical" />
          </div>
          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <Panel title="Electricity Consumption — kWh">
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={utilitySeries} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
                    <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                    <XAxis dataKey="month" {...axis} interval={1} />
                    <YAxis {...axis} width={54} />
                    <Tooltip {...tip} />
                    <Line isAnimationActive={false} type="monotone" dataKey="electricity" name="kWh" stroke="var(--color-risk-high)" strokeWidth={1.75} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Panel>
            <Panel title="Water and Fuel Consumption">
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={utilitySeries} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
                    <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                    <XAxis dataKey="month" {...axis} interval={1} />
                    <YAxis {...axis} width={54} />
                    <Tooltip {...tip} />
                    <Line isAnimationActive={false} type="monotone" dataKey="water" name="Water m³" stroke="var(--color-primary)" strokeWidth={1.75} dot={false} />
                    <Line isAnimationActive={false} type="monotone" dataKey="fuel" name="Fuel L" stroke="var(--color-risk-medium)" strokeWidth={1.75} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Panel>
          </div>
          <Panel className="mt-4" title="Anomaly Detection" description="Consumption compared with sector and tariff baselines">
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { t: "Electricity", d: "Observed 45,000 kWh/month against a commercial-tariff baseline of 6,500 kWh/month.", v: "+592%" },
                { t: "Water", d: "Observed 1,420 m³/month against a wholesale baseline of 340 m³/month.", v: "+318%" },
                { t: "Fuel", d: "Observed 10,200 L/month; consistent with continuous generator or boiler operation.", v: "+240%" },
              ].map((a) => (
                <div key={a.t} className="rounded-sm border border-risk-high/30 bg-risk-high-surface px-3 py-2.5">
                  <p className="label-caps text-risk-high">{a.t} deviation</p>
                  <p className="tabular mt-0.5 text-[20px] font-semibold text-risk-high">{a.v}</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-foreground/80">{a.d}</p>
                </div>
              ))}
            </div>
          </Panel>
        </TabsContent>

        {/* ---------------- Tax ---------------- */}
        <TabsContent value="Tax" className="mt-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <MetricCard label="EFD Sales" value="TZS 120M" delta="Monthly, EFDMS" tone="high" />
            <MetricCard label="Declared Revenue" value="TZS 15M" delta="Monthly, TRA returns" tone="critical" />
            <MetricCard label="VAT Remitted" value="TZS 2.7M" delta="Aug 2026" tone="medium" />
            <MetricCard label="Tax Returns" value="12 / 12" delta="Filed on time" tone="low" />
            <MetricCard label="Revenue Gap" value="TZS 105M" delta="Monthly variance" tone="critical" />
          </div>
          <Panel className="mt-4" title="EFD Sales vs Declared Revenue (TZS millions)">
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={taxSeries} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                  <XAxis dataKey="month" {...axis} />
                  <YAxis {...axis} width={40} />
                  <Tooltip {...tip} cursor={{ fill: "var(--color-surface)" }} />
                  <Bar isAnimationActive={false} dataKey="efd" name="EFD sales" fill="var(--color-primary)" barSize={18} />
                  <Bar isAnimationActive={false} dataKey="declared" name="Declared revenue" fill="var(--color-risk-critical)" barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </TabsContent>

        {/* ---------------- Employment ---------------- */}
        <TabsContent value="Employment" className="mt-4">
          <div className="grid gap-4 xl:grid-cols-3">
            <Panel title="Employment Record" className="xl:col-span-1">
              <dl>
                <Field label="NSSF contributing employees" value="34" mono />
                <Field label="Declared employees (TRA)" value="40" mono />
                <Field label="Estimated production workforce" value="180" mono />
                <Field label="Employment classification" value="Wholesale (declared)" />
                <Field label="Mismatch indicator" value={<span className="font-semibold text-risk-critical">Severe — 146 unaccounted</span>} />
              </dl>
            </Panel>
            <Panel title="NSSF Contributions vs Estimated Workforce" className="xl:col-span-2">
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={employmentSeries} margin={{ top: 4, right: 8, left: -22, bottom: 0 }}>
                    <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                    <XAxis dataKey="month" {...axis} />
                    <YAxis {...axis} width={36} />
                    <Tooltip {...tip} cursor={{ fill: "var(--color-surface)" }} />
                    <Bar isAnimationActive={false} dataKey="nssf" name="NSSF employees" fill="var(--color-primary)" barSize={16} />
                    <Bar isAnimationActive={false} dataKey="estimated" name="Estimated workforce" fill="var(--color-risk-high)" barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Panel>
          </div>
        </TabsContent>

        {/* ---------------- Licenses ---------------- */}
        <TabsContent value="Licenses" className="mt-4">
          <Panel title="Licences and Permits" description="Halmashauri, TBS and NEMC registries" bodyClassName="p-0">
            <TableShell>
              <thead>
                <tr>
                  <Th>Permit</Th>
                  <Th>Authority</Th>
                  <Th>Number</Th>
                  <Th>Issued</Th>
                  <Th>Expires</Th>
                  <Th>Status</Th>
                </tr>
              </thead>
              <tbody>
                {LICENSES.filter((l) => l.company === company.name || company.id !== "CMP-000412").map((l) => (
                  <Tr key={l.id}>
                    <Td className="font-medium">{l.type}</Td>
                    <Td>{l.authority}</Td>
                    <Td className="tabular">{l.number}</Td>
                    <Td className="tabular">{l.issued}</Td>
                    <Td className="tabular">{l.expires}</Td>
                    <Td>
                      <StatusPill status={l.status} />
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </TableShell>
          </Panel>
        </TabsContent>

        {/* ---------------- Environment ---------------- */}
        <TabsContent value="Environment" className="mt-4">
          <div className="grid gap-4 xl:grid-cols-2">
            <Panel title="NEMC Compliance">
              <dl>
                <Field label="Environmental impact assessment" value={<span className="font-semibold text-risk-critical">Not on record</span>} />
                <Field label="Effluent discharge permit" value={<span className="font-semibold text-risk-critical">Not on record</span>} />
                <Field label="Waste handling registration" value="Not applicable — declared wholesale" />
                <Field label="Last inspection" value="No inspection recorded" />
              </dl>
            </Panel>
            <Panel title="Environmental Risk Note">
              <p className="text-[12.5px] leading-relaxed text-foreground/85">
                Solvent and acid import volumes (HS 2811.19, HS 3208.90) indicate handling of regulated substances at the
                registered premises. No NEMC authorisation exists for the site. This finding contributes to the permit gap
                factor of the composite risk score and is included in the field audit directive.
              </p>
            </Panel>
          </div>
        </TabsContent>

        {/* ---------------- Standards ---------------- */}
        <TabsContent value="Standards" className="mt-4">
          <Panel title="TBS Standards Compliance">
            <dl className="grid gap-x-8 md:grid-cols-2">
              <Field label="TBS certification" value={<span className="font-semibold text-risk-critical">Not found</span>} />
              <Field label="Product registration" value="None recorded" />
              <Field label="Import conformity assessments" value="4 of 18 consignments assessed" mono />
              <Field label="Last standards inspection" value="No inspection recorded" />
            </dl>
          </Panel>
        </TabsContent>

        {/* ---------------- Risk Analysis ---------------- */}
        <TabsContent value="Risk Analysis" className="mt-4">
          <div className="grid gap-4 xl:grid-cols-2">
            <Panel title="Rule Evaluation" description="Evidence → rule → score → alert" bodyClassName="p-0">
              <TableShell>
                <thead>
                  <tr>
                    <Th>Rule</Th>
                    <Th className="text-right">Weight</Th>
                    <Th className="text-right">Contribution</Th>
                  </tr>
                </thead>
                <tbody>
                  {RISK_FACTORS.map((f) => (
                    <Tr key={f.factor}>
                      <Td>
                        <span className="font-medium">{f.factor}</span>
                        <span className="block text-[11px] text-muted-foreground">{f.note}</span>
                      </Td>
                      <Td className="tabular text-right">{f.weight}%</Td>
                      <Td className="tabular text-right font-semibold">{f.contribution.toFixed(2)}</Td>
                    </Tr>
                  ))}
                </tbody>
              </TableShell>
            </Panel>
            <Panel title="Recommended Action" description={RECOMMENDED_ACTION.rule}>
              <div className="rounded-sm border border-risk-critical/30 bg-risk-critical-surface px-3 py-2">
                <p className="label-caps text-risk-critical">Operational directive</p>
                <p className="text-[14px] font-semibold text-risk-critical">{RECOMMENDED_ACTION.action}</p>
              </div>
              <ol className="mt-3 space-y-2">
                {RECOMMENDED_ACTION.steps.map((s, i) => (
                  <li key={s} className="flex gap-2.5 text-[12.5px] leading-relaxed">
                    <span className="tabular mt-px flex size-4.5 shrink-0 items-center justify-center rounded-sm border border-border bg-surface text-[10.5px] font-semibold text-muted-foreground">
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </Panel>
          </div>
        </TabsContent>

        {/* ---------------- Audit History ---------------- */}
        <TabsContent value="Audit History" className="mt-4">
          <Panel title="Entity Audit History" bodyClassName="p-0">
            <TableShell>
              <thead>
                <tr>
                  <Th>Timestamp</Th>
                  <Th>User</Th>
                  <Th>Action</Th>
                  <Th>Entity</Th>
                  <Th>Previous</Th>
                  <Th>New</Th>
                  <Th>Session</Th>
                </tr>
              </thead>
              <tbody>
                {auditTrail.map((a) => (
                  <Tr key={a.id}>
                    <Td className="tabular whitespace-nowrap text-muted-foreground">{a.timestamp}</Td>
                    <Td>{a.user}</Td>
                    <Td>{a.action}</Td>
                    <Td className="text-muted-foreground">{a.entity}</Td>
                    <Td className="text-muted-foreground">{a.previous}</Td>
                    <Td className="font-medium">{a.next}</Td>
                    <Td className="tabular text-muted-foreground">{a.session}</Td>
                  </Tr>
                ))}
              </tbody>
            </TableShell>
          </Panel>
        </TabsContent>
      </Tabs>
    </>
  );
}
