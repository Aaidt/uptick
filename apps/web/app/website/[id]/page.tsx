"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, RefreshCw } from "lucide-react";

interface Status {
  id: string;
  status: "UP" | "DOWN";
  response_time_ms: number;
  created_at: string;
}

interface Website {
  id: string;
  url: string;
  created_at: string;
  status: Status[];
}

export default function WebsiteDetails() {
  const [website, setWebsite] = useState<Website | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams(); 
  const router = useRouter();
  const id = params.id as string;

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    if (id) {
       fetchDetails();
    }
  }, [id, router]);

  const fetchDetails = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:3000/status/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success === "true") {
        setWebsite(data.website);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-10 flex items-center justify-center">
           <div className="text-muted">Loading details...</div>
        </main>
      </div>
    );
  }

  if (!website) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-10 flex flex-col items-center justify-center gap-4">
           <div className="text-muted">Website not found.</div>
           <Button onClick={() => router.push("/dashboard")}>Back to Dashboard</Button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container py-10">
        <div className="flex items-center gap-4 mb-8">
           <Button variant="ghost" onClick={() => router.push("/dashboard")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
           </Button>
           <h1 className="text-2xl font-bold">{website.url}</h1>
           <div className="ml-auto">
             <Button variant="outline" onClick={fetchDetails}>
               <RefreshCw className="w-4 h-4 mr-2" />
               Refresh
             </Button>
           </div>
        </div>

        <div className="grid gap-6">
           {/* Summary Cards */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 border rounded bg-card">
                 <div className="text-sm text-muted">Current Status</div>
                 <div className="text-2xl font-bold mt-2 flex items-center gap-2">
                    {website.status[0]?.status === 'UP' ? (
                       <>
                         <span className="w-3 h-3 rounded-full bg-green-500"></span>
                         Operational
                       </>
                    ) : (
                       <>
                         <span className="w-3 h-3 rounded-full bg-red-500"></span>
                         Down
                       </>
                    )}
                 </div>
              </div>
              <div className="p-6 border rounded bg-card">
                 <div className="text-sm text-muted">Avg. Response Time</div>
                 <div className="text-2xl font-bold mt-2">
                    {website.status.length > 0
                      ? Math.round(website.status.reduce((acc, curr) => acc + curr.response_time_ms, 0) / website.status.length) + 'ms'
                      : '-'}
                 </div>
              </div>
              <div className="p-6 border rounded bg-card">
                 <div className="text-sm text-muted">Last Checked</div>
                 <div className="text-2xl font-bold mt-2 text-base">
                    {website.status.length > 0 && website.status[0] ? new Date(website.status[0].created_at).toLocaleString() : '-'}
                 </div>
              </div>
           </div>

           {/* History Table */}
           <div className="border rounded bg-card overflow-hidden">
              <div className="p-4 border-b bg-secondary/50 font-medium">History Log</div>
              <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left border-collapse">
                    <thead className="bg-secondary/20">
                       <tr>
                          <th className="p-4 font-medium border-b">Status</th>
                          <th className="p-4 font-medium border-b">Response Time</th>
                          <th className="p-4 font-medium border-b">Time</th>
                       </tr>
                    </thead>
                    <tbody>
                       {website.status.map((log) => (
                          <tr key={log.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                             <td className="p-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                   log.status === 'UP' 
                                   ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' 
                                   : 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800'
                                }`}>
                                   {log.status}
                                </span>
                             </td>
                             <td className="p-4">{log.response_time_ms}ms</td>
                             <td className="p-4 text-muted">{new Date(log.created_at).toLocaleString()}</td>
                          </tr>
                       ))}
                       {website.status.length === 0 && (
                          <tr>
                             <td colSpan={3} className="p-8 text-center text-muted">No history data available yet.</td>
                          </tr>
                       )}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
