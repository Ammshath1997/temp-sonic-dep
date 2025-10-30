"use client";
import React, { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "./ui/card";
import { Settings } from "lucide-react";
import { Label } from "./ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";
import { Textarea } from "./ui/textarea";

export const CallSetting = () => {
  const [language, setLanguage] = useState("english");
  const [voice, setVoice] = useState("male");
  const [voiceTone, setVoiceTone] = useState("professional");
  return (
    <div className="grid md:grid-cols-1 gap-6">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-emerald-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Settings className="h-5 w-5 text-emerald-600" />
            </div>
            Voice Configuration
          </CardTitle>
          <CardDescription>
            Configure the voice settings for your AI assistant
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-semibold text-slate-700 mb-2 block">
              Language
            </Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="border-slate-200 focus:border-emerald-400 focus:ring-emerald-400/20">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">🇺🇸 English</SelectItem>
                <SelectItem value="spanish">🇪🇸 Spanish</SelectItem>
                <SelectItem value="french">🇫🇷 French</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-semibold text-slate-700 mb-2 block">
              Voice Type
            </Label>
            <Select value={voice} onValueChange={setVoice}>
              <SelectTrigger className="border-slate-200 focus:border-emerald-400 focus:ring-emerald-400/20">
                <SelectValue placeholder="Select voice" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male Voice</SelectItem>
                <SelectItem value="female">Female Voice</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-semibold text-slate-700 mb-2 block">
              Voice Tone
            </Label>
            <Select value={voiceTone} onValueChange={setVoiceTone}>
              <SelectTrigger className="border-slate-200 focus:border-emerald-400 focus:ring-emerald-400/20">
                <SelectValue placeholder="Select voice tone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="formal">Formal</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="friendly">Friendly</SelectItem>
                <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                <SelectItem value="calm">Calm</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-2/5">
            <Label className="text-sm font-semibold text-slate-700 mb-2 block">
              Caller Disclaimer Message
            </Label>
            <Textarea
              placeholder="Enter your message"
              defaultValue="Thank you for calling. For quality of service, this call may be recorded."
            />
          </div>

          <div className="w-2/5">
            <Label className="text-sm font-semibold text-slate-700 mb-2 block">
              Agent Greeting Message
            </Label>
            <Textarea
              placeholder="Enter your message"
              defaultValue="Hello, this is the Capitol Chevrolet Sales Team Assistant! How can I help you?"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-amber-50/30 hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Settings className="h-5 w-5 text-amber-600" />
            </div>
            Advanced Settings
          </CardTitle>
          <CardDescription>
            Additional voice and behavior configurations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
              <p className="text-sm text-amber-800 font-medium">Coming Soon</p>
              <p className="text-xs text-amber-600 mt-1">
                Advanced voice customization options will be available in the
                next update.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
