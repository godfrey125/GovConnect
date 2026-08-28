import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, Paperclip, MessageSquare } from "lucide-react";
import {
  PageHeader,
  Panel,
  ScoreCell,
  StatusPill,
  TableShell,
  Th,
  Td,
  Tr,
  Field,
} from "@/components/idcis/primitives";
import { investigations, INVESTIGATION_STATUSES, EVIDENCE, RECOMMENDED_ACTION, auditTrail } from "@/lib/mock-data";

export const Route = createFileRoute("/investigations")({
  head: () => ({
    meta: [
      { title: "Investigations — IDCIS" },
      {
        name: "description",
        content:
          "Case management for compliance investigations: assignment, field verification, evidence, notes, documents and case timeline.",
      },
      { property: "og:title", content: "Investigations — IDCIS" },
      { property: "og:description", content: "Track compliance cases from assignment through field verification to closure." },
    ],
  }),
  component: InvestigationsPage,
});

const TIMELINE = [
  { at: "25 Aug 2026 21:42", actor: "J. Mushi", event: "Status changed to Field Verification", note: "Field team dispatched to Temeke site" },
  { at: "24 Aug 2026 11:20", actor: "J. Mushi", event: "Evidence attached", note: "TANESCO consumption extract, 12 months" },
  { at: "23 Aug 2026 09:05", actor: "A. Kileo", event: "Case note recorded", note: "Halmashauri confirmed no production licence issued" },
  { at: "22 Aug 2026 16:44", actor: "System", event: "Risk score recomputed", note: "0.81 → 0.87 following EFDMS reconciliation" },
  { at: "20 Aug 2026 08:30", actor: "M. Lyimo", event: "Case opened and assigned", note: "Escalated from alert ALT-2026-001" },
];

function InvestigationsPage() {
  const [selected, setSelected] = useState(investigations[0]!.id);
  const active = (investigations.find((i) => i.id === selected) ?? investigations[0])!;

  const counts = INVESTIGATION_STATUSES.map((s) => ({
    status: s,
    count: investigations.filter((i) => i.status === s).length,
  }));

  return (
    <>
      <PageHeader
        title="Investigation Management"
        subtitle="Case workflow from assignment through field verification to closure. All state transitions are recorded in the audit trail."
        meta={
          <>
            <span className="tabular">214 active cases nationally</span>
            <span>Directorate: National Compliance</span>
          </>
        }
      />

      <Panel bodyClassName="p-0">
        <div className="grid grid-cols-2 divide-x divide-border sm:grid-cols-4 lg:grid-cols-7">
          {counts.map((c) => (
            <div key={c.status} className="px-3 py-2.5">
              <p className="label-caps truncate">{c.status}</p>
              <p className="tabular mt-1 text-[18px] font-semibold leading-none">{c.count}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <Panel className="xl:col-span-3" title="Case Register" bodyClassName="p-0" footer={`${investigations.length} cases in current scope`}>
          <TableShell>
            <thead>
              <tr>
                <Th>Case ID</Th>
                <Th>Company</Th>
                <Th>Officer</Th>
                <Th>Risk</Th>
                <Th>Status</Th>
                <Th>Opened</Th>
                <Th className="text-right">Due</Th>
              </tr>
            </thead>
            <tbody>
              {investigations.map((i) => (
                <Tr
                  key={i.id}
                  className={i.id === selected ? "bg-accent/60" : "cursor-pointer"}
                >
                  <Td className="tabular font-medium">
                    <button onClick={() => setSelected(i.id)} className="text-primary hover:underline">
                      {i.id}
                    </button>
                  </Td>
                  <Td>{i.company}</Td>
                  <Td>{i.officer}</Td>
                  <Td>
                    <ScoreCell score={i.riskScore} />
                  </Td>
                  <Td>
                    <StatusPill status={i.status} />
                  </Td>
                  <Td className="tabular whitespace-nowrap text-muted-foreground">{i.opened}</Td>
                  <Td className="tabular whitespace-nowrap text-right text-muted-foreground">{i.due}</Td>
                </Tr>
              ))}
            </tbody>
          </TableShell>
        </Panel>

        <div className="space-y-4 xl:col-span-2">
          <Panel
            title={`Case ${active.id}`}
            description={active.company}
            actions={<StatusPill status={active.status} />}
          >
            <dl className="grid grid-cols-2 gap-x-5">
              <Field label="Assigned officer" value={active.officer} />
              <Field label="Region" value={active.region} />
              <Field label="Risk score" value={active.riskScore.toFixed(2)} mono />
              <Field label="Opened" value={active.opened} mono />
              <Field label="Statutory due date" value={active.due} mono />
              <Field label="Escalated from" value="ALT-2026-001" mono />
            </dl>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3 text-[11.5px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Paperclip className="size-3.5" /> {active.documents} documents
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageSquare className="size-3.5" /> {active.notes} case notes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="size-3.5" /> Report available
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Reassign", "Record note", "Attach document", "Advance status", "Generate report"].map((b) => (
                <button key={b} className="rounded-sm border border-input bg-card px-2 py-1 text-[11.5px] font-medium hover:bg-surface">
                  {b}
                </button>
              ))}
            </div>
          </Panel>

          <Panel title="Case Evidence" bodyClassName="p-0">
            <TableShell>
              <tbody>
                {EVIDENCE.slice(0, 5).map((e) => (
                  <Tr key={e.label}>
                    <Td className="text-muted-foreground">{e.label}</Td>
                    <Td className="tabular text-right font-medium">{e.value}</Td>
                    <Td className="w-20 text-right text-[11px] text-muted-foreground">{e.source}</Td>
                  </Tr>
                ))}
              </tbody>
            </TableShell>
            <div className="border-t border-border px-4 py-2.5 text-[12px]">
              <span className="label-caps">Directive</span>
              <p className="mt-0.5 font-medium text-risk-critical">{RECOMMENDED_ACTION.action}</p>
            </div>
          </Panel>
        </div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel title="Case Timeline" description={`Chronological record for ${active.id}`}>
          <ol className="relative border-l border-border pl-4">
            {TIMELINE.map((t) => (
              <li key={t.at} className="relative pb-4 last:pb-0">
                <span className="absolute -left-[21px] top-1 size-2 rounded-full border border-border bg-primary" />
                <p className="tabular text-[11px] text-muted-foreground">{t.at} · {t.actor}</p>
                <p className="text-[12.5px] font-medium">{t.event}</p>
                <p className="text-[11.5px] text-muted-foreground">{t.note}</p>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel
          title="Audit History"
          description="Immutable log entries linked to this case"
          bodyClassName="p-0"
          actions={
            <Link to="/audit" className="text-[12px] font-medium text-primary hover:underline">
              Full audit trail
            </Link>
          }
        >
          <TableShell>
            <thead>
              <tr>
                <Th>Timestamp</Th>
                <Th>User</Th>
                <Th>Action</Th>
                <Th>From → To</Th>
              </tr>
            </thead>
            <tbody>
              {auditTrail.slice(0, 6).map((a) => (
                <Tr key={a.id}>
                  <Td className="tabular whitespace-nowrap text-muted-foreground">{a.timestamp}</Td>
                  <Td>{a.user}</Td>
                  <Td>{a.action}</Td>
                  <Td className="text-muted-foreground">
                    {a.previous} → <span className="font-medium text-foreground">{a.next}</span>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </TableShell>
        </Panel>
      </div>
    </>
  );
}
