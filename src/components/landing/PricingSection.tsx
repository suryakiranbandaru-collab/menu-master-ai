import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "For solo operators kicking the tires.",
    features: ["1 location", "Up to 30 items", "2 platform integrations", "Manual sync"],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    desc: "For growing kitchens that need to move fast.",
    features: ["3 locations", "Unlimited items", "All platform integrations", "AI Menu Assistant", "Scheduled syncs", "Email support"],
    cta: "Start Pro trial",
    highlight: true,
  },
  {
    name: "Premium",
    price: "$129",
    period: "/month",
    desc: "For multi-outlet brands and ghost kitchens.",
    features: ["Unlimited locations", "Unlimited items", "Priority sync queue", "Advanced analytics", "API access", "Dedicated support"],
    cta: "Talk to sales",
    highlight: false,
  },
];

export const PricingSection = () => {
  return (
    <section id="pricing" className="border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-tomato mb-4">/ Pricing</div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter text-balance leading-[1.05]">
            Simple pricing. No per-platform tax.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border">
          {tiers.map((t, i) => (
            <div
              key={t.name}
              className={`p-8 lg:p-10 flex flex-col ${i < tiers.length - 1 ? "border-b md:border-b-0 md:border-r border-border" : ""} ${t.highlight ? "bg-foreground text-background relative" : "bg-background"}`}
            >
              {t.highlight && (
                <div className="absolute top-0 right-0 bg-tomato text-tomato-foreground text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 font-mono">
                  Most Popular
                </div>
              )}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-widest font-mono">{t.name}</span>
              </div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-5xl font-extrabold tracking-tighter">{t.price}</span>
                <span className={`text-sm ${t.highlight ? "text-background/60" : "text-muted-foreground"}`}>{t.period}</span>
              </div>
              <p className={`text-sm mb-8 ${t.highlight ? "text-background/70" : "text-muted-foreground"}`}>{t.desc}</p>
              <ul className="flex flex-col gap-3 mb-10 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className={`size-4 shrink-0 mt-0.5 ${t.highlight ? "text-tomato" : "text-tomato"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/auth"
                className={`text-center px-6 py-3.5 text-xs font-bold uppercase tracking-widest transition-all ${
                  t.highlight
                    ? "bg-tomato text-tomato-foreground hover:bg-tomato-dark shadow-brutal-tomato active:translate-y-[2px] active:translate-x-[2px] active:shadow-none"
                    : "bg-foreground text-background hover:bg-steel-800"
                }`}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
