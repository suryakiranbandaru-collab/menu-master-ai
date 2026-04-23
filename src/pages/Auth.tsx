import { useState, FormEvent, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";

const signUpSchema = z.object({
  fullName: z.string().trim().min(1, "Name required").max(80),
  restaurantName: z.string().trim().min(1, "Restaurant required").max(80),
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(6, "Min 6 characters").max(72),
});
const signInSchema = z.object({
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(1, "Required").max(72),
});

const Auth = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ fullName: "", restaurantName: "", email: "", password: "" });
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();
  const { user, signUp, signIn, signInWithGoogle } = useAuth();

  useEffect(() => {
    if (user) navigate("/dashboard", { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const parsed = signUpSchema.safeParse(form);
        if (!parsed.success) {
          toast.error(parsed.error.issues[0].message);
          return;
        }
        const { error } = await signUp(parsed.data.email, parsed.data.password, parsed.data.restaurantName);
        if (error) {
          toast.error(error.message.includes("already") ? "Account exists. Try signing in." : error.message);
          return;
        }
        toast.success("Account created — check your email to confirm.");
      } else {
        const parsed = signInSchema.safeParse(form);
        if (!parsed.success) {
          toast.error(parsed.error.issues[0].message);
          return;
        }
        const { error } = await signIn(parsed.data.email, parsed.data.password);
        if (error) {
          toast.error(error.message.includes("Invalid") ? "Wrong email or password" : error.message);
          return;
        }
        toast.success("Welcome back");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      toast.error(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-2 bg-background">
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

            <div className="grid grid-cols-2 border border-border mb-6 font-mono text-xs font-bold uppercase tracking-widest">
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

            <button
              onClick={handleGoogle}
              disabled={loading}
              type="button"
              className="w-full mb-5 border border-border bg-background py-3 text-xs font-bold uppercase tracking-widest hover:bg-secondary transition-colors flex items-center justify-center gap-3 disabled:opacity-60"
            >
              <svg className="size-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-border" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {mode === "signup" && (
                <>
                  <Field label="Full Name" type="text" placeholder="Alex Carter" required
                    value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                  <Field label="Restaurant Name" type="text" placeholder="The Heritage Kitchen" required
                    value={form.restaurantName} onChange={(e) => setForm({ ...form, restaurantName: e.target.value })} />
                </>
              )}
              <Field label="Email" type="email" placeholder="alex@kitchen.co" required
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Field label="Password" type="password" placeholder="••••••••" required minLength={6}
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />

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
