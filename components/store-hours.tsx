"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Clock, Globe } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

interface DayHours {
  from: string;
  to: string;
  isOpen: boolean;
}

type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

type StoreHoursState = Record<DayOfWeek, DayHours>;

type Timezone = "eastern" | "central" | "mountain" | "pacific";

const days: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function StoreHours() {
  const [storeHours, setStoreHours] = useState<StoreHoursState>({
    Monday: { from: "09:00", to: "18:00", isOpen: true },
    Tuesday: { from: "09:00", to: "18:00", isOpen: true },
    Wednesday: { from: "09:00", to: "18:00", isOpen: true },
    Thursday: { from: "09:00", to: "18:00", isOpen: true },
    Friday: { from: "09:00", to: "18:00", isOpen: true },
    Saturday: { from: "09:00", to: "18:00", isOpen: true },
    Sunday: { from: "09:00", to: "18:00", isOpen: true },
  });

  const updateStoreHours = (
    day: DayOfWeek,
    field: keyof DayHours,
    value: string | boolean
  ) => {
    setStoreHours((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  const copyHoursToAll = (sourceDay: DayOfWeek) => {
    const sourceHours = storeHours[sourceDay];
    const updatedHours = {} as StoreHoursState;
    days.forEach((day) => {
      updatedHours[day] = {
        ...sourceHours,
      };
    });
    setStoreHours(updatedHours);
  };

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-slate-50/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-xl">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Clock className="h-5 w-5 text-blue-600" />
          </div>
          Store Operating Hours
        </CardTitle>
        <CardDescription>
          Set your store's operating hours for each day of the week. These hours
          will be used for automated responses.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-3 mb-2">
              <Globe className="h-4 w-4 text-blue-600" />
              <Label className="text-sm font-semibold text-slate-700">
                Timezone
              </Label>
            </div>
            <Select defaultValue="eastern">
              <SelectTrigger className="w-full max-w-xs border-slate-200 focus:border-blue-400 focus:ring-blue-400/20">
                <SelectValue placeholder="Select timezone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="eastern">Eastern Time (ET)</SelectItem>
                <SelectItem value="central">Central Time (CT)</SelectItem>
                <SelectItem value="mountain">Mountain Time (MT)</SelectItem>
                <SelectItem value="pacific">Pacific Time (PT)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-5 gap-4 p-4 bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-700">
              <div>Day</div>
              <div>Opening Time</div>
              <div>Closing Time</div>
              <div className="text-center">Status</div>
              <div className="text-center">Actions</div>
            </div>
            {days.map((day, index) => (
              <div
                key={day}
                className={`grid grid-cols-5 gap-4 p-4 items-center hover:bg-slate-50/50 transition-colors ${
                  index !== days.length - 1 ? "border-b border-slate-100" : ""
                }`}
              >
                <div className="font-medium text-slate-900">{day}</div>
                <Input
                  type="time"
                  value={storeHours[day].from}
                  onChange={(e) =>
                    updateStoreHours(day, "from", e.target.value)
                  }
                  className="h-9 border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                />
                <Input
                  type="time"
                  value={storeHours[day].to}
                  onChange={(e) => updateStoreHours(day, "to", e.target.value)}
                  className="h-9 border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                />
                <div className="flex justify-center">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={storeHours[day].isOpen}
                      onCheckedChange={(checked) =>
                        updateStoreHours(day, "isOpen", checked)
                      }
                      className="data-[state=checked]:bg-blue-600"
                    />
                    <span className="text-xs text-slate-600">
                      {storeHours[day].isOpen ? "Open" : "Closed"}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyHoursToAll(day)}
                  className="text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                >
                  Copy to all
                </Button>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
