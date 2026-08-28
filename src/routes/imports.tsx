import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel, StatusPill, TableShell, Th, Td, Tr, MetricCard } from "@/components/idcis/primitives";
import { INGESTION_STAGES, INGESTION_BATCHES, hsCodes, importSeries } from "@/lib/mock-data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export const Route = createFileRoute("/imports")({
  head: () => ({
    meta: [
      { title: "Imports & Ingestion — IDCIS" },
      {
        name: "description",
        content:
          "Import declarations and data ingestion monitoring: pipeline stages, batch throughput, duplicates, validation errors and entity matches.",
      },
      { property: "og:title", content: "Imports & Ingestion — IDCIS" },
      { property: "og:description", content: "Customs declaration intelligence and ingestion pipeline health." },
    ],
  }),
  component: ImportsPage,
});

const axis = { stroke: "var(--color-border)", tick: { fontSize: 11, fill: "var(--color-muted-foreground)" }, tickLine: false };

function ImportsPage() {
  return (
    <>
      <PageHeader
        title="Imports & Data Ingestion"
        subtitle="Customs declaration intelligence and monitoring of the ingestion pipeline that feeds the compliance rule engine."
        meta={
          <>
            <span>Pipeline: idcis_ingest_v4</span>
            <span className="tabular">Window: 25 Aug 2026, 00:00 – 21:42 EAT</span>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <MetricCard label="Records Received" value="1,284,221" delta="Across 11 sources" />
        <MetricCard label="Records Processed" value="1,187,904" delta="92.5% of received" tone="low" />
        <MetricCard label="Duplicates Removed" value="67,764" delta="5.3% of received" tone="medium" />
        <MetricCard label="Validation Errors" value="6,317" delta="0.5% of received" tone="high" />
        <MetricCard label="Entity Matches" value="1,188,442" delta="98.6% match rate" tone="low" />
        <MetricCard label="Processing Time" value="34m 08s" delta="Mean batch 05m 26s" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Panel title="Pipeline Stages" description="Record throughput per stage" className="xl:col-span-1">
          <div className="space-y-3">
            {INGESTION_STAGES.map((s) => (
              <div key={s.stage}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[12.5px] font-medium">{s.stage}</span>
                  <span className="tabular text-[12px] text-muted-foreground">{s.records.toLocaleString()}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-sm bg-muted">
                  <div
                    className={`h-full ${s.stage === "Failed" ? "bg-risk-critical" : "bg-primary"}`}
                    style={{ width: `${s.stage === "Failed" ? 6 : s.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Declared Import Value — National (TZS billions)" className="xl:col-span-2">
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={importSeries} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" vertical={false} />
                <XAxis dataKey="month" {...axis} />
                <YAxis {...axis} width={40} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 4, fontSize: 12 }} />
                <Area isAnimationActive={false} type="monotone" dataKey="value" name="Declared value" stroke="var(--color-primary)" fill="var(--color-accent)" strokeWidth={1.75} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Panel className="mt-4" title="Ingestion Batches" bodyClassName="p-0" footer="Failed batches are retried automatically twice before escalation">
        <TableShell>
          <thead>
            <tr>
              <Th>Batch ID</Th>
              <Th>Source</Th>
              <Th className="text-right">Received</Th>
              <Th className="text-right">Processed</Th>
              <Th className="text-right">Duplicates</Th>
              <Th className="text-right">Errors</Th>
              <Th className="text-right">Entity Matches</Th>
              <Th className="text-right">Duration</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {INGESTION_BATCHES.map((b) => (
              <Tr key={b.id}>
                <Td className="tabular font-medium">{b.id}</Td>
                <Td>{b.source}</Td>
                <Td className="tabular text-right">{b.received.toLocaleString()}</Td>
                <Td className="tabular text-right">{b.processed.toLocaleString()}</Td>
                <Td className="tabular text-right">{b.duplicates.toLocaleString()}</Td>
                <Td className={`tabular text-right ${b.errors > 500 ? "font-semibold text-risk-critical" : "text-muted-foreground"}`}>
                  {b.errors.toLocaleString()}
                </Td>
                <Td className="tabular text-right">{b.matched.toLocaleString()}</Td>
                <Td className="tabular text-right">{b.duration}</Td>
                <Td>
                  <StatusPill status={b.status} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>

      <Panel className="mt-4" title="Top Declared HS Codes — National" bodyClassName="p-0">
        <TableShell>
          <thead>
            <tr>
              <Th>HS Code</Th>
              <Th>Description</Th>
              <Th className="text-right">Value</Th>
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
    </>
  );
}
