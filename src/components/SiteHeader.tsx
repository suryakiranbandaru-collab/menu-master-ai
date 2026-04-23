import { Link, useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import logo from "@/assets/menusync-logo.jpg";

export const SiteHeader = () => {
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  const isAuth = pathname === "/auth";

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 lg:px-10 py-5 border-b border-border bg-background/90 backdrop-blur-md">
      <Link to="/" className="flex items-center gap-2.5 group">
        <img src={logo} alt="MenuSync AI logo" className="size-9 object-contain transition-transform group-hover:scale-105" />
        <span className="font-extrabold text-xl tracking-tight">MenuSync</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground border border-border px-1.5 py-0.5 hidden sm:inline">
          AI
        </span>
      </Link>
      <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-steel-800">
        <a href="/#features" className="hover:text-foreground transition-colors">Features</a>
        <a href="/#how" className="hover:text-foreground transition-colors">How it works</a>
        <a href="/#pricing" className="hover:text-foreground transition-colors">Pricing</a>
      </nav>
      <div className="flex items-center gap-3 sm:gap-5">
        <button
          onClick={toggle}
          className="p-2 hover:bg-secondary transition-colors border border-transparent hover:border-border"
          aria-label="Toggle theme"
        >
          {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </button>
        {!isAuth && (
          <>
            <Link to="/auth" className="text-sm font-semibold hover:text-tomato transition-colors hidden sm:inline">
              Sign In
            </Link>
            <Link
              to="/auth"
              className="text-xs font-bold uppercase tracking-wider bg-foreground text-background px-4 sm:px-5 py-2.5 hover:bg-steel-800 transition-colors"
            >
              Start Free
            </Link>
          </>
        )}
      </div>
    </header>
  );
};
