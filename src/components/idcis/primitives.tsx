import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import type { RiskLevel, Severity } from "@/lib/mock-data";

/* ---------------- Panels ---------------- */

export function Panel({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
  footer,
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  footer?: ReactNode;
}) {
  return (
    <section className={cn("rounded-md border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]", className)}>
      {(title || actions) && (
        <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5">
          <div className="min-w-0">
            {title && (
              <h2 className="truncate text-[13px] font-semibold tracking-tight text-foreground">{title}</h2>
            )}
            {description && (
              <p className="mt-0.5 truncate text-[11.5px] text-muted-foreground">{description}</p>
            )}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={cn("p-4", bodyClassName)}>{children}</div>
      {footer && <div className="border-t border-border bg-surface px-4 py-2 text-[11.5px] text-muted-foreground">{footer}</div>}
    </section>
  );
}

export function PageHeader({
  title,
  subtitle,
  meta,
  actions,
}: {
  title: string;
  subtitle?: string;
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
      <div className="min-w-0">
        <h1 className="text-[19px] font-semibold tracking-tight text-foreground">{title}</h1>
        {subtitle && <p className="mt-1 max-w-3xl text-[12.5px] leading-relaxed text-muted-foreground">{subtitle}</p>}
        {meta && <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-muted-foreground">{meta}</div>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/* ---------------- Badges ---------------- */

const riskClasses: Record<RiskLevel, string> = {
  LOW: "border-risk-low/30 bg-risk-low-surface text-risk-low",
  MEDIUM: "border-risk-medium/30 bg-risk-medium-surface text-risk-medium",
  HIGH: "border-risk-high/30 bg-risk-high-surface text-risk-high",
  CRITICAL: "border-risk-critical/30 bg-risk-critical-surface text-risk-critical",
};

export function RiskBadge({ level, className }: { level: RiskLevel; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em]",
        riskClasses[level],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {level}
    </span>
  );
}

const severityToLevel: Record<Severity, RiskLevel> = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Critical: "CRITICAL",
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em]",
        riskClasses[severityToLevel[severity]],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {severity}
    </span>
  );
}

export function StatusPill({ status }: { status: string }) {
  const s = status.toLowerCase();
  const tone =
    s.includes("critical") || s.includes("fail") || s.includes("offline") || s.includes("expired") || s.includes("not found")
      ? "border-risk-critical/30 bg-risk-critical-surface text-risk-critical"
      : s.includes("open") || s.includes("degraded") || s.includes("error") || s.includes("pending")
        ? "border-risk-medium/30 bg-risk-medium-surface text-risk-medium"
        : s.includes("investigation") || s.includes("field") || s.includes("assigned")
          ? "border-primary/25 bg-accent text-accent-foreground"
          : s.includes("resolved") || s.includes("connected") || s.includes("compliant") || s.includes("valid") || s.includes("operational") || s.includes("complete") || s.includes("active") || s.includes("confirmed") || s.includes("available")
            ? "border-risk-low/30 bg-risk-low-surface text-risk-low"
            : "border-border bg-muted text-muted-foreground";
  return (
    <span className={cn("inline-flex items-center rounded-sm border px-1.5 py-0.5 text-[11px] font-medium", tone)}>
      {status}
    </span>
  );
}

export function ScoreCell({ score }: { score: number }) {
  const level: RiskLevel = score >= 0.8 ? "CRITICAL" : score >= 0.6 ? "HIGH" : score >= 0.4 ? "MEDIUM" : "LOW";
  const bar: Record<RiskLevel, string> = {
    LOW: "bg-risk-low",
    MEDIUM: "bg-risk-medium",
    HIGH: "bg-risk-high",
    CRITICAL: "bg-risk-critical",
  };
  return (
    <div className="flex items-center gap-2">
      <span className="tabular w-8 font-semibold">{score.toFixed(2)}</span>
      <span className="h-1.5 w-14 overflow-hidden rounded-sm bg-muted">
        <span className={cn("block h-full rounded-sm", bar[level])} style={{ width: `${score * 100}%` }} />
      </span>
    </div>
  );
}

/* ---------------- Metrics ---------------- */

export function MetricCard({
  label,
  value,
  delta,
  tone = "neutral",
  icon,
}: {
  label: string;
  value: string;
  delta?: string;
  tone?: "neutral" | "low" | "medium" | "high" | "critical";
  icon?: ReactNode;
}) {
  const accent: Record<string, string> = {
    neutral: "bg-primary/40",
    low: "bg-risk-low",
    medium: "bg-risk-medium",
    high: "bg-risk-high",
    critical: "bg-risk-critical",
  };
  return (
    <div className="relative overflow-hidden rounded-md border border-border bg-card px-3.5 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <span className={cn("absolute inset-y-0 left-0 w-[3px]", accent[tone])} />
      <div className="flex items-start justify-between gap-2">
        <p className="label-caps">{label}</p>
        {icon && <span className="text-muted-foreground">{icon}</span>}
      </div>
      <p className="tabular mt-1.5 text-[24px] font-semibold leading-none tracking-tight text-foreground">{value}</p>
      {delta && <p className="mt-1.5 text-[11.5px] text-muted-foreground">{delta}</p>}
    </div>
  );
}

export function Field({ label, value, mono }: { label: string; value: ReactNode; mono?: boolean }) {
  return (
    <div className="border-b border-border/70 py-2 last:border-0">
      <dt className="label-caps">{label}</dt>
      <dd className={cn("mt-1 text-[12.5px] text-foreground", mono && "tabular font-medium")}>{value}</dd>
    </div>
  );
}

/* ---------------- Table shell ---------------- */

export function TableShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="data-table">{children}</table>
    </div>
  );
}

