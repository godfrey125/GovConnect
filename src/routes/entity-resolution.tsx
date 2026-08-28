import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageHeader, Panel, StatusPill, TableShell, Th, Td, Tr, MetricCard } from "@/components/idcis/primitives";
import { ENTITY_CANDIDATES } from "@/lib/mock-data";

export const Route = createFileRoute("/entity-resolution")({
  head: () => ({
    meta: [
      { title: "Entity Resolution — IDCIS" },
      {
        name: "description",
        content:
          "Reconcile the same legal entity across TRA, BRELA, TANCIS, TANESCO, NSSF, TBS and NEMC records with officer-confirmed matching decisions.",
      },
      { property: "og:title", content: "Entity Resolution — IDCIS" },
      { property: "og:description", content: "Officer-confirmed reconciliation of entity records across government registries." },
    ],
  }),
  component: EntityResolutionPage,
});

function confidenceTone(c: number) {
  if (c >= 0.9) return "text-risk-low";
  if (c >= 0.75) return "text-risk-medium";
  return "text-risk-high";
}

function EntityResolutionPage() {
  const decide = (id: string, decision: string) =>
    toast.success(`${decision}`, { description: `${id} · decision written to audit trail` });

  return (
    <>
      <PageHeader
        title="Entity Resolution"
        subtitle="Candidate records referring to the same legal entity across source registries. Every decision requires officer confirmation and is auditable."
        meta={
          <>
            <span>Subject: XYZ Traders Ltd · TIN 101-234-567</span>
            <span>Matching rule set: ER-2026.1 (deterministic + fuzzy name/address)</span>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Pending Decisions" value="1,842" delta="Across 11 sources" tone="medium" />
        <MetricCard label="Confirmed — 30 Days" value="18,204" tone="low" />
        <MetricCard label="Rejected — 30 Days" value="1,118" />
        <MetricCard label="Automatic Match Rate" value="98.6%" delta="Confidence ≥ 0.95 auto-confirmed" tone="low" />
      </div>

      <Panel
        className="mt-4"
        title="Candidate Records"
        description="Records considered for consolidation under a single entity identifier"
        bodyClassName="p-0"
        footer="Confidence below 0.95 requires manual review by a Data Officer"
      >
        <TableShell>
          <thead>
            <tr>
              <Th>Record</Th>
              <Th>Source</Th>
              <Th>Identifier</Th>
              <Th>Company Name</Th>
              <Th>TIN</Th>
              <Th>Registration No.</Th>
              <Th>Address</Th>
              <Th className="text-right">Confidence</Th>
              <Th>Decision</Th>
              <Th className="text-right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {ENTITY_CANDIDATES.map((c) => (
              <Tr key={c.id}>
                <Td className="tabular font-medium">{c.id}</Td>
                <Td className="font-semibold">{c.source}</Td>
                <Td className="tabular text-muted-foreground">{c.identifier}</Td>
                <Td>{c.name}</Td>
                <Td className="tabular">{c.tin}</Td>
                <Td className="tabular">{c.registration}</Td>
                <Td className="text-muted-foreground">{c.address}</Td>
                <Td className={`tabular text-right font-semibold ${confidenceTone(c.confidence)}`}>
                  {c.confidence.toFixed(2)}
                </Td>
                <Td>
                  <StatusPill status={c.decision} />
                </Td>
                <Td>
                  <div className="flex justify-end gap-1.5 whitespace-nowrap">
                    <button onClick={() => decide(c.id, "Match confirmed")} className="rounded-sm border border-input px-1.5 py-0.5 text-[11.5px] hover:bg-surface">
                      Confirm Match
                    </button>
                    <button onClick={() => decide(c.id, "Match rejected")} className="rounded-sm border border-input px-1.5 py-0.5 text-[11.5px] hover:bg-surface">
                      Reject Match
                    </button>
                    <button onClick={() => decide(c.id, "Flagged for review")} className="rounded-sm border border-input px-1.5 py-0.5 text-[11.5px] hover:bg-surface">
                      Review
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
