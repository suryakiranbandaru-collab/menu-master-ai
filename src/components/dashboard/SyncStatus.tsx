import { PLATFORMS, useMenu } from "@/contexts/MenuContext";
import { Loader2, CheckCircle2, RefreshCw } from "lucide-react";

export const SyncStatus = () => {
  const { syncStatus, lastSyncedAt, syncMenu, items } = useMenu();
  const available = items.filter((i) => i.available).length;

  const formatTime = (d: Date | null) => {
    if (!d) return "Never";
    const diff = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="border border-border bg-background">
      <div className="border-b border-border p-5 flex items-center justify-between">
        <div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">/ Live Sync</div>
          <div className="text-sm font-extrabold">{available} items active across {PLATFORMS.length} platforms</div>
        </div>
        <button
          onClick={syncMenu}
          disabled={syncStatus === "syncing"}
          className="bg-tomato text-tomato-foreground px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-tomato-dark transition-all shadow-brutal-sm active:translate-y-[1px] active:translate-x-[1px] active:shadow-none disabled:opacity-70 flex items-center gap-2"
        >
          {syncStatus === "syncing" ? (
            <><Loader2 className="size-3.5 animate-spin" /> Syncing</>
          ) : syncStatus === "success" ? (
            <><CheckCircle2 className="size-3.5" /> Synced</>
          ) : (
            <><RefreshCw className="size-3.5" /> Sync now</>
          )}
        </button>
      </div>

      <div className="p-5 grid grid-cols-2 md:grid-cols-4 gap-3">
        {PLATFORMS.map((p) => {
          const isSyncing = syncStatus === "syncing";
          return (
            <div key={p.id} className="border border-border bg-background p-3 flex items-center gap-3">
              <div className="size-9 shrink-0 flex items-center justify-center" style={{ backgroundColor: p.color }}>
                <div className="size-2 bg-background" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-extrabold truncate">{p.name}</div>
                <div className="font-mono text-[10px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  {isSyncing ? (
                    <>
                      <span className="size-1.5 bg-tomato rounded-full animate-pulse-dot" />
                      Updating
                    </>
                  ) : syncStatus === "success" ? (
                    <>
                      <span className="size-1.5 bg-success rounded-full" />
                      Synced {formatTime(lastSyncedAt)}
                    </>
                  ) : lastSyncedAt ? (
                    <>
                      <span className="size-1.5 bg-success rounded-full" />
                      {formatTime(lastSyncedAt)}
                    </>
                  ) : (
                    <>
                      <span className="size-1.5 bg-muted-foreground rounded-full" />
                      Awaiting first sync
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
