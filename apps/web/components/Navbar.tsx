import Link from "next/link";
import { Button } from "./ui/Button";

export function Navbar() {
  return (
    <nav className="border-b sticky top-0 z-50 backdrop-blur-md" style={{ backgroundColor: "var(--background)", background: "color-mix(in srgb, var(--background) 80%, transparent)" }}>
      <div className="container flex items-center justify-between" style={{ height: "4rem" }}>
        <Link href="/" className="font-bold flex items-center gap-2 text-xl">
          <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          Uptiq
        </Link>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
