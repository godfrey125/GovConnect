import { createFileRoute } from "@tanstack/react-router";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PageHeader, Panel, SeverityBadge, TableShell, Th, Td, Tr, MetricCard } from "@/components/idcis/primitives";
import { UTILITY_ANOMALIES, utilitySeries } from "@/lib/mock-data";

export const Route = createFileRoute("/utilities")({
  head: () => ({
    meta: [
      { title: "Utility Intelligence — IDCIS" },
      {
        name: "description",
        content:
          "Electricity, water and fuel consumption signatures reconciled against declared business activity and tariff classification.",
      },
      { property: "og:title", content: "Utility Intelligence — IDCIS" },
      { property: "og:description", content: "TANESCO, DAWASA and TPDC consumption anomalies against declared activity." },
    ],
  }),
  component: UtilitiesPage,
});

const axis = { stroke: "var(--color-border)", tick: { fontSize: 11, fill: "var(--color-muted-foreground)" }, tickLine: false };

function UtilitiesPage() {
  return (
    <>
      <PageHeader
        title="Utility Intelligence"
        subtitle="Consumption signatures from TANESCO, DAWASA and TPDC compared with declared business activity and tariff classification."
        meta={<span className="tabular">Baselines recalculated monthly by sector and tariff band</span>}
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Entities Monitored" value="19,442" delta="Metered accounts matched" />
        <MetricCard label="Open Anomalies" value="1,108" delta="+64 this week" tone="high" />
        <MetricCard label="Tariff Misclassifications" value="412" delta="Commercial profile, domestic tariff" tone="medium" />
        <MetricCard label="Revenue at Risk" value="TZS 8.4B" delta="Estimated annualised" tone="critical" />
      </div>

      <Panel className="mt-4" title="Consumption Profile — Reference Entity" description="XYZ Traders Ltd · 12 months">
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={utilitySeries} margin={{ top: 4, right: 8, left: -4, bottom: 0 }}>
              <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
              <XAxis dataKey="month" {...axis} />
              <YAxis {...axis} width={56} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 4, fontSize: 12 }} />
              <Line isAnimationActive={false} type="monotone" dataKey="electricity" name="Electricity kWh" stroke="var(--color-risk-high)" strokeWidth={1.75} dot={false} />
              <Line isAnimationActive={false} type="monotone" dataKey="fuel" name="Fuel L" stroke="var(--color-risk-medium)" strokeWidth={1.75} dot={false} />
              <Line isAnimationActive={false} type="monotone" dataKey="water" name="Water m³" stroke="var(--color-primary)" strokeWidth={1.75} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel className="mt-4" title="Utility Anomalies" bodyClassName="p-0" footer="Deviation measured against sector and tariff baseline">
        <TableShell>
          <thead>
            <tr>
              <Th>Anomaly ID</Th>
              <Th>Company</Th>
              <Th>Utility</Th>
              <Th>Tariff</Th>
              <Th className="text-right">Observed</Th>
              <Th className="text-right">Expected</Th>
              <Th className="text-right">Deviation</Th>
              <Th>Severity</Th>
            </tr>
          </thead>
          <tbody>
            {UTILITY_ANOMALIES.map((u) => (
              <Tr key={u.id}>
                <Td className="tabular font-medium">{u.id}</Td>
                <Td>{u.company}</Td>
                <Td>{u.utility}</Td>
                <Td className="text-muted-foreground">{u.tariff}</Td>
                <Td className="tabular text-right">{u.observed}</Td>
                <Td className="tabular text-right text-muted-foreground">{u.expected}</Td>
                <Td className="tabular text-right font-semibold">{u.deviation}</Td>
                <Td>
                  <SeverityBadge severity={u.severity} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
