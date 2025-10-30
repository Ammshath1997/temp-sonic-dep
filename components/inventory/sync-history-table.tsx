"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

const syncHistoryData = [
  {
    id: 1,
    timestamp: "2025-08-20 15:33:22",
    status: "Success",
    duration: "18 seconds",
    recordsProcessed: 247,
    recordsAdded: 12,
    recordsUpdated: 235,
    recordsDeleted: 0,
    details: "Synchronized vehicle inventory from Homenet API. All records processed successfully with no errors.",
  },
  {
    id: 2,
    timestamp: "2025-08-20 15:28:15",
    status: "Success",
    duration: "22 seconds",
    recordsProcessed: 235,
    recordsAdded: 8,
    recordsUpdated: 227,
    recordsDeleted: 2,
    details: "Manual sync requested by user. Updated pricing information and removed discontinued models.",
  },
  {
    id: 3,
    timestamp: "2025-08-20 15:23:08",
    status: "Failed",
    duration: "5 seconds",
    recordsProcessed: 0,
    recordsAdded: 0,
    recordsUpdated: 0,
    recordsDeleted: 0,
    details: "Sync failed due to API timeout. Connection to Homenet server could not be established.",
  },
  {
    id: 4,
    timestamp: "2025-08-20 15:18:45",
    status: "Success",
    duration: "19 seconds",
    recordsProcessed: 233,
    recordsAdded: 5,
    recordsUpdated: 228,
    recordsDeleted: 1,
    details: "Regular scheduled sync completed successfully. Updated inventory levels and availability status.",
  },
  {
    id: 5,
    timestamp: "2025-08-20 15:13:30",
    status: "Partial",
    duration: "25 seconds",
    recordsProcessed: 180,
    recordsAdded: 3,
    recordsUpdated: 177,
    recordsDeleted: 0,
    details: "Sync completed with warnings. Some records could not be processed due to data validation errors.",
  },
]

interface SyncHistoryTableProps {
  onClose: () => void
}

export default function SyncHistoryTable({ onClose }: SyncHistoryTableProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Sync History</h2>
        <Button
          variant="outline"
          onClick={onClose}
          className="border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent"
        >
          <X className="h-4 w-4 mr-2" />
          Close
        </Button>
      </div>

      <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-lg shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Timestamp</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Duration</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">Records Processed</th>
              </tr>
            </thead>
            <tbody>
              {syncHistoryData.map((sync, index) => (
                <tr
                  key={sync.id}
                  className={`border-b border-slate-100 hover:bg-slate-50/50 transition-colors ${
                    index % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                  }`}
                >
                  <td className="px-6 py-4 text-sm text-slate-800 font-medium">{sync.timestamp}</td>
                  <td className="px-6 py-4">
                    <Badge
                      variant="secondary"
                      className={
                        sync.status === "Success"
                          ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                          : sync.status === "Failed"
                            ? "bg-red-100 text-red-700 border-red-200"
                            : "bg-yellow-100 text-yellow-700 border-yellow-200"
                      }
                    >
                      {sync.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-800">{sync.duration}</td>
                  <td className="px-6 py-4 text-sm text-slate-800 font-medium">{sync.recordsProcessed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
