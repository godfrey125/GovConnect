/**
 * IDCIS data access layer.
 *
 * Every read goes through queryOptions so the transport can be swapped from
 * the in-memory fixtures to the FastAPI REST endpoints without touching any
 * component. Replace the resolver bodies with `fetch(`${API_BASE}/...`)`.
 */
import { queryOptions } from "@tanstack/react-query";
import * as mock from "./mock-data";

export const API_BASE = "/api/v1";

const latency = 0;

function resolve<T>(data: T): Promise<T> {
  return latency ? new Promise((r) => setTimeout(() => r(data), latency)) : Promise.resolve(data);
}

export const qk = {
  companies: ["companies"] as const,
  company: (id: string) => ["companies", id] as const,
  alerts: ["alerts"] as const,
  investigations: ["investigations"] as const,
  dataSources: ["data-sources"] as const,
  audit: ["audit-trail"] as const,
};

export const companiesQuery = () =>
  queryOptions({ queryKey: qk.companies, queryFn: () => resolve(mock.companies) });

export const companyQuery = (id: string) =>
  queryOptions({
    queryKey: qk.company(id),
    queryFn: () => resolve(mock.companies.find((c) => c.id === id) ?? mock.companies[0]),
  });

export const alertsQuery = () =>
  queryOptions({ queryKey: qk.alerts, queryFn: () => resolve(mock.alerts) });

export const investigationsQuery = () =>
  queryOptions({ queryKey: qk.investigations, queryFn: () => resolve(mock.investigations) });

export const dataSourcesQuery = () =>
  queryOptions({ queryKey: qk.dataSources, queryFn: () => resolve(mock.dataSources) });

export const auditQuery = () =>
  queryOptions({ queryKey: qk.audit, queryFn: () => resolve(mock.auditTrail) });
