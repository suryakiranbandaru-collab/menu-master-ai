import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutGrid, Settings, Sparkles, BarChart3, LogOut, Plug, Moon, Sun, History } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";

const nav = [
  { to: "/dashboard", icon: LayoutGrid, label: "Menu" },
  { to: "/dashboard/sync-logs", icon: History, label: "Sync Logs" },
  { to: "/dashboard/integrations", icon: Plug, label: "Integrations" },
  { to: "/dashboard/insights", icon: BarChart3, label: "Insights" },
  { to: "/dashboard/ai", icon: Sparkles, label: "AI Assistant" },
  { to: "/dashboard/settings", icon: Settings, label: "Settings" },
];

export const DashboardSidebar = () => {
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const initial = (user?.email?.[0] ?? "M").toUpperCase();
  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <aside className="hidden lg:flex w-60 shrink-0 border-r border-border bg-background flex-col h-screen sticky top-0">
      <Link to="/" className="flex items-center gap-2.5 p-5 border-b border-border">
        <div className="size-4 bg-tomato" />
        <span className="font-extrabold text-xl tracking-tight">MenuSync</span>
      </Link>

      <div className="p-3 border-b border-border">
        <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-3 mb-2">/ Workspace</div>
        <div className="flex items-center gap-2.5 p-2.5 border border-border bg-secondary">
          <div className="size-7 bg-foreground text-background flex items-center justify-center text-xs font-extrabold">{initial}</div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold truncate">{user?.email ?? "Workspace"}</div>
            <div className="font-mono text-[10px] text-muted-foreground">Lovable Cloud</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3">
        <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-3 mb-2">/ Navigate</div>
        <ul className="flex flex-col gap-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`flex items-center gap-3 px-3 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-foreground text-background"
                      : "text-steel-800 hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-3 border-t border-border flex flex-col gap-1">
        <button
          onClick={toggle}
          className="flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-steel-800 hover:bg-secondary transition-colors"
        >
          {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-steel-800 hover:bg-secondary transition-colors"
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
};
