"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Navbar } from "@/components/Navbar";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("http://localhost:3000/user/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      console.log(res)
      const data = await res.json();
      if (data.success === "true") {
        router.push("/login");
      } else {
        setError(data.message || "Signup failed");
      }
    } catch (err) {
      console.log(err)
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md p-8 border rounded shadow-sm bg-card">
          <div className="flex flex-col gap-2 text-center mb-6">
            <h1 className="text-2xl font-bold">Create an account</h1>
            <p className="text-sm text-muted">Enter your details to get started</p>
          </div>
          
          {error && <div className="mb-4 p-2 text-sm rounded border border-red-200 text-center" style={{ color: 'var(--destructive)', borderColor: 'var(--destructive)', backgroundColor: 'transparent' }}>{error}</div>}
          
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Username</label>
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="johndoe"
                required
              />
            </div>
             <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="******"
                required
              />
            </div>
            <Button type="submit" className="w-full mt-2" disabled={loading}>
              {loading ? "Creating..." : "Sign Up"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-muted">
            Already have an account? <Link href="/login" className="underline text-foreground">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
