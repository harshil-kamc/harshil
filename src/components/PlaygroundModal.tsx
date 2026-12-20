import { useState, FormEvent, ChangeEvent } from "react";
import { Sparkles, X, Play, Image as ImageIcon, Type, Upload, Link, Check, AlertCircle, Globe } from "lucide-react";
import { DEFAULT_PARTICLE_IMAGES } from "../data/portfolioData";
import { normalizeImageUrl, isLikelyImageUrl } from "../utils/imageUrlResolver";

interface PlaygroundModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyCustomWord: (words: string[]) => void;
  onApplyImage: (imageUrl: string) => void;
  onSwitchToTextMode: () => void;
  currentWordSequence: string[];
  activeMode: "text" | "image";
  currentImageUrl: string | null;
  imageParticleSize: number;
  imageParticleCount: number;
  onImageParticleSizeChange: (value: number) => void;
  onImageParticleCountChange: (value: number) => void;
}

const SAMPLE_IMAGE_PRESETS = [
  {
    name: "Cosmic Galaxy",
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop",
    desc: "Vibrant blues & purple star dust",
  },
  {
    name: "Neon Fluid Art",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop",
    desc: "Rich magenta & cyan liquid wave",
  },
  {
    name: "Cyberpunk Glow",
    url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop",
    desc: "High contrast tech lighting",
  },
  {
    name: "Abstract Energy",
    url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop",
    desc: "Golden particle burst",
  },
];

