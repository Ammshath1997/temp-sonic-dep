"use client";

import { useState } from "react";
import {
    ChevronDown,
    ChevronRight,
    Filter,
    Headphones,
    FileText,
    TrendingUp,
    Tag,
    Target,
    Star,
    Users,
    Clock,
} from "lucide-react";
import { Input } from "@/components/ui/input";

import { AudioModalButtons } from "./audio-modal";
import { MultiSelect } from "./multi-select";
import { FullTranscriptModal } from "./full-transcript-modal";
import { useAppConfig } from "@/context/app-config-context";
import { cn } from "@/lib/utils";

const callHistoryData = [
  {
    id: 1,
    time: "2025-08-20 15:33",
    phoneNumber: "(380) 257 8476",
    firstName: "Jason",
    callDuration: "07:03 minutes",
    liveAgentTransfer: "Y",
    abandoned: "N",
    eLead: "Y",
    analytics: {
      sentiment: "Positive",
      percentage: 87,
      color: "emerald",
    },
    conversationSummary:
      "Customer inquired about the new Chevy Silverado pricing and financing options. Showed interest in scheduling a test drive for this weekend. Agent provided detailed information about current promotions and warranty coverage.",
    callPerformance: {
      customerSatisfaction: 92,
      agentPerformance: 88,
      talkRatio: 65, // Customer talk percentage
    },
    keyInformation: {
      vehicle: "Chevy Silverado",
      model: "LT Crew Cab",
      priceRange: "$45,000 - $52,000",
      customerType: "Returning Customer",
      requirements: [
        "4WD",
        "Towing Package",
        "Leather Seats",
        "Extended Warranty",
      ],
    },
    distanceGoal: {
      overallAchievement: 100,
      callDuration: "07:03",
      milestones: [
        {
          name: "Call Start",
          percentage: 0,
          completed: true,
          timestamp: "00:00",
        },
        {
          name: "Greeting",
          percentage: 15,
          completed: true,
          timestamp: "00:12",
        },
        {
          name: "Customer Info",
          percentage: 30,
          completed: true,
          timestamp: "01:45",
        },
        {
          name: "Needs Assessment",
          percentage: 45,
          completed: true,
          timestamp: "02:30",
        },
        {
          name: "Product Discussion",
          percentage: 65,
          completed: true,
          timestamp: "04:15",
        },
        {
          name: "Pricing Review",
          percentage: 80,
          completed: true,
          timestamp: "05:45",
        },
        {
          name: "Test Drive Scheduled",
          percentage: 100,
          completed: true,
          timestamp: "06:50",
        },
      ],
    },
  },
  {
    id: 2,
    time: "2025-08-20 15:28",
    phoneNumber: "(555) 123 4567",
    firstName: "Sarah",
    callDuration: "04:15 minutes",
    liveAgentTransfer: "N",
    abandoned: "N",
    eLead: "Y",
    analytics: {
      sentiment: "Positive",
      percentage: 92,
      color: "emerald",
    },
    conversationSummary:
      "Customer expressed interest in the new Chevy Blazer. Asked about available colors, interior features, and safety technology. Agent highlighted premium package options, explained current cash-back offers, and confirmed availability in inventory. Customer scheduled a test drive appointment at the dealership.",
    callPerformance: {
      customerSatisfaction: 95,
      agentPerformance: 91,
      talkRatio: 58,
    },
    keyInformation: {
      vehicle: "Honda Civic",
      model: "2022 Sport",
      priceRange: "Service Only",
      customerType: "Returning Customer",
      requirements: ["Oil Change", "Tire Rotation", "Quick Service"],
    },
    distanceGoal: {
      overallAchievement: 100,
      callDuration: "04:15",
      milestones: [
        {
          name: "Call Start",
          percentage: 0,
          completed: true,
          timestamp: "00:00",
        },
        {
          name: "Service Inquiry",
          percentage: 25,
          completed: true,
          timestamp: "00:30",
        },
        {
          name: "Availability Check",
          percentage: 50,
          completed: true,
          timestamp: "02:10",
        },
        {
          name: "Appointment Confirmed",
          percentage: 75,
          completed: true,
          timestamp: "03:20",
        },
        {
          name: "Details Provided",
          percentage: 100,
          completed: true,
          timestamp: "04:05",
        },
      ],
    },
  },
  {
    id: 3,
    time: "2025-08-20 15:22",
    phoneNumber: "(312) 987 6543",
    firstName: "Michael",
    callDuration: "02:45 minutes",
    liveAgentTransfer: "Y",
    abandoned: "Y",
    eLead: "N",
    analytics: {
      sentiment: "Negative",
      percentage: 23,
      color: "red",
    },
    conversationSummary:
      "Customer called about parts availability for 2019 Chevy Malibu. Call was transferred to parts department but customer hung up before connection was established.",
    callPerformance: {
      customerSatisfaction: 45,
      agentPerformance: 62,
      talkRatio: 40,
    },
    keyInformation: {
      vehicle: "Chevy Malibu",
      model: "2019 LT",
      priceRange: "Parts Only",
      customerType: "New Customer",
      requirements: ["Parts Inquiry", "Quick Response"],
    },
    distanceGoal: {
      overallAchievement: 40,
      callDuration: "02:45",
      milestones: [
        {
          name: "Call Start",
          percentage: 0,
          completed: true,
          timestamp: "00:00",
        },
        {
          name: "Greeting",
          percentage: 25,
          completed: true,
          timestamp: "00:15",
        },
        {
          name: "Parts Inquiry",
          percentage: 50,
          completed: false,
          timestamp: "01:20",
        },
        {
          name: "Transfer Attempt",
          percentage: 75,
          completed: false,
          timestamp: "02:10",
        },
        {
          name: "Issue Resolved",
          percentage: 100,
          completed: false,
          timestamp: "N/A",
        },
      ],
    },
  },
  {
    id: 4,
    time: "2025-08-20 15:18",
    phoneNumber: "(847) 555 0123",
    firstName: "Emma",
    callDuration: "09:22 minutes",
    liveAgentTransfer: "Y",
    abandoned: "N",
    eLead: "Y",
    analytics: {
      sentiment: "Positive",
      percentage: 94,
      color: "emerald",
    },
    conversationSummary:
      "Detailed discussion about leasing options for Chevy Equinox. Customer compared different trim levels and financing packages. Scheduled in-person appointment for Thursday to finalize lease agreement. High-quality lead with strong purchase intent.",
    callPerformance: {
      customerSatisfaction: 96,
      agentPerformance: 93,
      talkRatio: 72,
    },
    keyInformation: {
      vehicle: "Chevy Equinox",
      model: "Premier AWD",
      priceRange: "$35,000 - $42,000",
      customerType: "New Customer",
      requirements: ["Lease Options", "AWD", "Premium Package", "Low Mileage"],
    },
    distanceGoal: {
      overallAchievement: 100,
      callDuration: "09:22",
      milestones: [
        {
          name: "Call Start",
          percentage: 0,
          completed: true,
          timestamp: "00:00",
        },
        {
          name: "Greeting",
          percentage: 12,
          completed: true,
          timestamp: "00:20",
        },
        {
          name: "Needs Assessment",
          percentage: 25,
          completed: true,
          timestamp: "02:15",
        },
        {
          name: "Vehicle Discussion",
          percentage: 40,
          completed: true,
          timestamp: "04:30",
        },
        {
          name: "Financing Options",
          percentage: 60,
          completed: true,
          timestamp: "06:45",
        },
        {
          name: "Comparison Review",
          percentage: 80,
          completed: true,
          timestamp: "08:10",
        },
        {
          name: "Appointment Scheduled",
          percentage: 100,
          completed: true,
          timestamp: "09:05",
        },
      ],
    },
  },
  {
    id: 5,
    time: "2025-08-20 15:12",
    phoneNumber: "(630) 444 7890",
    firstName: "David",
    callDuration: "01:33 minutes",
    liveAgentTransfer: "N",
    abandoned: "N",
    eLead: "N",
    analytics: {
      sentiment: "Neutral",
      percentage: 68,
      color: "amber",
    },
    conversationSummary:
      "Quick inquiry about store hours and location. Customer was looking for directions to the dealership. Provided address and parking information.",
    callPerformance: {
      customerSatisfaction: 78,
      agentPerformance: 85,
      talkRatio: 45,
    },
    keyInformation: {
      vehicle: "N/A",
      model: "Information Only",
      priceRange: "N/A",
      customerType: "New Customer",
      requirements: ["Store Hours", "Directions", "Parking Info"],
    },
    distanceGoal: {
      overallAchievement: 100,
      callDuration: "01:33",
      milestones: [
        {
          name: "Call Start",
          percentage: 0,
          completed: true,
          timestamp: "00:00",
        },
        {
          name: "Inquiry",
          percentage: 33,
          completed: true,
          timestamp: "00:15",
        },
        {
          name: "Information Provided",
          percentage: 66,
          completed: true,
          timestamp: "00:45",
        },
        {
          name: "Call Completed",
          percentage: 100,
          completed: true,
          timestamp: "01:25",
        },
      ],
    },
  },
];

