"use client";
import React from 'react';
import { Globe, ArrowLeft, CheckCircle, AlertOctagon } from 'lucide-react';
import Link from 'next/link';

const SiteStats = () => (
  <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
    {/* Breadcrumbs / Back */}
    <div>
        <Link href="/dashboard/websites" className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors mb-6">
            <ArrowLeft size={16} className="mr-2" /> Back to Monitors
        </Link>
        
        <div className="flex items-center justify-between">
        <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm ring-4 ring-slate-50">
            <Globe size={28} strokeWidth={1.5} />
            </div>
            <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Main API</h1>
            <p className="text-slate-500 font-medium text-sm flex items-center gap-2 mt-1">
                <span className="font-mono text-slate-400">api.uptiq.com</span> 
                <span className="text-slate-300">•</span> 
                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded textxs font-bold">30s interval</span>
            </p>
            </div>
        </div>
        <div className="flex gap-3">
             <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                Pause
            </button>
            <button className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                Edit Monitor
            </button>
        </div>
        </div>
    </div>

    {/* Uptime Visualizer Component */}
    <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm ring-1 ring-slate-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            Availability 
            <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-[10px]">24H</span>
        </h3>
        <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100 flex items-center gap-2">
            <CheckCircle size={14} /> 99.98% Uptime
        </span>
      </div>
      
      {/* Bars */}
      <div className="flex gap-[3px] h-16 items-end">
        {Array.from({ length: 60 }).map((_, i) => {
            // Emulate some downtime
            const isDown = i === 45 || i === 46;
            return (
            <div 
                key={i} 
                className={`flex-1 rounded-sm ${isDown ? 'bg-red-500 h-full' : 'bg-green-400 h-full hover:bg-green-500'} opacity-80 hover:opacity-100 cursor-pointer transition-all hover:scale-y-110 origin-bottom`}
                title={isDown ? "Down - 14:32" : "Up - 14:00"}
            />
            )
        })}
      </div>
      
      <div className="flex justify-between mt-4 text-xs text-slate-400 font-bold uppercase tracking-wider border-t border-slate-50 pt-4">
        <span>24 hours ago</span>
        <span>Today, 10:45 AM</span>
      </div>
    </div>

    {/* Metric Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { label: "Avg. Response Time", value: "42ms", trend: "-2ms", status: "good" },
        { label: "SSL Expiry", value: "242 Days", trend: "Valid", status: "good" },
        { label: "Last Incident", value: "14 Days ago", trend: "Resolved", status: "neutral" },
      ].map((card) => (
        <div key={card.label} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:border-indigo-100 hover:shadow-md transition-all group">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex justify-between">
              {card.label}
              {card.status === 'good' && <CheckCircle size={14} className="text-green-500" />}
              {card.status === 'neutral' && <AlertOctagon size={14} className="text-slate-300" />}
          </p>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">{card.value}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${card.status === 'good' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'}`}>
                {card.trend}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function WebsiteDetailsPage({ params }: { params: { id: string } }) {
    // In a real app, use params.id to fetch data
    return <SiteStats />;
}