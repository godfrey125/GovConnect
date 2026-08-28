import { createFileRoute } from "@tanstack/react-router";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PageHeader, Panel, SeverityBadge, TableShell, Th, Td, Tr, MetricCard } from "@/components/idcis/primitives";
import { EMPLOYMENT_RECORDS, employmentSeries } from "@/lib/mock-data";

export const Route = createFileRoute("/employment")({
  head: () => ({
    meta: [
      { title: "Employment Intelligence — IDCIS" },
      {
        name: "description",
        content:
          "NSSF contributing employees compared with declared headcount and estimated production workforce to detect under-declaration.",
      },
      { property: "og:title", content: "Employment Intelligence — IDCIS" },
      { property: "og:description", content: "Headcount reconciliation between NSSF, TRA declarations and production estimates." },
    ],
  }),
  component: EmploymentPage,
});

const axis = { stroke: "var(--color-border)", tick: { fontSize: 11, fill: "var(--color-muted-foreground)" }, tickLine: false };

function EmploymentPage() {
  return (
    <>
      <PageHeader
        title="Employment Intelligence"
        subtitle="Contributing headcount from NSSF reconciled against declared employment and workforce estimated from production and utility signatures."
        meta={<span>Sources: NSSF · TRA · TANESCO derived estimates</span>}
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Entities Assessed" value="18,904" />
        <MetricCard label="Mismatch Detected" value="2,411" delta="12.8% of assessed" tone="high" />
        <MetricCard label="Severe Mismatch" value="418" delta="Estimated workforce ≥ 3× declared" tone="critical" />
        <MetricCard label="Unaccounted Workers" value="34,882" delta="Estimated nationally" tone="critical" />
      </div>

      <Panel className="mt-4" title="NSSF Contributions vs Estimated Workforce — Reference Entity" description="XYZ Traders Ltd">
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={employmentSeries} margin={{ top: 4, right: 8, left: -22, bottom: 0 }}>
              <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
              <XAxis dataKey="month" {...axis} />
              <YAxis {...axis} width={36} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 4, fontSize: 12 }} cursor={{ fill: "var(--color-surface)" }} />
              <Bar isAnimationActive={false} dataKey="nssf" name="NSSF employees" fill="var(--color-primary)" barSize={18} />
              <Bar isAnimationActive={false} dataKey="estimated" name="Estimated workforce" fill="var(--color-risk-high)" barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel className="mt-4" title="Employment Records" bodyClassName="p-0" footer="Estimated workforce derived from production capacity, utility load and import volume">
        <TableShell>
          <thead>
            <tr>
              <Th>Company</Th>
              <Th className="text-right">NSSF Employees</Th>
              <Th className="text-right">Declared Employees</Th>
              <Th className="text-right">Estimated Workforce</Th>
              <Th>Classification</Th>
              <Th>Mismatch Indicator</Th>
              <Th>Severity</Th>
            </tr>
          </thead>
          <tbody>
            {EMPLOYMENT_RECORDS.map((e) => (
              <Tr key={e.company}>
                <Td className="font-medium">{e.company}</Td>
                <Td className="tabular text-right">{e.nssf}</Td>
                <Td className="tabular text-right">{e.declared}</Td>
                <Td className="tabular text-right">{e.estimated}</Td>
                <Td>{e.classification}</Td>
                <Td>{e.mismatch}</Td>
                <Td>
                  <SeverityBadge severity={e.severity} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
