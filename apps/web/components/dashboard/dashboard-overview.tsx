"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { websiteApi, Website } from "@/lib/api";
import { useRealTimeUpdates } from "@/hooks/useRealTimeUpdates";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatResponseTime, getRelativeTime, isValidUrl } from "@/lib/utils";
import {
  Plus,
  Globe,
  Activity,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  Trash2,
  RefreshCw,
  Eye,
} from "lucide-react";

export default function DashboardOverview() {
  const router = useRouter();
  const [newWebsiteUrl, setNewWebsiteUrl] = useState("");
  const [addingWebsite, setAddingWebsite] = useState(false);
  const [addError, setAddError] = useState("");

  const {
    data: websitesData,
    loading,
    error,
    refresh,
  } = useRealTimeUpdates({
    fetchFn: async () => {
      const response = await websiteApi.getWebsites();
      return response.success === "true" ? response.websites : [];
    },
    interval: 30000, // 30 seconds
    enabled: true,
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
        refresh(); // Refresh the website list
      }
    } catch (err: any) {
      setAddError(err.response?.data?.message || "Failed to add website");
    } finally {
      setAddingWebsite(false);
    }
  };

  const getStatusIcon = (status: "UP" | "DOWN") => {
    return status === "UP" ? (
      <CheckCircle className="h-4 w-4 text-green-600" />
    ) : (
      <AlertTriangle className="h-4 w-4 text-red-600" />
    );
  };

  const getOverallStats = () => {
    const total = websites.length;
    const up = websites.filter(
      (w: Website) => w.status[0]?.status === "UP",
    ).length;
    const down = total - up;
    const avgResponseTime =
      websites.reduce(
        (sum: number, w: Website) => sum + (w.status[0]?.response_time_ms || 0),
        0,
      ) / total || 0;

    return { total, up, down, avgResponseTime };
  };

  const stats = getOverallStats();

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Monitor your websites and track their performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Websites
            </CardTitle>
            <Globe className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.up}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Offline</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.down}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg Response Time
            </CardTitle>
            <Activity className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatResponseTime(Math.round(stats.avgResponseTime))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Website Form */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Add Website</CardTitle>
          <CardDescription>
            Add a new website to monitor its uptime and performance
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

      {/* Websites List */}
      <Card>
        <CardHeader>
          <CardTitle>Monitored Websites</CardTitle>
          <CardDescription>
            Real-time status of all your monitored websites
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
            </div>
          ) : websites.length === 0 ? (
            <div className="text-center py-8">
              <Globe className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No websites yet
              </h3>
              <p className="text-gray-600 mb-4">
                Add your first website to start monitoring
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {websites.map((website: Website) => {
                const latestStatus = website.status[0];
                const isOnline = latestStatus?.status === "UP";

                return (
                  <div
                    key={website.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(isOnline ? "UP" : "DOWN")}
                        <Badge
                          variant={isOnline ? "success" : "destructive"}
                          className="text-xs"
                        >
                          {latestStatus?.status || "UNKNOWN"}
                        </Badge>
                      </div>

                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium text-gray-900">
                            {website.url}
                          </h4>
                          <a
                            href={website.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </div>
                        <div className="text-sm text-gray-600">
                          {latestStatus?.response_time_ms && (
                            <span>
                              {formatResponseTime(
                                latestStatus.response_time_ms,
                              )}{" "}
                              •{" "}
                            </span>
                          )}
                          <span>
                            Last checked{" "}
                            {getRelativeTime(
                              latestStatus?.created_at || website.created_at,
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          router.push(`/dashboard/website/${website.id}`)
                        }
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Details
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => refresh()}
                      >
                        <RefreshCw className="h-4 w-4 mr-1" />
                        Refresh
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
