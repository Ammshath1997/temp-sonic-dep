"use client";
import { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "./ui/card";
import {
    Database,
    Eye,
    File,
    FileText,
    Globe,
    RefreshCw,
    Trash2,
    Upload,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useAppConfig } from "@/context/app-config-context";
import { cn } from "@/lib/utils";

export const RAGConfig = () => {
  const { chatExpand } = useAppConfig();
  const [uploadType, setUploadType] = useState("document");
  const [uploadFile, setUploadFile] = useState(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadUrl, setUploadUrl] = useState("");
  const [ragDocuments, setRagDocuments] = useState([
    {
      id: 1,
      name: "BMW 2025 Product Catalog",
      type: "PDF",
      size: "2.3MB",
      indexed: "Mar 20, 2025 2:15 PM",
      chunks: 142,
      lastAccessed: "2 hours ago",
      status: "Indexed",
    },
    {
      id: 2,
      name: "Service Manual 2024",
      type: "PDF",
      size: "5.1MB",
      indexed: "Mar 18, 2025 10:30 AM",
      chunks: 287,
      lastAccessed: "1 day ago",
      status: "Indexed",
    },
    {
      id: 3,
      name: "FAQ Database",
      type: "URL",
      size: "1.2MB",
      indexed: "Mar 15, 2025 3:45 PM",
      chunks: 89,
      lastAccessed: "3 hours ago",
      status: "Processing",
    },
  ]);

  return (
    <>
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-violet-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-violet-100 rounded-lg">
              <Upload className="h-5 w-5 text-violet-600" />
            </div>
            Upload Documents
          </CardTitle>
          <CardDescription>
            Upload documents or provide URLs to expand your AI assistant's
            knowledge base
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Document Upload Section */}
            <div className="w-full p-6 border-2 border-dashed border-violet-200 rounded-lg bg-violet-50/50 hover:border-violet-300 hover:bg-violet-50 transition-colors cursor-pointer">
              <div className="text-center">
                <Upload className="h-8 w-8 text-violet-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-900 mb-2">
                  Upload Document
                </h4>
                <p className="text-sm text-slate-600 mb-4">
                  Upload PDF, DOC, DOCX, or TXT files to your knowledge base
                </p>
                <Button
                  variant="outline"
                  className="border-violet-300 text-violet-600 hover:bg-violet-50 bg-transparent"
                  onClick={() => {
                    setUploadType("document");
                    setIsUploadModalOpen(true);
                  }}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Document
                </Button>
              </div>
            </div>

            {/* Add URL Section */}
            <div className="w-full p-6 border-2 border-dashed border-violet-200 rounded-lg bg-violet-50/50 hover:border-violet-300 hover:bg-violet-50 transition-colors cursor-pointer">
              <div className="text-center">
                <Globe className="h-8 w-8 text-violet-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-900 mb-2">Add URL</h4>
                <p className="text-sm text-slate-600 mb-4">
                  Index text content from websites
                </p>
                <Button
                  variant="outline"
                  className="border-violet-300 text-violet-600 hover:bg-violet-50 bg-transparent"
                  onClick={() => {
                    setUploadType("url");
                    setIsUploadModalOpen(true);
                  }}
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Add URL
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Indexed Documents Section */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-slate-50/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 rounded-lg">
              <Database className="h-5 w-5 text-slate-600" />
            </div>
            Indexed Documents
            <Badge variant="secondary" className="ml-auto">
              {ragDocuments.length} documents
            </Badge>
          </CardTitle>
          <CardDescription>
            Manage your knowledge base documents and their indexing status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={cn(
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
              {
                "lg:grid-cols-2": chatExpand,
              }
            )}
          >
            {ragDocuments.map((doc) => (
              <Card
                key={doc.id}
                className="cursor-pointer transition-all hover:shadow-md border border-slate-200 shadow-sm bg-white hover:border-slate-300 duration-200"
              >
                <CardContent className="px-4 py-2">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="p-2.5 rounded-lg border flex-shrink-0 bg-slate-100 border-slate-200">
                        {doc.type === "PDF" ? (
                          <FileText className="h-5 w-5 text-slate-700" />
                        ) : doc.type === "URL" ? (
                          <Globe className="h-5 w-5 text-slate-700" />
                        ) : (
                          <File className="h-5 w-5 text-slate-700" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 text-base truncate">
                          {doc.name}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>{doc.size}</span>
                        </div>
                      </div>
                    </div>
                    <Badge
                      className={`text-xs flex-shrink-0 ${
                        doc.status === "Indexed"
                          ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-50"
                          : doc.status === "Processing"
                          ? "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-50"
                          : "bg-red-50 text-red-700 border-red-200 hover:bg-red-50"
                      }`}
                    >
                      {doc.status}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Indexed:</span>
                      <span className="font-medium">{doc.indexed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Chunks:</span>
                      <span className="font-medium">{doc.chunks}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last accessed:</span>
                      <span className="font-medium">{doc.lastAccessed}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 pt-3 border-t border-slate-100">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs h-7 border-slate-200 hover:bg-slate-50 bg-transparent"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Preview
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs h-7 border-orange-200 text-orange-600 hover:bg-orange-50 bg-transparent"
                    >
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Re-index
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs h-7 border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upload Modal */}
      <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {uploadType === "document" ? "Upload Document" : "Add URL"}
            </DialogTitle>
            <DialogDescription>
              {uploadType === "document"
                ? "Upload a document to add to your knowledge base"
                : "Add a URL to index content from the web"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {uploadType === "document" ? (
              <div className="grid gap-4">
                <div className="p-6 border-2 border-dashed border-violet-200 rounded-lg bg-violet-50/50 text-center">
                  <FileText className="h-8 w-8 text-violet-600 mx-auto mb-3" />
                  <p className="text-sm text-slate-600 mb-2">
                    Drag and drop your file here, or click to browse
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    className="hidden"
                    id="file-upload"
                    onChange={(e) => setUploadFile(e.target.files[0])}
                  />
                  <label htmlFor="file-upload">
                    <Button
                      variant="outline"
                      className="cursor-pointer bg-transparent"
                      asChild
                    >
                      <span>Choose File</span>
                    </Button>
                  </label>
                  {uploadFile && (
                    <p className="text-sm text-slate-700 mt-2 font-medium">
                      {uploadFile.name}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="url" className="text-sm font-medium">
                    URL
                  </Label>
                  <Input
                    id="url"
                    value={uploadUrl}
                    onChange={(e) => setUploadUrl(e.target.value)}
                    placeholder="https://example.com/documentation"
                    className="mt-1"
                  />
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsUploadModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-violet-600 hover:bg-violet-700"
              onClick={() => {
                // Handle upload logic here
                setIsUploadModalOpen(false);
                setUploadFile(null);
                setUploadUrl("");
              }}
            >
              {uploadType === "document" ? "Upload" : "Add URL"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
