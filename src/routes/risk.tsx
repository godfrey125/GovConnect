import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  PageHeader,
  Panel,
  RiskBadge,
  ScoreCell,
  SeverityBadge,
  TableShell,
  Th,
  Td,
  Tr,
} from "@/components/idcis/primitives";
import {
  RISK_FACTORS,
  RISK_DISTRIBUTION,
  SECTOR_RISK,
  EVIDENCE,
  RECOMMENDED_ACTION,
  companies,
} from "@/lib/mock-data";

export const Route = createFileRoute("/risk")({
  head: () => ({
    meta: [
      { title: "Risk Intelligence — IDCIS" },
      {
        name: "description",
        content:
          "Rule-based risk scoring: contributing factors, evidence chain and recommended operational action for high-risk entities.",
      },
      { property: "og:title", content: "Risk Intelligence — IDCIS" },
      { property: "og:description", content: "Evidence, rule, score and alert chain for national compliance risk scoring." },
    ],
  }),
  component: RiskPage,
});

const flagClass = {
  critical: "text-risk-critical",
  high: "text-risk-high",
  medium: "text-risk-medium",
} as const;

export function EvidencePanel() {
  return (
    <Panel title="Evidence" description="Source records supporting the computed score" bodyClassName="p-0">
      <TableShell>
        <thead>
          <tr>
            <Th>Indicator</Th>
            <Th>Observed Value</Th>
            <Th>Source</Th>
            <Th className="text-right">Period</Th>
          </tr>
        </thead>
        <tbody>
          {EVIDENCE.map((e) => (
            <Tr key={e.label}>
              <Td>{e.label}</Td>
              <Td className={`tabular font-semibold ${flagClass[e.flag]}`}>{e.value}</Td>
              <Td className="text-muted-foreground">{e.source}</Td>
              <Td className="text-right text-muted-foreground">{e.period}</Td>
            </Tr>
          ))}
        </tbody>
      </TableShell>
    </Panel>
  );
}

export function RecommendedActionPanel() {
  return (
    <Panel title="Recommended Action" description={RECOMMENDED_ACTION.rule}>
      <div className="rounded-sm border border-risk-critical/30 bg-risk-critical-surface px-3 py-2">
        <p className="label-caps text-risk-critical">Operational directive</p>
        <p className="mt-0.5 text-[14px] font-semibold text-risk-critical">{RECOMMENDED_ACTION.action}</p>
      </div>
      <dl className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
        <div className="flex justify-between border-b border-border/70 py-1.5 text-[12.5px]">
          <dt className="text-muted-foreground">Responsible unit</dt>
          <dd className="font-medium">{RECOMMENDED_ACTION.owner}</dd>
        </div>
        <div className="flex justify-between border-b border-border/70 py-1.5 text-[12.5px]">
          <dt className="text-muted-foreground">Statutory deadline</dt>
          <dd className="tabular font-medium">{RECOMMENDED_ACTION.deadline}</dd>
        </div>
      </dl>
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
  );
}

