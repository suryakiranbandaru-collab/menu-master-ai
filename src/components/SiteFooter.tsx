export const SiteFooter = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="size-4 bg-tomato" />
            <span className="font-extrabold text-xl tracking-tight">MenuSync</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-[28ch]">
            One menu source. Every platform. Zero chaos.
          </p>
        </div>
        {[
          { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
          { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
          { title: "Legal", links: ["Privacy", "Terms", "Security", "GDPR"] },
        ].map((col) => (
          <div key={col.title}>
            <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground font-mono">© {new Date().getFullYear()} MenuSync AI — Built for kitchens.</p>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <span className="size-1.5 bg-success rounded-full animate-pulse-dot" /> All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
};
