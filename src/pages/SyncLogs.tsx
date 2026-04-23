import { useEffect, useState, useCallback } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { useAuth } from "@/contexts/AuthContext";
import { useMenu } from "@/contexts/MenuContext";
import { getAll } from "@/services/db";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, XCircle, Loader2, RefreshCw, Clock } from "lucide-react";
import { toast } from "sonner";

type SyncLog = {
  id: string;
  status: string;
  message: string | null;
  items_synced: number;
  platform_id: string | null;
  created_at: string;
};

const SyncLogs = () => {
  const { user } = useAuth();
  const { platforms, syncMenu, syncStatus } = useMenu();
  const [logs, setLogs] = useState<SyncLog[]>([]);
  const [loading, setLoading] = useState(true);

  const platformName = (id: string | null) =>
    id ? platforms.find((p) => p.id === id)?.name ?? "All platforms" : "All platforms";

  const refresh = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await getAll("sync_logs", { orderBy: "created_at", ascending: false });
      setLogs(data as SyncLog[]);
    } catch (e) {
      console.error(e);
      toast.error("Couldn't load sync logs");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Realtime updates for new sync runs
  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel("sync_logs_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "sync_logs", filter: `user_id=eq.${user.id}` },
        () => refresh(),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, refresh]);

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    const diff = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return d.toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const successCount = logs.filter((l) => l.status === "success").length;
  const errorCount = logs.filter((l) => l.status === "error").length;
  const totalItems = logs.reduce((sum, l) => sum + (l.items_synced ?? 0), 0);

  return (
    <div className="min-h-dvh flex bg-secondary">
      <DashboardSidebar />

      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-40 bg-background border-b border-border px-6 lg:px-8 py-5 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              / Activity
            </div>
            <h1 className="text-2xl font-extrabold tracking-tighter">Sync Logs</h1>
          </div>
          <button
            onClick={syncMenu}
            disabled={syncStatus === "syncing"}
            className="bg-foreground text-background px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-steel-800 transition-colors flex items-center gap-2 disabled:opacity-70"
          >
            {syncStatus === "syncing" ? (
              <><Loader2 className="size-3.5 animate-spin" /> Syncing</>
            ) : (
              <><RefreshCw className="size-3.5" /> Run sync</>
            )}
          </button>
        </header>

        <div className="p-6 lg:p-8 flex flex-col gap-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-border bg-background p-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                / Total runs
              </div>
              <div className="text-3xl font-extrabold tracking-tighter mt-1">{logs.length}</div>
            </div>
            <div className="border border-border bg-background p-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                / Successful
              </div>
              <div className="text-3xl font-extrabold tracking-tighter mt-1 text-success">
                {successCount}
              </div>
            </div>
            <div className="border border-border bg-background p-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                / Items synced
              </div>
              <div className="text-3xl font-extrabold tracking-tighter mt-1">{totalItems}</div>
              {errorCount > 0 && (
                <div className="font-mono text-[10px] text-tomato mt-1">{errorCount} failed</div>
              )}
            </div>
          </div>

          {/* Logs table */}
          <div className="border border-border bg-background">
            <div className="border-b border-border p-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                / Recent activity
              </div>
              <div className="text-sm font-extrabold">Last {logs.length} sync runs</div>
            </div>

            {loading ? (
              <div className="p-10 flex items-center justify-center text-muted-foreground">
                <Loader2 className="size-5 animate-spin" />
              </div>
            ) : logs.length === 0 ? (
              <div className="p-10 text-center">
                <Clock className="size-8 mx-auto mb-3 text-muted-foreground" />
                <div className="text-sm font-extrabold">No syncs yet</div>
                <div className="font-mono text-[10px] text-muted-foreground mt-1">
                  Run your first sync to see activity here
                </div>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {logs.map((log) => {
                  const isSuccess = log.status === "success";
                  return (
                    <div
                      key={log.id}
                      className="p-5 flex items-start gap-4 hover:bg-secondary/50 transition-colors"
                    >
                      <div
                        className={`size-9 shrink-0 flex items-center justify-center ${
                          isSuccess ? "bg-success/10 text-success" : "bg-tomato/10 text-tomato"
                        }`}
                      >
                        {isSuccess ? (
                          <CheckCircle2 className="size-4" />
                        ) : (
                          <XCircle className="size-4" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-extrabold">
                            {platformName(log.platform_id)}
                          </span>
                          <span
                            className={`font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 ${
                              isSuccess
                                ? "bg-success/10 text-success"
                                : "bg-tomato/10 text-tomato"
                            }`}
                          >
                            {log.status}
                          </span>
                        </div>
                        {log.message && (
                          <div className="text-sm text-steel-800 mt-1">{log.message}</div>
                        )}
                        <div className="font-mono text-[10px] text-muted-foreground mt-1.5 flex items-center gap-3">
                          <span>{formatTime(log.created_at)}</span>
                          <span>·</span>
                          <span>{log.items_synced} items</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SyncLogs;
