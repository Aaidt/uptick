"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { authApi } from "@/lib/api";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import WebsiteStatusDetail from "@/components/dashboard/website-status-detail";

export default function WebsiteDetailsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const params = useParams();
  const websiteId = params.id as string;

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
        <div className="mb-6">
          <button
            onClick={() => router.push("/dashboard")}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium mb-4"
          >
            ← Back to Dashboard
          </button>
        </div>
        <WebsiteStatusDetail websiteId={websiteId} />
      </div>
    </DashboardLayout>
  );
}
