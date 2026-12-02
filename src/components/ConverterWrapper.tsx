'use client';

import dynamic from 'next/dynamic';
import { ConversionType } from '@/lib/conversions';

const ConverterEngine = dynamic(() => import('./ConverterEngine'), {
  ssr: false,
  loading: () => (
    <div className="w-full p-12 md:p-20 rounded-3xl border-2 border-dashed border-slate-300 bg-white flex items-center justify-center">
      <p className="text-slate-400 animate-pulse font-medium">Loading converter engine...</p>
    </div>
  ),
});

export default function ConverterWrapper({ conversion }: { conversion: ConversionType }) {
  return <ConverterEngine conversion={conversion} />;
}