export function PlaygroundModal({
  isOpen,
  onClose,
  onApplyCustomWord,
  onApplyImage,
  onSwitchToTextMode,
  currentWordSequence,
  activeMode,
  currentImageUrl,
  imageParticleSize,
  imageParticleCount,
  onImageParticleSizeChange,
  onImageParticleCountChange,
}: PlaygroundModalProps) {
  const [activeTab, setActiveTab] = useState<"text" | "image">(activeMode);
  const [inputText, setInputText] = useState(currentWordSequence.join(", "));
  const [imageUrlInput, setImageUrlInput] = useState(currentImageUrl || "");
  const [uploadError, setUploadError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTextSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = inputText
      .split(",")
      .map((w) => {
        const item = w.trim();
        return isLikelyImageUrl(item) ? normalizeImageUrl(item) : item;
      })
      .filter((w) => w.length > 0);

    if (parsed.length > 0) {
      onApplyCustomWord(parsed);
      onSwitchToTextMode();
      onClose();
    }
  };

  const handleImageSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = imageUrlInput.trim();
    if (trimmed) {
      setUploadError(null);
      const resolved = normalizeImageUrl(trimmed);
      onApplyImage(resolved);
      onClose();
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setUploadError("Please select a valid image file (PNG, JPG, WEBP, SVG).");
        return;
      }
      setUploadError(null);
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setImageUrlInput(result);
          onApplyImage(result);
          onClose();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleQuickPreset = (presetWords: string[]) => {
    setInputText(presetWords.join(", "));
    onApplyCustomWord(presetWords);
    onSwitchToTextMode();
    onClose();
  };

  const handleImagePresetClick = (presetUrl: string) => {
    setImageUrlInput(presetUrl);
    onApplyImage(presetUrl);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-zinc-950/85 border border-white/10 rounded-3xl max-w-lg w-full p-5 sm:p-8 space-y-6 shadow-2xl relative text-white max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] overflow-y-auto overscroll-contain custom-scrollbar backdrop-blur-md">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2.5 min-h-11 min-w-11 flex items-center justify-center rounded-full bg-white/10 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/20 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#0891B2]/20 text-[#00F0FF] border border-[#00F0FF]/30">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-magic" viewBox="0 0 16 16">
              <path d="M9.5 2.672a.5.5 0 1 0 1 0V.843a.5.5 0 0 0-1 0zm4.5.035A.5.5 0 0 0 13.293 2L12 3.293a.5.5 0 1 0 .707.707zM7.293 4A.5.5 0 1 0 8 3.293L6.707 2A.5.5 0 0 0 6 2.707zm-.621 2.5a.5.5 0 1 0 0-1H4.843a.5.5 0 1 0 0 1zm8.485 0a.5.5 0 1 0 0-1h-1.829a.5.5 0 0 0 0 1zM13.293 10A.5.5 0 1 0 14 9.293L12.707 8a.5.5 0 1 0-.707.707zM9.5 11.157a.5.5 0 0 0 1 0V9.328a.5.5 0 0 0-1 0zm1.854-5.097a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L8.646 5.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0l1.293-1.293Zm-3 3a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L.646 13.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0z"/>
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Particle Canvas Lab</h3>
            <p className="text-xs text-zinc-400">
              Transform background particles into morphing text words or high-definition image pixel art.
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab("text")}
            className={`flex items-center justify-center gap-2 py-2.5 min-h-11 rounded-full transition-all cursor-pointer ${
              activeTab === "text"
                ? "bg-[#00F0FF] text-zinc-950 font-bold shadow-md shadow-[#00F0FF]/25"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Type className="w-4 h-4" />
            <span>Text Particles</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("image")}
            className={`flex items-center justify-center gap-2 py-2.5 min-h-11 rounded-full transition-all cursor-pointer ${
              activeTab === "image"
                ? "bg-[#00F0FF] text-zinc-950 font-bold shadow-md shadow-[#00F0FF]/25"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Image Particles</span>
          </button>
        </div>

        {activeTab === "text" ? (
          <form onSubmit={handleTextSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-zinc-300">
                Comma-Separated Word Sequence:
              </label>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="e.g. HARSHIL, CREATIVE, DEVELOPER, INNOVATE"
                className="w-full px-5 py-3 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-white focus:outline-none focus:border-[#00F0FF] font-mono transition-colors"
              />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-zinc-400">QUICK PRESETS</span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickPreset(["HI", "I'm", "Harshil", "a student", ...DEFAULT_PARTICLE_IMAGES])}
                  className="px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 hover:text-white hover:border-[#00F0FF]/40 flex items-center gap-1.5 font-semibold text-[#38BDF8] cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3 h-3" />
                  Text + Image Hybrid Loop
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset(["HARSHIL", "FULLSTACK", "CREATIVE", "CODE"])}
                  className="px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 hover:text-white hover:border-[#00F0FF]/40 cursor-pointer transition-colors"
                >
                  Developer Mindset
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset(["WELCOME", "TO", "MY", "PORTFOLIO"])}
                  className="px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 hover:text-white hover:border-[#00F0FF]/40 cursor-pointer transition-colors"
                >
                  Welcome Greeting
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 min-h-11 rounded-full text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 min-h-11 rounded-full bg-[#00F0FF] hover:bg-[#38BDF8] text-zinc-950 font-bold text-xs transition-colors shadow-lg shadow-[#00F0FF]/25 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Apply Text Sequence
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Image URL Input Form */}
            <form onSubmit={handleImageSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-300 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Image Link / Web URL:</span>
                  </span>
                  <span className="text-[10px] text-[#38BDF8] font-mono">Any image address, Google Images</span>
                </label>
                <div className="relative">
                  <Link className="w-4 h-4 text-zinc-400 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    required
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="Paste image address here.."
                    className="w-full pl-11 pr-24 py-3 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F0FF] font-mono transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-4 rounded-full bg-[#00F0FF] hover:bg-[#38BDF8] text-zinc-950 font-bold text-[11px] transition-colors cursor-pointer"
                  >
                    Render
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-mono text-zinc-400">
                  <p className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">1. Google Search images</p>
                  <p className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">2. Choose an image</p>
                  <p className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">3. Copy image address</p>
                  <p className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">4. Paste it here & See the magic</p>
                </div>
              </div>
            </form>

            {/* Direct File Upload */}
            <div className="space-y-2">
              <label className="block text-xs font-medium text-zinc-300">
                Or Upload Image File from device:
              </label>
              <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-zinc-900 border border-dashed border-zinc-700 hover:border-[#00F0FF] cursor-pointer text-xs text-zinc-300 hover:text-white transition-all">
                <Upload className="w-4 h-4 text-[#38BDF8]" />
                <span>Choose PNG / JPG / WEBP File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {uploadError && (
              <div className="p-3 rounded-2xl bg-[#0891B2]/15 border border-[#0891B2]/30 text-[#38BDF8] text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#00F0FF] shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            {/* Image particle controls */}
            <div className="space-y-3 pt-1">
              <span className="text-[11px] font-mono text-zinc-400">IMAGE PARTICLE CONTROLS</span>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-zinc-300">
                  <label htmlFor="img-particle-size">Particle size</label>
                  <span className="font-mono text-[#38BDF8]">{imageParticleSize.toFixed(1)}</span>
                </div>
                <input id="img-particle-size" type="range" min="0.6" max="3" step="0.1" value={imageParticleSize}
                  onChange={(e) => onImageParticleSizeChange(parseFloat(e.target.value))}
                  className="w-full accent-[#00F0FF] cursor-pointer" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-zinc-300">
                  <label htmlFor="img-particle-count">Particle count</label>
                  <span className="font-mono text-[#38BDF8]">{imageParticleCount}%</span>
                </div>
                <input id="img-particle-count" type="range" min="30" max="160" step="5" value={imageParticleCount}
                  onChange={(e) => onImageParticleCountChange(parseInt(e.target.value, 10))}
                  className="w-full accent-[#00F0FF] cursor-pointer" />
                <p className="text-[10px] text-zinc-500">Higher count = clearer image (capped for FPS).</p>
              </div>
            </div>

            {/* Image Presets */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-mono text-zinc-400">SAMPLE IMAGE PRESETS</span>
              <div className="grid grid-cols-2 gap-2">
                {SAMPLE_IMAGE_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => handleImagePresetClick(preset.url)}
                    className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-[#00F0FF]/40 text-left transition-all space-y-1 group cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white group-hover:text-[#38BDF8]">
                        {preset.name}
                      </span>
                      {currentImageUrl === preset.url && (
                        <Check className="w-3.5 h-3.5 text-[#00F0FF]" />
                      )}
                    </div>
                    <p className="text-[10px] text-zinc-400 truncate">{preset.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Return to text mode button */}
            <div className="pt-2 border-t border-zinc-900 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onSwitchToTextMode();
                  onClose();
                }}
                className="text-xs text-zinc-400 hover:text-[#00F0FF] transition-colors underline underline-offset-4 cursor-pointer"
              >
                Reset to Text Mode
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 min-h-11 rounded-full bg-zinc-900 text-xs text-zinc-300 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}