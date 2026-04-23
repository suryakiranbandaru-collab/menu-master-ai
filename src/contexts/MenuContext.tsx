import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
};

export type Platform = {
  id: string;
  name: string;
  color: string;
};

export const PLATFORMS: Platform[] = [
  { id: "velocity", name: "Velocity", color: "#FF5A5F" },
  { id: "urbaneats", name: "UrbanEats", color: "#00B5C7" },
  { id: "quickbite", name: "QuickBite", color: "#FF8C00" },
  { id: "swiftdash", name: "SwiftDash", color: "#7C3AED" },
];

type SyncStatus = "idle" | "syncing" | "success" | "error";

type MenuContextType = {
  items: MenuItem[];
  addItem: (item: Omit<MenuItem, "id">) => void;
  updateItem: (id: string, item: Partial<MenuItem>) => void;
  deleteItem: (id: string) => void;
  toggleAvailability: (id: string) => void;
  syncStatus: SyncStatus;
  lastSyncedAt: Date | null;
  syncMenu: () => Promise<void>;
};

const STORAGE_KEY = "menusync_items";

const seed: MenuItem[] = [
  { id: "1", name: "Heritage Beef Burger", description: "Grass-fed patty, smoked gouda, brioche bun.", price: 14.5, category: "Mains", available: true },
  { id: "2", name: "Wild Mushroom Risotto", description: "Arborio rice, porcini, truffle oil, parmesan.", price: 18.0, category: "Mains", available: true },
  { id: "3", name: "Spicy Umami Wings", description: "Twice-fried, gochujang glaze, sesame.", price: 11.0, category: "Starters", available: true },
  { id: "4", name: "Truffle Fries", description: "Hand-cut, truffle oil, parmesan, parsley.", price: 7.5, category: "Sides", available: false },
  { id: "5", name: "Espresso Martini", description: "Vodka, fresh espresso, coffee liqueur.", price: 13.0, category: "Drinks", available: true },
];

const MenuContext = createContext<MenuContextType | null>(null);

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<MenuItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch {}
    return seed;
  });
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item: Omit<MenuItem, "id">) => {
    setItems((prev) => [...prev, { ...item, id: crypto.randomUUID() }]);
  };
  const updateItem = (id: string, patch: Partial<MenuItem>) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  };
  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };
  const toggleAvailability = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, available: !i.available } : i)));
  };
  const syncMenu = async () => {
    setSyncStatus("syncing");
    await new Promise((r) => setTimeout(r, 1800));
    setLastSyncedAt(new Date());
    setSyncStatus("success");
    setTimeout(() => setSyncStatus("idle"), 2500);
  };

  return (
    <MenuContext.Provider value={{ items, addItem, updateItem, deleteItem, toggleAvailability, syncStatus, lastSyncedAt, syncMenu }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("useMenu must be used within MenuProvider");
  return ctx;
};
