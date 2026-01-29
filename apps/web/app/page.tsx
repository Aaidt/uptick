"use client";

import React, { useState, useEffect } from "react";
import Link from 'next/link';
import { 
  ShieldCheck, ArrowRight, CheckCircle2, XCircle, 
  Layout, ChevronRight, Globe, Clock, Bell, Menu, X, Play,
  LucideIcon
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/80 backdrop-blur-md border-b border-gray-200 py-3" : "bg-transparent py-5"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <ShieldCheck size={20} strokeWidth={2.5} />
            </div>
            <span>Uptiq</span>
          </Link>
          <div className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-slate-600">
            <Link href="#" className="hover:text-black transition-colors">Product</Link>
            <Link href="#" className="hover:text-black transition-colors">Pricing</Link>
            <Link href="#" className="hover:text-black transition-colors">Docs</Link>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/login" className="text-[15px] font-medium text-slate-600 hover:text-black transition-colors px-4 py-2">
            Sign in
          </Link>
          <Link href="/signup" className="group bg-slate-900 text-white px-5 py-2.5 rounded-lg text-[15px] font-semibold hover:bg-black transition-all hover:-translate-y-0.5 shadow-md flex items-center gap-2">
            Start for free
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <button className="lg:hidden text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 p-6 flex flex-col gap-4 shadow-xl lg:hidden">
          <Link href="#" className="text-lg font-medium text-slate-900">Product</Link>
          <Link href="#" className="text-lg font-medium text-slate-900">Pricing</Link>
          <Link href="#" className="text-lg font-medium text-slate-900">Docs</Link>
          <hr className="border-gray-100" />
          <Link href="/login" className="text-lg font-medium text-slate-900">Sign in</Link>
          <Link href="/signup" className="bg-indigo-600 text-white px-5 py-3 rounded-lg text-center font-semibold">Start for free</Link>
        </div>
      )}
    </nav>
  );
};

interface FeatureItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureItem = ({ icon: Icon, title, description }: FeatureItemProps) => (
  <div className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300">
    <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-900 mb-4 group-hover:scale-110 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
      <Icon size={24} />
    </div>
    <h3 className="font-bold text-lg text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 text-[15px] leading-relaxed">{description}</p>
  </div>
);