export function Th({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <th
      className={cn(
        "whitespace-nowrap border-b border-border bg-surface px-3 py-2 text-left text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </th>
  );
}

export function Td({ children, className }: { children?: ReactNode; className?: string }) {
  return <td className={cn("border-b border-border/70 px-3 py-2 align-middle text-foreground", className)}>{children}</td>;
}

export function Tr({ children, className }: { children: ReactNode; className?: string }) {
  return <tr className={cn("transition-colors hover:bg-surface/70", className)}>{children}</tr>;
}

/* ---------------- Operational dashboard primitives ---------------- */

export function ChangeChip({ change, inverse = false }: { change: number; inverse?: boolean }) {
  const c = inverse ? -change : change;
  const tone =
    c >= 100
      ? "text-risk-critical"
      : c >= 50
        ? "text-risk-high"
        : c >= 15
          ? "text-risk-medium"
          : c < 0
            ? "text-risk-inactive"
            : "text-risk-low";
  const sign = change >= 0 ? "+" : "";
  return (
    <span className={cn("tabular inline-flex items-center gap-0.5 text-[11.5px] font-semibold", tone)}>
      <span aria-hidden="true">{change >= 0 ? "▲" : "▼"}</span>
      {sign}
      {change.toFixed(1)}%
    </span>
  );
}

export function MiniBars({ values, tone = "primary" }: { values: number[]; tone?: string }) {
  const max = Math.max(...values, 1);
  const bg: Record<string, string> = {
    primary: "bg-primary/70",
    low: "bg-risk-low/80",
    medium: "bg-risk-medium/80",
    high: "bg-risk-high/80",
    critical: "bg-risk-critical/80",
    neutral: "bg-primary/70",
  };
  return (
    <div className="flex h-8 items-end gap-[2px]" aria-hidden="true">
      {values.map((v, i) => (
        <span
          key={i}
          className={cn("min-w-[2px] flex-1 rounded-[1px]", bg[tone] ?? bg.primary)}
          style={{ height: `${Math.max(8, (v / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  unit,
  change,
  context,
  spark,
  tone = "neutral",
  inverse = false,
}: {
  label: string;
  value: string;
  unit?: string;
  change: number;
  context: string;
  spark: { i: number; v: number }[];
  tone?: string;
  inverse?: boolean;
}) {
  return (
    <div className="rounded-md border border-border bg-card px-3 py-2.5">
      <p className="label-caps truncate">{label}</p>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="tabular text-[20px] font-semibold leading-none tracking-tight text-foreground">{value}</span>
        {unit && <span className="text-[11px] text-muted-foreground">{unit}</span>}
      </div>
      <div className="mt-2">
        <MiniBars values={spark.map((s) => s.v)} tone={tone} />
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <ChangeChip change={change} inverse={inverse} />
        <span className="truncate text-[10.5px] text-muted-foreground">{context}</span>
      </div>
    </div>
  );
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1 sm:min-w-[150px] sm:flex-none">
      <span className="label-caps">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 w-full rounded-sm border border-input bg-surface px-2 text-[12px] text-foreground outline-none focus:border-ring focus:ring-1 focus:ring-ring"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SourceDot({ status }: { status: "Connected" | "Syncing" | "Offline" }) {
  const tone =
    status === "Connected" ? "bg-risk-low" : status === "Syncing" ? "bg-risk-medium animate-pulse" : "bg-risk-critical";
  return <span className={cn("inline-block size-1.5 shrink-0 rounded-full", tone)} />;
}
