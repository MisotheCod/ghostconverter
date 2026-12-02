'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { ArrowRight, Image as ImageIcon, UploadCloud, CheckCircle2, AlertCircle } from 'lucide-react';
import { heicTo } from 'heic-to';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { ConversionType } from '@/lib/conversions';

function getSupportUrl(value?: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

const supportUrl = getSupportUrl(process.env.NEXT_PUBLIC_GHOST_SUPPORT_URL);

export default function ConverterEngine({ conversion }: { conversion: ConversionType }) {
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [convertedFiles, setConvertedFiles] = useState<{name: string, url: string}[]>([]);
  
  const [hasDownloaded, setHasDownloaded] = useState(false);

  const ffmpegRef = useRef<FFmpeg | null>(null);

  // Initialize FFmpeg on component mount (lazy load)
  useEffect(() => {
    if (conversion.engine === 'ffmpeg') {
      const load = async () => {
        try {
          const ffmpeg = new FFmpeg();
          ffmpeg.on('progress', ({ progress, time }) => {
            setProgress(Math.round(progress * 100));
          });
          
          const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
          await ffmpeg.load({
            coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
            wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
          });
          
          ffmpegRef.current = ffmpeg;
        } catch (err) {
          console.error("Failed to load FFmpeg:", err);
          // Don't set error state yet, let it gracefully fail on click if needed
        }
      };
      
      load();
    }
  }, [conversion.engine]);

  const convertImageCanvas = async (file: File, toFormat: string): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject("Canvas context failed");
        ctx.drawImage(img, 0, 0);
        
        const mimeType = toFormat === 'jpg' || toFormat === 'jpeg' ? 'image/jpeg' : 
                         toFormat === 'webp' ? 'image/webp' : 'image/png';
        
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject("Blob generation failed");
        }, mimeType, 0.9);
      };
      img.onerror = reject;
      img.src = url;
    });
  };

  const convertWithHeicTo = async (file: File, toFormat: string): Promise<Blob> => {
    const mimeType = toFormat === 'png' ? 'image/png' : 'image/jpeg';
    const result = await heicTo({
      blob: file,
      type: mimeType,
      quality: 0.9,
    });
    return result;
  };

  const convertWithFFmpeg = async (file: File, toFormat: string): Promise<Blob> => {
    const ffmpeg = ffmpegRef.current;
    if (!ffmpeg || !ffmpeg.loaded) {
      throw new Error("FFmpeg engine is not loaded yet. Please wait a moment and try again.");
    }
    
    // Write file to virtual FS
    const inputName = `input.${conversion.from}`;
    const outputName = `output.${toFormat}`;
    
    await ffmpeg.writeFile(inputName, await fetchFile(file));
    
    // Determine command based on format
    let command = ['-i', inputName];
    
    if (conversion.category === 'audio') {
      // Audio extraction/conversion
      command.push('-vn'); // No video
      if (toFormat === 'mp3') {
        command.push('-c:a', 'libmp3lame', '-q:a', '2');
      }
    } else if (toFormat === 'gif') {
      // Video to GIF with basic scaling to avoid massive files
      command.push('-vf', 'fps=10,scale=320:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse');
    } else {
      // General video conversion (e.g., mov to mp4, mkv to mp4)
      command.push('-c:v', 'libx264', '-crf', '23', '-c:a', 'aac');
    }
    
    command.push(outputName);
    
    // Execute
    await ffmpeg.exec(command);
    
    // Read output
    const data = await ffmpeg.readFile(outputName);
    
    // Cleanup
    await ffmpeg.deleteFile(inputName);
    await ffmpeg.deleteFile(outputName);
    
    const mimeType = toFormat === 'gif' ? 'image/gif' : 
                     toFormat === 'mp3' ? 'audio/mpeg' : 'video/mp4';
                     
    // Handle SharedArrayBuffer / Uint8Array type conflict safely
    const actualData = data as any;
    return new Blob([actualData], { type: mimeType });
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setIsConverting(true);
    setError(null);
    setProgress(0);
    
    try {
      const newFiles: {name: string, url: string}[] = [];
      const ext = conversion.to.toLowerCase();
      
      for (const file of acceptedFiles) {
        let outputBlob: Blob;
        
        if (conversion.engine === 'heic-to') {
          setProgress(50);
          outputBlob = await convertWithHeicTo(file, ext);

        } else if (conversion.engine === 'canvas') {
          setProgress(50);
          outputBlob = await convertImageCanvas(file, ext);

        } else if (conversion.engine === 'ffmpeg') {
          setProgress(2); // Initial progress to show it's starting
          outputBlob = await convertWithFFmpeg(file, ext);

        } else {
          throw new Error("Engine not implemented yet");
        }
        
        const localUrl = URL.createObjectURL(outputBlob);
        newFiles.push({
          name: file.name.replace(/\.[^/.]+$/, "") + `.${ext}`,
          url: localUrl
        });
      }
      
      setProgress(100);
      setConvertedFiles(prev => [...prev, ...newFiles]);
    } catch (e: any) {
      console.error("Conversion failed:", e);
      setError(e.message || "Failed to convert file. Check format.");
    } finally {
      setIsConverting(false);
      setTimeout(() => setProgress(0), 1000);
    }
  }, [conversion]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 
      // Very loose accept map since it's dynamic
      '*/*': [`.${conversion.from}`]
    }
  });

  return (
    <div className="w-full">
      {/* Dropzone */}
      <div 
        {...getRootProps()} 
        className={`relative w-full p-12 md:p-20 rounded-3xl border-2 border-dashed transition-all cursor-pointer bg-white overflow-hidden ${
          isDragActive ? 'border-blue-500 bg-blue-50 scale-[1.02] shadow-2xl' : 'border-slate-300 hover:border-blue-400 hover:shadow-xl'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center gap-4">
          <div className={`p-4 rounded-full transition-colors ${isDragActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
            <UploadCloud size={40} />
          </div>
          
          {isConverting ? (
            <div className="w-full max-w-xs text-center">
              <p className="text-lg font-semibold animate-pulse text-blue-600 mb-2">
                {conversion.engine === 'ffmpeg' ? `Converting Local... ${progress}%` : "Processing locally..."}
              </p>
              <div className="w-full bg-blue-100 rounded-full h-2.5">
                <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${Math.max(5, progress)}%` }}></div>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-xl font-bold text-slate-800">Drag & drop .{conversion.from.toUpperCase()} files here</p>
              <p className="text-slate-500 mt-2">Maximum file size: <span className="font-bold text-blue-600">Unlimited</span></p>
            </div>
          )}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3 text-left">
          <AlertCircle size={20} />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Results */}
      {convertedFiles.length > 0 && (
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-left">
          <h3 className="font-semibold text-lg flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
            <CheckCircle2 className="text-emerald-500" />
            Ready to Download
          </h3>
          <div className="space-y-3">
            {convertedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3">
                  <ImageIcon className="text-slate-400" size={20} />
                  <span className="font-medium text-slate-700 truncate max-w-[200px] sm:max-w-xs">{file.name}</span>
                </div>
                <a 
                  href={file.url} 
                  download={file.name}
                  onClick={() => setHasDownloaded(true)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                >
                  Download <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
          {supportUrl && hasDownloaded && (
            <p className="mt-5 text-sm text-slate-600">
              Found this useful?{' '}
              <a href={supportUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline underline-offset-2">
                Support Ghost Converter
              </a>
              . Conversions are always free.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
