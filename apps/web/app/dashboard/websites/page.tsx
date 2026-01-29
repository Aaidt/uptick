"use client";
import React from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

const SiteOverview = () => (
  <div className="space-y-6 max-w-7xl mx-auto">
    <div className="flex justify-between items-end">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Uptime Monitors</h1>
        <p className="text-slate-500 mt-1">Monitoring 12 services across 3 regions.</p>
      </div>
      <div className="flex gap-3">
        <span className="flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-bold border border-green-100 shadow-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" /> 11 Up
        </span>
        <span className="flex items-center gap-2 px-4 py-1.5 bg-red-50 text-red-700 rounded-full text-sm font-bold border border-red-100 shadow-sm">
          <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]" /> 1 Down
        </span>
      </div>
    </div>

    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm ring-1 ring-slate-100">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-xs">
          <tr>
            <th className="px-6 py-4">Monitor</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Availability (30d)</th>
            <th className="px-6 py-4">Avg. Latency</th>
            <th className="px-6 py-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            { id: "1", name: "Main API", url: "api.uptiq.com", status: "Up", uptime: "99.99%", latency: "42ms" },
            { id: "2", name: "Marketing Site", url: "uptiq.com", status: "Up", uptime: "100%", latency: "124ms" },
            { id: "3", name: "Auth Service", url: "auth.uptiq.com", status: "Down", uptime: "98.42%", latency: "0ms" },
            { id: "4", name: "Worker Nodes", url: "worker-eu.uptiq.com", status: "Up", uptime: "99.95%", latency: "89ms" },
          ].map((site) => (
            <tr key={site.name} className="hover:bg-slate-50/80 transition-colors group">
              <td className="px-6 py-4">
                 <Link href={`/dashboard/website/${site.id}`} className="block">
                  <p className="font-bold text-slate-900 text-base">{site.name}</p>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{site.url}</p>
                </Link>
              </td>
              <td className="px-6 py-4">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border ${
                  site.status === 'Up' 
                    ? 'bg-green-50 text-green-700 border-green-100' 
                    : 'bg-red-50 text-red-700 border-red-100'
                }`}>
                  {site.status === 'Up' && <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2" />}
                  {site.status === 'Down' && <div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2" />}
                  {site.status}
                </span>
              </td>
              <td className="px-6 py-4 font-bold text-slate-700">{site.uptime}</td>
              <td className="px-6 py-4 text-slate-500 font-mono text-xs">{site.latency}</td>
              <td className="px-6 py-4 text-right">
                <Link href={`/dashboard/website/${site.id}`}>
                  <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-indigo-600">
                    <ChevronRight size={18} />
                  </button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default function WebsitesPage() {
  return <SiteOverview />;
}