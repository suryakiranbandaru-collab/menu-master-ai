import { useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { MenuTable } from "@/components/dashboard/MenuTable";
import { ItemModal } from "@/components/dashboard/ItemModal";
import { SyncStatus } from "@/components/dashboard/SyncStatus";
import { AISuggestPanel } from "@/components/dashboard/AISuggestPanel";
import { useMenu, MenuItem } from "@/contexts/MenuContext";
import { Plus } from "lucide-react";

const Dashboard = () => {
  const { addItem, updateItem } = useMenu();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<MenuItem | null>(null);

  const openNew = () => {
    setEditing(null);
    setModalOpen(true);
  };
  const openEdit = (item: MenuItem) => {
    setEditing(item);
    setModalOpen(true);
  };
  const handleSave = (data: Omit<MenuItem, "id">) => {
    if (editing) updateItem(editing.id, data);
    else addItem(data);
  };

  return (
    <div className="min-h-dvh flex bg-secondary">
      <DashboardSidebar />

      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-40 bg-background border-b border-border px-6 lg:px-8 py-5 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">/ Dashboard</div>
            <h1 className="text-2xl font-extrabold tracking-tighter">Menu Control</h1>
          </div>
          <button
            onClick={openNew}
            className="bg-foreground text-background px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-steel-800 transition-colors flex items-center gap-2"
          >
            <Plus className="size-3.5" /> New item
          </button>
        </header>

        <div className="p-6 lg:p-8 grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 flex flex-col gap-6">
            <SyncStatus />
            <MenuTable onEdit={openEdit} />
          </div>
          <div className="xl:col-span-1">
            <AISuggestPanel />
          </div>
        </div>
      </main>

      <ItemModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} initial={editing} />
    </div>
  );
};

export default Dashboard;