function RiskPage() {
  const subject = companies[0]!;
  const ranked = [...companies].sort((a, b) => b.riskScore - a.riskScore).slice(0, 8);

  return (
    <>
      <PageHeader
        title="Risk Intelligence"
        subtitle="Deterministic rule-based scoring. Every score is traceable through the chain: evidence → rule → score → alert."
        meta={
          <>
            <span>Rule set 2026.3 · 41 active rules</span>
            <span>Last recomputation: 25 Aug 2026, 02:00 EAT</span>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Subject Entity Score" description={`${subject.name} · TIN ${subject.tin}`}>
          <div className="flex items-end gap-4">
            <div>
              <p className="label-caps">Overall Risk Score</p>
              <p className="tabular text-[42px] font-semibold leading-none text-risk-critical">0.87</p>
            </div>
            <div className="pb-1">
              <RiskBadge level="CRITICAL" />
              <p className="mt-1.5 text-[11.5px] text-muted-foreground">Band threshold ≥ 0.80</p>
            </div>
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-sm bg-muted">
            <div className="h-full bg-risk-critical" style={{ width: "87%" }} />
          </div>
          <dl className="mt-4 space-y-1.5 text-[12.5px]">
            <div className="flex justify-between border-b border-border/70 py-1">
              <dt className="text-muted-foreground">Triggered rules</dt>
              <dd className="tabular font-medium">5 of 41</dd>
            </div>
            <div className="flex justify-between border-b border-border/70 py-1">
              <dt className="text-muted-foreground">Corroborating sources</dt>
              <dd className="tabular font-medium">7</dd>
            </div>
            <div className="flex justify-between py-1">
              <dt className="text-muted-foreground">Case</dt>
              <dd>
                <Link to="/investigations" className="font-medium text-primary hover:underline">
                  INV-2026-0012
                </Link>
              </dd>
            </div>
          </dl>
        </Panel>

        <Panel title="Contributing Factors" description="Weighted rule contributions to the composite score" className="xl:col-span-2">
          <div className="space-y-3.5">
            {RISK_FACTORS.map((f) => (
              <div key={f.factor}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[12.5px] font-medium">{f.factor}</span>
                  <span className="tabular shrink-0 text-[12.5px] font-semibold">{f.weight}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-sm bg-muted">
                  <div className="h-full bg-primary" style={{ width: `${(f.weight / 30) * 100}%` }} />
                </div>
                <p className="mt-1 text-[11.5px] text-muted-foreground">{f.note}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <EvidencePanel />
        <RecommendedActionPanel />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Panel title="Risk Band Composition" className="xl:col-span-1" bodyClassName="p-0">
          <TableShell>
            <thead>
              <tr>
                <Th>Band</Th>
                <Th className="text-right">Share</Th>
                <Th className="text-right">Entities</Th>
              </tr>
            </thead>
            <tbody>
              {RISK_DISTRIBUTION.map((r) => (
                <Tr key={r.level}>
                  <Td>
                    <RiskBadge level={r.level} />
                  </Td>
                  <Td className="tabular text-right">{r.percent}%</Td>
                  <Td className="tabular text-right">{r.count.toLocaleString()}</Td>
                </Tr>
              ))}
            </tbody>
          </TableShell>
        </Panel>

        <Panel title="Sector Exposure" className="xl:col-span-2">
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SECTOR_RISK} layout="vertical" margin={{ top: 4, right: 12, left: 28, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="2 3" horizontal={false} />
                <XAxis type="number" stroke="var(--color-border)" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} tickLine={false} />
                <YAxis type="category" dataKey="sector" width={96} stroke="var(--color-border)" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 4, fontSize: 12 }}
                  cursor={{ fill: "var(--color-surface)" }}
                />
                <Bar isAnimationActive={false} dataKey="high" name="High" fill="var(--color-risk-high)" barSize={9} />
                <Bar isAnimationActive={false} dataKey="critical" name="Critical" fill="var(--color-risk-critical)" barSize={9} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Panel className="mt-4" title="Highest Scoring Entities" bodyClassName="p-0">
        <TableShell>
          <thead>
            <tr>
              <Th>Company</Th>
              <Th>TIN</Th>
              <Th>Sector</Th>
              <Th>Region</Th>
              <Th>Score</Th>
              <Th>Band</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((c) => (
              <Tr key={c.id}>
                <Td>
                  <Link to="/companies/$companyId" params={{ companyId: c.id }} className="font-medium text-primary hover:underline">
                    {c.name}
                  </Link>
                </Td>
                <Td className="tabular">{c.tin}</Td>
                <Td>{c.sector}</Td>
                <Td>{c.region}</Td>
                <Td>
                  <ScoreCell score={c.riskScore} />
                </Td>
                <Td>
                  <RiskBadge level={c.riskLevel} />
                </Td>
                <Td>
                  <SeverityBadge severity={c.riskScore >= 0.8 ? "Critical" : c.riskScore >= 0.6 ? "High" : "Medium"} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
