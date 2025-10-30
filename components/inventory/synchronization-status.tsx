"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    RefreshCw,
    Clock,
    Calendar,
    Database,
    X,
    Send,
    Mail,
} from "lucide-react";

interface SynchronizationStatusProps {
    onViewSyncHistory: () => void;
}

export default function SynchronizationStatus({
    onViewSyncHistory,
}: SynchronizationStatusProps) {
    const [syncInProgress, setSyncInProgress] = useState(false);
    const [syncProgress, setSyncProgress] = useState(0);
    const [lastSyncTime, setLastSyncTime] = useState(
        "March 24, 2025 - 2:30 PM PST"
    );
    const [nextSyncTime, setNextSyncTime] = useState(
      "March 24, 2025 - 6:30 PM PST"
    );
    const [recordsProcessed, setRecordsProcessed] = useState(247);
    const [timeUntilNextSync, setTimeUntilNextSync] = useState(300);
    const [showSyncRequestModal, setShowSyncRequestModal] = useState(false);
    const [syncRequestEmail, setSyncRequestEmail] = useState("");
    const [syncRequestMessage, setSyncRequestMessage] = useState(
        "Hello,\n\nI am requesting a manual inventory synchronization for our system. Please process this sync request at your earliest convenience.\n\nThank you for your assistance.\n\nBest regards"
    );

    const syncIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const startAutoSync = () => {
            syncIntervalRef.current = setInterval(() => {
                startSync();
            }, 5 * 60 * 1000);
        };

        startAutoSync();

        return () => {
            if (syncIntervalRef.current) clearInterval(syncIntervalRef.current);
            if (progressIntervalRef.current)
                clearInterval(progressIntervalRef.current);
            if (countdownIntervalRef.current)
                clearInterval(countdownIntervalRef.current);
        };
    }, []);

    useEffect(() => {
        countdownIntervalRef.current = setInterval(() => {
            setTimeUntilNextSync((prev) => {
                if (prev <= 1) {
                    return 300;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            if (countdownIntervalRef.current)
                clearInterval(countdownIntervalRef.current);
        };
    }, []);

    const startSync = () => {
        setSyncInProgress(true);
        setSyncProgress(0);

        progressIntervalRef.current = setInterval(() => {
            setSyncProgress((prev) => {
                if (prev >= 100) {
                    if (progressIntervalRef.current)
                        clearInterval(progressIntervalRef.current);
                    completSync();
                    return 100;
                }
                return prev + 5;
            });
        }, 1000);
    };

    const completSync = () => {
        setSyncInProgress(false);
        setSyncProgress(0);
        setLastSyncTime(
            new Date().toLocaleString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                timeZoneName: "short",
            })
        );

        const nextSync = new Date(Date.now() + 5 * 60 * 1000);
        setNextSyncTime(
            nextSync.toLocaleString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                timeZoneName: "short",
            })
        );

        setRecordsProcessed(
            (prev) => prev + Math.floor(Math.random() * 20) + 5
        );
        setTimeUntilNextSync(300);
    };

    const handleRequestSync = () => {
        setShowSyncRequestModal(true);
    };

    const handleSendSyncRequest = () => {
        console.log("Sending sync request to:", syncRequestEmail);
        console.log("Message:", syncRequestMessage);

        setShowSyncRequestModal(false);
        setSyncRequestEmail("");
        setSyncRequestMessage(
            "Hello,\n\nI am requesting a manual inventory synchronization for our system. Please process this sync request at your earliest convenience.\n\nThank you for your assistance.\n\nBest regards"
        );

        alert("Sync request sent successfully!");
    };

    return (
        <Card className="border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    <Database className="h-5 w-5 text-blue-600" />
                    Synchronization Status
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Status Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card className="border-slate-200">
                        <CardContent className="p-4">
                            <div className="space-y-2">
                                <div className="text-sm text-slate-600 font-medium">
                                    Last successful update
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-slate-500" />
                                    <div className="text-sm font-semibold text-slate-800">
                                        {lastSyncTime}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200">
                        <CardContent className="p-4">
                            <div className="space-y-2">
                                <div className="text-sm text-slate-600 font-medium">
                                    Next Expected Update
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-slate-500" />
                                    <div className="text-sm font-semibold text-slate-800">
                                        {nextSyncTime}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200">
                        <CardContent className="p-4">
                            <div className="space-y-2">
                                <div className="text-sm text-slate-600 font-medium">
                                    Records Processed
                                </div>
                                <div className="flex items-center gap-2">
                                    <Database className="h-4 w-4 text-slate-500" />
                                    <div className="text-sm font-semibold text-slate-800">
                                        {recordsProcessed} vehicles synchronized
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4 pt-2">
                    <Button
                        onClick={handleRequestSync}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        <Mail className="h-4 w-4 mr-2" />
                        Request Homenet Sync
                    </Button>
                    <Button
                        variant="outline"
                        className="border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent"
                        onClick={onViewSyncHistory}
                    >
                        View Sync History
                    </Button>
                </div>

                {/* Sync request email modal */}
                {showSyncRequestModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-slate-800">
                                        Request Inventory Sync
                                    </h3>
                                    <button
                                        onClick={() =>
                                            setShowSyncRequestModal(false)
                                        }
                                        className="text-slate-400 hover:text-slate-600"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Send to Email
                                        </label>
                                        <input
                                            type="email"
                                            value={syncRequestEmail}
                                            onChange={(e) =>
                                                setSyncRequestEmail(
                                                    e.target.value
                                                )
                                            }
                                            placeholder="inventory@homenet.com"
                                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            value="Manual Inventory Sync Request"
                                            readOnly
                                            className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-600"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Message
                                        </label>
                                        <textarea
                                            value={syncRequestMessage}
                                            onChange={(e) =>
                                                setSyncRequestMessage(
                                                    e.target.value
                                                )
                                            }
                                            rows={6}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 mt-6">
                                    <Button
                                        onClick={handleSendSyncRequest}
                                        disabled={!syncRequestEmail.trim()}
                                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <Send className="h-4 w-4 mr-2" />
                                        Send Request
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() =>
                                            setShowSyncRequestModal(false)
                                        }
                                        className="px-4 border-slate-300 text-slate-700 hover:bg-slate-50"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