const ModelOptions = [
  { value: "camaro", label: "Camaro" },
  { value: "corvette", label: "Corvette" },
  { value: "silverado", label: "Silverado" },
  { value: "tahoe", label: "Tahoe" },
  { value: "suburban", label: "Suburban" },
  { value: "malibu", label: "Malibu" },
  { value: "trailblazer", label: "Trailblazer" },
  { value: "equinox", label: "Equinox" },
];

const CallStatusOptions = [
  // { value: "live-agent", label: "Live Agent" },
  { value: "abandoned", label: "Abandoned" },
  { value: "transfer_redirection", label: "Transfers" },
  { value: "redirection", label: "Redirection" },
  { value: "eLead-test-drive", label: "ELead Test Drive" },
  { value: "eLead-w/o-test-drive", label: "ELead Without Test Drive" },
  // { value: "elead", label: "eLead" },
];

const WaveformProgressBar = ({
  milestones,
  overallAchievement,
  callDuration,
}: {
  milestones: any[];
  overallAchievement: number;
  callDuration: string;
}) => {
  // Generate waveform bars (simulated audio visualization)
  const waveformBars = Array.from({ length: 120 }, (_, i) => ({
    id: i,
    height: Math.random() * 30 + 8, // Random height between 8-38px
  }));

  const getMilestoneTypeColor = (index: number) => {
    const colors = [
      "bg-blue-500",
      "bg-emerald-500",
      "bg-amber-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-indigo-500",
      "bg-teal-500",
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-3">
      {/* Call Duration Timeline */}
      <div className="flex justify-between items-center text-xs text-slate-600">
        <span>00:00</span>
        <span className="font-medium">Call Duration: {callDuration}</span>
        <span>{callDuration}</span>
      </div>

      {/* Waveform Visualization */}
      <div className="relative">
        <div className="flex items-end gap-px h-12 bg-slate-100 rounded-lg p-2 overflow-hidden">
          {waveformBars.map((bar, index) => {
            return (
              <div
                key={bar.id}
                className="flex-1 rounded-sm bg-slate-300 transition-all duration-300"
                style={{ height: `${bar.height}px` }}
              />
            );
          })}
        </div>

        {/* Milestone Markers on Waveform */}
        {milestones.map((milestone, index) => (
          <div
            key={index}
            className={`absolute w-3 h-3 rounded-full border-2 border-white shadow-lg ${getMilestoneTypeColor(
              index
            )} ${milestone.completed ? "ring-2 ring-white/50" : "opacity-60"}`}
            style={{
              left: `${(milestone.percentage / 100) * 100}%`,
              top: "-6px",
              transform: "translateX(-50%)",
            }}
            title={`${milestone.timestamp} - ${milestone.name}`}
          />
        ))}
      </div>

      {/* Milestone Details */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {milestones.slice(1, 5).map((milestone, index) => (
          <div
            key={index}
            className={`flex items-center space-x-2 p-2 rounded-lg border ${
              milestone.completed
                ? "bg-white border-slate-200"
                : "bg-slate-50 border-slate-100"
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full ${getMilestoneTypeColor(
                index + 1
              )}`}
            />
            <div className="flex-1 min-w-0">
              <div
                className={`text-xs font-medium truncate ${
                  milestone.completed ? "text-slate-800" : "text-slate-500"
                }`}
              >
                {milestone.name}
              </div>
              <div
                className={`text-xs font-mono ${
                  milestone.completed ? "text-indigo-600" : "text-slate-400"
                }`}
              >
                {milestone.timestamp}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Waveform Legend */}
      <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded bg-slate-300"></div>
            <span>Call Audio</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
            <span>Milestones</span>
          </div>
        </div>
        <span className="font-medium">Progress: {overallAchievement}%</span>
      </div>
    </div>
  );
};

export default function CallHistoryTable() {
  const { chatExpand } = useAppConfig();
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [selectedModelOptions, setSelectedModelOptions] = useState<string[]>(
    []
  );
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [callHistoryFilters, setCallHistoryFilters] = useState({
    dateFrom: "",
    dateTo: "",
    phoneNumber: "",
    firstName: "",
    liveAgentTransfer: "",
    abandoned: "",
    eLead: "",
  });

  const toggleRowExpansion = (id: number) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* Filters section */}
      <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-lg shadow-slate-200/50 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-5 w-5 text-slate-600" />
          <h3 className="text-lg font-bold text-slate-800">Filters</h3>
        </div>
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4",
            {
              "lg:grid-cols-3": chatExpand,
            }
          )}
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Date From
            </label>
            <Input
              type="date"
              value={callHistoryFilters.dateFrom}
              onChange={(e) =>
                setCallHistoryFilters((prev) => ({
                  ...prev,
                  dateFrom: e.target.value,
                }))
              }
              className="text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Date To
            </label>
            <Input
              type="date"
              value={callHistoryFilters.dateTo}
              onChange={(e) =>
                setCallHistoryFilters((prev) => ({
                  ...prev,
                  dateTo: e.target.value,
                }))
              }
              className="text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Phone Number
            </label>
            <Input
              placeholder="Search phone..."
              value={callHistoryFilters.phoneNumber}
              onChange={(e) =>
                setCallHistoryFilters((prev) => ({
                  ...prev,
                  phoneNumber: e.target.value,
                }))
              }
              className="text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              First Name
            </label>
            <Input
              placeholder="Search name..."
              value={callHistoryFilters.firstName}
              onChange={(e) =>
                setCallHistoryFilters((prev) => ({
                  ...prev,
                  firstName: e.target.value,
                }))
              }
              className="text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Outcome
            </label>
            <MultiSelect
              options={CallStatusOptions}
              onChange={setSelectedOptions}
              value={selectedOptions}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Model
            </label>
            <MultiSelect
              options={ModelOptions}
              onChange={setSelectedModelOptions}
              value={selectedModelOptions}
            />
          </div>
        </div>
      </div>

      {/* Call history table */}
      <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-lg shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800 w-8"></th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Time
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Phone Number
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  First Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Call Duration
                </th>
                <th className="px-6 py-4 text-center text-sm font-bold text-slate-800">
                  Live Agent Transfer
                </th>
                <th className="px-6 py-4 text-center text-sm font-bold text-slate-800">
                  Abandoned
                </th>
                <th className="px-6 py-4 text-center text-sm font-bold text-slate-800">
                  eLead
                </th>
                <th className="px-6 py-4 text-center text-sm font-bold text-slate-800 hidden">
                  Analytics
                </th>
                <th className="px-6 py-4 text-center text-sm font-bold text-slate-800">
                  ...
                </th>
              </tr>
            </thead>
            <tbody>
              {callHistoryData.map((call, index) => (
                <>
                  <tr
                    key={call.id}
                    className={`border-b border-slate-100 hover:bg-slate-50/50 transition-colors cursor-pointer ${
                      expandedRow === call.id
                        ? "bg-blue-50/30"
                        : index % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50/30"
                    }`}
                    onClick={() => toggleRowExpansion(call.id)}
                  >
                    <td className="px-6 py-4">
                      {expandedRow === call.id ? (
                        <ChevronDown className="h-4 w-4 text-slate-600" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-slate-600" />
                      )}
                    </td>
                    <td
                      className={cn(
                        "px-6 py-4 text-sm text-slate-800 font-medium",
                        {
                          "whitespace-nowrap w-full overflow-hidden truncate max-w-[100px]":
                            chatExpand,
                        }
                      )}
                    >
                      {call.time}
                    </td>
                    <td
                      className={cn("px-6 py-4 text-sm text-slate-800", {
                        "whitespace-nowrap w-full overflow-hidden truncate max-w-[80px]":
                          chatExpand,
                      })}
                    >
                      {call.phoneNumber}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-800 font-medium">
                      {call.firstName}
                    </td>
                    <td
                      className={cn("px-6 py-4 text-sm text-slate-800", {
                        "whitespace-nowrap w-full overflow-hidden truncate max-w-[100px]":
                          chatExpand,
                      })}
                    >
                      {call.callDuration}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                          call.liveAgentTransfer === "Y"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {call.liveAgentTransfer}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                          call.abandoned === "Y"
                            ? "bg-red-100 text-red-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {call.abandoned}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                          call.eLead === "Y"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {call.eLead}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center hidden">
                      <div className="flex flex-col items-center space-y-1">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            call.analytics.color === "emerald"
                              ? "bg-emerald-100 text-emerald-700"
                              : call.analytics.color === "red"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {call.analytics.sentiment}
                        </span>
                        <span className="text-xs text-slate-600 font-medium">
                          {call.analytics.percentage}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-slate-400">
                      •••
                    </td>
                  </tr>

                  {expandedRow === call.id && (
                    <tr className="bg-gradient-to-r from-blue-50/50 to-slate-50/50 border-b border-slate-200">
                      <td colSpan={10} className="px-6 py-4">
                        <div className="space-y-4">
                          {/* First Row - Distance Goal Progress */}
                          {/* <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                                                        <div className="bg-gradient-to-r from-slate-50 to-indigo-50/50 px-3 py-2 border-b border-slate-200 flex items-center justify-between">
                                                            <h4 className="text-sm font-bold text-slate-800 flex items-center">
                                                                <Target className="h-4 w-4 mr-2 text-indigo-600" />
                                                                Distance Goal
                                                                Progress
                                                            </h4>
                                                            <div className="flex items-center space-x-2">
                                                                <span className="text-xs text-slate-600">
                                                                    Overall
                                                                    Achievement:
                                                                </span>
                                                                <span
                                                                    className={`text-sm font-bold px-2 py-1 rounded-full ${
                                                                        call
                                                                            .distanceGoal
                                                                            ?.overallAchievement >=
                                                                        80
                                                                            ? "bg-emerald-100 text-emerald-700"
                                                                            : call
                                                                                  .distanceGoal
                                                                                  ?.overallAchievement >=
                                                                              50
                                                                            ? "bg-amber-100 text-amber-700"
                                                                            : "bg-red-100 text-red-700"
                                                                    }`}
                                                                >
                                                                    {
                                                                        call
                                                                            .distanceGoal
                                                                            ?.overallAchievement
                                                                    }
                                                                    %
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="p-4">
                                                            <WaveformProgressBar
                                                                milestones={
                                                                    call
                                                                        .distanceGoal
                                                                        ?.milestones ||
                                                                    []
                                                                }
                                                                overallAchievement={
                                                                    call
                                                                        .distanceGoal
                                                                        ?.overallAchievement ||
                                                                    0
                                                                }
                                                                callDuration={
                                                                    call
                                                                        .distanceGoal
                                                                        ?.callDuration ||
                                                                    "00:00"
                                                                }
                                                            />
                                                        </div>
                                                    </div> */}

                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                            {/* Audio Controls */}
                            <div className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm">
                              <h4 className="text-xs font-bold text-slate-800 mb-2 flex items-center">
                                <Headphones className="h-3 w-3 mr-1 text-purple-600" />
                                Audio Controls
                              </h4>
                              <div className="space-y-2">
                                <AudioModalButtons />
                                <FullTranscriptModal />
                              </div>
                            </div>

                            {/* Call Performance */}
                            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden hidden">
                              <div className="bg-gradient-to-r from-slate-50 to-emerald-50/50 px-3 py-2 border-b border-slate-200">
                                <h4 className="text-sm font-bold text-slate-800 flex items-center">
                                  <TrendingUp className="h-4 w-4 mr-2 text-emerald-600" />
                                  Call Performance
                                </h4>
                              </div>
                              <div className="p-3 space-y-3">
                                {/* Customer Satisfaction */}
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Star className="h-3 w-3 text-yellow-500" />
                                    <span className="text-xs font-medium text-slate-700">
                                      Customer Satisfaction
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-16 bg-slate-200 rounded-full h-1.5">
                                      <div
                                        className="bg-yellow-500 h-1.5 rounded-full"
                                        style={{
                                          width: `${call.callPerformance?.customerSatisfaction}%`,
                                        }}
                                      ></div>
                                    </div>
                                    <span className="text-xs font-bold text-slate-800 min-w-[28px]">
                                      {
                                        call.callPerformance
                                          ?.customerSatisfaction
                                      }
                                      %
                                    </span>
                                  </div>
                                </div>

                                {/* Agent Performance */}
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Users className="h-3 w-3 text-blue-500" />
                                    <span className="text-xs font-medium text-slate-700">
                                      Agent Performance
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-16 bg-slate-200 rounded-full h-1.5">
                                      <div
                                        className="bg-blue-500 h-1.5 rounded-full"
                                        style={{
                                          width: `${call.callPerformance?.agentPerformance}%`,
                                        }}
                                      ></div>
                                    </div>
                                    <span className="text-xs font-bold text-slate-800 min-w-[28px]">
                                      {call.callPerformance?.agentPerformance}%
                                    </span>
                                  </div>
                                </div>

                                {/* Talk Ratio */}
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Clock className="h-3 w-3 text-purple-500" />
                                    <span className="text-xs font-medium text-slate-700">
                                      Talk Ratio
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-16 bg-slate-200 rounded-full h-1.5">
                                      <div
                                        className="bg-purple-500 h-1.5 rounded-full"
                                        style={{
                                          width: `${call.callPerformance?.talkRatio}%`,
                                        }}
                                      ></div>
                                    </div>
                                    <span className="text-xs font-bold text-slate-800 min-w-[28px]">
                                      {call.callPerformance?.talkRatio}%
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Key Information */}
                            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                              <div className="bg-gradient-to-r from-slate-50 to-purple-50/50 px-3 py-2 border-b border-slate-200">
                                <h4 className="text-sm font-bold text-slate-800 flex items-center">
                                  <Tag className="h-4 w-4 mr-2 text-purple-600" />
                                  Key Information
                                </h4>
                              </div>
                              <div className="p-3 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-slate-500">
                                    Customer Type:
                                  </span>
                                  <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                      call.keyInformation?.customerType ===
                                      "New Customer"
                                        ? "bg-indigo-100 text-indigo-800"
                                        : "bg-teal-100 text-teal-800"
                                    }`}
                                  >
                                    {call.keyInformation?.customerType}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-slate-500">
                                    Vehicle:
                                  </span>
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {call.keyInformation?.vehicle}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-slate-500">
                                    Model:
                                  </span>
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                                    {call.keyInformation?.model}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between hidden">
                                  <span className="text-xs font-medium text-slate-500">
                                    Price:
                                  </span>
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                    {call.keyInformation?.priceRange}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-xs font-medium text-slate-500 block mb-1">
                                    Requirements:
                                  </span>
                                  <div className="flex flex-wrap gap-1">
                                    {call.keyInformation?.requirements
                                      .slice(0, 3)
                                      .map((req, idx) => (
                                        <span
                                          key={idx}
                                          className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700"
                                        >
                                          {req}
                                        </span>
                                      ))}
                                    {call.keyInformation?.requirements.length >
                                      3 && (
                                      <span className="text-xs text-slate-500">
                                        +
                                        {call.keyInformation.requirements
                                          .length - 3}{" "}
                                        more
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                            {/* Third Row - Conversation Summary */}
                            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                              <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 px-4 py-2 border-b border-slate-200">
                                <h4 className="text-sm font-bold text-slate-800 flex items-center">
                                  <FileText className="h-4 w-4 mr-2 text-blue-600" />
                                  Conversation Summary
                                </h4>
                              </div>
                              <div className="p-4">
                                <p className="text-sm text-slate-700 leading-relaxed">
                                  {call.conversationSummary}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
