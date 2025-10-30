"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { CalendarIcon, Code, Globe, Plus, X } from "lucide-react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar } from "./ui/calendar";
import { CreditApplicationList } from "./credit-application-list";
import StoreHours from "./store-hours";
import StoreInformation from "./store-information";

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

export const StoreSetting = () => {
  const [storeHours, setStoreHours] = useState(initialStoreHours);
  const [holidays, setHolidays] = useState(initialHolidays);
  const [isHolidayModalOpen, setIsHolidayModalOpen] = useState(false);
  const [holidayName, setHolidayName] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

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

  const copyHoursToAll = (sourceDay: string) => {
    const sourceHours = storeHours[sourceDay];
    const updatedHours = days.reduce((acc, day) => {
      acc[day] = { ...sourceHours };
      return acc;
    }, {} as Record<string, { from: string; to: string }>);
    setStoreHours(updatedHours);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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

  return (
    <>
      <StoreInformation />

      <CreditApplicationList />

      <StoreHours />

      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-slate-50/50">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-red-100 rounded-lg">
              <CalendarIcon className="h-5 w-5 text-red-600" />
            </div>
            Holiday Management
          </CardTitle>
          <CardDescription>
            Set holidays when your store will be closed. These dates will
            override regular operating hours.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-slate-900">
              Holidays ({holidays.length})
            </h3>
            <Dialog
              open={isHolidayModalOpen}
              onOpenChange={setIsHolidayModalOpen}
            >
              <DialogTrigger asChild>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Holiday
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Holiday</DialogTitle>
                  <DialogDescription>
                    Select a date and provide a name for the holiday.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="holiday-name">Holiday Name</Label>
                    <Input
                      id="holiday-name"
                      placeholder="e.g., Christmas Day"
                      value={holidayName}
                      onChange={(e) => setHolidayName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Select Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal bg-transparent"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate
                            ? formatDate(selectedDate)
                            : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button
                      onClick={handleAddHoliday}
                      disabled={!selectedDate || !holidayName.trim()}
                      className="flex-1"
                    >
                      Add Holiday
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedDate(undefined);
                        setHolidayName("");
                        setIsHolidayModalOpen(false);
                      }}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-3">
            {holidays.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <CalendarIcon className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                <p>No holidays configured</p>
                <p className="text-sm">
                  Add holidays to override regular operating hours
                </p>
              </div>
            ) : (
              holidays.map((holiday, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <CalendarIcon className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {holiday.name}
                      </h4>
                      <p className="text-sm text-slate-600">
                        {formatDate(holiday.date)}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveHoliday(index)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </>
  );
};
