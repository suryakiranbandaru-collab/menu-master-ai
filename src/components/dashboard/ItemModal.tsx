import { useState, useEffect, FormEvent } from "react";
import { MenuItem } from "@/contexts/MenuContext";
import { X, Sparkles, Loader2 } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (item: Omit<MenuItem, "id">) => void;
  initial?: MenuItem | null;
};

const CATEGORIES = ["Starters", "Mains", "Sides", "Drinks", "Desserts", "Specials"];

const AI_NAME_BANK: Record<string, string[]> = {
  burger: ["Heritage Smash Stack", "Charred Oak Burger", "The Brass Patty"],
  fries: ["Hand-Cut Truffle Frites", "Golden Hour Fries", "Salt-Cellar Skinnies"],
  pizza: ["Wood-Fired Margherita", "Sourdough Rosso", "Stone Hearth Slice"],
  default: ["Chef's Reserve Plate", "House Signature", "The Daily Catch"],
};

const AI_DESC_BANK = [
  "Slow-roasted, hand-finished, and built for the modern table.",
  "A bold, balanced bite — sourced locally, plated thoughtfully.",
  "Bright, layered flavor with a finish that keeps people ordering more.",
];

export const ItemModal = ({ open, onClose, onSave, initial }: Props) => {
  const [form, setForm] = useState<Omit<MenuItem, "id">>({
    name: "",
    description: "",
    price: 0,
    category: "Mains",
    available: true,
  });
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (initial) {
      const { id, ...rest } = initial;
      setForm(rest);
    } else {
      setForm({ name: "", description: "", price: 0, category: "Mains", available: true });
    }
  }, [initial, open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  const aiSuggest = async () => {
    setAiLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    const key = Object.keys(AI_NAME_BANK).find((k) => form.name.toLowerCase().includes(k)) ?? "default";
    const names = AI_NAME_BANK[key];
    const newName = names[Math.floor(Math.random() * names.length)];
    const newDesc = AI_DESC_BANK[Math.floor(Math.random() * AI_DESC_BANK.length)];
    setForm((f) => ({ ...f, name: newName, description: newDesc }));
    setAiLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 backdrop-blur-sm p-4 animate-fade-up" onClick={onClose}>
      <div
        className="bg-background border border-border w-full max-w-lg shadow-brutal max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border p-5">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              / {initial ? "Edit Item" : "New Item"}
            </div>
            <div className="text-lg font-extrabold mt-0.5">{initial ? initial.name : "Add menu item"}</div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-secondary transition-colors">
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Name</span>
              <button
                type="button"
                onClick={aiSuggest}
                disabled={aiLoading}
                className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-tomato hover:text-tomato-dark transition-colors disabled:opacity-60"
              >
                {aiLoading ? <Loader2 className="size-3 animate-spin" /> : <Sparkles className="size-3" />}
                AI Polish
              </button>
            </div>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Heritage Beef Burger"
              className="border border-border bg-background px-4 py-3 text-sm font-medium focus:outline-none focus:border-tomato transition-colors"
            />
          </div>

          <Field label="Description">
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Grass-fed patty, smoked gouda, brioche bun."
              rows={3}
              className="border border-border bg-background px-4 py-3 text-sm font-medium focus:outline-none focus:border-tomato transition-colors resize-none"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Price ($)">
              <input
                required
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                className="border border-border bg-background px-4 py-3 text-sm font-medium font-mono focus:outline-none focus:border-tomato transition-colors"
              />
            </Field>
            <Field label="Category">
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="border border-border bg-background px-4 py-3 text-sm font-medium focus:outline-none focus:border-tomato transition-colors"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>

          <label className="flex items-center justify-between border border-border bg-secondary p-4 cursor-pointer">
            <div>
              <div className="text-sm font-extrabold">Available</div>
              <div className="text-xs text-muted-foreground">Customers can order this item</div>
            </div>
            <button
              type="button"
              onClick={() => setForm({ ...form, available: !form.available })}
              className={`relative w-12 h-6 transition-colors ${form.available ? "bg-tomato" : "bg-steel-300"}`}
              aria-pressed={form.available}
            >
              <span className={`absolute top-0.5 left-0.5 size-5 bg-background transition-transform ${form.available ? "translate-x-6" : ""}`} />
            </button>
          </label>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 text-xs font-bold uppercase tracking-widest border border-border hover:bg-secondary transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-tomato text-tomato-foreground px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-tomato-dark transition-all shadow-brutal-sm active:translate-y-[1px] active:translate-x-[1px] active:shadow-none"
            >
              {initial ? "Save changes" : "Add item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="flex flex-col gap-2">
    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
    {children}
  </label>
);
