"use client";
import React from 'react';
import { 
  Activity, BarChart2, Globe, Settings, 
  Bell, ChevronRight, Plus, Search, Command,
  LayoutGrid, Clock, Shield
} from 'lucide-react';

export default function DashboardLayout ({ children }: { children: React.ReactNode }) {
  return (
  <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
    {/* Sidebar */}
    <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col border-r border-slate-800">
      <div className="p-6 flex items-center gap-3 text-white">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Shield size={18} strokeWidth={2.5} />
        </div>
        <span className="font-bold tracking-tight text-lg">Uptiq</span>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 px-2">Monitoring</p>
        {[
          { icon: Activity, label: "Incidents", href: "/dashboard" },
          { icon: Globe, label: "Monitors", active: true, href: "/dashboard/websites" },
          { icon: BarChart2, label: "Analytics", href: "#" },
          { icon: Bell, label: "Alerts", href: "#" },
          { icon: LayoutGrid, label: "Status Pages", href: "#" },
        ].map((item) => (
          <a key={item.label} href={item.href} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${item.active ? 'bg-slate-800 text-white shadow-sm' : 'hover:bg-slate-800/50 hover:text-slate-200'}`}>
            <item.icon size={18} />
            {item.label}
          </a>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800/50 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold ring-1 ring-indigo-500/40">JD</div>
          <div className="text-xs">
            <p className="text-white font-medium">John Doe</p>
            <p className="text-slate-500">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>

    {/* Main Content Area */}
    <main className="flex-1 flex flex-col overflow-hidden bg-white">
      <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Dashboards</span>
          <ChevronRight size={14} />
          <span className="text-slate-900 font-medium">Global Overview</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={16} />
            <input placeholder="Search..." className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all outline-none w-64 placeholder:text-slate-400" />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 bg-white px-2 py-0.5 rounded-md text-[10px] text-slate-400 font-bold border border-slate-200 shadow-sm">⌘K</kbd>
          </div>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-black transition-all shadow-lg shadow-slate-200 hover:-translate-y-0.5 active:translate-y-0">
            <Plus size={16} /> Create Monitor
          </button>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto p-8 bg-slate-50">{children}</div>
    </main>
  </div>
  )
}
