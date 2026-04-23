import { Link } from "react-router-dom";

export const FinalCTASection = () => {
  return (
    <section className="bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "radial-gradient(hsl(var(--background)) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }} />
      <div className="relative max-w-5xl mx-auto px-6 lg:px-10 py-24 lg:py-32 text-center">
        <div className="font-mono text-xs font-bold uppercase tracking-widest text-tomato mb-6">/ Get Started</div>
        <h2 className="text-5xl lg:text-7xl font-extrabold tracking-tighter text-balance leading-[1.02] mb-6">
          Stop juggling tabs.<br />Start syncing.
        </h2>
        <p className="text-lg text-background/70 max-w-xl mx-auto mb-10">
          Connect your first platform in under two minutes. No credit card required.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/auth"
            className="bg-tomato text-tomato-foreground px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-tomato-dark transition-all shadow-[4px_4px_0px_0px_hsl(var(--background))] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none"
          >
            Start Free
          </Link>
          <a
            href="#pricing"
            className="px-10 py-4 text-sm font-bold uppercase tracking-widest border border-background/30 hover:bg-background/10 transition-colors"
          >
            View Pricing
          </a>
        </div>
      </div>
    </section>
  );
};
