import { Zap, LayoutGrid, Sparkles, Activity } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "One-Click Sync",
    desc: "Push your entire menu to every connected delivery platform with a single button. Updates land in seconds, not hours.",
  },
  {
    icon: LayoutGrid,
    title: "Unified Dashboard",
    desc: "Manage items, prices, categories, and availability from one source of truth. No more spreadsheet chaos.",
  },
  {
    icon: Sparkles,
    title: "AI Menu Assistant",
    desc: "Generate punchier names and mouth-watering descriptions in your brand voice. Optimize for conversion automatically.",
  },
  {
    icon: Activity,
    title: "Live Sync Status",
    desc: "Real-time visibility into every push. Know exactly what synced, what failed, and what needs attention.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-tomato mb-4">/ Features</div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter text-balance leading-[1.05]">
            Built for kitchens that don't have time to babysit menus.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-border">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={`p-7 lg:p-8 border-border ${i < features.length - 1 ? "border-b md:border-b-0 lg:border-r" : ""} ${i === 1 ? "md:border-b lg:border-b-0" : ""} ${i === 0 ? "md:border-r" : ""} ${i === 2 ? "md:border-r" : ""} hover:bg-secondary transition-colors group`}
              >
                <div className="size-10 border border-border bg-background flex items-center justify-center mb-6 group-hover:bg-tomato group-hover:border-tomato group-hover:text-tomato-foreground transition-colors">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-extrabold tracking-tight mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
