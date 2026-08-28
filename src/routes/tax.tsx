import { createFileRoute } from "@tanstack/react-router";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PageHeader, Panel, SeverityBadge, TableShell, Th, Td, Tr, MetricCard } from "@/components/idcis/primitives";
import { TAX_ANOMALIES, taxSeries } from "@/lib/mock-data";

export const Route = createFileRoute("/tax")({
  head: () => ({
    meta: [
      { title: "Tax Intelligence — IDCIS" },
      {
        name: "description",
        content:
          "Reconciliation of EFD sales, declared revenue, VAT remittance and filed returns to identify revenue gaps and filing anomalies.",
      },
      { property: "og:title", content: "Tax Intelligence — IDCIS" },
      { property: "og:description", content: "EFDMS and TRA reconciliation to expose declared revenue gaps." },
    ],
  }),
  component: TaxPage,
});

const axis = { stroke: "var(--color-border)", tick: { fontSize: 11, fill: "var(--color-muted-foreground)" }, tickLine: false };

function TaxPage() {
  return (
    <>
      <PageHeader
        title="Tax Intelligence"
        subtitle="Reconciliation of electronic fiscal device sales against declared revenue, VAT remittance and filed returns."
        meta={
          <>
            <span>Sources: EFDMS · TRA / IDRAS</span>
            <span className="tabular">Period: Aug 2026</span>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Entities with Revenue Gap" value="3,118" delta="12.6% of register" tone="high" />
        <MetricCard label="Aggregate Gap — 12 Months" value="TZS 214B" delta="Estimated understatement" tone="critical" />
        <MetricCard label="VAT Under-remittance" value="TZS 38.5B" tone="critical" />
        <MetricCard label="Late or Missing Returns" value="1,204" delta="Across all sectors" tone="medium" />
      </div>

      <Panel className="mt-4" title="EFD Sales vs Declared Revenue — Reference Entity (TZS millions)" description="XYZ Traders Ltd">
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={taxSeries} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
              <XAxis dataKey="month" {...axis} />
              <YAxis {...axis} width={40} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 4, fontSize: 12 }} cursor={{ fill: "var(--color-surface)" }} />
              <Bar isAnimationActive={false} dataKey="efd" name="EFD sales" fill="var(--color-primary)" barSize={20} />
              <Bar isAnimationActive={false} dataKey="declared" name="Declared revenue" fill="var(--color-risk-critical)" barSize={20} />
              <Bar isAnimationActive={false} dataKey="vat" name="VAT remitted" fill="var(--color-risk-medium)" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel className="mt-4" title="Tax Anomalies" bodyClassName="p-0" footer="Gap = EFD recorded sales less declared revenue for the same period">
        <TableShell>
          <thead>
            <tr>
              <Th>Anomaly ID</Th>
              <Th>Company</Th>
              <Th>TIN</Th>
              <Th className="text-right">EFD Sales</Th>
              <Th className="text-right">Declared Revenue</Th>
              <Th className="text-right">Revenue Gap</Th>
              <Th className="text-right">VAT</Th>
              <Th>Returns</Th>
              <Th>Severity</Th>
            </tr>
          </thead>
          <tbody>
            {TAX_ANOMALIES.map((t) => (
              <Tr key={t.id}>
                <Td className="tabular font-medium">{t.id}</Td>
                <Td>{t.company}</Td>
                <Td className="tabular">{t.tin}</Td>
                <Td className="tabular text-right">{t.efd}</Td>
                <Td className="tabular text-right">{t.declared}</Td>
                <Td className="tabular text-right font-semibold text-risk-critical">{t.gap}</Td>
                <Td className="tabular text-right">{t.vat}</Td>
                <Td className="text-muted-foreground">{t.returns}</Td>
                <Td>
                  <SeverityBadge severity={t.severity} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
