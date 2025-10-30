"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Clock,
    Settings,
    Phone,
    FileText,
    Brain,
    Code,
    Database,
    Shield,
    Plus,
    Trash2,
    Save,
    RotateCcw,
    Mic,
    Zap,
    Users,
    Copy,
    MicOff,
    Edit,
} from "lucide-react";

import { DialogFooter } from "@/components/ui/dialog";
import { StoreSetting } from "./store-setting";
import { CallSetting } from "./call-setting";
import { APIConfig } from "./api-config";
import { RAGConfig } from "./rag-config";
import { SystemPrompt } from "./system-prompt";
import { cn } from "@/lib/utils";
import { useAppConfig } from "@/context/app-config-context";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
]; //

const initialStoreHours = days.reduce((acc, day) => {
  acc[day] = { from: "09:00", to: "18:00" };
  return acc;
}, {} as Record<string, { from: string; to: string }>);

const initialHolidays = [
  { date: new Date("2025-01-01"), name: "New Year's Day" },
  { date: new Date("2025-07-04"), name: "Independence Day" },
  { date: new Date("2025-12-25"), name: "Christmas Day" },
];

const initialTransferIntents = [
  "Specific Salesperson name",
  "Any Sales Team member",
  "Someone at the Store",
  "Store Manager",
];

const initialRedirections = [
  { label: "Lease, Finance", phone: "(555) 123 456" },
  { label: "Parts", phone: "(555) 123 567" },
];

const intelligenceSources = [
  {
    id: "gpt-realtime",
    name: "GPT Realtime",
    provider: "OpenAI",
    description:
      "Advanced real-time conversational AI with natural voice capabilities",
    voiceEnabled: true,
    realtime: true,
    current: true,
    features: [
      "Natural conversation",
      "Context awareness",
      "Multi-turn dialogue",
    ],
  },
  {
    id: "gemini-live",
    name: "Gemini 2.5 Live",
    provider: "Google",
    description:
      "Google's latest multimodal AI with live interaction capabilities",
    voiceEnabled: true,
    realtime: true,
    current: false,
    features: ["Multimodal input", "Live streaming", "Advanced reasoning"],
  },
  {
    id: "claude-voice",
    name: "Claude Voice",
    provider: "Anthropic",
    description: "Anthropic's conversational AI with voice synthesis",
    voiceEnabled: true,
    realtime: false,
    current: false,
    features: ["Thoughtful responses", "Safety focused", "Long context"],
  },
  ,
];

