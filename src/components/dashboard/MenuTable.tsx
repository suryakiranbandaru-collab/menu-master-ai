import { useMenu, MenuItem } from "@/contexts/MenuContext";
import { Pencil, Trash2 } from "lucide-react";

type Props = {
  onEdit: (item: MenuItem) => void;
};

export const MenuTable = ({ onEdit }: Props) => {
  const { items, toggleAvailability, deleteItem } = useMenu();

  return (
    <div className="border border-border bg-background overflow-hidden">
      <div className="border-b border-border p-5 flex items-center justify-between">
        <div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">/ Menu</div>
          <div className="text-sm font-extrabold">{items.length} items</div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <th className="px-5 py-3 font-bold">Item</th>
              <th className="px-5 py-3 font-bold hidden md:table-cell">Category</th>
              <th className="px-5 py-3 font-bold text-right">Price</th>
              <th className="px-5 py-3 font-bold">Available</th>
              <th className="px-5 py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">
                  No items yet. Add your first menu item to get started.
                </td>
              </tr>
            )}
            {items.map((item) => (
              <tr key={item.id} className="border-b border-border last:border-b-0 hover:bg-secondary/50 transition-colors">
                <td className="px-5 py-4">
                  <div className="font-extrabold">{item.name}</div>
                  <div className="text-xs text-muted-foreground line-clamp-1 max-w-md">{item.description}</div>
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <span className="font-mono text-[10px] uppercase tracking-widest border border-border px-2 py-1">
                    {item.category}
                  </span>
                </td>
                <td className="px-5 py-4 text-right font-mono font-semibold">${item.price.toFixed(2)}</td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => toggleAvailability(item.id)}
                    className={`relative w-10 h-5 transition-colors ${item.available ? "bg-tomato" : "bg-steel-300"}`}
                    aria-pressed={item.available}
                  >
                    <span className={`absolute top-0.5 left-0.5 size-4 bg-background transition-transform ${item.available ? "translate-x-5" : ""}`} />
                  </button>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-2 hover:bg-secondary border border-transparent hover:border-border transition-colors"
                      aria-label="Edit"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="p-2 hover:bg-destructive/10 hover:text-destructive border border-transparent hover:border-destructive/30 transition-colors"
                      aria-label="Delete"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
