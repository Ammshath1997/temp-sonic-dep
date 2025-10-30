"use client";

import React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { AudioPlayer } from "@/components/audio-player";
import {
    Download,
    Headphones,
    Play,
    Pause,
    Clock,
    User,
    Bot,
} from "lucide-react";

type AudioType = "summary" | "transcript" | null;

interface KeyMoment {
    id: string;
    timestamp: string;
    timeInSeconds: number;
    title: string;
    transcript: string;
    type: "greeting" | "issue" | "resolution" | "closing";
}

interface TranscriptMessage {
    id: string;
    timestamp: string;
    timeInSeconds: number;
    speaker: "agent" | "customer";
    message: string;
    isKeyMoment?: boolean;
    keyMomentType?: KeyMoment["type"];
}

const keyMoments: KeyMoment[] = [
    {
        id: "1",
        timestamp: "0:15",
        timeInSeconds: 15,
        title: "Call Opening & Greeting",
        transcript:
            "Thank you for calling Sonic Motors. This is Sarah, how can I help you today?",
        type: "greeting",
    },
    {
        id: "2",
        timestamp: "1:23",
        timeInSeconds: 83,
        title: "Customer Issue Identified",
        transcript:
            "I'm looking for a 2024 BMW X5 in white color. Do you have any available on your lot?",
        type: "issue",
    },
    {
        id: "3",
        timestamp: "3:45",
        timeInSeconds: 225,
        title: "Vehicle Information Provided",
        transcript:
            "Yes, we have two 2024 BMW X5s in Alpine White. One is the xDrive40i and the other is the M50i. Would you like me to check the pricing and features?",
        type: "resolution",
    },
    {
        id: "4",
        timestamp: "6:12",
        timeInSeconds: 372,
        title: "Appointment Scheduled",
        transcript:
            "Perfect! I've scheduled you for a test drive tomorrow at 2 PM. I'll send you a confirmation text with all the details.",
        type: "closing",
    },
];

const transcriptMessages: TranscriptMessage[] = [
    {
        id: "1",
        timestamp: "0:15",
        timeInSeconds: 15,
        speaker: "agent",
        message:
            "Thank you for calling Sonic Motors. This is Sarah, how can I help you today?",
        isKeyMoment: true,
        keyMomentType: "greeting",
    },
    {
        id: "2",
        timestamp: "0:18",
        timeInSeconds: 18,
        speaker: "customer",
        message: "Hi Sarah, thanks for taking my call.",
    },
    {
        id: "3",
        timestamp: "1:23",
        timeInSeconds: 83,
        speaker: "customer",
        message:
            "I'm looking for a 2024 BMW X5 in white color. Do you have any available on your lot?",
        isKeyMoment: true,
        keyMomentType: "issue",
    },
    {
        id: "4",
        timestamp: "1:28",
        timeInSeconds: 88,
        speaker: "agent",
        message: "Let me check our inventory for you. One moment please.",
    },
    {
        id: "5",
        timestamp: "3:45",
        timeInSeconds: 225,
        speaker: "agent",
        message:
            "Yes, we have two 2024 BMW X5s in Alpine White. One is the xDrive40i and the other is the M50i. Would you like me to check the pricing and features?",
        isKeyMoment: true,
        keyMomentType: "resolution",
    },
    {
        id: "6",
        timestamp: "3:52",
        timeInSeconds: 232,
        speaker: "customer",
        message:
            "Yes, please! I'm particularly interested in the M50i. What's the pricing on that one?",
    },
    {
        id: "7",
        timestamp: "4:15",
        timeInSeconds: 255,
        speaker: "agent",
        message:
            "The M50i is priced at $68,900. It comes with the M Performance package, premium sound system, and panoramic sunroof. Would you like to schedule a test drive?",
    },
    {
        id: "8",
        timestamp: "6:12",
        timeInSeconds: 372,
        speaker: "agent",
        message:
            "Perfect! I've scheduled you for a test drive tomorrow at 2 PM. I'll send you a confirmation text with all the details.",
        isKeyMoment: true,
        keyMomentType: "closing",
    },
];

