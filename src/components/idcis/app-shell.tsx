import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  ShieldCheck,
  RefreshCw,
  Menu,
  X,
  CircleDot,
  LogOut,
  UserCog,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, NAV_GROUPS, canAccess, moduleNameFor } from "./nav";
import { useRole } from "./role-context";
import { SYSTEM, ROLES, type Role } from "@/lib/mock-data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function Crest() {
  return (
    <div className="flex size-8 shrink-0 items-center justify-center rounded-sm border border-sidebar-border bg-sidebar-primary">
      <svg viewBox="0 0 24 24" className="size-4.5 text-sidebar-primary-foreground" aria-hidden="true">
        <path
          d="M12 2.5 4.5 5.6v6.1c0 4.4 3.1 8.3 7.5 9.8 4.4-1.5 7.5-5.4 7.5-9.8V5.6L12 2.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M8.4 12.2h7.2M12 8.6v7.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      </svg>
    </div>
  );
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { role } = useRole();
  return (
    <div className="flex h-full w-60 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2.5 border-b border-sidebar-border px-3.5 py-3">
        <Crest />
        <div className="min-w-0">
          <p className="text-[13px] font-semibold tracking-[0.08em] text-sidebar-accent-foreground">IDCIS</p>
          <p className="truncate text-[10px] uppercase tracking-[0.08em] text-sidebar-foreground/65">
            Compliance Intelligence
          </p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3">
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((i) => i.group === group && canAccess(i, role));
          if (!items.length) return null;
          return (
            <div key={group} className="mb-4">
              <p className="px-2 pb-1.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-sidebar-foreground/45">
                {group}
              </p>
              <ul className="space-y-px">
                {items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onNavigate}
                      activeOptions={{ exact: item.to === "/" }}
                      className="flex items-center gap-2.5 rounded-sm px-2 py-[7px] text-[12.5px] text-sidebar-foreground/85 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      activeProps={{
                        className:
                          "!bg-sidebar-primary !text-sidebar-primary-foreground font-medium shadow-[inset_2px_0_0_var(--color-sidebar-accent-foreground)]",
                      }}
                    >
                      <item.icon className="size-4 shrink-0" strokeWidth={1.75} />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border px-3 py-2.5 text-[10.5px] leading-relaxed text-sidebar-foreground/60">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="size-3.5" strokeWidth={1.75} />
          <span>Secure session · TLS 1.3</span>
        </div>
        <p className="mt-1">{SYSTEM.release}</p>
      </div>
    </div>
  );
}

function Header({ onOpenNav }: { onOpenNav: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const moduleName = moduleNameFor(pathname);
  const { role, setRole } = useRole();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card">
      <div className="flex h-13 items-center gap-3 px-4 py-2">
        <button
          onClick={onOpenNav}
          className="rounded-sm border border-border p-1.5 text-muted-foreground lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-4" />
        </button>

        <div className="flex min-w-0 items-baseline gap-1.5">
          <span className="text-[12.5px] font-semibold text-muted-foreground">IDCIS</span>
          <span className="text-muted-foreground/60">/</span>
          <span className="truncate text-[13px] font-semibold text-foreground">{moduleName}</span>
        </div>

        <div className="relative ml-auto hidden max-w-md flex-1 md:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search company, TIN, alert ID, case ID"
            className="h-8 w-full rounded-sm border border-input bg-background pl-8 pr-3 text-[12.5px] text-foreground outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring"
          />
        </div>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <div className="hidden items-center gap-4 border-l border-border pl-4 xl:flex">
            <div>
              <p className="label-caps">System Status</p>
              <p className="flex items-center gap-1.5 text-[12px] font-medium text-risk-low">
                <CircleDot className="size-3" strokeWidth={2} />
                {SYSTEM.status}
              </p>
            </div>
            <div>
              <p className="label-caps">Last Data Sync</p>
              <p className="tabular flex items-center gap-1.5 text-[12px] font-medium text-foreground">
                <RefreshCw className="size-3 text-muted-foreground" strokeWidth={1.75} />
                {SYSTEM.lastSync}
              </p>
            </div>
          </div>

          <button
            className="relative rounded-sm border border-border p-1.5 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="size-4" strokeWidth={1.75} />
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-risk-critical px-1 text-[9.5px] font-semibold text-primary-foreground">
              12
            </span>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 rounded-sm border border-border px-2 py-1 text-left transition-colors hover:bg-surface">
              <span className="flex size-6.5 items-center justify-center rounded-sm bg-primary text-[10.5px] font-semibold text-primary-foreground">
                JM
              </span>
              <span className="hidden leading-tight sm:block">
                <span className="block text-[12px] font-medium text-foreground">{SYSTEM.officer.fullName}</span>
                <span className="block text-[10.5px] text-muted-foreground">{role}</span>
              </span>
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-md">
              <DropdownMenuLabel className="text-[11.5px] font-normal text-muted-foreground">
                <span className="block text-[12.5px] font-semibold text-foreground">{SYSTEM.officer.fullName}</span>
                {SYSTEM.officer.unit} · {SYSTEM.officer.id}
                <span className="mt-1 block">Last login: {SYSTEM.lastLogin}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.07em] text-muted-foreground">
                <UserCog className="size-3.5" /> Active role
              </DropdownMenuLabel>
              <DropdownMenuRadioGroup value={role} onValueChange={(v) => setRole(v as Role)}>
                {ROLES.map((r) => (
                  <DropdownMenuRadioItem key={r} value={r} className="text-[12px]">
                    {r}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-[12px]">
                <LogOut className="size-3.5" /> End secure session
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
        <Sidebar />
      </aside>

      {navOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setNavOpen(false)} />
          <div className="relative h-full">
            <Sidebar onNavigate={() => setNavOpen(false)} />
            <button
              onClick={() => setNavOpen(false)}
              className="absolute -right-9 top-2 rounded-sm bg-card p-1.5 text-foreground"
              aria-label="Close navigation"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      )}

      <div className={cn("flex min-w-0 flex-1 flex-col")}>
        <Header onOpenNav={() => setNavOpen(true)} />
        <main className="flex-1 px-4 py-4 xl:px-6">{children}</main>
        <footer className="border-t border-border bg-card px-4 py-2.5 text-[11px] text-muted-foreground xl:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>Industrial Discovery &amp; Compliance Intelligence System · Restricted — Official Use Only</span>
            <span className="tabular">Session SES-4471-A · Audit logging enabled · {SYSTEM.release}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
