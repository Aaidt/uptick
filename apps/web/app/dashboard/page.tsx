"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Plus, ArrowUpRight, Activity, AlertCircle } from "lucide-react";

interface Status {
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

export default function Dashboard() {
  const [websites, setWebsites] = useState<Website[]>([]);
  const [loading, setLoading] = useState(true);
  const [newUrl, setNewUrl] = useState("");
  const [adding, setAdding] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchWebsites();
  }, [router]);

  const fetchWebsites = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:3000/websites", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success === "true") {
        setWebsites(data.websites);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddWebsite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl) return;
    
    setAdding(true);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:3000/websites", {
        method: "POST",
        headers: { 
           "Content-Type": "application/json",
           Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ url: newUrl }),
      });
      const data = await res.json();
      if (data.success === "true") {
        setNewUrl("");
        fetchWebsites();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAdding(false);
    }
  };
  
  const getStatusColor = (status?: string) => {
    if (status === "UP") return "bg-green-500";
    if (status === "DOWN") return "bg-red-500";
    return "bg-gray-400";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container py-10">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
               <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
               <p className="text-muted">Manage your monitored websites.</p>
            </div>
            
            <form onSubmit={handleAddWebsite} className="flex gap-2 w-full md:w-auto">
               <Input 
                  placeholder="https://example.com" 
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="min-w-[250px]"
                  required
               />
               <Button type="submit" disabled={adding}>
                 <Plus className="w-4 h-4 mr-2" />
                 Add Website
               </Button>
            </form>
          </div>

          {loading ? (
             <div className="py-20 text-center text-muted">Loading...</div>
          ) : websites.length === 0 ? (
             <div className="py-20 text-center border rounded border-dashed flex flex-col items-center gap-4">
                <Activity className="w-10 h-10 text-muted opacity-50" />
                <div>
                   <h3 className="text-lg font-medium">No websites monitored</h3>
                   <p className="text-muted">Add a website URL above to start monitoring.</p>
                </div>
             </div>
          ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {websites.map((site) => {
                   const lastStatus = site.status && site.status.length > 0 ? site.status[0] : null;
                   
                   return (
                   <div key={site.id} className="group relative border rounded p-6 bg-card hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                      <div className="flex justify-between items-start mb-4">
                         <div className="p-2 border rounded bg-background">
                            {lastStatus?.status === 'DOWN' ? (
                               <AlertCircle className="w-5 h-5 text-red-500" />
                            ) : (
                               <Activity className="w-5 h-5" />
                            )}
                         </div>
                         <Button 
                             type="button"
                             variant="ghost" 
                             className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity z-10" 
                             onClick={(e) => {
                                  e.stopPropagation();
                                  router.push(`/website/${site.id}`);
                             }}
                         >
                            <ArrowUpRight className="w-4 h-4" />
                         </Button>
                      </div>
                      <h3 className="font-bold text-lg truncate mb-1" title={site.url}>{site.url}</h3>
                      <p className="text-xs text-muted">Added {new Date(site.created_at).toLocaleDateString()}</p>
                      
                      <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm">
                         <span className="flex items-center gap-2">
                            <span 
                                className="w-2 h-2 rounded-full" 
                                style={{ backgroundColor: lastStatus?.status === 'UP' ? '#22c55e' : (lastStatus?.status === 'DOWN' ? '#ef4444' : '#9ca3af') }}
                            ></span>
                            {lastStatus ? (lastStatus.status === 'UP' ? 'Operational' : 'Downtime') : 'No Data'}
                         </span>
                         <span className="text-muted">{lastStatus ? `${lastStatus.response_time_ms}ms` : '-'}</span>
                      </div>
                      
                      <div 
                        className="absolute inset-0 cursor-pointer" 
                        onClick={() => router.push(`/website/${site.id}`)}
                      />
                   </div>
                )})}
             </div>
          )}
        </div>
      </main>
    </div>
  );
}