export default function ConfigurationPanel() {
  const { chatExpand } = useAppConfig();
  const [activeTab, setActiveTab] = useState("hours");
  const [storeHours, setStoreHours] = useState(initialStoreHours);
  const [holidays, setHolidays] = useState(initialHolidays);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [holidayName, setHolidayName] = useState("");
  const [isHolidayModalOpen, setIsHolidayModalOpen] = useState(false);
  const [transferIntents, setTransferIntents] = useState(
    initialTransferIntents
  );
  const [redirections, setRedirections] = useState(initialRedirections);

  const [prompts, setPrompts] = useState([
    {
      id: 1,
      name: "System Prompt",
      content: `STRICT RULES — MUST  FOLLOW
1. **NEVER repeat the vehicle model name once context is set.**  
   Use context‑aware phrases like “It offers  …”, “This vehicle has  …”, “You’ll get  …”.  
   **Notice:** after the first mention, the model name is never repeated—natural references like “it” or “you’ll get” are used.  
2. For follow‑up questions, assume the same model unless the customer clearly changes topics.  
3. Keep answers short—one or two sentences.  
4. Track context carefully and **never over‑explain**.  
5. Handle objections gracefully.  
6. Maintain a warm, confident tone—avoid robotic wording.`,
    },
    {
      id: 2,
      name: "Store Hours",
      content:
        "Our store is open Monday through Friday from 9 AM to 6 PM, and weekends from 10 AM to 4 PM.",
    },
  ]);
  const [selectedPrompt, setSelectedPrompt] = useState(prompts[0]);
  const [promptContent, setPromptContent] = useState(prompts[0].content);
  const [testResult, setTestResult] = useState("");
  const [isTestingPrompt, setIsTestingPrompt] = useState(false);

  const [isRedirectionModalOpen, setIsRedirectionModalOpen] = useState(false);
  const [isTransferIntentModalOpen, setIsTransferIntentModalOpen] =
    useState(false);
  const [newRedirection, setNewRedirection] = useState({
    label: "",
    phone: "",
  });
  const [newTransferIntent, setNewTransferIntent] = useState("");

  const [selectedIntelligenceSource, setSelectedIntelligenceSource] =
    useState("gpt-realtime");
  const [temperature, setTemperature] = useState([0.7]);
  const [maxTokens, setMaxTokens] = useState([1000]);

  const [apiConfigs, setApiConfigs] = useState([
    {
      id: 1,
      name: "Test Drive Scheduling",
      description: "API to schedule test drives",
      url: "https://api.sonic.org/mulesoft",
      method: "GET",
      headers: { "Content-Type": "application/json" },
      urlParams: { q: "city", appid: "api_key" },
      payload: {},
      status: "active",
      lastTested: "2 hours ago",
    },
    {
      id: 2,
      name: "Customer Lookups",
      description: "Retrieve customer information",
      url: "https://api.sonic.org/customers",
      method: "POST",
      headers: {
        Authorization: "Bearer token",
        "Content-Type": "application/json",
      },
      urlParams: {},
      payload: { customer_id: "string" },
      status: "inactive",
      lastTested: "1 day ago",
    },
  ]);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [isApiTestModalOpen, setIsApiTestModalOpen] = useState(false);
  const [selectedApiForTest, setSelectedApiForTest] = useState(null);
  const [apiTestPayload, setApiTestPayload] = useState("");
  const [apiTestResult, setApiTestResult] = useState("");
  const [isTestingApi, setIsTestingApi] = useState(false);
  const [newApiConfig, setNewApiConfig] = useState({
    name: "",
    description: "",
    url: "",
    method: "GET",
    headers: "{}",
    urlParams: "{}",
    payload: "{}",
  });

  const [guardrails, setGuardrails] = useState([
    {
      id: 1,
      name: "No price negotiation",
      keywords: [
        "Best price",
        "Offers",
        "Best deal",
        "Better offer",
        "comparable offer",
      ],
      enabled: true,
      description: "No price negotiation to be undertaken by the AI Assistant",
    },
    {
      id: 2,
      name: "Competitor Mentions",
      keywords: ["competitor", "rival company", "alternative"],
      enabled: true,
      description: "Avoids discussing competitor products",
    },
    {
      id: 3,
      name: "Financial & Pricing Info",
      keywords: ["price", "cost", "discount", "offer"],
      enabled: true,
      description: "Prevents sharing pricing or financial details",
    },
  ]);

  const [newGuardrail, setNewGuardrail] = useState({
    name: "",
    keywords: "",
    description: "",
  });

  const handleAddGuardrail = () => {
    if (newGuardrail.name && newGuardrail.keywords) {
      const keywordArray = newGuardrail.keywords
        .split(",")
        .map((k) => k.trim())
        .filter((k) => k);
      setGuardrails([
        ...guardrails,
        {
          id: Date.now(),
          name: newGuardrail.name,
          keywords: keywordArray,
          enabled: true,
          description: newGuardrail.description,
        },
      ]);
      setNewGuardrail({ name: "", keywords: "", description: "" });
    }
  };

  const [statusMappings, setStatusMappings] = useState([
    {
      id: 1,
      statusCode: "LIVE",
      policy:
        "Inform the customer that the item is available and ready for purchase.",
      badgeColor: "bg-green-50 text-green-700 border-green-200",
    },
    {
      id: 2,
      statusCode: "SOLD",
      policy:
        "Apologize and inform the customer that the item is no longer available.",
      badgeColor: "bg-red-50 text-red-700 border-red-200",
    },
    {
      id: 3,
      statusCode: "PENDING",
      policy:
        "Inform the customer that the item is currently pending and provide an estimated availability date.",
      badgeColor: "bg-yellow-50 text-yellow-700 border-yellow-200",
    },
  ]);
  const [isStatusMappingModalOpen, setIsStatusMappingModalOpen] =
    useState(false);
  const [newStatusMapping, setNewStatusMapping] = useState({
    statusCode: "",
    policy: "",
    badgeColor: "bg-gray-50 text-gray-700 border-gray-200",
  });
  const [editingMapping, setEditingMapping] = useState(null);

  const handleToggleGuardrail = (id) => {
    setGuardrails(
      guardrails.map((g) => (g.id === id ? { ...g, enabled: !g.enabled } : g))
    );
  };

  const handleDeleteGuardrail = (id) => {
    setGuardrails(guardrails.filter((g) => g.id !== id));
  };

  const updateStoreHours = (
    day: string,
    field: "from" | "to",
    value: string
  ) => {
    setStoreHours((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  const handleAddRedirection = () => {
    if (newRedirection.label && newRedirection.phone) {
      setRedirections((prev) => [...prev, newRedirection]);
      setNewRedirection({ label: "", phone: "" });
      setIsRedirectionModalOpen(false);
    }
  };

  const handleAddTransferIntent = () => {
    if (newTransferIntent.trim()) {
      setTransferIntents((prev) => [...prev, newTransferIntent.trim()]);
      setNewTransferIntent("");
      setIsTransferIntentModalOpen(false);
    }
  };

  const copyHoursToAll = (sourceDay: string) => {
    const sourceHours = storeHours[sourceDay];
    const updatedHours = days.reduce((acc, day) => {
      acc[day] = { ...sourceHours };
      return acc;
    }, {} as Record<string, { from: string; to: string }>);
    setStoreHours(updatedHours);
  };

  const handleAddHoliday = () => {
    if (selectedDate && holidayName.trim()) {
      const newHoliday = {
        date: selectedDate,
        name: holidayName.trim(),
      };
      setHolidays((prev) =>
        [...prev, newHoliday].sort(
          (a, b) => a.date.getTime() - b.date.getTime()
        )
      );
      setSelectedDate(undefined);
      setHolidayName("");
      setIsHolidayModalOpen(false);
    }
  };

  const handleRemoveHoliday = (index: number) => {
    setHolidays((prev) => prev.filter((_, i) => i !== index));
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handlePromptSelect = (prompt: (typeof prompts)[0]) => {
    setSelectedPrompt(prompt);
    setPromptContent(prompt.content);
  };

  const handleSavePrompt = () => {
    setPrompts((prev) =>
      prev.map((p) =>
        p.id === selectedPrompt.id ? { ...p, content: promptContent } : p
      )
    );
  };

  const handleTestPrompt = async () => {
    setIsTestingPrompt(true);
    // Simulate API call
    setTimeout(() => {
      setTestResult(
        "Test completed successfully! The prompt generated a natural response with appropriate tone and context."
      );
      setIsTestingPrompt(false);
    }, 2000);
  };

  const handleAddApiConfig = () => {
    if (newApiConfig.name && newApiConfig.url) {
      const newConfig = {
        id: Date.now(),
        ...newApiConfig,
        headers: JSON.parse(newApiConfig.headers || "{}"),
        urlParams: JSON.parse(newApiConfig.urlParams || "{}"),
        payload: JSON.parse(newApiConfig.payload || "{}"),
        status: "inactive",
        lastTested: "Never",
      };
      setApiConfigs((prev) => [...prev, newConfig]);
      setNewApiConfig({
        name: "",
        description: "",
        url: "",
        method: "GET",
        headers: "{}",
        urlParams: "{}",
        payload: "{}",
      });
      setIsApiModalOpen(false);
    }
  };

  const handleTestApi = async () => {
    setIsTestingApi(true);
    // Simulate API test
    setTimeout(() => {
      setApiTestResult(
        JSON.stringify(
          {
            status: "success",
            statusCode: 200,
            response: {
              message: "API test completed successfully",
              data: { result: "Sample response data" },
              timestamp: new Date().toISOString(),
            },
          },
          null,
          2
        )
      );
      setIsTestingApi(false);
    }, 2000);
  };

  const openApiTest = (api) => {
    setSelectedApiForTest(api);
    setApiTestPayload(JSON.stringify(api.payload, null, 2));
    setApiTestResult("");
    setIsApiTestModalOpen(true);
  };

  const handleAddNewMapping = () => {
    setEditingMapping(null);
    setNewStatusMapping({
      statusCode: "",
      policy: "",
      badgeColor: "bg-gray-50 text-gray-700 border-gray-200",
    });
    setIsStatusMappingModalOpen(true);
  };

  const handleEditMapping = (mapping) => {
    setEditingMapping(mapping);
    setNewStatusMapping({ ...mapping });
    setIsStatusMappingModalOpen(true);
  };

  const handleSaveStatusMapping = () => {
    if (editingMapping) {
      // Update existing mapping
      setStatusMappings(
        statusMappings.map((mapping) =>
          mapping.id === editingMapping.id
            ? { ...newStatusMapping, id: editingMapping.id }
            : mapping
        )
      );
    } else {
      // Add new mapping
      setStatusMappings([
        ...statusMappings,
        { ...newStatusMapping, id: Date.now() },
      ]);
    }
    setIsStatusMappingModalOpen(false);
    setEditingMapping(null);
    setNewStatusMapping({
      statusCode: "",
      policy: "",
      badgeColor: "bg-gray-50 text-gray-700 border-gray-200",
    });
  };

  const [voiceTone, setVoiceTone] = useState("professional");

  return (
    <div
      className={cn("max-w-7xl w-full mx-auto", {
        // "w-[calc(100%-300px)] ml-0 mr-auto": chatExpand,
      })}
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Configuration Settings
          </h2>
          <p className="text-slate-600 mt-1">
            Manage your store settings, voice preferences, and call routing
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
          <Button
            size="sm"
            className="gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className={cn("space-y-6 w-full")}
      >
        <div className={cn("w-full overflow-x-auto")}>
          <TabsList className="inline-flex h-12 items-center justify-start rounded-lg bg-slate-100 p-1 min-w-max">
            <TabsTrigger
              value="hours"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm whitespace-nowrap"
            >
              <Clock className="h-4 w-4" />
              Store Settings
            </TabsTrigger>
            <TabsTrigger
              value="voice"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm whitespace-nowrap"
            >
              <Settings className="h-4 w-4" />
              Voice Settings
            </TabsTrigger>
            <TabsTrigger
              value="routing"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm whitespace-nowrap"
            >
              <Phone className="h-4 w-4" />
              Call Settings
            </TabsTrigger>
            <TabsTrigger
              value="prompts"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm whitespace-nowrap"
            >
              <FileText className="h-4 w-4" />
              Prompt Studio
            </TabsTrigger>
            <TabsTrigger
              value="intelligence"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm whitespace-nowrap"
            >
              <Brain className="h-4 w-4" />
              Intelligence
            </TabsTrigger>
            <TabsTrigger
              value="apis"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm whitespace-nowrap"
            >
              <Code className="h-4 w-4" />
              API Config
            </TabsTrigger>
            <TabsTrigger
              value="rag"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm whitespace-nowrap"
            >
              <Database className="h-4 w-4" />
              Knowledge Base Config
            </TabsTrigger>
            <TabsTrigger
              value="guardrails"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all data-[state=active]:bg-white data-[state=active]:shadow-sm whitespace-nowrap"
            >
              <Shield className="h-4 w-4" />
              Guardrails
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="hours" className="space-y-6">
          <StoreSetting />
        </TabsContent>

        <TabsContent value="voice" className="space-y-6">
          <CallSetting />
        </TabsContent>

        <TabsContent value="routing" className="space-y-6">
          <div className="grid gap-6">
            {/* Live Transfer Intents Section */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-indigo-50/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Users className="h-5 w-5 text-indigo-600" />
                  </div>
                  Live Transfer Intents
                  <Badge variant="secondary" className="ml-auto">
                    {transferIntents.length} intents
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Configure phrases that will trigger a transfer to a live agent
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {transferIntents.map((intent, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border border-indigo-100 hover:from-indigo-100 hover:to-blue-100 transition-colors group"
                    >
                      <span className="text-sm font-medium text-slate-700">
                        {intent}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        Remove
                      </Button>
                    </div>
                  ))}

                  <Dialog
                    open={isTransferIntentModalOpen}
                    onOpenChange={setIsTransferIntentModalOpen}
                  >
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="mt-2 border-dashed border-indigo-300 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-400 transition-colors bg-transparent"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Intent
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Add Live Transfer Intent</DialogTitle>
                        <DialogDescription>
                          Add a new intent that will trigger a live agent
                          transfer.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="intent" className="text-right">
                            Intent
                          </Label>
                          <Input
                            id="intent"
                            value={newTransferIntent}
                            onChange={(e) =>
                              setNewTransferIntent(e.target.value)
                            }
                            placeholder="e.g., Speak to sales manager"
                            className="col-span-3"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsTransferIntentModalOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" onClick={handleAddTransferIntent}>
                          Add Intent
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            {/* Call Redirections Section */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-teal-50/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <Phone className="h-5 w-5 text-teal-600" />
                  </div>
                  Call Redirections
                  <Badge variant="secondary" className="ml-auto">
                    {redirections.length} redirections
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Set up phone numbers for different departments or services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {redirections.map((redirect, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg border border-teal-100 hover:from-teal-100 hover:to-cyan-100 transition-colors group"
                    >
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="font-semibold text-slate-900">
                            {redirect.label}
                          </div>
                          <div className="text-sm text-teal-600 font-mono">
                            {redirect.phone}
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        Remove
                      </Button>
                    </div>
                  ))}

                  <Dialog
                    open={isRedirectionModalOpen}
                    onOpenChange={setIsRedirectionModalOpen}
                  >
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="mt-2 border-dashed border-teal-300 text-teal-600 hover:bg-teal-50 hover:border-teal-400 transition-colors bg-transparent"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Redirection
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Add Redirection</DialogTitle>
                        <DialogDescription>
                          Add a new redirection with a name and phone number for
                          call routing.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="name" className="text-right">
                            Name
                          </Label>
                          <Input
                            id="name"
                            value={newRedirection.label}
                            onChange={(e) =>
                              setNewRedirection((prev) => ({
                                ...prev,
                                label: e.target.value,
                              }))
                            }
                            placeholder="e.g., Service Department"
                            className="col-span-3"
                          />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label htmlFor="phone" className="text-right">
                            Phone
                          </Label>
                          <Input
                            id="phone"
                            value={newRedirection.phone}
                            onChange={(e) =>
                              setNewRedirection((prev) => ({
                                ...prev,
                                phone: e.target.value,
                              }))
                            }
                            placeholder="(555) 123-4567"
                            className="col-span-3"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsRedirectionModalOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" onClick={handleAddRedirection}>
                          Add Redirection
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-purple-50/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Settings className="h-5 w-5 text-purple-600" />
                  </div>
                  Inventory Status Code
                  <Badge variant="secondary" className="ml-auto">
                    {statusMappings.length} mappings
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Configure AI agent responses based on inventory status codes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Status Mapping Table */}
                <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-slate-50 to-purple-50/50 border-b border-slate-200">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                            Inventory Status Code
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                            AI Agent Policy
                          </th>
                          <th className="px-6 py-4 text-center text-sm font-bold text-slate-800">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {statusMappings.map((mapping, index) => (
                          <tr
                            key={mapping.id}
                            className={`border-b border-slate-100 hover:bg-slate-50/50 transition-colors ${
                              index % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                            }`}
                          >
                            <td className="px-6 py-4">
                              <Badge
                                variant="secondary"
                                className={`${mapping.badgeColor} font-medium`}
                              >
                                {mapping.statusCode}
                              </Badge>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm text-slate-700 leading-relaxed max-w-2xl">
                                "{mapping.policy}"
                              </p>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-slate-300 text-slate-700 hover:bg-slate-50 px-4 py-2 bg-transparent"
                                onClick={() => handleEditMapping(mapping)}
                              >
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Add New Status Mapping Button */}
                <div className="flex justify-end pt-4">
                  <Button
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                    onClick={handleAddNewMapping}
                  >
                    Add New Status Mapping
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Status Mapping Modal */}
          <Dialog
            open={isStatusMappingModalOpen}
            onOpenChange={setIsStatusMappingModalOpen}
          >
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>
                  {editingMapping
                    ? "Edit Status Mapping"
                    : "Add New Status Mapping"}
                </DialogTitle>
                <DialogDescription>
                  Configure how the AI agent responds to different inventory
                  status codes.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="statusCode" className="text-right">
                    Status Code
                  </Label>
                  <Input
                    id="statusCode"
                    value={newStatusMapping.statusCode}
                    onChange={(e) =>
                      setNewStatusMapping((prev) => ({
                        ...prev,
                        statusCode: e.target.value,
                      }))
                    }
                    placeholder="e.g., LIVE, SOLD, PENDING"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label htmlFor="policy" className="text-right pt-2">
                    AI Agent Policy
                  </Label>
                  <Textarea
                    id="policy"
                    value={newStatusMapping.policy}
                    onChange={(e) =>
                      setNewStatusMapping((prev) => ({
                        ...prev,
                        policy: e.target.value,
                      }))
                    }
                    placeholder="Enter the response policy for this status code..."
                    className="col-span-3 min-h-[100px]"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsStatusMappingModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" onClick={handleSaveStatusMapping}>
                  {editingMapping ? "Update Mapping" : "Add Mapping"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="prompts" className="space-y-6">
          <div className="grid lg:grid-cols-1 gap-6">
            {/* Prompt List - Now on the left */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-purple-50/30 hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <FileText className="h-5 w-5 text-purple-600" />
                  </div>
                  Saved Prompts
                  <Badge variant="secondary" className="ml-auto">
                    {prompts.length}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Select a prompt to edit or create a new one
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {prompts.map((prompt) => (
                    <div
                      key={prompt.id}
                      onClick={() => handlePromptSelect(prompt)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all hover:shadow-sm ${
                        selectedPrompt.id === prompt.id
                          ? "bg-purple-50 border-purple-200 shadow-sm"
                          : "bg-white border-slate-200 hover:border-purple-200"
                      }`}
                    >
                      <div className="font-medium text-slate-900 text-sm">
                        {prompt.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 truncate font-mono">
                        {prompt.content.substring(0, 50)}
                        ...
                      </div>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    className="w-full mt-3 border-dashed border-purple-300 text-purple-600 hover:bg-purple-50 hover:border-purple-400 transition-colors bg-transparent"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    New Prompt
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Prompt Editor - Now spans 2 columns on the right */}
            <Card className="lg:col-span-2 border-0 shadow-lg bg-gradient-to-br from-white to-slate-50/50 p-0 pb-4">
              <CardHeader className="border-b-[1px] p-4">
                <CardTitle className="flex items-center gap-3 text-xl justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <FileText className="h-5 w-5 text-blue-600" />
                    </div>
                    Editing: {selectedPrompt.name}
                  </div>
                  <Button
                    className="bg-blue-600 hover:bg-blue-700"
                    size="sm"
                    onClick={handleSavePrompt}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </CardTitle>
                <CardDescription>
                  Create and refine prompts for your AI assistant. Use a
                  conversational tone and be specific about the desired
                  response.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <SystemPrompt />

                {testResult && (
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-semibold text-green-800">
                        Test Result
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-auto p-1 h-auto"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-sm text-green-700 font-mono leading-relaxed">
                      {testResult}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-xs font-semibold text-blue-800 mb-1">
                      💡 Tip
                    </div>
                    <div className="text-xs text-blue-700">
                      Use specific examples and context to get better responses
                      from your AI assistant.
                    </div>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                    <div className="text-xs font-semibold text-amber-800 mb-1">
                      ⚡ Best Practice
                    </div>
                    <div className="text-xs text-amber-700">
                      Test your prompts regularly to ensure they produce
                      consistent, helpful responses.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="intelligence" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Model Selection Cards */}
            <div
              className={cn("lg:col-span-2 space-y-4", {
                "lg:col-span-1": chatExpand,
              })}
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Available Intelligence Sources
                </h3>
                <p className="text-sm text-slate-600">
                  Select an AI model to power your assistant's conversations
                </p>
              </div>

              <div
                className={cn(
                  "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                  {
                    "lg:grid-cols-1": chatExpand,
                  }
                )}
              >
                {intelligenceSources.map((source) => (
                  <Card
                    key={source.id}
                    className={`cursor-pointer transition-all hover:shadow-md border border-slate-200 shadow-sm bg-white hover:border-slate-300 duration-200 h-fit ${
                      selectedIntelligenceSource === source.id
                        ? "ring-2 ring-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50"
                        : source.current
                        ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-200"
                        : ""
                    }`}
                    onClick={() => setSelectedIntelligenceSource(source.id)}
                  >
                    <CardContent className="px-4 py-2">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <div
                            className={`p-2.5 rounded-lg border flex-shrink-0 ${
                              source.provider === "OpenAI"
                                ? "bg-green-100 border-green-200"
                                : source.provider === "Google"
                                ? "bg-blue-100 border-blue-200"
                                : source.provider === "Anthropic"
                                ? "bg-orange-100 border-orange-200"
                                : "bg-slate-100 border-slate-200"
                            }`}
                          >
                            <Brain
                              className={`h-5 w-5 ${
                                source.provider === "OpenAI"
                                  ? "text-green-700"
                                  : source.provider === "Google"
                                  ? "text-blue-700"
                                  : source.provider === "Anthropic"
                                  ? "text-orange-700"
                                  : "text-slate-700"
                              }`}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-900 text-base truncate">
                              {source.name}
                            </h4>
                            <p className="text-slate-600 text-xs mt-1">
                              {source.provider}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-1 flex-wrap">
                          {source.current && (
                            <Badge className="bg-green-50 text-green-700 border-green-200 hover:bg-green-50 text-xs flex-shrink-0">
                              Current
                            </Badge>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 mb-3 line-clamp-2">
                        {source.description}
                      </p>

                      <div className="flex items-center gap-2 mb-3">
                        {source.realtime && (
                          <Badge variant="secondary" className="gap-1 text-xs">
                            <Zap className="h-3 w-3" />
                            Realtime
                          </Badge>
                        )}
                        {source.voiceEnabled ? (
                          <Badge variant="secondary" className="gap-1 text-xs">
                            <Mic className="h-3 w-3" />
                            Voice
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="gap-1 text-xs">
                            <MicOff className="h-3 w-3" />
                            Text Only
                          </Badge>
                        )}
                      </div>

                      <div className="space-y-2 pt-3 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex flex-wrap gap-1">
                            {source.features
                              .slice(0, 2)
                              .map((feature, index) => (
                                <span
                                  key={index}
                                  className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
                                >
                                  {feature}
                                </span>
                              ))}
                            {source.features.length > 2 && (
                              <span className="text-xs text-slate-500">
                                +{source.features.length - 2} more
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Model Configuration Panel */}
            <div
              className={cn("lg:col-span-1", {
                "lg:col-span-2": chatExpand,
              })}
            >
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle className="text-lg">Model Configuration</CardTitle>
                  <p className="text-sm text-slate-600">
                    Adjust parameters for the selected model
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Selected Model Info */}
                  {selectedIntelligenceSource && (
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Brain className="h-4 w-4 text-slate-600" />
                        <span className="font-medium text-sm">
                          {
                            intelligenceSources.find(
                              (s) => s.id === selectedIntelligenceSource
                            )?.name
                          }
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {
                          intelligenceSources.find(
                            (s) => s.id === selectedIntelligenceSource
                          )?.provider
                        }
                      </p>
                    </div>
                  )}

                  {/* Temperature Control */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label
                        htmlFor="temperature"
                        className="text-sm font-medium"
                      >
                        Temperature
                      </Label>
                      <span className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded">
                        {temperature[0]}
                      </span>
                    </div>
                    <Slider
                      id="temperature"
                      min={0}
                      max={2}
                      step={0.1}
                      value={temperature}
                      onValueChange={setTemperature}
                      className="w-full"
                    />
                    <p className="text-xs text-slate-500">
                      Controls randomness. Lower values make responses more
                      focused and deterministic.
                    </p>
                  </div>

                  {/* Max Tokens Control */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label
                        htmlFor="maxTokens"
                        className="text-sm font-medium"
                      >
                        Response Length (tokens)
                      </Label>
                      <span className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded">
                        {maxTokens[0]}
                      </span>
                    </div>
                    <Slider
                      id="maxTokens"
                      min={100}
                      max={4000}
                      step={100}
                      value={maxTokens}
                      onValueChange={setMaxTokens}
                      className="w-full"
                    />
                    <p className="text-xs text-slate-500">
                      Maximum number of tokens in the response. Higher values
                      allow longer responses.
                    </p>
                  </div>

                  {/* Save Button */}
                  <Button className="w-full" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Apply Configuration
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="apis" className="space-y-6">
          <APIConfig />
        </TabsContent>

        <TabsContent value="rag" className="space-y-6">
          <RAGConfig />
        </TabsContent>

        <TabsContent value="guardrails" className="space-y-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-slate-50/50">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Shield className="h-5 w-5 text-red-600" />
                </div>
                Content Guardrails
              </CardTitle>
              <CardDescription>
                Set up "Do not Discuss" guardrails based on keywords and phrases
                to control conversation boundaries.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Create New Guardrail Form */}
              <div className="bg-slate-50 rounded-lg p-4 space-y-4">
                <h3 className="font-semibold text-lg">Create New Guardrail</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guardrail-name">Guardrail Name</Label>
                    <Input
                      id="guardrail-name"
                      placeholder="e.g., Political Content"
                      value={newGuardrail.name}
                      onChange={(e) =>
                        setNewGuardrail({
                          ...newGuardrail,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guardrail-keywords">
                      Keywords (comma-separated)
                    </Label>
                    <Input
                      id="guardrail-keywords"
                      placeholder="e.g., politics, election, government"
                      value={newGuardrail.keywords}
                      onChange={(e) =>
                        setNewGuardrail({
                          ...newGuardrail,
                          keywords: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guardrail-description">
                    Description (optional)
                  </Label>
                  <Input
                    id="guardrail-description"
                    placeholder="Brief description of what this guardrail prevents"
                    value={newGuardrail.description}
                    onChange={(e) =>
                      setNewGuardrail({
                        ...newGuardrail,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
                <Button
                  onClick={handleAddGuardrail}
                  className="w-full md:w-auto"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Guardrail
                </Button>
              </div>

              {/* Guardrails List */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Active Guardrails</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {guardrails.map((guardrail) => (
                    <Card
                      key={guardrail.id}
                      className={`transition-all duration-200 hover:shadow-md ${
                        guardrail.enabled
                          ? "border-green-200 bg-green-50/30"
                          : "border-gray-200 bg-gray-50/30"
                      }`}
                    >
                      <CardContent className="px-4 py-3 space-y-3">
                        {/* Header with name and toggle */}
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-base text-gray-900 truncate flex-1">
                            {guardrail.name}
                          </h4>
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={guardrail.enabled}
                              onCheckedChange={() =>
                                handleToggleGuardrail(guardrail.id)
                              }
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                handleDeleteGuardrail(guardrail.id)
                              }
                              className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Keywords Tags */}
                        <div className="flex flex-wrap gap-1">
                          {guardrail.keywords.map((keyword, index) => (
                            <span
                              key={index}
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                guardrail.enabled
                                  ? "bg-red-100 text-red-800 border border-red-200"
                                  : "bg-gray-100 text-gray-600 border border-gray-200"
                              }`}
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>

                        {/* Description */}
                        {guardrail.description && (
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {guardrail.description}
                          </p>
                        )}

                        {/* Status indicator */}
                        <div className="pt-2 border-t border-gray-100">
                          <div className="flex items-center justify-between text-xs">
                            <span
                              className={`font-medium ${
                                guardrail.enabled
                                  ? "text-green-600"
                                  : "text-gray-500"
                              }`}
                            >
                              {guardrail.enabled ? "Active" : "Disabled"}
                            </span>
                            <span className="text-gray-400">
                              {guardrail.keywords.length} keyword
                              {guardrail.keywords.length !== 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {guardrails.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Shield className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No guardrails configured yet.</p>
                    <p className="text-sm">
                      Create your first guardrail above to get started.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
