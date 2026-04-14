import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Search, GitBranch, Users, FileEdit, AlertTriangle, Settings, Brain, ChevronLeft, ChevronRight, X
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { title: "Dashboard", path: "/", icon: LayoutDashboard },
  { title: "Knowledge Search", path: "/search", icon: Search },
  { title: "Decision Explorer", path: "/decisions", icon: GitBranch },
  { title: "Expert Finder", path: "/experts", icon: Users },
  { title: "Drafting Assistant", path: "/drafting", icon: FileEdit },
  { title: "Knowledge Gaps", path: "/gaps", icon: AlertTriangle },
  { title: "Admin", path: "/admin", icon: Settings },
];

interface Props {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}

export function AppSidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: Props) {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-foreground/30 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`sidebar-gradient flex flex-col border-r transition-all duration-300 z-50
          ${collapsed ? "w-[68px]" : "w-[260px]"}
          fixed lg:relative inset-y-0 left-0
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
        style={{ borderColor: "hsl(var(--sidebar-border))" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b" style={{ borderColor: "hsl(var(--sidebar-border))" }}>
          <div className="gradient-bg w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
            <Brain className="w-4 h-4" style={{ color: "hsl(var(--primary-foreground))" }} />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight" style={{ color: "hsl(var(--sidebar-fg-active))" }}>
              OrgMind
            </span>
          )}
          {/* Mobile close */}
          <button
            onClick={() => setMobileOpen(false)}
            className="ml-auto lg:hidden p-1 rounded-lg"
            style={{ color: "hsl(var(--sidebar-fg))" }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
                  isActive ? "gradient-bg text-primary-foreground shadow-md" : ""
                }`}
                style={!isActive ? { color: "hsl(var(--sidebar-fg))" } : undefined}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "hsl(var(--sidebar-hover))"; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = ""; }}
              >
                <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
                {!collapsed && <span>{item.title}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* User & Collapse */}
        {user && !collapsed && (
          <div className="px-3 py-2 border-t" style={{ borderColor: "hsl(var(--sidebar-border))" }}>
            <div className="flex items-center gap-2 px-2 py-1.5">
              <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center text-xs font-bold text-primary-foreground flex-shrink-0">
                {(user.user_metadata?.full_name?.[0] || user.email?.[0] || "U").toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate" style={{ color: "hsl(var(--sidebar-fg-active))" }}>
                  {user.user_metadata?.full_name || "User"}
                </p>
                <p className="text-[10px] truncate" style={{ color: "hsl(var(--sidebar-fg))" }}>
                  {user.email}
                </p>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex items-center justify-center h-12 border-t transition-colors"
          style={{ borderColor: "hsl(var(--sidebar-border))", color: "hsl(var(--sidebar-fg))" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "hsl(var(--sidebar-hover))")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "")}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </aside>
    </>
  );
}
