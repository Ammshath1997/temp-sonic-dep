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
import { Globe, MapPin, Code, Edit3, MapPinHouse } from "lucide-react";

interface StoreInfo {
  title: string;
  content: string;
  icon: "globe" | "mapPin" | "code" | "mapPinHouse";
  isLink?: boolean;
  linkLabel?: string;
}

export default function StoreInformation() {
  const [storeInfo, setStoreInfo] = useState<StoreInfo[]>([
    {
      title: "Store Address",
      content: "123 Main Street\nDowntown District\nNew York, NY 10001",
      icon: "mapPin",
    },
    {
      title: "Landmark",
      content: "Next to Central Park, opposite the Metropolitan Museum",
      icon: "mapPinHouse",
    },
    {
      title: "Store Website",
      content: "www.ourstore.com",
      icon: "globe",
      isLink: true,
    },
    {
      title: "Location QR Code",
      content: "https://maps.google.com/location-qr",
      icon: "code",
      isLink: true,
      linkLabel: "View Google Maps QR Code",
    },
  ]);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setEditTitle(storeInfo[index].title);
    setEditContent(storeInfo[index].content);
  };

  const saveEdit = () => {
    if (editingIndex !== null) {
      const newStoreInfo = [...storeInfo];
      newStoreInfo[editingIndex] = {
        ...newStoreInfo[editingIndex],
        title: editTitle,
        content: editContent,
      };
      setStoreInfo(newStoreInfo);
      setEditingIndex(null);
      setEditTitle("");
      setEditContent("");
    }
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditTitle("");
    setEditContent("");
  };

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case "mapPin":
        return <MapPin className="h-4 w-4 text-green-600" />;
      case "code":
        return <Code className="h-4 w-4 text-green-600" />;
      case "mapPinHouse":
        return <MapPinHouse className="h-4 w-4 text-green-600" />;
      default:
        return <Globe className="h-4 w-4 text-green-600" />;
    }
  };

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-green-50/30">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-3 text-xl">
          <div className="p-2 bg-green-100 rounded-lg">
            <Globe className="h-5 w-5 text-green-600" />
          </div>
          Store Information
        </CardTitle>
        <CardDescription>
          View and edit store details and location information
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-1 gap-4">
          {storeInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 border border-green-200 hover:border-green-300 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg flex-shrink-0 mt-1">
                  {getIcon(info.icon)}
                </div>
                <div className="flex-1">
                  {editingIndex === index ? (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Title
                        </label>
                        <Input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="border-green-200 focus:border-green-400 focus:ring-green-400"
                          placeholder="Information title"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Content
                        </label>
                        <textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          className="w-full min-h-[80px] px-3 py-2 border border-green-200 rounded-md focus:border-green-400 focus:ring-green-400 focus:ring-1 focus:outline-none resize-none"
                          placeholder="Information content"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && e.ctrlKey) saveEdit();
                            if (e.key === "Escape") cancelEdit();
                          }}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={saveEdit}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={cancelEdit}
                          className="border-green-200 text-green-600 hover:bg-green-50 bg-transparent"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 mb-1">
                          {info.title}
                        </h4>
                        <div className="text-sm text-slate-600 leading-relaxed">
                          {info.isLink ? (
                            <a
                              href={info.content}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-green-600 hover:text-green-700 hover:underline transition-colors"
                            >
                              {info?.linkLabel ?? info.content}
                            </a>
                          ) : (
                            <div className="whitespace-pre-line">
                              {info.content}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 ml-4">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => startEditing(index)}
                          className="h-8 w-8 p-0 text-green-600 hover:bg-green-50"
                        >
                          <Edit3 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
