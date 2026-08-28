import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel, StatusPill, TableShell, Th, Td, Tr, MetricCard, Field } from "@/components/idcis/primitives";
import { ROLE_MATRIX, SESSION_LOG, SYSTEM } from "@/lib/mock-data";
import { useRole } from "@/components/idcis/role-context";

export const Route = createFileRoute("/administration")({
  head: () => ({
    meta: [
      { title: "System Administration — IDCIS" },
      {
        name: "description",
        content:
          "Role-based access control, active sessions, security posture and platform configuration for the compliance intelligence system.",
      },
      { property: "og:title", content: "System Administration — IDCIS" },
      { property: "og:description", content: "Access control, sessions and platform configuration." },
    ],
  }),
  component: AdministrationPage,
});

function AdministrationPage() {
  const { role } = useRole();

  return (
    <>
      <PageHeader
        title="System Administration"
        subtitle="Access control, session management and platform configuration. All administrative actions are recorded in the audit trail."
        meta={
          <>
            <span>Active role in this session: {role}</span>
            <span className="tabular">{SYSTEM.release}</span>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Registered Users" value="362" delta="Across 8 roles" />
        <MetricCard label="Active Sessions" value="118" delta="All MFA verified" tone="low" />
        <MetricCard label="Privileged Accounts" value="8" delta="Reviewed quarterly" tone="medium" />
        <MetricCard label="System Status" value="Operational" delta={`Last sync ${SYSTEM.lastSyncRelative}`} tone="low" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Panel title="Security Posture" className="xl:col-span-1">
          <dl>
            <Field label="Authentication" value="Directory federation + MFA (mandatory)" />
            <Field label="Session policy" value="30-minute idle timeout · 8-hour maximum" />
            <Field label="Transport" value="TLS 1.3 · government PKI certificate" />
            <Field label="Data classification" value="Restricted — Official Use Only" />
            <Field label="Audit logging" value="Enabled, append-only, 10-year retention" />
            <Field label="Last security review" value="14 Jul 2026" mono />
          </dl>
        </Panel>

        <Panel title="Role-Based Access Control" description="Module and action entitlements by role" className="xl:col-span-2" bodyClassName="p-0">
          <TableShell>
            <thead>
              <tr>
                <Th>Role</Th>
                <Th>Permitted Modules</Th>
                <Th>Sensitive Data</Th>
                <Th>Permitted Actions</Th>
                <Th className="text-right">Users</Th>
              </tr>
            </thead>
            <tbody>
              {ROLE_MATRIX.map((r) => (
                <Tr key={r.role} className={r.role === role ? "bg-accent/60" : ""}>
                  <Td className="font-medium">{r.role}</Td>
                  <Td className="text-muted-foreground">{r.modules}</Td>
                  <Td>{r.sensitive}</Td>
                  <Td className="text-muted-foreground">{r.actions}</Td>
                  <Td className="tabular text-right">{r.users}</Td>
                </Tr>
              ))}
            </tbody>
          </TableShell>
        </Panel>
      </div>

      <Panel className="mt-4" title="Session Log" bodyClassName="p-0" footer="Sessions terminate automatically after 8 hours or 30 minutes of inactivity">
        <TableShell>
          <thead>
            <tr>
              <Th>User</Th>
              <Th>Role</Th>
              <Th>IP Address</Th>
              <Th>Session Started</Th>
              <Th>Multi-Factor</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {SESSION_LOG.map((s) => (
              <Tr key={s.user}>
                <Td className="font-medium">{s.user}</Td>
                <Td>{s.role}</Td>
                <Td className="tabular">{s.ip}</Td>
                <Td className="tabular whitespace-nowrap">{s.started}</Td>
                <Td>{s.mfa}</Td>
                <Td>
                  <StatusPill status={s.status} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
