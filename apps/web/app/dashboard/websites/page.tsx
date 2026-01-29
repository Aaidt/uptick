"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authApi, websiteApi, Website } from "@/lib/api";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import { useRealTimeUpdates } from "@/hooks/useRealTimeUpdates";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatResponseTime, getRelativeTime, isValidUrl } from "@/lib/utils";
import {
  Plus,
  Globe,
  ExternalLink,
  Trash2,
  Activity,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

export default function WebsitesPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newWebsiteUrl, setNewWebsiteUrl] = useState("");
  const [addingWebsite, setAddingWebsite] = useState(false);
  const [addError, setAddError] = useState("");
  const router = useRouter();

  const { data: websitesData, refresh } = useRealTimeUpdates({
    fetchFn: async () => {
      const response = await websiteApi.getWebsites();
      return response.success === "true" ? response.websites : [];
    },
    interval: 30000, // 30 seconds
    enabled: isAuthenticated,
  });

  const websites = websitesData || [];

  const addWebsite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidUrl(newWebsiteUrl)) {
      setAddError("Please enter a valid URL (including http:// or https://)");
      return;
    }

    setAddingWebsite(true);
    setAddError("");

    try {
      const response = await websiteApi.addWebsite(newWebsiteUrl);
      if (response.success === "true") {
        setNewWebsiteUrl("");
        refresh();
      }
    } catch (err: any) {
      setAddError(err.response?.data?.message || "Failed to add website");
    } finally {
      setAddingWebsite(false);
    }
  };

  useEffect(() => {
    if (!authApi.isAuthenticated()) {
      router.push("/login");
      return;
    }
    setIsAuthenticated(true);
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Websites</h1>
          <p className="text-gray-600 mt-2">
            Manage all your monitored websites
          </p>
        </div>

        {/* Add Website Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Add New Website</CardTitle>
            <CardDescription>
              Enter the URL of the website you want to monitor
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={addWebsite} className="flex gap-4">
              <Input
                type="url"
                placeholder="https://example.com"
                value={newWebsiteUrl}
                onChange={(e) => setNewWebsiteUrl(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" disabled={addingWebsite}>
                {addingWebsite ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4 mr-2" />
                )}
                {addingWebsite ? "Adding..." : "Add Website"}
              </Button>
            </form>
            {addError && (
              <div className="mt-4 text-sm text-red-600">{addError}</div>
            )}
          </CardContent>
        </Card>

        {/* Websites Grid */}
        {websites.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Globe className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No websites yet
              </h3>
              <p className="text-gray-600 mb-6">
                Add your first website to start monitoring its uptime
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((website: Website) => {
              const latestStatus = website.status[0];
              const isOnline = latestStatus?.status === "UP";

              return (
                <Card
                  key={website.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        {isOnline ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                        )}
                        <Badge
                          variant={isOnline ? "success" : "destructive"}
                          className="text-xs"
                        >
                          {latestStatus?.status || "UNKNOWN"}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            router.push(`/dashboard/website/${website.id}`)
                          }
                          className="h-8 w-8 p-0"
                        >
                          <Activity className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 mb-1 truncate">
                        {website.url}
                      </h3>
                      <a
                        href={website.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-sm flex items-center space-x-1"
                      >
                        <span>Visit site</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Response Time</span>
                        <span className="font-medium">
                          {latestStatus?.response_time_ms
                            ? formatResponseTime(latestStatus.response_time_ms)
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Last Checked</span>
                        <span className="font-medium">
                          {getRelativeTime(
                            latestStatus?.created_at || website.created_at,
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Checks</span>
                        <span className="font-medium">
                          {website.status.length}
                        </span>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-4"
                      onClick={() =>
                        router.push(`/dashboard/website/${website.id}`)
                      }
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
