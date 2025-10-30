"use client";

import type React from "react";

import { useEffect, useState } from "react";
import {
  X,
  Send,
  Sparkles,
  BarChart3,
  Settings,
  Brain,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Phone,
  Users,
  CheckCircle2,
  MapPin,
  Target,
  Bell,
  Activity,
  MessageSquare,
  ThumbsUp,
  Award,
  TrendingDown,
  FileText,
  Smile,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAppConfig } from "@/context/app-config-context";
import { motion, AnimatePresence } from "motion/react";

export type Message = {
  id: string;
  type: "user" | "assistant" | "system" | "typing" | "genai-steps";
  content: string;
  timestamp: Date;
  component?: React.ReactNode;
  steps?: string[];
  currentStep?: number;
};

export type TileType =
  // dashboard
  | "reports"
  | "actions"
  | "experience"
  | "intelligence"
  // Configuration
  | "store-setup"
  | "voice-call"
  | "ai-intelligence"
  | "integrations"
  | null;

const suggestionOptions = {
  reports: [
    {
      id: "sentiment-prediction",
      label: "Generate Sentiment Prediction for Past 60 Days",
      icon: TrendingUp,
    },
    {
      id: "cross-store-trends",
      label: "Summarize Call Handling Efficiency Trends",
      icon: BarChart3,
    },
    {
      id: "underperforming-campaigns",
      label: "Analyze Missed Call and Callback Recovery Rate",
      icon: TrendingDown,
    },
    {
      id: "forecast-demand",
      label: "Detect Customer Behavior Shifts Across Brands",
      icon: Activity,
      engaging: true,
    },
    {
      id: "conversational-insights",
      label: "Correlate Call Sentiment with Inventory or Promotion Performance",
      icon: MessageSquare,
      engaging: true,
    },
  ],
  actions: [
    {
      id: "update-address",
      label: "Update Store Address or Landmark",
      icon: MapPin,
    },
    {
      id: "modify-website",
      label: "Modify Store Website Link",
      icon: FileText,
    },
    { id: "refresh-qr", label: "Refresh Location QR Code", icon: Target },
    {
      id: "voice-settings",
      label: "Adjust Voice Settings and Greeting Tone",
      icon: Phone,
      engaging: true,
    },
    {
      id: "routing-rules",
      label: "Configure Call Routing Rules for Departments",
      icon: Settings,
      engaging: true,
    },
  ],
  experience: [
    {
      id: "coaching-feedback",
      label: "Generate Weekly Coaching Feedback",
      icon: Award,
    },
    {
      id: "cx-highlights",
      label: "Summarize Customer Experience Highlights",
      icon: ThumbsUp,
    },
    {
      id: "tone-consistency",
      label: "Analyze Tone Consistency",
      icon: MessageSquare,
    },
    {
      id: "improvement-plan",
      label: "Create Agent Improvement Plan",
      icon: TrendingUp,
      engaging: true,
    },
    {
      id: "loyalty-retention",
      label: "Recommend Loyalty Retention Actions",
      icon: Users,
      engaging: true,
    },
  ],
  intelligence: [
    { id: "morning-brief", label: "Show Morning Brief", icon: Activity },
    {
      id: "executive-summary",
      label: "Create Weekly Executive Summary",
      icon: FileText,
    },
    {
      id: "predictive-scenario",
      label: "Display Predictive Scenario",
      icon: Target,
    },
    {
      id: "proactive-alert",
      label: "Send Proactive Alert",
      icon: Bell,
      engaging: true,
    },
    {
      id: "anomaly-report",
      label: "Provide Real-Time Anomaly Report",
      icon: AlertTriangle,
      engaging: true,
    },
  ],
};

type IChatWidget = {
  selectedBranch: string;
  activeTab: string;
  onhandleConversation: any;
  onHandleSendMessage: any;
  tiles: any;
};

