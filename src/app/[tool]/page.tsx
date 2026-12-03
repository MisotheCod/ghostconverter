import { supportedConversions, getConversionBySlug } from "@/lib/conversions";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Lock, Shield } from "lucide-react";
import Link from "next/link";
import ConverterWrapper from "@/components/ConverterWrapper";

type Props = {
  params: Promise<{ tool: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const paramsData = await params
  const conversion = getConversionBySlug(paramsData.tool);
  if (!conversion) return {};

  if (paramsData.tool === "png-to-webp") {
    return {
      title: "PNG to WebP Converter (Free, No Uploads) | GhostConverter",
      description: "Convert PNG images to WebP for free. Drop in your PNGs and download WebP files directly in your browser. No uploads, account, or watermark.",
      alternates: { canonical: "/png-to-webp" },
    };
  }

  const From = conversion.from.toUpperCase();
  const To = conversion.to.toUpperCase();

  return {
    title: `Convert ${From} to ${To} Free Online | No Limits, Zero Server | GhostConverter`,
    alternates: { canonical: `/${conversion.from}-to-${conversion.to}` },
    description: conversion.description + " 100% Client-side processing means your files never leave your computer. Unlimited file size, totally free.",
  };
}

export function generateStaticParams() {
  return supportedConversions.map((conv) => ({
    tool: `${conv.from}-to-${conv.to}`,
  }));
}

export default async function ToolPage({ params }: Props) {
  const paramsData = await params
  const conversion = getConversionBySlug(paramsData.tool);
  
  if (!conversion) {
    notFound();
  }

  const From = conversion.from.toUpperCase();
  const To = conversion.to.toUpperCase();

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-blue-200">
      
      {/* Navbar Minimal */}
      <nav className="border-b border-slate-200 bg-white shadow-sm">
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
             <span className="hidden sm:flex items-center gap-1.5 bg-primary text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md cursor-default"><Shield size={14} className="text-white" /> SECURE LOCAL ENGINE</span>
          </div>
        </div>
      </nav>

      {/* Main UI */}
      <main className="max-w-4xl mx-auto px-6 pt-16 pb-24 text-center">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-8 backdrop-blur-sm">
          <Lock size={14} />
          Your Files Never Leave Your Device
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
          Convert {From} to <span className="text-blue-600">{To}</span> <br/>
        </h1>
        
        <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
          {conversion.description} Works natively in your browser. No file size limits, no paywalls.
        </p>

        {/* Dynamic Engine */}
        <div className="max-w-2xl mx-auto">
          <ConverterWrapper conversion={conversion} />
        </div>

        {paramsData.tool === "png-to-webp" && (
          <section aria-labelledby="png-webp-guide" className="max-w-2xl mx-auto mt-12 text-left">
            <h2 id="png-webp-guide" className="text-2xl font-bold mb-3">How to convert PNG to WebP</h2>
            <ol className="list-decimal pl-5 space-y-2 text-slate-700">
              <li>Click the file area to choose your PNGs, or drag them onto the page.</li>
              <li>Wait while your browser converts them. Your files stay on your device.</li>
              <li>When the results appear, choose Download next to each WebP file.</li>
            </ol>
            <h3 className="text-lg font-semibold mt-6 mb-2">When should I keep the PNG?</h3>
            <p className="text-slate-700">
              Try WebP for website images and compare the downloaded file with the PNG.
              WebP can be smaller, but it depends on the image. Keep the original PNG if you need
              an exact copy or your app does not accept WebP.
            </p>
            <p className="text-slate-700 mt-3">
              Starting with a photo instead? Try the{" "}
              <Link href="/jpg-to-webp" className="text-blue-700 underline">JPG to WebP converter</Link>.
              Need a PNG from a WebP? Use{" "}
              <Link href="/webp-to-png" className="text-blue-700 underline">WebP to PNG</Link>.
            </p>
          </section>
        )}

        {/* Google AdSense */}
        <div className="w-full max-w-3xl mx-auto mt-16 min-h-[250px] flex items-center justify-center">
          <ins
            className="adsbygoogle"
            style={{ display: "block", width: "100%" }}
            data-ad-client="ca-pub-7441570180474940"
            data-ad-slot="3886262547"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>

      </main>
      <script dangerouslySetInnerHTML={{ __html: "(adsbygoogle = window.adsbygoogle || []).push({});" }} />
    </div>
  );
}
