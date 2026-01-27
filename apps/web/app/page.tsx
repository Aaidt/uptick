import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { CheckCircle2, Globe, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="container text-center py-24 lg:py-32 flex flex-col items-center justify-center gap-8 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl -z-10"></div>
          <div className="flex flex-col gap-6 max-w-4xl items-center relative z-10">
            <div className="rounded-full border px-4 py-1.5 text-sm font-medium bg-secondary/50 backdrop-blur-sm text-secondary-foreground">
              Now available in public beta
            </div>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter" style={{ lineHeight: 1.1 }}>
              Website monitoring <br /> <span className="text-gradient">reimagined.</span>
            </h1>
            <p className="text-xl text-muted text-center max-w-2xl leading-relaxed">
              Uptiq provides real-time insights into your implementation's performance and availability. 
              Simple, reliable, and designed for modern engineering teams.
            </p>
          </div>
          <div className="flex gap-4 mt-4">
            <Link href="/signup">
              <Button className="h-12 px-8 text-base shadow-lg shadow-primary/25">Start Monitoring Now</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm">
                Live Demo
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-20">
          <div className="grid gap-8 md:grid-cols-3" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
            <div className="p-8 rounded-lg border bg-card flex flex-col gap-4 hover:shadow-sm transition-shadow">
              <div className="p-3 border rounded w-fit">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Real-time Latency</h3>
              <p className="text-muted">
                Track your website's response time from multiple regions globally. 
                Get precise metrics to optimize performance.
              </p>
            </div>
            <div className="p-8 rounded-lg border bg-card flex flex-col gap-4 hover:shadow-sm transition-shadow">
              <div className="p-3 border rounded w-fit">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Instant Alerts</h3>
              <p className="text-muted">
                Receive notifications the second your site goes down. 
                Configure alerts for email, SMS, or Slack integrations.
              </p>
            </div>
            <div className="p-8 rounded-lg border bg-card flex flex-col gap-4 hover:shadow-sm transition-shadow">
              <div className="p-3 border rounded w-fit">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Global Coverage</h3>
              <p className="text-muted">
                Monitor uptime from verified nodes across North America, 
                Europe, and Asia Pacific regions.
              </p>
            </div>
          </div>
        </section>

        {/* Social Proof / Trust */}
        <section className="border-t bg-secondary/50 py-20">
          <div className="container text-center">
             <h2 className="text-3xl font-bold tracking-tight mb-8">Trusted by developers worldwide</h2>
             <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale">
                {/* Placeholders for logos */}
                <div className="font-bold text-xl">ACME Corp</div>
                <div className="font-bold text-xl">Globex</div>
                <div className="font-bold text-xl">Soylent Corp</div>
                <div className="font-bold text-xl">Initech</div>
             </div>
          </div>
        </section>
      </main>
      <footer className="border-t py-12">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <div style={{ width: "20px", height: "20px", background: "currentColor", borderRadius: "4px" }}></div>
            Uptiq
          </div>
          <p className="text-muted text-sm">
            &copy; {new Date().getFullYear()} Uptiq Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted">
             <Link href="#" className="hover:underline">Privacy</Link>
             <Link href="#" className="hover:underline">Terms</Link>
             <Link href="#" className="hover:underline">Twitter</Link>
             <Link href="#" className="hover:underline">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
