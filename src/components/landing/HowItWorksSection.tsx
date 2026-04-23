const steps = [
  {
    n: "01",
    title: "Connect your platforms",
    desc: "Link Velocity, UrbanEats, QuickBite, and more in under two minutes. We handle the OAuth handshake.",
  },
  {
    n: "02",
    title: "Edit your master menu",
    desc: "Add items, set prices, mark availability. Use the AI Assistant to polish names and descriptions.",
  },
  {
    n: "03",
    title: "Hit Sync. You're done.",
    desc: "One click pushes your changes everywhere. Watch the live status indicators confirm every platform.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section id="how" className="border-b border-border bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-tomato mb-4">/ Process</div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter text-balance leading-[1.05]">
            Three steps from chaos to control.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border">
          {steps.map((s) => (
            <div key={s.n} className="bg-background p-8 lg:p-10 flex flex-col gap-5 hover:bg-secondary transition-colors">
              <div className="font-mono text-5xl font-extrabold text-tomato tracking-tighter">{s.n}</div>
              <h3 className="text-xl font-extrabold tracking-tight">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
