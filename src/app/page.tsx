import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Shield, Infinity, BanknoteX, AlertTriangle, Ghost, Zap } from "lucide-react";
import { supportedConversions } from "@/lib/conversions";
import FormatSelector from "@/components/FormatSelector";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const images = supportedConversions.filter(c => c.category === 'image');
  const videoAudio = supportedConversions.filter(c => c.category === 'video' || c.category === 'audio');

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20 transition-colors duration-300">
      <nav className="border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 font-extrabold text-2xl tracking-tighter hover:opacity-90 transition-opacity">
            <div className="relative flex items-center justify-center w-10 h-10 overflow-hidden rounded-xl">
              <img src="/ghost-logo.png" alt="GhostConverter Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-foreground">
              Ghost<span className="text-primary font-black">Converter</span>
            </span>
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
             <ThemeToggle />
             <span className="hidden sm:flex items-center gap-1.5 bg-primary text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md cursor-default">
               <Shield size={14} className="text-white" /> SECURE LOCAL ENGINE
             </span>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-8 backdrop-blur-sm">
          <Sparkles size={16} className="text-primary" /> 100% Client-Side Processing
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground mb-6 leading-tight">
          The <span className="text-primary italic">Invisible</span> <br className="hidden md:block" />
          <span className="text-foreground">
            File Converter.
          </span>
        </h1>
        
        <p className="text-xl text-muted-foreground mb-14 max-w-2xl mx-auto font-medium">
          Convert files directly in your browser. No uploads. No servers. No file size limits. Always free.
        </p>

        {/* Mad-Lib Format Selector */}
        <div className="mb-20">
          <FormatSelector />
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-20">
          <div className="group flex flex-col items-center gap-3 p-6 rounded-3xl bg-card border border-transparent shadow-sm hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
            <div className="p-4 bg-primary/10 text-primary rounded-2xl group-hover:scale-110 transition-transform"><Ghost size={28} /></div>
            <span className="text-sm font-bold text-foreground">Files Leave No Trace</span>
            <p className="text-xs text-muted-foreground leading-relaxed">Your files never touch our servers. Zero upload time. 100% private.</p>
          </div>
          <div className="group flex flex-col items-center gap-3 p-6 rounded-3xl bg-card border border-transparent shadow-sm hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
            <div className="p-4 bg-primary/10 text-primary rounded-2xl group-hover:scale-110 transition-transform"><Infinity size={28} /></div>
            <span className="text-sm font-bold text-foreground">Unlimited File Size</span>
            <p className="text-xs text-muted-foreground leading-relaxed">Convert massive files. Constrained only by your device's memory.</p>
          </div>
          <div className="group flex flex-col items-center gap-3 p-6 rounded-3xl bg-card border border-transparent shadow-sm hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
            <div className="p-4 bg-primary/10 text-primary rounded-2xl group-hover:scale-110 transition-transform"><BanknoteX size={28} /></div>
            <span className="text-sm font-bold text-foreground">Zero Paywalls Ever</span>
            <p className="text-xs text-muted-foreground leading-relaxed">No subscriptions, no watermarks, no "pro" tiers to unlock.</p>
          </div>
        </div>

          {/* All available tools as small pills for SEO crawling */}
        <div className="max-w-4xl mx-auto text-left bg-card p-8 rounded-3xl border border-transparent shadow-sm backdrop-blur-sm">
          <h2 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
            <Zap className="text-primary" size={20} /> Supported Conversions
          </h2>
          
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Image</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {images.map(c => (
              <Link 
                key={c.from+c.to}
                href={`/${c.from}-to-${c.to}`} 
                className="text-sm font-medium text-muted-foreground hover:text-foreground bg-background border border-transparent hover:border-primary hover:bg-primary/5 px-4 py-2 rounded-xl transition-all shadow-sm"
              >
                <span className="font-bold">{c.from.toUpperCase()}</span> → <span className="font-bold">{c.to.toUpperCase()}</span>
              </Link>
            ))}
          </div>
        </div>

      </main>

      <footer className="border-t border-border py-10 text-center text-muted-foreground text-sm bg-background">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="flex items-center gap-2 justify-center"><Ghost size={14}/> © {new Date().getFullYear()} GhostConverter. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
