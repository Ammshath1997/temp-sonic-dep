"use client";

import { useState } from "react";
import DashboardAnalytics from "./dashboard-analytics";
import CallHistoryTable from "./call-history-table";
import ConfigurationPanel from "./configuration-panel";
import InventoryPanel from "./inventory-panel";
import PortfolioManagement from "./portfolio-management";
import SidebarNavigation from "./sidebar-navigation";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useAppConfig } from "@/context/app-config-context";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import ChatWidget from "./chat-widget";
import {
  dashboardhandleConversation,
  dashboardHandleSendMessage,
} from "./call-widget-tab-components/dashboard/dashbord-utils";
import { getTileInfo } from "@/lib/chat-tile-utils";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [selectedBrand, setSelectedBrand] = useState("Chevrolet");
  const [selectedBranch, setSelectedBranch] = useState("New York");
  const [timeFilter, setTimeFilter] = useState("week");
  const { chatExpand } = useAppConfig();

  const getVisibleTabs = () => {
    if (!selectedBranch) {
      // Only brand selected, show only Dashboard
      return ["Dashboard"];
    }
    // Branch selected, show all tabs
    return [
      "Dashboard",
      "Call History",
      "Configuration",
      "Inventory",
      "Application Management",
    ];
  };

  const handleBranchSelect = (brand: string, branch: string) => {
    setSelectedBrand(brand);
    setSelectedBranch(branch);
    setActiveTab("Dashboard"); // Auto-switch to Dashboard when sidebar item is clicked
  };

  const handleBrandSelect = (brand: string) => {
    setSelectedBrand(brand);
    setSelectedBranch(""); // Clear branch selection when brand is selected
    setActiveTab("Dashboard"); // Auto-switch to Dashboard when sidebar item is clicked
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 flex w-full overflow-x-hidden">
      <SidebarNavigation
        onBranchSelect={handleBranchSelect}
        onBrandSelect={handleBrandSelect}
        selectedBrand={selectedBrand}
        selectedBranch={selectedBranch}
      />
      {/* Main Content Area */}
      <motion.div
        className="flex-1 flex flex-col h-screen"
        transition={{ layout: { duration: 0.3, ease: "easeInOut" } }}
      >
        <header
          className={cn(
            "bg-white/95 backdrop-blur-sm border-b border-slate-200/60 px-6 py-4 shadow-sm flex-shrink-0",
            {
              "w-[calc(100%-316px)]":
                chatExpand &&
                (activeTab === "Configuration" || activeTab === "Inventory"),
              "w-[calc(100%-16px)]": chatExpand && activeTab === "Call History",
              "w-[calc(100%-100px)]":
                chatExpand && activeTab === "Application Management",
            }
          )}
        >
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-800 tracking-wide">
              <span className="text-blue-600">{selectedBrand}</span>
              {selectedBranch && (
                <>
                  <span className="text-slate-400"> &gt; </span>
                  {selectedBranch}
                </>
              )}
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-slate-800">Andy</div>
              <div className="text-xs text-emerald-600 font-medium">
                Sonic Admin
              </div>
            </div>
          </div>
        </header>

        <nav className="bg-white/95 backdrop-blur-sm border-b border-slate-200/60 shadow-sm flex-shrink-0">
          <div className="px-6">
            <div className="flex space-x-8">
              {getVisibleTabs().map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-semibold text-sm transition-all duration-200 ${
                    activeTab === tab
                      ? "border-blue-500 text-blue-600 bg-blue-50/50"
                      : "border-transparent text-slate-600 hover:text-slate-800 hover:border-slate-300 hover:bg-slate-50/50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <motion.main
          className={cn("flex-1 overflow-y-auto p-6 w-full", {
            "w-[calc(100%-300px)]":
              chatExpand &&
              (activeTab === "Configuration" || activeTab === "Inventory"),
            "w-[calc(100%-100px)]":
              chatExpand && activeTab === "Application Management",
          })}
        >
          {activeTab === "Dashboard" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-800">
                  Call Analytics
                </h1>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600 font-medium">
                    Time Period:
                  </span>
                  <Select value={timeFilter} onValueChange={setTimeFilter}>
                    <SelectTrigger className="w-36 h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="day">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DashboardAnalytics
                selectedBrand={selectedBrand}
                selectedBranch={selectedBranch}
                timeFilter={timeFilter}
              />
            </div>
          )}
          {activeTab === "Call History" && <CallHistoryTable />}
          {activeTab === "Configuration" && <ConfigurationPanel />}
          {activeTab === "Inventory" && <InventoryPanel />}
          {activeTab === "Application Management" && <PortfolioManagement />}
        </motion.main>
      </motion.div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: chatExpand ? 360 : 0 }}
        className="overflow-hidden"
      ></motion.div>
      <ChatWidget
        selectedBranch={selectedBranch}
        activeTab={activeTab}
        onhandleConversation={dashboardhandleConversation}
        onHandleSendMessage={dashboardHandleSendMessage}
        tiles={getTileInfo(activeTab)}
      />
    </div>
  );
}
