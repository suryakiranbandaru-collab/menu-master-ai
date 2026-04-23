import { Sparkles, Loader2, Check } from "lucide-react";
import { useState } from "react";

const SUGGESTIONS = [
  { kind: "Name", before: "Chicken Burger", after: "Heritage Smash Stack", reason: "More premium positioning, +18% est. CTR" },
  { kind: "Description", before: "Tasty fries with truffle.", after: "Hand-cut, finished with truffle oil and aged parmesan.", reason: "Sensory detail drives perceived value" },
  { kind: "Price", before: "$12.00", after: "$13.50", reason: "Within range of nearby competitors (P50)" },
];

export const AISuggestPanel = () => {
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const run = async () => {
    setRunning(true);
    setDone(false);
    await new Promise((r) => setTimeout(r, 1400));
    setRunning(false);
    setDone(true);
  };

  return (
    <div className="border border-border bg-background">
      <div className="flex items-center justify-between border-b border-border p-5">
        <div className="flex items-center gap-3">
          <div className="size-9 bg-tomato/10 border border-tomato/30 flex items-center justify-center">
            <Sparkles className="size-4 text-tomato" />
          </div>
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">/ AI Assistant</div>
            <div className="text-sm font-extrabold">Menu optimization</div>
          </div>
        </div>
        <button
          onClick={run}
          disabled={running}
          className="text-[10px] font-bold uppercase tracking-widest bg-foreground text-background px-3 py-2 hover:bg-steel-800 transition-colors disabled:opacity-60 flex items-center gap-2"
        >
          {running ? <Loader2 className="size-3 animate-spin" /> : <Sparkles className="size-3" />}
          {running ? "Analyzing" : "Analyze menu"}
        </button>
      </div>

      <div className="p-5">
        {!done && !running && (
          <p className="text-xs text-muted-foreground">
            Run the assistant to surface name, description, and price suggestions across your menu.
          </p>
        )}
        {running && (
          <div className="flex flex-col gap-2">
            <div className="text-xs font-mono text-muted-foreground">Scanning items...</div>
            <div className="h-1 bg-secondary overflow-hidden">
              <div className="h-full w-1/3 bg-tomato animate-sync-flow" />
            </div>
          </div>
        )}
        {done && (
          <div className="flex flex-col gap-3">
            {SUGGESTIONS.map((s, i) => (
              <div key={i} className="border border-border p-3 flex flex-col gap-2 hover:bg-secondary transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-tomato">{s.kind}</span>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-foreground hover:text-tomato flex items-center gap-1">
                    <Check className="size-3" /> Apply
                  </button>
                </div>
                <div className="text-xs text-muted-foreground line-through">{s.before}</div>
                <div className="text-sm font-bold">{s.after}</div>
                <div className="text-[10px] text-muted-foreground italic">{s.reason}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
