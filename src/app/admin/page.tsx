"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ScrollReveal } from "@/components/scroll-reveal";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if already logged in
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.push("/admin/dashboard");
      }
    };
    checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      if (data.session) {
        toast.success("Logged in successfully");
        router.push("/admin/dashboard");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to log in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-cream">
      <ScrollReveal className="w-full max-w-md">
        <div className="p-8 rounded-2xl border border-gold/20" style={{ background: "#3A2F28" }}>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-cream" style={{ fontFamily: "var(--font-playfair)" }}>
              Admin Access
            </h1>
            <p className="text-sm text-cream/60 mt-2" style={{ fontFamily: "var(--font-inter)" }}>
              Sign in to manage inquiries
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase text-cream/60" style={{ fontFamily: "var(--font-inter)" }}>
                Email
              </label>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-white/10 text-cream placeholder:text-cream/25 focus:border-gold/50"
                style={{ background: "rgba(255,255,255,0.05)", fontFamily: "var(--font-inter)" }}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase text-cream/60" style={{ fontFamily: "var(--font-inter)" }}>
                Password
              </label>
              <Input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-white/10 text-cream placeholder:text-cream/25 focus:border-gold/50"
                style={{ background: "rgba(255,255,255,0.05)", fontFamily: "var(--font-inter)" }}
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 mt-4 text-sm tracking-widest uppercase font-medium disabled:opacity-50"
              style={{
                background: "linear-gradient(135deg, #B8960C, #D4B44A)",
                color: "#3A2F28",
                fontFamily: "var(--font-inter)",
              }}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </div>
      </ScrollReveal>
    </div>
  );
}
