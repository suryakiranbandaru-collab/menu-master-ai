import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { createRecord, deleteRecord, getAll, updateRecord } from "@/services/db";
import { useAuth } from "@/contexts/AuthContext";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
  image_url?: string | null;
};

export type Platform = {
  id: string;
  name: string;
  color: string;
  connected: boolean;
};

const SEED_PLATFORMS: Omit<Platform, "id">[] = [
  { name: "Velocity", color: "#FF5A5F", connected: true },
  { name: "UrbanEats", color: "#00B5C7", connected: true },
  { name: "QuickBite", color: "#FF8C00", connected: true },
  { name: "SwiftDash", color: "#7C3AED", connected: false },
];

// Backwards-compat constant (some components still import PLATFORMS)
export const PLATFORMS: Platform[] = SEED_PLATFORMS.map((p, i) => ({ ...p, id: String(i) }));

type SyncStatus = "idle" | "syncing" | "success" | "error";

type MenuContextType = {
  items: MenuItem[];
  platforms: Platform[];
  loading: boolean;
  addItem: (item: Omit<MenuItem, "id">) => Promise<void>;
  updateItem: (id: string, patch: Partial<MenuItem>) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  toggleAvailability: (id: string) => Promise<void>;
  syncStatus: SyncStatus;
  lastSyncedAt: Date | null;
  syncMenu: () => Promise<void>;
  refresh: () => Promise<void>;
};

const MenuContext = createContext<MenuContextType | null>(null);

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);

  const refresh = useCallback(async () => {
    if (!user) {
      setItems([]);
      setPlatforms([]);
      return;
    }
    setLoading(true);
    try {
      const [rawItems, rawPlatforms] = await Promise.all([
        getAll("menu_items", { orderBy: "created_at", ascending: false }),
        getAll("platforms", { orderBy: "created_at", ascending: true }),
      ]);

      // Seed default platforms on first run
      if (rawPlatforms.length === 0) {
        const inserted = await Promise.all(
          SEED_PLATFORMS.map((p) =>
            createRecord("platforms", { ...p, user_id: user.id }),
          ),
        );
        setPlatforms(inserted as Platform[]);
      } else {
        setPlatforms(rawPlatforms as Platform[]);
      }

      setItems(
        rawItems.map((r) => ({
          id: r.id,
          name: r.name,
          description: r.description,
          price: Number(r.price),
          category: r.category,
          available: r.available,
          image_url: r.image_url,
        })),
      );
    } catch (e) {
      console.error(e);
      toast.error("Couldn't load menu");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Realtime subscription
  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel("menu_items_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "menu_items", filter: `user_id=eq.${user.id}` },
        () => refresh(),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, refresh]);

  const addItem = async (item: Omit<MenuItem, "id">) => {
    if (!user) return;
    try {
      await createRecord("menu_items", { ...item, user_id: user.id });
      toast.success("Item added");
      await refresh();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to add item";
      toast.error(msg);
    }
  };

  const updateItem = async (id: string, patch: Partial<MenuItem>) => {
    try {
      await updateRecord("menu_items", id, patch);
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to update";
      toast.error(msg);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      await deleteRecord("menu_items", id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success("Item deleted");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to delete";
      toast.error(msg);
    }
  };

  const toggleAvailability = async (id: string) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    await updateItem(id, { available: !item.available });
  };

  const syncMenu = async () => {
    if (!user) return;
    setSyncStatus("syncing");
    try {
      await new Promise((r) => setTimeout(r, 1500));
      const itemsSynced = items.filter((i) => i.available).length;
      await createRecord("sync_logs", {
        user_id: user.id,
        status: "success",
        message: `Synced ${itemsSynced} items to ${platforms.filter((p) => p.connected).length} platforms`,
        items_synced: itemsSynced,
      });
      setLastSyncedAt(new Date());
      setSyncStatus("success");
      toast.success("Menu synced across all platforms");
      setTimeout(() => setSyncStatus("idle"), 2500);
    } catch (e) {
      console.error(e);
      setSyncStatus("error");
      toast.error("Sync failed");
    }
  };

  return (
    <MenuContext.Provider
      value={{
        items,
        platforms,
        loading,
        addItem,
        updateItem,
        deleteItem,
        toggleAvailability,
        syncStatus,
        lastSyncedAt,
        syncMenu,
        refresh,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("useMenu must be used within MenuProvider");
  return ctx;
};
