import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.png";

export const HeroSection = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-border">
      {/* Left: Copy */}
      <div className="flex flex-col justify-center px-6 lg:px-12 xl:px-16 py-16 lg:py-24 lg:border-r border-border">
        <div className="inline-flex items-center gap-2 border border-border bg-secondary px-3 py-1 mb-8 self-start text-xs font-semibold tracking-wide uppercase text-steel-800">
          <span className="size-1.5 bg-tomato rounded-full animate-pulse-dot" />
          System v2.4 — Now with AI Assistant
        </div>

        <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tighter text-balance leading-[1.02]">
          Update every menu, everywhere — <span className="text-tomato">in one click.</span>
        </h1>

        <p className="mt-6 text-lg text-steel-800 max-w-[55ch] text-pretty leading-relaxed font-medium">
          Orchestrate your entire digital storefront from a single command center. Push pricing updates, 86 out-of-stock items, and launch new specials across every delivery platform — instantly.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            to="/auth"
            className="bg-tomato text-tomato-foreground px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-tomato-dark transition-all shadow-brutal active:translate-y-[2px] active:translate-x-[2px] active:shadow-none"
          >
            Start Free
          </Link>
          <a
            href="#how"
            className="px-8 py-4 text-sm font-bold uppercase tracking-widest text-foreground border border-steel-300 hover:bg-secondary transition-colors"
          >
            How it works
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-xs font-bold text-steel-800 uppercase tracking-widest mb-4">Synchronizing operations for</p>
          <div className="flex items-center gap-8 flex-wrap text-muted-foreground">
            <div className="flex items-center gap-2 font-extrabold text-lg tracking-tighter"><div className="size-2.5 bg-current" />KRAVE</div>
            <div className="flex items-center gap-2 font-extrabold text-lg tracking-tighter italic"><div className="w-3.5 h-2.5 bg-current rounded-full" />BISTRO</div>
            <div className="flex items-center gap-1 font-extrabold text-lg tracking-tighter uppercase"><div className="w-1 h-3.5 bg-current" /><div className="w-1 h-3.5 bg-current" />Loomis</div>
            <div className="font-extrabold text-lg tracking-tighter">FORK&amp;CO</div>
          </div>
        </div>
      </div>

      {/* Right: Mock Dashboard */}
      <div className="bg-secondary flex items-center justify-center p-6 lg:p-12 relative overflow-hidden min-h-[500px]">
        <img
          src={heroBg}
          alt="AI menu assistant dashboard interface"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 via-transparent to-secondary/60" />
        <div className="absolute inset-0 grid-bg opacity-30" />

        <div className="relative z-10 w-full max-w-xl bg-background border border-border shadow-elegant p-6 flex flex-col gap-7 animate-fade-up">
          {/* Dashboard Header */}
          <div className="flex justify-between items-end border-b border-border pb-4">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Item Master Editor</div>
              <div className="text-xl font-extrabold">Heritage Beef Burger</div>
            </div>
            <div className="bg-foreground text-background text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 font-mono">
              Syncing...
            </div>
          </div>

          <div className="flex items-stretch justify-between gap-5">
            {/* Source Item */}
            <div className="w-1/2 flex flex-col border border-border bg-background">
              <div className="bg-secondary p-1">
                <div className="bg-steel-200 w-full aspect-video relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-tomato/30 via-orange-500/20 to-amber-500/30" />
                  <div className="absolute inset-0 flex items-center justify-center text-3xl">🍔</div>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-2.5">
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="font-mono text-[10px] font-bold text-muted-foreground uppercase">Price</span>
                  <span className="text-sm font-mono font-semibold text-tomato">$14.50</span>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="font-mono text-[10px] font-bold text-muted-foreground uppercase">Stock</span>
                  <span className="text-sm font-mono font-semibold">42</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[10px] font-bold text-muted-foreground uppercase">Status</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-success/15 text-success px-2 py-0.5">Active</span>
                </div>
              </div>
            </div>

            {/* Destinations */}
            <div className="w-1/2 flex flex-col justify-between gap-3 py-1 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-[80%] border-l-2 border-y-2 border-steel-300 border-dashed" />

              {[
                { name: "Velocity", color: "#FF5A5F", status: "Updating", live: true },
                { name: "UrbanEats", color: "#00B5C7", status: "Synced 2s ago", live: false },
                { name: "QuickBite", color: "#FF8C00", status: "Synced 2s ago", live: false },
              ].map((p) => (
                <div key={p.name} className="relative z-10 flex items-center gap-3 bg-background border border-border p-3 ml-5 shadow-brutal-sm">
                  <div className="size-7 shrink-0 flex items-center justify-center" style={{ backgroundColor: p.color }}>
                    <div className="size-2 bg-background" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold truncate">{p.name}</div>
                    <div className="font-mono text-[10px] text-muted-foreground flex items-center gap-1.5">
                      <span className={`size-1.5 rounded-full ${p.live ? "bg-tomato animate-pulse-dot" : "bg-success"}`} />
                      {p.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
