"use client"

import { useState } from "react"
import SynchronizationStatus from "./inventory/synchronization-status"
import SyncHistoryTable from "./inventory/sync-history-table"
import InventoryOverview from "./inventory/inventory-overview"
import { cn } from "@/lib/utils";
import { useAppConfig } from "@/context/app-config-context";

export default function InventoryPanel() {
  const { chatExpand } = useAppConfig();
  const [showSyncHistory, setShowSyncHistory] = useState(false);

  const handleViewSyncHistory = () => {
    setShowSyncHistory(true);
  };

  const handleCloseSyncHistory = () => {
    setShowSyncHistory(false);
  };

  return (
    <div
      className={cn("space-y-6", {
        // "w-[calc(100%-300px)] ml-0 mr-auto": chatExpand,
      })}
    >
      <h1 className="text-2xl font-bold text-slate-800">
        Inventory Management
      </h1>

      {showSyncHistory ? (
        <SyncHistoryTable onClose={handleCloseSyncHistory} />
      ) : (
        <div className="space-y-6">
          <SynchronizationStatus onViewSyncHistory={handleViewSyncHistory} />
          <InventoryOverview />
        </div>
      )}
    </div>
  );
}
