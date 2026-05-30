"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
        console.error("Failed to check auth status:", err);
      } finally {
        setLoading(false);
      }
    }
    checkSession();
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (res.ok) {
        setUser(null);
        router.refresh();
        window.location.href = "/";
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-editorial bg-bg/85 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2.5 focus-visible:ring-2 focus-visible:ring-accent-gold focus:outline-none"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-sm bg-accent-gold text-bg font-serif font-semibold text-lg border border-border-editorial">
            U
          </div>
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink flex items-center gap-1.5">
            UXLens
            <span className="hidden sm:inline text-[10px] uppercase font-sans tracking-widest font-semibold border border-accent-gold/40 text-accent-gold px-1.5 py-0.5 rounded-sm">
              Editorial Eye
            </span>
          </span>
        </Link>

        {/* Navigation items - Anchor links on landing page, otherwise normal links */}
        <nav className="flex items-center gap-4 sm:gap-6">
          <ul className="hidden md:flex items-center gap-6 text-sm font-sans font-medium tracking-wide">
            <li>
              <Link 
                href={isHome ? "#features" : "/#features"} 
                className="text-ink-muted hover:text-ink transition-colors duration-150 relative py-1 focus-visible:ring-2 focus-visible:ring-accent-gold focus:outline-none"
              >
                Features
              </Link>
            </li>
            <li>
              <Link 
                href={isHome ? "#preview" : "/#preview"} 
                className="text-ink-muted hover:text-ink transition-colors duration-150 relative py-1 focus-visible:ring-2 focus-visible:ring-accent-gold focus:outline-none"
              >
                Preview
              </Link>
            </li>
            <li>
              <Link 
                href={isHome ? "#method" : "/#method"} 
                className="text-ink-muted hover:text-ink transition-colors duration-150 relative py-1 focus-visible:ring-2 focus-visible:ring-accent-gold focus:outline-none"
              >
                Method
              </Link>
            </li>
          </ul>

          <div className="h-6 w-px bg-border-editorial hidden md:block" />

          {/* Theme Toggle & Auth Buttons */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            
            {loading ? (
              <div className="w-14 h-8 bg-surface/50 border border-border-editorial animate-pulse rounded-sm" />
            ) : user ? (
              <div className="flex items-center gap-2.5">
                <span className="hidden sm:inline font-sans text-[10px] font-bold uppercase tracking-wider text-ink bg-surface/80 border border-border-editorial px-2.5 py-2.5 rounded-sm">
                  {user.name || user.email.split("@")[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-3.5 py-2.5 border border-border-editorial hover:border-border-editorial-focus bg-surface text-ink hover:bg-surface-hover font-sans text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer transition-colors focus:outline-none"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-3.5 py-2.5 border border-ink bg-ink text-bg hover:bg-bg hover:text-ink font-sans text-xs font-bold uppercase tracking-wider rounded-sm transition-colors duration-300 focus:outline-none"
              >
                Sign In
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