export default function ChatWidget({
  selectedBranch,
  activeTab,
  onhandleConversation,
  onHandleSendMessage,
  tiles,
}: IChatWidget) {
  const { chatExpand, setChatExpand } = useAppConfig();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [expandChatWindow, setExpandChatWindow] = useState(false);
  const [selectedTile, setSelectedTile] = useState<TileType>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationContext, setConversationContext] = useState<string | null>(
    null
  );

  const [genaiSteps, setGenaiSteps] = useState<string[]>([]);
  const [currentGenaiStep, setCurrentGenaiStep] = useState(0);
  const [isShowingGenaiSteps, setIsShowingGenaiSteps] = useState(false);

  const addMessage = (
    content: string,
    type:
      | "user"
      | "assistant"
      | "system"
      | "typing"
      | "genai-steps" = "assistant",
    component?: React.ReactNode,
    steps?: string[],
    currentStep?: number
  ) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      component,
      steps,
      currentStep,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const showTypingIndicator = () => {
    setIsTyping(true);
  };

  const hideTypingIndicator = () => {
    setIsTyping(false);
  };

  const showGenaiSteps = (steps: string[], onComplete: () => void) => {
    setGenaiSteps(steps);
    setCurrentGenaiStep(0);
    setIsShowingGenaiSteps(true);

    // Show steps one by one
    let stepIndex = 0;
    const stepInterval = setInterval(() => {
      stepIndex++;
      setCurrentGenaiStep(stepIndex);

      if (stepIndex >= steps.length) {
        clearInterval(stepInterval);
        // Wait a bit before showing the final response
        setTimeout(() => {
          setIsShowingGenaiSteps(false);
          setGenaiSteps([]);
          setCurrentGenaiStep(0);
          onComplete();
        }, 800);
      }
    }, 1200); // Show each step every 1.2 seconds
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      addMessage(
        "Hello! I'm your business management assistant. Select a tile below to get started, or ask me anything.",
        "assistant"
      );
    }
  };

  useEffect(() => {
    setChatExpand(isOpen);
  }, [isOpen, setChatExpand]);

  const handleTileClick = (tileId: TileType) => {
    if (!tileId) return null;

    setSelectedTile(tileId);
    const tile = tiles.find((t) => t.id === tileId);
    if (!tile) return;

    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();

      // Show suggestion options
      const options = suggestionOptions[tileId];
      if (options) {
        addMessage(
          "",
          "assistant",
          <div>
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 mb-3">
                  Here are a few things you can explore.
                </p>
                <div className="space-y-2">
                  {options.map((option) => {
                    const OptionIcon = option.icon;
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleSuggestionClick(tileId, option.id)}
                        className={cn(
                          "w-full text-left p-1 rounded-lg border-2 transition-all hover:shadow-md flex items-center gap-3 group cursor-pointer",
                          `${tile.borderColor}`,
                          tile.bgColor
                        )}
                      >
                        <div
                          className="h-7 w-7 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${tile.color}` }}
                        >
                          <OptionIcon className="h-3 w-3 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 group-hover:text-gray-700">
                            {option.label}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      }
    }, 800);
  };

  const handleSuggestionClick = (tileId: TileType, optionId: string) => {
    if (!tileId) return null;
    const option = suggestionOptions[tileId]?.find(
      (opt) => opt.id === optionId
    );
    if (!option) return;

    addMessage(option.label, "user");

    if (tileId === "reports") {
      const stepsMap: Record<string, string[]> = {
        "sentiment-prediction": [
          "Collects last 60 days of call transcripts, sentiment logs, and NPS feedback",
          "Extracts emotional tone shifts using the embedded sentiment model",
          "Correlates patterns with handle times, queue length, and time of day",
          "Runs forecast prompt chain — Predict sentiment delta if operational KPIs remain constant",
          "Generates natural-language narrative summarizing findings and confidence score",
        ],
        "cross-store-trends": [
          "Retrieves handle times, transfers, and drop-off metrics per location.",
          "Clusters efficiency trends using AI pattern mapping.",
          "Highlights anomalies and productivity correlations.",
        ],
        "underperforming-campaigns": [
          "Pulls missed call logs and callback scheduling data.",
          "Analyzes recovery conversions and response latency.",
          "Applies conversational inference to identify “saveable” leads.",
        ],
        "forecast-demand": [
          "Compares call intent distribution (e.g., inquiries, complaints, service requests) across Ford, Toyota, Honda, and Chevrolet.",
          "Uses sentiment + topic embeddings to map behavioral drift.",
          "Summarizes trend differences across product lines.",
        ],
        "conversational-insights": [
          "Pulls real-time call sentiment data and compares with current promotion or inventory availability.",
          "Correlates spikes/dips with car model mentions and promotional timing.",
          "Generates executive-style natural language summary.",
        ],
      };

      const steps = stepsMap[optionId] || [];
      showGenaiSteps(steps, () => {
        handleConversation(tileId, optionId);
      });
    } else {
      // For other tiles, use normal typing indicator
      showTypingIndicator();
      setTimeout(() => {
        hideTypingIndicator();
        handleConversation(tileId, optionId);
      }, 1000);
    }
  };

  const handleConversation = (tileId: TileType, optionId: string) => {
    onhandleConversation(tileId, optionId, addMessage, setConversationContext);
  };

  const handleSendMessage = () => {
    onHandleSendMessage(
      inputValue,
      addMessage,
      setInputValue,
      showTypingIndicator,
      hideTypingIndicator,
      conversationContext,
      setConversationContext
    );
  };

  return (
    <>
      {/* Chat Icon Button */}
      <Button
        onClick={handleOpen}
        className={cn(
          "fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg transition-all hover:scale-110 p-0 overflow-hidden border-4 border-blue-400/60",
          "bg-white hover:bg-white text-white",
          isOpen && "scale-0 opacity-0"
        )}
        aria-label="Open chat"
      >
        <video
          width="64"
          height="64"
          autoPlay={true}
          loop={true}
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src="/ai-chat.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </Button>

      {/* Chat Window */}
      <motion.div
        initial={{ right: -360, width: 360 }}
        animate={{
          right: chatExpand ? 0 : -360,
          width: expandChatWindow ? 680 : 360,
        }}
        className={cn(
          "fixed bottom-0 w-[360px] h-dvh bg-white flex flex-col overflow-hidden border-l border-gray-200",
          {
            "shadow-2xl": expandChatWindow,
          }
        )}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-x-2">
            <button onClick={() => setExpandChatWindow(!expandChatWindow)}>
              {!expandChatWindow ? (
                <ChevronLeft size={20} />
              ) : (
                <ChevronRight size={20} />
              )}
            </button>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-base">Assistant</h3>
                <div className="text-xs tracking-wide w-full overflow-hidden flex items-center">
                  <span className="whitespace-nowrap block">
                    {selectedBranch}
                  </span>
                  {activeTab && (
                    <>
                      <span className="text-white/70 mx-1"> &gt; </span>
                      <span className=" w-full truncate overflow-hidden block">
                        {activeTab}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setExpandChatWindow(false);
              setIsOpen(false);
            }}
            className="text-white hover:bg-white/20 h-8 w-8 -translate-y-2"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <AnimatePresence>
          {selectedTile && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-b border-gray-200 bg-gray-50 overflow-hidden"
            >
              <div className="flex gap-2 overflow-x-auto p-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                {tiles.map((tile) => {
                  const isActive = selectedTile === tile.id;
                  const TileIcon = tile.icon;
                  return (
                    <motion.button
                      key={tile.id}
                      onClick={() => handleTileClick(tile.id)}
                      className={cn(
                        "relative overflow-hidden rounded-lg px-3 py-1 text-left transition-all flex-shrink-0 border-2 flex items-center gap-1",
                        isActive
                          ? `${tile.borderColor} bg-white shadow-md`
                          : "border-gray-200 bg-white/50",
                        tile.textColor
                      )}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div
                        className="h-6 w-6 rounded-md flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: `${tile.color}15`,
                        }}
                      >
                        <TileIcon
                          className="h-4 w-4"
                          style={{ color: tile.color }}
                        />
                      </div>
                      <h4
                        className={cn(
                          "font-semibold text-xs leading-tight whitespace-nowrap",
                          isActive ? "opacity-100" : "opacity-70"
                        )}
                      >
                        {tile.title}
                      </h4>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div key={message.id}>
              <div
                className={cn(
                  "flex",
                  message.type === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl text-sm leading-relaxed",
                    message.type === "user" &&
                      "bg-blue-600 text-white rounded-br-sm px-4 py-2.5",
                    message.type === "assistant" &&
                      "bg-white text-gray-900 rounded-bl-sm shadow-sm border border-gray-200",
                    message.type === "system" &&
                      "bg-amber-50 text-amber-900 border border-amber-200 px-4 py-2.5",
                    message.component &&
                      "px-0 py-0 bg-transparent border-0 shadow-none"
                  )}
                >
                  {message.component ? (
                    message.component
                  ) : (
                    <p
                      className={cn(
                        "whitespace-pre-line",
                        message.component ? "" : "px-4 py-2.5"
                      )}
                    >
                      {message.content}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}

          <AnimatePresence>
            {isShowingGenaiSteps && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="bg-white rounded-2xl rounded-bl-sm shadow-sm border border-gray-200 p-4 max-w-[85%]">
                  <div className="flex items-center gap-2 mb-3">
                    <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                    <span className="text-xs font-medium text-gray-700">
                      Processing
                    </span>
                  </div>
                  <div className="space-y-2">
                    {genaiSteps.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{
                          opacity: index <= currentGenaiStep ? 1 : 0.3,
                          x: 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex items-start gap-2"
                      >
                        <div
                          className={cn(
                            "flex-shrink-0 h-5 w-5 rounded-full flex items-center justify-center text-xs font-medium mt-0.5",
                            index < currentGenaiStep
                              ? "bg-emerald-100 text-emerald-700"
                              : index === currentGenaiStep
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-400"
                          )}
                        >
                          {index < currentGenaiStep ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <span>{index + 1}</span>
                          )}
                        </div>
                        <p
                          className={cn(
                            "text-xs leading-relaxed",
                            index <= currentGenaiStep
                              ? "text-gray-700"
                              : "text-gray-400"
                          )}
                        >
                          {step}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {isTyping && !isShowingGenaiSteps && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="bg-white rounded-2xl rounded-bl-sm shadow-sm border border-gray-200 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <motion.div
                        className="h-2 w-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: 0,
                        }}
                      />
                      <motion.div
                        className="h-2 w-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: 0.2,
                        }}
                      />
                      <motion.div
                        className="h-2 w-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: 0.4,
                        }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">
                      bot is thinking
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {messages.length > 0 && !selectedTile && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="pt-2 space-y-4"
              >
                <p className="text-xs text-gray-500 mb-3 text-center">
                  Select or type and send something
                </p>
                <div
                  className={cn("grid grid-cols-2 gap-3", {
                    "grid-cols-4": expandChatWindow,
                  })}
                >
                  {tiles.map((tile) => {
                    const IconComponent = tile.icon;
                    const rgb = tile.color.match(/\d+/g);
                    return (
                      <motion.button
                        key={tile.id}
                        onClick={() => handleTileClick(tile.id)}
                        className={cn(
                          "relative overflow-hidden rounded-xl p-3 text-left transition-all hover:shadow-lg border-2 cursor-pointer",
                          // tile.borderColor,
                          tile.textColor,
                          "group"
                        )}
                        style={{
                          backgroundColor: `rgba(${rgb?.[0]}, ${rgb?.[1]}, ${rgb?.[2]}, 0.07)`,
                          borderColor: `rgba(${rgb?.[0]}, ${rgb?.[1]}, ${rgb?.[2]}, 0.5)`,
                        }}
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="relative z-10">
                          <div
                            className="h-9 w-9 rounded-lg flex items-center justify-center backdrop-blur-sm mb-3 group-hover:opacity-80 transition-opacity border"
                            style={{
                              backgroundColor: `${tile.color}`,
                              borderColor: tile.color,
                            }}
                          >
                            <IconComponent className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="font-semibold text-sm mb-1 text-black">
                            {tile.title}
                          </h4>
                          <p className="text-xs text-black opacity-70">
                            {tile.description}
                          </p>
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              className="flex-1 h-10"
            />
            <Button
              onClick={handleSendMessage}
              size="icon"
              className="bg-blue-600 hover:bg-blue-700 h-10 w-10 shrink-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