const WaveformPlayer = ({
    src,
    keyMoments,
    onKeyMomentClick,
    activeKeyMoment,
}: {
    src: string;
    keyMoments: KeyMoment[];
    onKeyMomentClick: (timeInSeconds: number, momentId: string) => void;
    activeKeyMoment: string | null;
}) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration] = useState(400); // 6:40 in seconds

    // Generate waveform bars (simulated data)
    const waveformBars = Array.from({ length: 100 }, (_, i) => ({
        id: i,
        height: Math.random() * 40 + 10, // Random height between 10-50px
    }));

    const handleWaveformClick = (barIndex: number) => {
        const clickTime = (barIndex / waveformBars.length) * duration;
        setCurrentTime(clickTime);
        // In real implementation, would seek audio to this time
    };

    const getMomentTypeColor = (type: KeyMoment["type"]) => {
        switch (type) {
            case "greeting":
                return "bg-blue-500";
            case "issue":
                return "bg-orange-500";
            case "resolution":
                return "bg-green-500";
            case "closing":
                return "bg-purple-500";
            default:
                return "bg-gray-500";
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    return (
        <div className="space-y-4">
            {/* Play/Pause Controls */}
            <div className="flex items-center gap-4">
                <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    size="sm"
                    className="w-10 h-10 rounded-full"
                >
                    {isPlaying ? (
                        <Pause className="w-4 h-4" />
                    ) : (
                        <Play className="w-4 h-4" />
                    )}
                </Button>
                <div className="text-sm text-gray-600">
                    {formatTime(currentTime)} / {formatTime(duration)}
                </div>
            </div>

            {/* Waveform Visualization */}
            <div className="relative">
                <div className="flex items-end gap-1 h-16 bg-gray-100 rounded-lg p-2 overflow-hidden">
                    {waveformBars.map((bar, index) => {
                        const progress = currentTime / duration;
                        const isPlayed =
                            index / waveformBars.length <= progress;

                        return (
                            <button
                                key={bar.id}
                                className={`flex-1 rounded-sm transition-all duration-150 hover:opacity-80 ${
                                    isPlayed ? "bg-blue-500" : "bg-gray-300"
                                }`}
                                style={{ height: `${bar.height}px` }}
                                onClick={() => handleWaveformClick(index)}
                            />
                        );
                    })}
                </div>

                {/* Key Moment Markers */}
                {keyMoments.map((moment) => (
                    <button
                        key={moment.id}
                        className={`absolute w-4 h-4 rounded-full border-2 border-white shadow-lg hover:scale-110 transition-all duration-200 ${getMomentTypeColor(
                            moment.type
                        )} ${
                            activeKeyMoment === moment.id
                                ? "ring-2 ring-blue-400 scale-110"
                                : ""
                        }`}
                        style={{
                            left: `${(moment.timeInSeconds / duration) * 100}%`,
                            top: "-8px",
                            transform: "translateX(-50%)",
                        }}
                        onClick={() =>
                            onKeyMomentClick(moment.timeInSeconds, moment.id)
                        }
                        title={`${moment.timestamp} - ${moment.title}`}
                    />
                ))}
            </div>

            {/* Key Moments Legend */}
            <div className="flex items-center gap-2 text-xs text-gray-600">
                <Clock className="w-3 h-3" />
                <span>Key Moments:</span>
                <div className="flex gap-3">
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <span>Greeting</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                        <span>Issue</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span>Resolution</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                        <span>Closing</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const AudioModalButtons = () => {
    const [openModal, setOpenModal] = useState<AudioType>(null);
    const [currentTime, setCurrentTime] = useState(0);
    const [activeKeyMoment, setActiveKeyMoment] = useState<string | null>(null);

    const audioConfig = {
        summary: {
            title: "AI-Generated Summary",
            audioSrc: "/audio/summary.mp3",
            downloadFilename: "summary.mp3",
            icon: Headphones,
        },
        transcript: {
            title: "Call Recording",
            audioSrc: "/audio/transcript.mp3",
            downloadFilename: "transcript.mp3",
            icon: Play,
        },
    };

    const handleDownload = (audioSrc: string, filename: string) => {
        const link = document.createElement("a");
        link.href = audioSrc;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleKeyMomentClick = (timeInSeconds: number, momentId: string) => {
        setCurrentTime(timeInSeconds);
        setActiveKeyMoment(momentId);
        // In a real implementation, you'd call audioPlayer.currentTime = timeInSeconds
    };

    const getMomentTypeColor = (type: KeyMoment["type"]) => {
        switch (type) {
            case "greeting":
                return "bg-blue-500";
            case "issue":
                return "bg-orange-500";
            case "resolution":
                return "bg-green-500";
            case "closing":
                return "bg-purple-500";
            default:
                return "bg-gray-500";
        }
    };

    const getMessageTypeColor = (type: KeyMoment["type"]) => {
        switch (type) {
            case "greeting":
                return "border-l-blue-500 bg-blue-50";
            case "issue":
                return "border-l-orange-500 bg-orange-50";
            case "resolution":
                return "border-l-green-500 bg-green-50";
            case "closing":
                return "border-l-purple-500 bg-purple-50";
            default:
                return "border-l-gray-500 bg-gray-50";
        }
    };

    return (
        <>
            <Button
                variant="outline"
                className="w-full h-14 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border-blue-200 text-blue-700 font-semibold shadow-sm hover:shadow-md transition-all duration-200 group flex items-center justify-start"
                onClick={() => setOpenModal("transcript")}
            >
                <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full mr-3 group-hover:bg-blue-700 transition-colors">
                    <Play className="h-4 w-4 text-white fill-white" />
                </div>
                <div className="text-left">
                    <div className="text-sm font-bold">Call Recording</div>
                    <div className="text-xs text-blue-600">
                        Full conversation
                    </div>
                </div>
            </Button>
            <Button
                variant="outline"
                className="w-full h-14 bg-gradient-to-r from-emerald-50 to-emerald-100 hover:from-emerald-100 hover:to-emerald-200 border-emerald-200 text-emerald-700 font-semibold shadow-sm hover:shadow-md transition-all duration-200 group flex items-center justify-start"
                onClick={() => setOpenModal("summary")}
            >
                <div className="flex items-center justify-center w-8 h-8 bg-emerald-600 rounded-full mr-3 group-hover:bg-emerald-700 transition-colors">
                    <Headphones className="h-4 w-4 text-white" />
                </div>
                <div className="text-left">
                    <div className="text-sm font-bold">Audio Synopsis</div>
                    <div className="text-xs text-emerald-600">
                        AI-generated summary
                    </div>
                </div>
            </Button>

            {openModal && (
                <Dialog
                    open={!!openModal}
                    onOpenChange={() => setOpenModal(null)}
                >
                    <DialogContent
                        className={`p-0 ${
                            openModal === "transcript"
                                ? "sm:max-w-md"
                                : "sm:max-w-md"
                        }`}
                    >
                        <DialogHeader className="border-b-[1px] border-gray-300 h-fit p-4">
                            <DialogTitle className="flex items-center gap-2">
                                {React.createElement(
                                    audioConfig[openModal].icon,
                                    {
                                        className: "w-5 h-5",
                                    }
                                )}
                                {audioConfig[openModal].title}
                            </DialogTitle>
                        </DialogHeader>

                        {openModal === "transcript" ? (
                            <div className="space-y-6 p-4">
                                <AudioPlayer
                                    src={audioConfig[openModal].audioSrc}
                                />

                                <Button
                                    onClick={() =>
                                        handleDownload(
                                            audioConfig[openModal].audioSrc,
                                            audioConfig[openModal]
                                                .downloadFilename
                                        )
                                    }
                                    className="w-full flex items-center gap-2"
                                    variant="outline"
                                >
                                    <Download className="w-4 h-4" />
                                    Download Audio
                                </Button>
                            </div>
                        ) : (
                            //             <div className="h-[700px] flex flex-col">
                            //                 <div className="p-4 border-b border-gray-200 bg-gray-50">
                            //                     {/* <div className="space-y-4">
                            //     <WaveformPlayer
                            //       src={audioConfig[openModal].audioSrc}
                            //       keyMoments={keyMoments}
                            //       onKeyMomentClick={handleKeyMomentClick}
                            //       activeKeyMoment={activeKeyMoment}
                            //     />

                            //     <Button
                            //       onClick={() =>
                            //         handleDownload(audioConfig[openModal].audioSrc, audioConfig[openModal].downloadFilename)
                            //       }
                            //       className="w-full flex items-center gap-2"
                            //       variant="outline"
                            //       size="sm"
                            //     >
                            //       <Download className="w-4 h-4" />
                            //       Download Audio
                            //     </Button>
                            //   </div> */}
                            //                 </div>

                            //                 {/* <div className="flex-1 p-4 overflow-y-auto">
                            //   <div className="space-y-4">
                            //     {transcriptMessages.map((message) => (
                            //       <div
                            //         key={message.id}
                            //         className={`flex gap-3 ${message.speaker === "agent" ? "justify-start" : "justify-end"}`}
                            //       >
                            //         {message.speaker === "agent" && (
                            //           <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                            //             <Bot className="w-4 h-4 text-white" />
                            //           </div>
                            //         )}

                            //         <div className={`max-w-[70%] ${message.speaker === "customer" ? "order-first" : ""}`}>
                            //           <div className="flex items-center gap-2 mb-1">
                            //             <span className="text-xs font-medium text-gray-600">
                            //               {message.speaker === "agent" ? "Sarah (Agent)" : "Customer"}
                            //             </span>
                            //             <span className="text-xs text-gray-400">{message.timestamp}</span>
                            //           </div>

                            //           <div
                            //             className={`p-3 rounded-lg ${
                            //               message.speaker === "agent" ? "bg-blue-100 text-blue-900" : "bg-gray-100 text-gray-900"
                            //             } ${
                            //               message.isKeyMoment ? `border-l-4 ${getMessageTypeColor(message.keyMomentType!)}` : ""
                            //             }`}
                            //           >
                            //             <p className="text-sm leading-relaxed">{message.message}</p>
                            //             {message.isKeyMoment && (
                            //               <div className="mt-2">
                            //                 <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-white/50 text-gray-700">
                            //                   <Clock className="w-3 h-3 mr-1" />
                            //                   Key Moment
                            //                 </span>
                            //               </div>
                            //             )}
                            //           </div>
                            //         </div>

                            //         {message.speaker === "customer" && (
                            //           <div className="flex-shrink-0 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                            //             <User className="w-4 h-4 text-white" />
                            //           </div>
                            //         )}
                            //       </div>
                            //     ))}
                            //   </div>
                            // </div> */}
                            //                 <AudioPlayer
                            //                     src={audioConfig[openModal].audioSrc}
                            //                 />

                            //                 <Button
                            //                     onClick={() =>
                            //                         handleDownload(
                            //                             audioConfig[openModal].audioSrc,
                            //                             audioConfig[openModal]
                            //                                 .downloadFilename
                            //                         )
                            //                     }
                            //                     className="w-full flex items-center gap-2"
                            //                     variant="outline"
                            //                 >
                            //                     <Download className="w-4 h-4" />
                            //                     Download Audio
                            //                 </Button>
                            //             </div>
                            <div className="space-y-6 p-4">
                                <AudioPlayer
                                    src={audioConfig[openModal].audioSrc}
                                />

                                <Button
                                    onClick={() =>
                                        handleDownload(
                                            audioConfig[openModal].audioSrc,
                                            audioConfig[openModal]
                                                .downloadFilename
                                        )
                                    }
                                    className="w-full flex items-center gap-2"
                                    variant="outline"
                                >
                                    <Download className="w-4 h-4" />
                                    Download Audio
                                </Button>
                            </div>
                        )}
                    </DialogContent>
                </Dialog>
            )}
        </>
    );
};