// --- Main Page ---

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[100px] opacity-60 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[100px] opacity-60 translate-y-1/4 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900 leading-[1.1]">
            Radically better <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">uptime monitoring.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            We call you when your website goes down. Get 30-second checks, 
            screenshots of errors, and unlimited alerts.
            <span className="text-slate-900 font-semibold block mt-2">Start for free. No credit card required.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/signup" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all text-lg flex items-center justify-center gap-2 shadow-xl shadow-indigo-200 hover:-translate-y-1">
              Start monitoring in 30s
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-600 font-semibold border border-slate-200 rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-all text-lg flex items-center justify-center gap-2">
              <Play size={18} fill="currentColor" className="opacity-50" />
              Book a demo
            </button>
          </div>

          {/* Social Proof */}
          <div className="pt-8 border-t border-slate-100 max-w-3xl mx-auto">
             <p className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-6">
              Trusted by engineering teams at
            </p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Simple Text Placeholders for Logos to keep it clean */}
               <span className="text-xl font-bold font-serif">ACME</span>
               <span className="text-xl font-bold tracking-tighter">Globex</span>
               <span className="text-xl font-black italic">Soylent</span>
               <span className="text-xl font-bold font-mono">Initech</span>
               <span className="text-xl font-semibold">Massive Dynamic</span>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="px-6 mb-20">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-2xl bg-slate-900 p-2 sm:p-4 shadow-2xl ring-1 ring-slate-900/10">
            {/* Window Controls */}
            <div className="absolute top-0 left-0 right-0 h-10 bg-slate-800 rounded-t-2xl flex items-center px-4 gap-2 z-10">
               <div className="w-3 h-3 rounded-full bg-red-500" />
               <div className="w-3 h-3 rounded-full bg-yellow-500" />
               <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>

            {/* Dashboard Mockup Content */}
            <div className="bg-slate-950 rounded-xl pt-10 overflow-hidden min-h-[400px] md:min-h-[600px] border border-slate-800 relative">
               
               {/* Sidebar */}
               <div className="absolute left-0 top-10 bottom-0 w-64 border-r border-slate-800 bg-slate-900 hidden md:flex flex-col p-4">
                  <div className="mb-8 px-2">
                    <div className="h-6 w-24 bg-slate-800 rounded animate-pulse"></div>
                  </div>
                  <div className="space-y-2">
                     {[1,2,3,4,5].map(i => (
                       <div key={i} className={`h-8 w-full rounded flex items-center px-3 ${i === 1 ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400' : 'text-slate-500'}`}>
                         <div className="h-2 w-2 rounded-full bg-current mr-3"></div>
                         <div className="h-2 w-20 bg-current opacity-40 rounded"></div>
                       </div>
                     ))}
                  </div>
               </div>

               {/* Main Content Area */}
               <div className="md:ml-64 p-6 md:p-10 text-slate-300">
                  <div className="flex justify-between items-end mb-8 border-b border-slate-800 pb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">Production API</h2>
                      <div className="flex items-center gap-2 text-sm text-green-400">
                        <CheckCircle2 size={16} />
                        <span>Up • Checked 2s ago</span>
                      </div>
                    </div>
                    <div className="text-right">
                       <div className="text-3xl font-mono font-bold text-white">99.99%</div>
                       <div className="text-sm text-slate-500">Uptime (30 days)</div>
                    </div>
                  </div>

                  {/* Chart Replica */}
                  <div className="h-48 flex items-end justify-between gap-1 mb-10">
                     {[...Array(40)].map((_, i) => {
                       const height = Math.random() > 0.9 ? '30%' : '100%';
                       const color = height === '30%' ? 'bg-red-500' : 'bg-green-500';
                       return (
                         <div key={i} className={`w-full ${color} rounded-sm opacity-80 hover:opacity-100 transition-opacity`} style={{ height: height === '100%' ? `${80 + Math.random() * 20}%` : '20%' }}></div>
                       )
                     })}
                  </div>

                  {/* Incident List */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded border border-slate-800">
                       <div className="flex items-center gap-4">
                          <CheckCircle2 className="text-green-500" />
                          <div>
                            <div className="text-white font-medium">Resolution: Database connection restored</div>
                            <div className="text-xs text-slate-500">Today, 10:42 AM</div>
                          </div>
                       </div>
                       <span className="text-xs font-mono text-slate-500">241ms</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded border border-slate-800">
                       <div className="flex items-center gap-4">
                          <XCircle className="text-red-500" />
                          <div>
                            <div className="text-white font-medium">Incident: Connection timeout</div>
                            <div className="text-xs text-slate-500">Today, 10:38 AM</div>
                          </div>
                       </div>
                       <span className="text-xs font-mono text-slate-500">Timeout</span>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-slate-50/50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">Everything you need to monitor your infrastructure.</h2>
            <p className="text-lg text-slate-500">Stop guessing if your site is online. Get the complete picture with our advanced monitoring tools.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureItem 
              icon={Globe} 
              title="Global Monitoring" 
              description="Check your uptime from 30+ locations around the world to ensure local availability."
            />
            <FeatureItem 
              icon={Layout} 
              title="Screenshots & Logs" 
              description="We capture screenshots and response logs for every failure so you know exactly what broke."
            />
            <FeatureItem 
              icon={Bell} 
              title="Instant Alerts" 
              description="Get notified via Email, SMS, Slack, Teams, or PagerDuty the second downtime is detected."
            />
            <FeatureItem 
              icon={Clock} 
              title="30-Second Checks" 
              description="While others check every 5 minutes, we check every 30 seconds. Know sooner, fix sooner."
            />
          </div>
        </div>
      </section>

      {/* Comparison Section - The "Better Stack" Vibe */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why upgrade from the incumbents?</h2>
            <p className="text-slate-500">Modern teams need modern observability.</p>
          </div>

          <div className="rounded-[2.5rem] overflow-hidden bg-slate-900 text-white shadow-2xl flex flex-col md:flex-row ring-1 ring-slate-900">
            {/* Left Side: The Old Way */}
            <div className="flex-1 p-12 md:p-16 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-32 bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />
              <h4 className="text-slate-400 font-bold uppercase text-xs tracking-[0.2em] mb-10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                Legacy Solutions
              </h4>
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-start gap-4 opacity-60">
                  <XCircle className="text-rose-500 shrink-0 mt-1" size={24} />
                  <div>
                    <span className="font-bold text-xl block mb-1">Separate Tools</span>
                    <p className="text-slate-400 text-sm leading-relaxed">You need one tool for uptime, another for logs, and another for on-call.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 opacity-60">
                  <XCircle className="text-rose-500 shrink-0 mt-1" size={24} />
                  <div>
                    <span className="font-bold text-xl block mb-1">Slow Checks</span>
                    <p className="text-slate-400 text-sm leading-relaxed">5-minute check intervals mean you're the last to know.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 opacity-60">
                  <XCircle className="text-rose-500 shrink-0 mt-1" size={24} />
                  <div>
                    <span className="font-bold text-xl block mb-1">Expensive</span>
                    <p className="text-slate-400 text-sm leading-relaxed">Pay per seat, pay per monitor, pay per feature.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Side: The New Way */}
            <div className="flex-1 p-12 md:p-16 bg-gradient-to-br from-indigo-600 to-blue-700 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-white/10 blur-[100px] rounded-full pointer-events-none" />
              
              <h4 className="text-indigo-100 font-bold uppercase text-xs tracking-[0.2em] mb-10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-200"></span>
                Uptiq
              </h4>
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-white shrink-0 mt-1" size={24} />
                  <div>
                    <span className="font-bold text-xl block mb-1">All-in-one Platform</span>
                    <p className="text-indigo-100 text-sm leading-relaxed">Uptime, status pages, and incident management in one place.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-white shrink-0 mt-1" size={24} />
                  <div>
                    <span className="font-bold text-xl block mb-1">30-Second Checks</span>
                    <p className="text-indigo-100 text-sm leading-relaxed">The fastest checks in the industry, included in the free plan.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                   <div className="bg-white/20 p-1 rounded-full shrink-0 mt-1">
                      <CheckCircle2 className="text-white" size={16} />
                   </div>
                  <div>
                    <span className="font-bold text-xl block mb-1">Fair Pricing</span>
                    <p className="text-indigo-100 text-sm leading-relaxed">Unlimited seats. Pay only for what you monitor.</p>
                  </div>
                </div>
              </div>

              <Link href="/signup" className="mt-12 w-full py-4 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 text-lg shadow-lg">
                Start for free <ChevronRight size={20} strokeWidth={3} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 px-6 text-center border-t border-slate-100 bg-slate-50/50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-6 text-slate-900 tracking-tight">Ready to monitor your stack?</h2>
          <p className="text-lg text-slate-500 mb-10 max-w-lg mx-auto">Join thousands of engineering teams who rely on Uptiq for their uptime monitoring.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all text-lg shadow-lg shadow-indigo-200">
              Get started for free
            </Link>
            <div className="text-sm text-slate-400 font-medium">
               Up to 50 monitors free forever
            </div>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-12 border-t border-slate-200 text-center text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-2 font-bold text-slate-700">
            <div className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center text-slate-500">
              <ShieldCheck size={14} />
            </div>
            <span>Uptiq</span>
          </div>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-slate-600">Terms</Link>
            <Link href="#" className="hover:text-slate-600">Privacy</Link>
            <Link href="#" className="hover:text-slate-600">Status</Link>
            <Link href="#" className="hover:text-slate-600">Contact</Link>
          </div>
           <div>
             &copy; 2024 Uptiq Inc.
           </div>
        </div>
      </footer>
    </div>
  );
}