"use client";

import { useState, useEffect } from "react";
import { websiteApi, WebsiteWithStatus, WebsiteStatus } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatResponseTime, formatDate } from "@/lib/utils";
import {
  Activity,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
} from "lucide-react";

interface WebsiteStatusDetailProps {
  websiteId: string;
}

export default function WebsiteStatusDetail({
  websiteId,
}: WebsiteStatusDetailProps) {
  const [website, setWebsite] = useState<WebsiteWithStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWebsiteStatus = async () => {
    try {
      setLoading(true);
      const response = await websiteApi.getWebsiteStatus(websiteId);
      if (response.success === "true") {
        setWebsite(response.website);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch website status");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWebsiteStatus();
  }, [websiteId]);

  const getChartData = (statusHistory: WebsiteStatus[]) => {
    return statusHistory
      .slice()
      .reverse()
      .slice(0, 50)
      .map((status) => ({
        time: new Date(status.created_at).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        responseTime: status.response_time_ms,
        status: status.status,
      }));
  };

  const getStats = (statusHistory: WebsiteStatus[]) => {
    const total = statusHistory.length;
    const up = statusHistory.filter((s) => s.status === "UP").length;
    const down = total - up;
    const uptime = total > 0 ? ((up / total) * 100).toFixed(1) : "0";
    const avgResponseTime =
      statusHistory.reduce((sum, s) => sum + s.response_time_ms, 0) / total ||
      0;

    return { total, up, down, uptime, avgResponseTime };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error || !website) {
    return (
      <div className="text-center py-8">
        <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Error loading status
        </h3>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  const stats = getStats(website.status);
  const chartData = getChartData(website.status);
  const isOnline = website.status[0]?.status === "UP";

  return (
    <div className="space-y-6">
      {/* Website Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {isOnline ? (
                  <CheckCircle className="h-6 w-6 text-green-600" />
                ) : (
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                )}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {website.url}
                  </h2>
                  <p className="text-gray-600">
                    {isOnline ? "Online" : "Offline"} • Last checked{" "}
                    {formatDate(website.status[0]?.created_at)}
                  </p>
                </div>
              </div>
            </div>
            <Button variant="outline" onClick={fetchWebsiteStatus}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Uptime</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {stats.uptime}%
            </div>
            <p className="text-xs text-gray-600">
              {stats.up} of {stats.total} checks
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response</CardTitle>
            <Clock className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatResponseTime(Math.round(stats.avgResponseTime))}
            </div>
            <p className="text-xs text-gray-600">Last {stats.total} checks</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Checks</CardTitle>
            <Activity className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-gray-600">{stats.down} failures</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Current Status
            </CardTitle>
            {isOnline ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-600" />
            )}
          </CardHeader>
          <CardContent>
            <Badge
              variant={isOnline ? "success" : "destructive"}
              className="text-sm"
            >
              {website.status[0]?.status || "UNKNOWN"}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Response Time Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Response Time Trend</CardTitle>
          <CardDescription>
            Response times over the last {chartData.length} checks
          </CardDescription>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 12 }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  label={{
                    value: "Response Time (ms)",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <Tooltip
                  formatter={(value: number | undefined) => [
                    formatResponseTime(value || 0),
                    "Response Time",
                  ]}
                  labelFormatter={(label) => `Time: ${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="responseTime"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-8">
              <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                No response time data available yet
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Status History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Status History</CardTitle>
          <CardDescription>
            Latest monitoring checks and their results
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {website.status
              .slice()
              .reverse()
              .slice(0, 10)
              .map((status) => (
                <div
                  key={status.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    {status.status === "UP" ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                    )}
                    <Badge
                      variant={
                        status.status === "UP" ? "success" : "destructive"
                      }
                      className="text-xs"
                    >
                      {status.status}
                    </Badge>
                    <span className="text-sm font-medium text-gray-900">
                      {formatResponseTime(status.response_time_ms)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {formatDate(status.created_at)}
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
