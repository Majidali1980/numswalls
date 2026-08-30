import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  Image as ImageIcon,
  Link as LinkIcon,
  X,
  Check,
  Sparkles,
  Info,
  Maximize2,
} from 'lucide-react';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  recommendedSize: string; // e.g. "1920 × 800 px (Landscape 21:9)"
  aspectRatioHint?: string; // e.g. "Landscape", "Square (1:1)", "Portrait (3:4)", "Banner"
  placeholder?: string;
  helpText?: string;
  presetImages?: { label: string; url: string }[];
  className?: string;
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value,
  onChange,
  recommendedSize,
  aspectRatioHint,
  placeholder = 'https://images.unsplash.com/... or upload your file',
  helpText,
  presetImages,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState(value || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, WEBP, SVG, ICO).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        onChange(result);
        setUrlInput(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    onChange(urlInput);
  };

  const handleClear = () => {
    onChange('');
    setUrlInput('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Label and Recommended Size Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs font-bold text-stone-800">
          {label}
        </label>

        <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-300/80 px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-xs">
          <Info className="w-3 h-3 text-[#E5A922]" />
          <span>Recommended: {recommendedSize}</span>
        </div>
      </div>

      {helpText && (
        <p className="text-[11px] text-stone-500 leading-tight">{helpText}</p>
      )}

      {/* Main Upload Box */}
      <div className="bg-[#FAF8F5] p-3.5 rounded-2xl border border-stone-200 space-y-3">
        {/* Toggle between Upload File & Paste URL */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-stone-200/70 p-0.5 rounded-xl text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1 ${
                activeTab === 'upload'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <UploadCloud className="w-3.5 h-3.5" /> Upload File
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('url')}
              className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1 ${
                activeTab === 'url'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <LinkIcon className="w-3.5 h-3.5" /> Direct URL
            </button>
          </div>

          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="text-[11px] text-red-600 hover:text-red-700 font-bold flex items-center gap-1 hover:underline"
            >
              <X className="w-3.5 h-3.5" /> Remove Image
            </button>
          )}
        </div>

        {/* Tab 1: File Upload (Drag & Drop + Picker) */}
        {activeTab === 'upload' && (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-[#E5A922] bg-amber-50/50 scale-[1.01]'
                : 'border-stone-300 hover:border-stone-400 bg-white'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileChange(e.target.files[0]);
                }
              }}
            />
            <div className="flex flex-col items-center justify-center gap-1.5 text-stone-600">
              <div className="w-10 h-10 rounded-full bg-amber-100/80 text-[#B8860B] flex items-center justify-center mb-1">
                <UploadCloud className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-stone-800">
                Click to browse or drag & drop image here
              </p>
              <p className="text-[10px] text-stone-500 font-medium">
                Target Resolution: <span className="font-bold text-stone-700">{recommendedSize}</span> (JPG, PNG, WEBP, SVG)
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Direct URL Input */}
        {activeTab === 'url' && (
          <div className="flex gap-2">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                onChange(e.target.value);
              }}
              placeholder={placeholder}
              className="flex-1 bg-white border border-stone-300 rounded-xl px-3.5 py-2 text-xs text-stone-900 outline-none focus:border-[#E5A922]"
            />
            <button
              type="button"
              onClick={() => onChange(urlInput)}
              className="bg-[#121212] hover:bg-stone-800 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-xs flex items-center gap-1 shrink-0"
            >
              <Check className="w-3.5 h-3.5 text-[#F5C542]" /> Apply
            </button>
          </div>
        )}

        {/* Preset Sample Gallery if provided */}
        {presetImages && presetImages.length > 0 && (
          <div className="pt-2 border-t border-stone-200/80">
            <span className="block text-[10px] uppercase font-bold text-stone-500 mb-1.5">
              Or pick curated luxury sample:
            </span>
            <div className="flex flex-wrap gap-2">
              {presetImages.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    onChange(preset.url);
                    setUrlInput(preset.url);
                  }}
                  className="text-[10px] font-semibold bg-white hover:bg-amber-50 text-stone-700 hover:text-stone-900 border border-stone-200 hover:border-amber-300 px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-2.5 h-2.5 text-[#E5A922]" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Live Image Preview Card */}
        {value && (
          <div className="relative rounded-xl overflow-hidden border border-stone-200 bg-stone-900/5 group">
            <div className="max-h-48 overflow-hidden flex items-center justify-center bg-stone-100">
              <img
                src={value}
                alt="Uploaded preview"
                className="max-h-48 w-auto object-contain rounded-lg shadow-xs"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80';
                }}
              />
            </div>

            <div className="absolute top-2 right-2 flex items-center gap-1">
              <span className="bg-black/70 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                Active Preview
              </span>
              <button
                type="button"
                onClick={handleClear}
                className="w-6 h-6 bg-red-600/90 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow"
                title="Remove image"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
