import { TileType } from "@/components/chat-widget";
import {
  Activity,
  BarChart2,
  BarChart3,
  Brain,
  Car,
  DollarSign,
  FileDown,
  Link,
  PhoneCall,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Store,
  UserCheck,
  UserPlus,
  Users2,
} from "lucide-react";

const tiles = [
  {
    id: "reports" as TileType,
    title: "Reports & Analytics",
    icon: BarChart3,
    color: "rgb(59, 130, 246)",
    borderColor: "border-blue-200",
    textColor: "text-blue-700",
    bgColor: "bg-blue-600/10",
    description: "View reports and analytics",
  },
  {
    id: "actions" as TileType,
    title: "Actions & Configuration",
    icon: Settings,
    color: "rgb(168, 85, 247)",
    borderColor: "border-purple-500/10",
    textColor: "text-purple-700",
    bgColor: "bg-purple-600/10",
    description: "Manage settings and actions",
  },
  {
    id: "experience" as TileType,
    title: "Experience Optimization",
    icon: Smile,
    color: "rgb(16, 185, 129)",
    borderColor: "border-emerald-500/10",
    textColor: "text-emerald-700",
    bgColor: "bg-emerald-600/10",
    description: "Optimize customer experience",
  },
  {
    id: "intelligence" as TileType,
    title: "Intelligence Snapshot",
    icon: Brain,
    color: "rgb(249, 115, 22)",
    borderColor: "border-orange-500/10",
    textColor: "text-orange-700",
    bgColor: "bg-orange-600/10",
    description: "View KPIs and insights",
  },
];

const configurationTile = [
  {
    id: "store-setup",
    title: "Store Setup",
    description: "Edit store info easily.",
    icon: Store,
  },
  {
    id: "voice-call",
    title: "Voice & Call Config",
    description: "Setup voice and routing.",
    icon: PhoneCall,
  },
  {
    id: "ai-intelligence",
    title: "AI Intelligence",
    description: "Tune prompts and models.",
    icon: Brain,
  },
  {
    id: "integrations",
    title: "Integrations & API",
    description: "Connect APIs or systems.",
    icon: Link,
  },
];

const callHistoryTiles = [
  {
    id: "call-logs",
    title: "Call Logs",
    description: "Browse and search calls.",
    icon: PhoneCall,
  },
  {
    id: "agent-performance",
    title: "Agent Performance",
    description: "Track agent actions now.",
    icon: UserCheck,
  },
  {
    id: "lead-management",
    title: "Lead Management",
    description: "See eLeads and follow-up.",
    icon: Users2,
  },
  {
    id: "call-analytics",
    title: "Call Analytics",
    description: "View call trends fast.",
    icon: BarChart2,
  },
];

const applicationManagementTiles = [
  {
    id: "user-overview",
    title: "User Overview",
    description: "View all users and roles.",
    icon: Users2,
  },
  {
    id: "admin-access",
    title: "Admin Access",
    description: "Manage admin permissions.",
    icon: ShieldCheck,
  },
  {
    id: "activity-status",
    title: "Activity Status",
    description: "Check user login status.",
    icon: Activity,
  },
  {
    id: "add-user",
    title: "Add User",
    description: "Create a new user account.",
    icon: UserPlus,
  },
];

const inventoryTiles = [
  {
    id: "inventory-list",
    title: "Inventory List",
    description: "See all vehicles in stock.",
    icon: Car,
  },
  {
    id: "status-filter",
    title: "Status Filter",
    description: "Filter by status quickly.",
    icon: SlidersHorizontal,
  },
  {
    id: "price-overview",
    title: "Price Overview",
    description: "Check every price at a glance.",
    icon: DollarSign,
  },
  {
    id: "export-data",
    title: "Export Data",
    description: "Export inventory records.",
    icon: FileDown,
  },
];

const mapData = (tileList: any): any => {
  return (
    tiles?.map((tile, i) => {
      const currentTile = tileList?.[i];
      if (!currentTile) return { ...tile };
      return {
        ...tile,
        id: currentTile?.id,
        title: currentTile?.title,
        description: currentTile?.description,
        icon: currentTile?.icon,
      };
    }) ?? []
  );
};

export const getTileInfo = (activeTab: string): any => {
  let mappedTile = tiles;
  switch (activeTab) {
    case "Call History":
      mappedTile = mapData(callHistoryTiles);
      return mappedTile;

    case "Configuration":
      mappedTile = mapData(configurationTile);
      return mappedTile;

    case "Application Management":
      mappedTile = mapData(applicationManagementTiles);
      return mappedTile;

    case "Inventory":
      mappedTile = mapData(inventoryTiles);
      return mappedTile;

    default:
      return mappedTile;
  }
};
