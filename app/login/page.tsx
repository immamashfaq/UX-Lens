"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Mail, Lock, User, ShieldAlert } from "lucide-react";

type AuthMode = "login" | "register";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const toggleMode = () => {
    setError(null);
    setMode(prev => (prev === "login" ? "register" : "login"));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload = mode === "login" ? { email, password } : { name, email, password };
      
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Authentication failed. Please verify credentials.");
      }

      // Successful login/registration, force window refresh to reset global auth state in Navbar
      router.refresh();
      router.push("/");
      
      // Delay window reload slightly to let router navigation initialize
      setTimeout(() => {
        window.location.href = "/";
      }, 300);
      
    } catch (err: any) {
      setError(err.message || "Failed to process request.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4 sm:px-6">
      {/* Back button */}
      <div className="mb-8">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-xs font-sans font-bold uppercase tracking-widest text-ink-muted hover:text-ink transition-colors focus-visible:ring-1 focus-visible:ring-accent-gold focus:outline-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Landing</span>
        </Link>
      </div>

      {/* Main card */}
      <div className="border border-border-editorial bg-surface/50 p-8 sm:p-10 rounded-sm relative shadow-sm">
        {/* Editorial watermark markings */}
        <div className="absolute top-4 right-4 text-[9px] font-mono text-ink-muted/30 uppercase">
          Reg. No // 05
        </div>

        {/* Tab triggers */}
        <div className="flex border-b border-border-editorial mb-8">
          <button
            onClick={() => mode !== "login" && toggleMode()}
            className={`flex-1 pb-3 text-center font-serif text-sm font-bold uppercase tracking-wider transition-colors focus:outline-none ${
              mode === "login"
                ? "border-b-2 border-accent-gold text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => mode !== "register" && toggleMode()}
            className={`flex-1 pb-3 text-center font-serif text-sm font-bold uppercase tracking-wider transition-colors focus:outline-none ${
              mode === "register"
                ? "border-b-2 border-accent-gold text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form header */}
        <div className="text-center mb-8 space-y-2">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-ink">
            {mode === "login" ? "User Authentication" : "Register Workspace"}
          </h2>
          <p className="font-sans text-xs text-ink-muted leading-relaxed">
            {mode === "login" 
              ? "Access your private UXLens audit directory."
              : "Register to unlock an isolated website performance log."
            }
          </p>
        </div>

        {/* Form panel */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Form error block */}
          {error && (
            <div className="p-3 bg-accent-red/10 border border-accent-red/20 text-accent-red text-[11px] font-sans font-bold uppercase tracking-wide rounded-sm flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Name input (register mode only) */}
          {mode === "register" && (
            <div className="space-y-1.5">
              <label htmlFor="auth-name" className="block text-[10px] font-sans font-bold uppercase tracking-widest text-ink-muted">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-ink-muted">
                  <User className="w-4 h-4" />
                </span>
                <input
                  id="auth-name"
                  type="text"
                  required
                  placeholder="e.g. Samuel Green"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-surface border border-border-editorial hover:border-border-editorial-focus focus:border-border-editorial-focus px-4 py-2.5 pl-10 text-xs font-sans text-ink placeholder-ink-muted/40 rounded-sm focus:outline-none focus:ring-1 focus:ring-accent-gold transition-colors"
                />
              </div>
            </div>
          )}

          {/* Email input */}
          <div className="space-y-1.5">
            <label htmlFor="auth-email" className="block text-[10px] font-sans font-bold uppercase tracking-widest text-ink-muted">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-ink-muted">
                <Mail className="w-4 h-4" />
              </span>
              <input
                id="auth-email"
                type="email"
                required
                placeholder="e.g. editor@uxlens.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-surface border border-border-editorial hover:border-border-editorial-focus focus:border-border-editorial-focus px-4 py-2.5 pl-10 text-xs font-sans text-ink placeholder-ink-muted/40 rounded-sm focus:outline-none focus:ring-1 focus:ring-accent-gold transition-colors"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1.5">
            <label htmlFor="auth-password" className="block text-[10px] font-sans font-bold uppercase tracking-widest text-ink-muted">
              Password Key
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-ink-muted">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="auth-password"
                type="password"
                required
                placeholder="Enter password key"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-surface border border-border-editorial hover:border-border-editorial-focus focus:border-border-editorial-focus px-4 py-2.5 pl-10 text-xs font-sans text-ink placeholder-ink-muted/40 rounded-sm focus:outline-none focus:ring-1 focus:ring-accent-gold transition-colors"
              />
            </div>
          </div>

          {/* Submit Trigger */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 flex items-center justify-center gap-2 px-5 py-3.5 border border-ink bg-ink text-bg hover:bg-bg hover:text-ink transition-all duration-300 font-sans text-xs font-bold uppercase tracking-widest rounded-sm focus:outline-none cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-accent-gold" />
                <span>Processing Registry...</span>
              </>
            ) : (
              <span>{mode === "login" ? "Authenticate User" : "Activate Workspace"}</span>
            )}
          </button>
        </form>

        {/* Demo credentials tip for reviewer */}
        {mode === "login" && (
          <div className="mt-6 pt-4 border-t border-border-editorial/60 text-center text-[9px] font-sans font-bold uppercase tracking-wider text-ink-muted leading-relaxed">
            Note: You can register any mock account to test, or use credentials:
            <br />
            <span className="text-ink">test@uxlens.com</span> with password <span className="text-ink">password</span>
          </div>
        )}
      </div>
    </div>
  );
}
