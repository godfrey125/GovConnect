import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ShieldCheck } from "lucide-react";
import { PageHeader, Panel, TableShell, Th, Td, Tr, MetricCard } from "@/components/idcis/primitives";
import { auditTrail } from "@/lib/mock-data";

export const Route = createFileRoute("/audit")({
  head: () => ({
    meta: [
      { title: "Audit Trail — IDCIS" },
      {
        name: "description",
        content:
          "Immutable record of every user and system action: actor, action, entity, previous and new value, timestamp, IP, session and stated reason.",
      },
      { property: "og:title", content: "Audit Trail — IDCIS" },
      { property: "og:description", content: "Immutable, append-only log of all actions taken within the platform." },
    ],
  }),
  component: AuditPage,
});

function AuditPage() {
  const [q, setQ] = useState("");
  const rows = useMemo(
    () =>
      auditTrail.filter((a) =>
        [a.user, a.action, a.entity, a.reason, a.session].join(" ").toLowerCase().includes(q.toLowerCase()),
      ),
    [q],
  );

  return (
    <>
      <PageHeader
        title="Audit Trail"
        subtitle="Append-only record of every action taken within the platform. Entries cannot be edited or deleted by any role."
        meta={
          <>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5" /> Write-once storage · SHA-256 chained
            </span>
            <span className="tabular">Retention: 10 years</span>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Entries — 24 Hours" value="18,442" />
        <MetricCard label="Privileged Actions" value="212" delta="Administrator scope" tone="medium" />
        <MetricCard label="Failed Access Attempts" value="7" delta="All blocked" tone="high" />
        <MetricCard label="Integrity Verification" value="Passed" delta="Last check 21:00 EAT" tone="low" />
      </div>

      <Panel className="mt-4" bodyClassName="p-3">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by user, action, entity, session or reason"
            className="h-8 w-full rounded-sm border border-input bg-card pl-8 pr-3 text-[12px] outline-none focus:border-ring focus:ring-1 focus:ring-ring"
          />
        </div>
      </Panel>

      <Panel className="mt-4" bodyClassName="p-0" footer={`${rows.length} entries · Most recent first`}>
        <TableShell>
          <thead>
            <tr>
              <Th>Timestamp</Th>
              <Th>User</Th>
              <Th>Role</Th>
              <Th>Action</Th>
              <Th>Entity</Th>
              <Th>Previous Value</Th>
              <Th>New Value</Th>
              <Th>IP / Session</Th>
              <Th>Reason</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <Tr key={a.id}>
                <Td className="tabular whitespace-nowrap text-muted-foreground">{a.timestamp}</Td>
                <Td className="font-medium">{a.user}</Td>
                <Td className="text-muted-foreground">{a.role}</Td>
                <Td>{a.action}</Td>
                <Td className="tabular">{a.entity}</Td>
                <Td className="text-muted-foreground">{a.previous}</Td>
                <Td className="font-medium">{a.next}</Td>
                <Td className="tabular whitespace-nowrap text-muted-foreground">
                  {a.ip}
                  <span className="block text-[10.5px]">{a.session}</span>
                </Td>
                <Td className="text-muted-foreground">{a.reason}</Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
