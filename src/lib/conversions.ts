export type ConversionType = {
  from: string;
  to: string;
  category: 'image' | 'video' | 'audio' | 'document';
  description: string;
  engine: 'heic-to' | 'ffmpeg' | 'pdf-lib' | 'canvas';
};

// This array is the brain of our SEO engine. 
// Every entry here will automatically generate a highly optimized landing page.
export const supportedConversions: ConversionType[] = [
  // Images (The HEIC problem - using heic-to with latest libheif WebAssembly)
  { from: 'heic', to: 'jpg', category: 'image', engine: 'heic-to', description: 'Convert Apple High Efficiency images to standard JPGs for free without uploading.' },
  { from: 'heic', to: 'png', category: 'image', engine: 'heic-to', description: 'Turn HEIC photos into transparent or lossless PNG files entirely in your browser.' },
  
  // Images (WebP problem)
  { from: 'webp', to: 'jpg', category: 'image', engine: 'canvas', description: 'Quickly convert annoying WebP images downloaded from Google into normal JPGs.' },
  { from: 'webp', to: 'png', category: 'image', engine: 'canvas', description: 'Convert WebP to PNG without losing quality.' },
  { from: 'png', to: 'webp', category: 'image', engine: 'canvas', description: 'Compress PNG files into modern WebP format for faster website loading.' },
  { from: 'jpg', to: 'webp', category: 'image', engine: 'canvas', description: 'Convert JPG to WebP to save up to 30% file size.' },

  // More image formats
  { from: 'avif', to: 'jpg', category: 'image', engine: 'canvas', description: 'Convert AVIF images to standard JPG format instantly in your browser.' },
  { from: 'avif', to: 'png', category: 'image', engine: 'canvas', description: 'Convert AVIF images to PNG format with full quality preservation.' },
  { from: 'bmp', to: 'jpg', category: 'image', engine: 'canvas', description: 'Convert old BMP bitmap files to compressed JPG format instantly.' },
  { from: 'bmp', to: 'png', category: 'image', engine: 'canvas', description: 'Convert BMP images to modern PNG format for smaller file sizes.' },
  { from: 'jpg', to: 'png', category: 'image', engine: 'canvas', description: 'Convert JPG photos to lossless PNG format. No quality loss.' },
  { from: 'png', to: 'jpg', category: 'image', engine: 'canvas', description: 'Compress large PNG files into smaller JPGs to save space.' }
];

export function getConversionBySlug(slug: string): ConversionType | undefined {
  return supportedConversions.find(c => `${c.from}-to-${c.to}` === slug);
}
