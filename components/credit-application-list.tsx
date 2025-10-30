"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CreditCard, Plus, X, Edit3 } from "lucide-react";

interface CreditApplication {
  name: string;
  url: string;
}

export function CreditApplicationList() {
  const [applications, setApplications] = useState<CreditApplication[]>([
    {
      name: "Chase Auto Finance",
      url: "https://www.chase.com/personal/auto-loans",
    },
    {
      name: "Santander Consumer USA",
      url: "https://www.santanderconsumerusa.com/auto-loans",
    },
    { name: "Ally Financial", url: "https://www.ally.com/auto/" },
    { name: "DriveTime", url: "https://www.drivetime.com/financing" },
  ]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editUrl, setEditUrl] = useState("");

  const addApplication = () => {
    const newApp = {
      name: "New Credit Application",
      url: "https://example.com",
    };
    setApplications([...applications, newApp]);
    setEditingIndex(applications.length);
    setEditName(newApp.name);
    setEditUrl(newApp.url);
  };

  const removeApplication = (index: number) => {
    setApplications(applications.filter((_, i) => i !== index));
    if (editingIndex === index) {
      setEditingIndex(null);
      setEditName("");
      setEditUrl("");
    }
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setEditName(applications[index].name);
    setEditUrl(applications[index].url);
  };

  const saveEdit = () => {
    if (editingIndex !== null) {
      const newApplications = [...applications];
      newApplications[editingIndex] = { name: editName, url: editUrl };
      setApplications(newApplications);
      setEditingIndex(null);
      setEditName("");
      setEditUrl("");
    }
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditName("");
    setEditUrl("");
  };

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-purple-50/30">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-xl">
          <div className="p-2 bg-purple-100 rounded-lg">
            <CreditCard className="h-5 w-5 text-purple-600" />
          </div>
          Credit Application List
        </CardTitle>
        <CardDescription>
          Manage your credit application providers
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {applications.map((application, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 border border-purple-100 hover:border-purple-200 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0 mt-1">
                  <CreditCard className="h-4 w-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  {editingIndex === index ? (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Name
                        </label>
                        <Input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="border-purple-200 focus:border-purple-400 focus:ring-purple-400"
                          placeholder="Credit application name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          URL
                        </label>
                        <Input
                          value={editUrl}
                          onChange={(e) => setEditUrl(e.target.value)}
                          className="border-purple-200 focus:border-purple-400 focus:ring-purple-400"
                          placeholder="https://example.com"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit();
                            if (e.key === "Escape") cancelEdit();
                          }}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={saveEdit}
                          className="bg-purple-600 hover:bg-purple-700 text-white"
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={cancelEdit}
                          className="border-purple-200 text-purple-600 hover:bg-purple-50 bg-transparent"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-slate-900">
                          {application.name}
                        </div>
                        <div className="text-sm text-slate-500 mt-1">
                          <a
                            href={application.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:text-purple-700 hover:underline"
                          >
                            {application.url}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 ml-4">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => startEditing(index)}
                          className="h-8 w-8 p-0 text-purple-600 hover:bg-purple-50"
                        >
                          <Edit3 className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeApplication(index)}
                          className="h-8 w-8 p-0 text-red-500 hover:bg-red-50"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          <Button
            onClick={addApplication}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white border-2 border-dashed border-purple-300 bg-transparent text-purple-600 hover:bg-purple-50"
            variant="outline"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Credit Application
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
