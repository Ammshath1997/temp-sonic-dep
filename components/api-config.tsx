import React, { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "./ui/card";
import { Code, Copy, Play, Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";
import { Textarea } from "./ui/textarea";

export const APIConfig = () => {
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
    const [newApiConfig, setNewApiConfig] = useState({
        name: "",
        description: "",
        url: "",
        method: "GET",
        headers: "{}",
        urlParams: "{}",
        payload: "{}",
    });
    const [isApiModalOpen, setIsApiModalOpen] = useState(false);
    const [selectedApiForTest, setSelectedApiForTest] = useState(null);
    const [apiTestPayload, setApiTestPayload] = useState("");
    const [apiTestResult, setApiTestResult] = useState("");
    const [isTestingApi, setIsTestingApi] = useState(false);
    const [isApiTestModalOpen, setIsApiTestModalOpen] = useState(false);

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

    const openApiTest = (api: any) => {
        setSelectedApiForTest(api);
        setApiTestPayload(JSON.stringify(api.payload, null, 2));
        setApiTestResult("");
        setIsApiTestModalOpen(true);
    };

    return (
        <div className="grid gap-6">
            {/* API Configurations Section */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-pink-50/30">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <div className="p-2 bg-pink-100 rounded-lg">
                            <Code className="h-5 w-5 text-pink-600" />
                        </div>
                        API Configurations
                        <Badge variant="secondary" className="ml-auto">
                            {apiConfigs.length} APIs
                        </Badge>
                    </CardTitle>
                    <CardDescription>
                        Manage API configurations for your AI assistant
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-3">
                        {apiConfigs.map((api) => (
                            <div
                                key={api.id}
                                className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border border-pink-100 hover:from-pink-100 hover:to-rose-100 transition-colors group"
                            >
                                <div className="flex items-center gap-4">
                                    <div>
                                        <div className="font-semibold text-slate-900">
                                            {api.name}
                                        </div>
                                        <div className="text-sm text-pink-600 font-mono">
                                            {api.url}
                                        </div>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => openApiTest(api)}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                >
                                    Test
                                </Button>
                            </div>
                        ))}

                        <Dialog
                            open={isApiModalOpen}
                            onOpenChange={setIsApiModalOpen}
                        >
                            <DialogTrigger asChild>
                                <Button
                                    variant="outline"
                                    className="mt-2 border-dashed border-pink-300 text-pink-600 hover:bg-pink-50 hover:border-pink-400 transition-colors bg-transparent"
                                >
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add New API
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                    <DialogTitle>
                                        Add API Configuration
                                    </DialogTitle>
                                    <DialogDescription>
                                        Add a new API configuration with details
                                        such as name, description, URL, and
                                        method.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label
                                            htmlFor="name"
                                            className="text-right"
                                        >
                                            Name
                                        </Label>
                                        <Input
                                            id="name"
                                            value={newApiConfig.name}
                                            onChange={(e) =>
                                                setNewApiConfig((prev) => ({
                                                    ...prev,
                                                    name: e.target.value,
                                                }))
                                            }
                                            placeholder="e.g., Weather API"
                                            className="col-span-3"
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label
                                            htmlFor="description"
                                            className="text-right"
                                        >
                                            Description
                                        </Label>
                                        <Input
                                            id="description"
                                            value={newApiConfig.description}
                                            onChange={(e) =>
                                                setNewApiConfig((prev) => ({
                                                    ...prev,
                                                    description: e.target.value,
                                                }))
                                            }
                                            placeholder="e.g., Get current weather information"
                                            className="col-span-3"
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label
                                            htmlFor="url"
                                            className="text-right"
                                        >
                                            URL
                                        </Label>
                                        <Input
                                            id="url"
                                            value={newApiConfig.url}
                                            onChange={(e) =>
                                                setNewApiConfig((prev) => ({
                                                    ...prev,
                                                    url: e.target.value,
                                                }))
                                            }
                                            placeholder="e.g., https://api.openweathermap.org/data/2.5/weather"
                                            className="col-span-3"
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label
                                            htmlFor="method"
                                            className="text-right"
                                        >
                                            Method
                                        </Label>
                                        <Select
                                            value={newApiConfig.method}
                                            onChange={(value: any) =>
                                                setNewApiConfig((prev) => ({
                                                    ...prev,
                                                    method: value,
                                                }))
                                            }
                                        >
                                            <SelectTrigger className="col-span-3 border-slate-200 focus:border-pink-400 focus:ring-pink-400/20">
                                                <SelectValue placeholder="Select method" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="GET">
                                                    GET
                                                </SelectItem>
                                                <SelectItem value="POST">
                                                    POST
                                                </SelectItem>
                                                <SelectItem value="PUT">
                                                    PUT
                                                </SelectItem>
                                                <SelectItem value="DELETE">
                                                    DELETE
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label
                                            htmlFor="headers"
                                            className="text-right"
                                        >
                                            Headers
                                        </Label>
                                        <Textarea
                                            id="headers"
                                            value={newApiConfig.headers}
                                            onChange={(e) =>
                                                setNewApiConfig((prev) => ({
                                                    ...prev,
                                                    headers: e.target.value,
                                                }))
                                            }
                                            placeholder='{"Content-Type": "application/json"}'
                                            className="col-span-3 min-h-[100px] font-mono text-sm border-slate-200 focus:border-pink-400 focus:ring-pink-400/20 resize-none"
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label
                                            htmlFor="urlParams"
                                            className="text-right"
                                        >
                                            URL Params
                                        </Label>
                                        <Textarea
                                            id="urlParams"
                                            value={newApiConfig.urlParams}
                                            onChange={(e) =>
                                                setNewApiConfig((prev) => ({
                                                    ...prev,
                                                    urlParams: e.target.value,
                                                }))
                                            }
                                            placeholder='{"q": "city", "appid": "api_key"}'
                                            className="col-span-3 min-h-[100px] font-mono text-sm border-slate-200 focus:border-pink-400 focus:ring-pink-400/20 resize-none"
                                        />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label
                                            htmlFor="payload"
                                            className="text-right"
                                        >
                                            Payload
                                        </Label>
                                        <Textarea
                                            id="payload"
                                            value={newApiConfig.payload}
                                            onChange={(e) =>
                                                setNewApiConfig((prev) => ({
                                                    ...prev,
                                                    payload: e.target.value,
                                                }))
                                            }
                                            placeholder='{"customer_id": "string"}'
                                            className="col-span-3 min-h-[100px] font-mono text-sm border-slate-200 focus:border-pink-400 focus:ring-pink-400/20 resize-none"
                                        />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setIsApiModalOpen(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        onClick={handleAddApiConfig}
                                    >
                                        Add API
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </CardContent>
            </Card>

            {/* API Test Section */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-cyan-50/30 hidden">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <div className="p-2 bg-cyan-100 rounded-lg">
                            <Play className="h-5 w-5 text-cyan-600" />
                        </div>
                        API Test
                    </CardTitle>
                    <CardDescription>
                        Test your API configurations to ensure they work
                        correctly
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4">
                        {selectedApiForTest && (
                            <div className="p-4 bg-gradient-to-r from-cyan-50 to-sky-50 rounded-lg border border-cyan-100">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-start gap-3 flex-1 min-w-0">
                                        <div className="p-2.5 rounded-lg border flex-shrink-0 bg-cyan-100 border-cyan-200">
                                            <Play className="h-5 w-5 text-cyan-700" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-slate-900 text-base truncate">
                                                {selectedApiForTest.name}
                                            </h4>
                                            <p className="text-slate-600 text-xs mt-1">
                                                {selectedApiForTest.url}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <Label className="text-sm font-semibold text-slate-700 mb-2 block">
                                            Payload
                                        </Label>
                                        <Textarea
                                            value={apiTestPayload}
                                            onChange={(e) =>
                                                setApiTestPayload(
                                                    e.target.value
                                                )
                                            }
                                            placeholder='{"customer_id": "string"}'
                                            className="min-h-[100px] font-mono text-sm border-slate-200 focus:border-cyan-400 focus:ring-cyan-400/20 resize-none"
                                        />
                                    </div>

                                    <div className="flex justify-end">
                                        <Button
                                            size="sm"
                                            onClick={handleTestApi}
                                            disabled={isTestingApi}
                                            className="bg-gradient-to-r from-cyan-600 to-sky-700 hover:from-cyan-700 hover:to-sky-800"
                                        >
                                            <Play className="h-4 w-4 mr-2" />
                                            {isTestingApi
                                                ? "Testing..."
                                                : "Test API"}
                                        </Button>
                                    </div>

                                    {apiTestResult && (
                                        <div className="p-4 bg-gradient-to-r from-cyan-50 to-sky-50 rounded-lg border border-cyan-200">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                                                <span className="text-sm font-semibold text-cyan-800">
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
                                            <pre className="text-sm text-cyan-700 font-mono leading-relaxed whitespace-pre-wrap">
                                                {apiTestResult}
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
