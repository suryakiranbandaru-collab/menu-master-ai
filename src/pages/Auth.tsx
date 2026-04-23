import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun } from "lucide-react";

const Auth = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Left: Form */}
      <div className="flex flex-col p-6 lg:p-12">
        <div className="flex items-center justify-between mb-12">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="size-4 bg-tomato" />
            <span className="font-extrabold text-xl tracking-tight">MenuSync</span>
          </Link>
          <button
            onClick={toggle}
            className="p-2 hover:bg-secondary border border-transparent hover:border-border transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-tomato mb-3">
              / {mode === "login" ? "Sign In" : "Create Account"}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter mb-2">
              {mode === "login" ? "Welcome back." : "Take control."}
            </h1>
            <p className="text-muted-foreground mb-10">
              {mode === "login"
                ? "Sign in to push updates to every platform."
                : "Set up your kitchen in under two minutes."}
            </p>

            {/* Mode Toggle */}
            <div className="grid grid-cols-2 border border-border mb-8 font-mono text-xs font-bold uppercase tracking-widest">
              <button
                onClick={() => setMode("login")}
                className={`py-3 transition-colors ${mode === "login" ? "bg-foreground text-background" : "bg-background hover:bg-secondary"}`}
              >
                Sign In
              </button>
              <button
                onClick={() => setMode("signup")}
                className={`py-3 transition-colors ${mode === "signup" ? "bg-foreground text-background" : "bg-background hover:bg-secondary"}`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {mode === "signup" && (
                <>
                  <Field label="Full Name" type="text" placeholder="Alex Carter" required />
                  <Field label="Restaurant Name" type="text" placeholder="The Heritage Kitchen" required />
                </>
              )}
              <Field label="Email" type="email" placeholder="alex@kitchen.co" required />
              <Field label="Password" type="password" placeholder="••••••••" required minLength={6} />

              <button
                type="submit"
                disabled={loading}
                className="mt-2 bg-tomato text-tomato-foreground px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-tomato-dark transition-all shadow-brutal active:translate-y-[2px] active:translate-x-[2px] active:shadow-none disabled:opacity-60 flex items-center justify-center gap-3"
              >
                {loading ? "Working..." : mode === "login" ? "Sign In" : "Create Account"}
                {!loading && <ArrowRight className="size-4" />}
              </button>
            </form>

            <p className="mt-8 text-xs font-mono text-muted-foreground text-center">
              By continuing, you agree to our Terms and Privacy Policy.
            </p>
          </div>
        </div>
      </div>

      {/* Right: Visual */}
      <div className="hidden lg:flex bg-secondary border-l border-border relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative z-10 max-w-md">
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">
            / Trusted by 1,200+ kitchens
          </div>
          <blockquote className="text-2xl font-extrabold tracking-tight leading-tight text-balance mb-8">
            "We used to spend three hours every Monday updating menus. Now it takes one click. <span className="text-tomato">MenuSync paid for itself in a week.</span>"
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="size-10 bg-foreground text-background flex items-center justify-center font-extrabold">M</div>
            <div>
              <div className="font-extrabold text-sm">Maya Okonkwo</div>
              <div className="text-xs text-muted-foreground">Owner, FORK&CO — 4 locations</div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-px bg-border border border-border">
            {[
              { v: "98.4%", l: "Sync success" },
              { v: "<2s", l: "Avg push" },
              { v: "12+", l: "Platforms" },
            ].map((s) => (
              <div key={s.l} className="bg-background p-4">
                <div className="text-2xl font-extrabold tracking-tighter text-tomato">{s.v}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) => (
  <label className="flex flex-col gap-2">
    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
    <input
      {...props}
      className="border border-border bg-background px-4 py-3 text-sm font-medium focus:outline-none focus:border-tomato transition-colors"
    />
  </label>
);

export default Auth;
