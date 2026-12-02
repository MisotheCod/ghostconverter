'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Repeat } from 'lucide-react';
import { supportedConversions } from '@/lib/conversions';

export default function FormatSelector() {
  const router = useRouter();
  
  const allFromFormats = useMemo(() => 
    [...new Set(supportedConversions.map(c => c.from))].sort(),
  []);

  const [fromFormat, setFromFormat] = useState(allFromFormats[0] || 'heic');
  
  const availableToFormats = useMemo(() => 
    supportedConversions.filter(c => c.from === fromFormat).map(c => c.to),
  [fromFormat]);

  const [toFormat, setToFormat] = useState(availableToFormats[0] || 'jpg');

  // When "from" changes, reset "to" to first available option
  const handleFromChange = (val: string) => {
    setFromFormat(val);
    const newTo = supportedConversions.filter(c => c.from === val).map(c => c.to);
    setToFormat(newTo[0] || '');
  };

  const handleSwap = () => {
    // Check if reverse conversion exists
    const reverse = supportedConversions.find(c => c.from === toFormat && c.to === fromFormat);
    if (reverse) {
      setFromFormat(toFormat);
      setToFormat(fromFormat);
    }
  };

  const handleGo = () => {
    router.push(`/${fromFormat}-to-${toFormat}`);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
      
      {/* FROM dropdown */}
      <div className="relative">
        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1 tracking-wider text-left">From</label>
        <select
          value={fromFormat}
          onChange={(e) => handleFromChange(e.target.value)}
          className="appearance-none bg-white border-2 border-slate-200 hover:border-blue-300 focus:border-blue-500 focus:outline-none rounded-xl px-5 py-3.5 pr-10 text-lg font-bold text-slate-800 cursor-pointer transition-colors min-w-[140px]"
        >
          {allFromFormats.map(f => (
            <option key={f} value={f}>{f.toUpperCase()}</option>
          ))}
        </select>
        <div className="absolute right-3 bottom-[14px] pointer-events-none text-slate-400">▾</div>
      </div>

      {/* Swap button */}
      <button
        onClick={handleSwap}
        className="mt-5 sm:mt-5 p-2.5 rounded-full bg-slate-100 hover:bg-blue-100 text-slate-400 hover:text-blue-600 transition-colors"
        title="Swap formats"
      >
        <Repeat size={18} />
      </button>

      {/* TO dropdown */}
      <div className="relative">
        <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1 tracking-wider text-left">To</label>
        <select
          value={toFormat}
          onChange={(e) => setToFormat(e.target.value)}
          className="appearance-none bg-white border-2 border-slate-200 hover:border-blue-300 focus:border-blue-500 focus:outline-none rounded-xl px-5 py-3.5 pr-10 text-lg font-bold text-slate-800 cursor-pointer transition-colors min-w-[140px]"
        >
          {availableToFormats.map(f => (
            <option key={f} value={f}>{f.toUpperCase()}</option>
          ))}
        </select>
        <div className="absolute right-3 bottom-[14px] pointer-events-none text-slate-400">▾</div>
      </div>

      {/* GO button */}
      <div>
        <label className="block text-[10px] uppercase font-bold text-transparent mb-1 tracking-wider">go</label>
        <button
          onClick={handleGo}
          className="group flex items-center gap-2 bg-primary hover:opacity-90 text-white px-8 py-3.5 rounded-xl text-lg font-bold transition-all shadow-lg shadow-black/10"
        >
          Convert
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
}
