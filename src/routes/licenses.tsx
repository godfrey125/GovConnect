import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel, StatusPill, TableShell, Th, Td, Tr, MetricCard } from "@/components/idcis/primitives";
import { LICENSES } from "@/lib/mock-data";

export const Route = createFileRoute("/licenses")({
  head: () => ({
    meta: [
      { title: "Licences & Permits — IDCIS" },
      {
        name: "description",
        content:
          "Register of production licences, business licences, TBS certifications and NEMC permits with validity and gap detection.",
      },
      { property: "og:title", content: "Licences & Permits — IDCIS" },
      { property: "og:description", content: "Permit validity and authorisation gaps across local authorities, TBS and NEMC." },
    ],
  }),
  component: LicensesPage,
});

function LicensesPage() {
  return (
    <>
      <PageHeader
        title="Licences & Permits"
        subtitle="Authorisations held by registered entities across local authorities, the Bureau of Standards and the Environment Management Council."
        meta={<span>Sources: Halmashauri · TBS · NEMC · BRELA</span>}
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard label="Permits on Record" value="41,208" />
        <MetricCard label="Expired" value="2,884" delta="Renewal notices issued" tone="medium" />
        <MetricCard label="Missing Production Licences" value="1,442" delta="Industrial activity detected" tone="critical" />
        <MetricCard label="Missing TBS Certification" value="982" tone="high" />
      </div>

      <Panel className="mt-4" title="Permit Register" bodyClassName="p-0" footer="Entities showing industrial activity without a production licence are escalated automatically">
        <TableShell>
          <thead>
            <tr>
              <Th>Permit ID</Th>
              <Th>Company</Th>
              <Th>Permit Type</Th>
              <Th>Issuing Authority</Th>
              <Th>Number</Th>
              <Th>Issued</Th>
              <Th>Expires</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {LICENSES.map((l) => (
              <Tr key={l.id}>
                <Td className="tabular font-medium">{l.id}</Td>
                <Td>{l.company}</Td>
                <Td>{l.type}</Td>
                <Td className="text-muted-foreground">{l.authority}</Td>
                <Td className="tabular">{l.number}</Td>
                <Td className="tabular">{l.issued}</Td>
                <Td className="tabular">{l.expires}</Td>
                <Td>
                  <StatusPill status={l.status} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
