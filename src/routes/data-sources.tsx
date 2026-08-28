import { createFileRoute, Link } from "@tanstack/react-router";
import { RefreshCw } from "lucide-react";
import {
  PageHeader,
  Panel,
  StatusPill,
  TableShell,
  Th,
  Td,
  Tr,
  MetricCard,
} from "@/components/idcis/primitives";
import { dataSources } from "@/lib/mock-data";

export const Route = createFileRoute("/data-sources")({
  head: () => ({
    meta: [
      { title: "Data Sources — IDCIS" },
      {
        name: "description",
        content:
          "Administration of the eleven government data sources feeding IDCIS: connection status, synchronisation, record volumes and errors.",
      },
      { property: "og:title", content: "Data Sources — IDCIS" },
      { property: "og:description", content: "Connection status and synchronisation health for all integrated government registries." },
    ],
  }),
  component: DataSourcesPage,
});

function DataSourcesPage() {
  const connected = dataSources.filter((d) => d.status === "Connected").length;
  const errors = dataSources.reduce((s, d) => s + d.errors, 0);
  const records = dataSources.reduce((s, d) => s + d.recordsImported, 0);

  return (
    <>
      <PageHeader
        title="Data Sources"
        subtitle="Integration register for statutory data providers. Synchronisation schedules are enforced by the ingestion orchestrator."
        meta={<span className="tabular">Orchestrator: Airflow · DAG idcis_ingest_v4</span>}
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-sm border border-input bg-card px-2.5 py-1.5 text-[12px] font-medium hover:bg-surface">
            <RefreshCw className="size-3.5" strokeWidth={1.75} /> Trigger synchronisation
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Configured Sources" value="11" delta="Across 9 institutions" />
        <MetricCard label="Connected" value={String(connected)} delta="1 degraded · 0 offline" tone="low" />
        <MetricCard label="Records Ingested" value={records.toLocaleString()} delta="Cumulative to date" />
        <MetricCard label="Errors — 24 Hours" value={String(errors)} delta="TPDC accounts for 148" tone="medium" />
      </div>

      <Panel className="mt-4" title="Source Register" bodyClassName="p-0" footer="Connection health evaluated every 60 seconds">
        <TableShell>
          <thead>
            <tr>
              <Th>Source</Th>
              <Th>Institution</Th>
              <Th>Domain</Th>
              <Th>Status</Th>
              <Th>Last Synchronisation</Th>
              <Th className="text-right">Records Imported</Th>
              <Th className="text-right">Records Updated</Th>
              <Th className="text-right">Errors</Th>
              <Th>Frequency</Th>
              <Th>Mode</Th>
            </tr>
          </thead>
          <tbody>
            {dataSources.map((d) => (
              <Tr key={d.id}>
                <Td className="font-semibold">{d.code}</Td>
                <Td className="text-muted-foreground">{d.name}</Td>
                <Td>{d.domain}</Td>
                <Td>
                  <StatusPill status={d.status} />
                </Td>
                <Td className="tabular whitespace-nowrap">{d.lastSync}</Td>
                <Td className="tabular text-right">{d.recordsImported.toLocaleString()}</Td>
                <Td className="tabular text-right">{d.recordsUpdated.toLocaleString()}</Td>
                <Td className={`tabular text-right ${d.errors > 100 ? "font-semibold text-risk-critical" : d.errors > 0 ? "text-risk-medium" : "text-muted-foreground"}`}>
                  {d.errors}
                </Td>
                <Td className="whitespace-nowrap text-muted-foreground">{d.frequency}</Td>
                <Td>{d.mode}</Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>

      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {dataSources.slice(0, 3).map((d) => (
          <Panel key={d.id} title={d.code} description={d.name} actions={<StatusPill status={d.status} />}>
            <dl className="space-y-1.5 text-[12.5px]">
              <div className="flex justify-between border-b border-border/70 py-1">
                <dt className="text-muted-foreground">Last sync</dt>
                <dd className="tabular font-medium">{d.lastSync}</dd>
              </div>
              <div className="flex justify-between border-b border-border/70 py-1">
                <dt className="text-muted-foreground">Records</dt>
                <dd className="tabular font-medium">{d.recordsImported.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between py-1">
                <dt className="text-muted-foreground">Status</dt>
                <dd className="font-medium">Operational</dd>
              </div>
            </dl>
          </Panel>
        ))}
      </div>

      <p className="mt-4 text-[11.5px] text-muted-foreground">
        Ingestion pipeline metrics are available under{" "}
        <Link to="/imports" className="font-medium text-primary hover:underline">
          Imports
        </Link>
        .
      </p>
    </>
  );
}
