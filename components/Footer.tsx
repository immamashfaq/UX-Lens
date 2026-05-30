import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-editorial bg-surface/50 py-12 sm:py-16 text-ink-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12">
          
          {/* Main info block */}
          <div className="md:col-span-6 space-y-4">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2.5 focus-visible:ring-2 focus-visible:ring-accent-gold focus:outline-none"
            >
              <div className="flex items-center justify-center w-6 h-6 rounded-sm bg-accent-gold text-bg font-serif font-semibold text-xs border border-border-editorial">
                U
              </div>
              <span className="font-serif text-lg font-bold tracking-tight text-ink">
                UXLens
              </span>
            </Link>
            <p className="font-sans text-xs sm:text-sm text-ink-muted leading-relaxed max-w-sm">
              AI-assisted UX auditing for modern web experiences. We evaluate layout usability, design systems, and compliance guidelines with an editorial eye.
            </p>
          </div>

          {/* Quick links block */}
          <div className="md:col-span-3 space-y-3.5">
            <h5 className="font-sans text-xs uppercase tracking-widest font-bold text-ink">
              Navigation
            </h5>
            <ul className="space-y-2 text-xs font-medium font-sans">
              <li>
                <Link href="#features" className="hover:text-ink transition-colors">
                  Key Modules
                </Link>
              </li>
              <li>
                <Link href="#preview" className="hover:text-ink transition-colors">
                  Sample Dashboard
                </Link>
              </li>
              <li>
                <Link href="#method" className="hover:text-ink transition-colors">
                  Scanned Pipeline
                </Link>
              </li>
            </ul>
          </div>

          {/* Design catalog indices */}
          <div className="md:col-span-3 space-y-3.5">
            <h5 className="font-sans text-xs uppercase tracking-widest font-bold text-ink">
              Standards
            </h5>
            <ul className="space-y-2 text-xs font-medium font-sans">
              <li>
                <span className="hover:text-ink transition-colors cursor-default">
                  WCAG 2.1 Compliance
                </span>
              </li>
              <li>
                <span className="hover:text-ink transition-colors cursor-default">
                  Nielsen Usability Heuristics
                </span>
              </li>
              <li>
                <span className="hover:text-ink transition-colors cursor-default">
                  Fitts&apos;s Layout Theorems
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal & Meta metrics */}
        <div className="border-t border-border-editorial/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] tracking-wider uppercase font-bold text-ink-muted/65">
            &copy; {currentYear} UXLens. All rights reserved. Prepared for professional review.
          </p>
          <div className="flex items-center gap-4 text-[10px] uppercase font-sans tracking-widest font-bold">
            <span className="text-accent-gold">System Status: Active</span>
            <span className="w-1 h-1 rounded-full bg-accent-gold" />
            <span>Ver. 1.0.0</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
