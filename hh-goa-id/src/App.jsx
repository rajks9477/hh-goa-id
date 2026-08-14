import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import heic2any from 'heic2any';
import { Upload, Download, X, Zap, Sparkles } from 'lucide-react';

const builderTitles = [
  "Web3 Beach Architect",
  "Goan DeFi Degen",
  "ZK Palm Wizard",
  "Rust Surf Lead",
  "AI Sunset Engineer",
  "Full-Stack Sorcerer",
  "Smart Contract Auditor"
];

export default function App() {
  const [image, setImage] = useState(null);
  const [name, setName] = useState('');
  const [stack, setStack] = useState('');
  const [title, setTitle] = useState(builderTitles[0]);
  const [isLoading, setIsLoading] = useState(false);
  const idCardRef = useRef(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsLoading(true);
    try {
      let imageFile = file;
      if (file.name.toLowerCase().endsWith('.heic')) {
        const convertedBlob = await heic2any({ blob: file, toType: 'image/jpeg' });
        imageFile = new File([convertedBlob], "photo.jpg", { type: "image/jpeg" });
      }

      // Convert image to Base64 to prevent blob download errors in html-to-image
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setImage(uploadEvent.target.result);
        setIsLoading(false);
      };
      reader.readAsDataURL(imageFile);

      const randomTitle = builderTitles[Math.floor(Math.random() * builderTitles.length)];
      setTitle(randomTitle);
    } catch (error) {
      setIsLoading(false);
      alert("Error loading image. Please try a standard JPG/PNG photo.");
    }
  };

  const handleDownload = async () => {
    if (!idCardRef.current) return;
    try {
      const dataUrl = await toPng(idCardRef.current, { 
        cacheBust: true, 
        pixelRatio: 3,
        skipAutoScale: true
      });
      const link = document.createElement('a');
      link.download = `HH_Goa_2026_${name || 'Builder'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error generating image', err);
      alert('Could not download image. Please try another photo.');
    }
  };

  const handleShareToX = () => {
    const tweetText = encodeURIComponent(`I'm ready for Hacker House Goa 2026! 🌴🌊🔥\n\nGenerated my 3D Builder ID card.\n\n#FrameInGoa`);
    window.open(`https://twitter.com/intent/tweet?text=${tweetText}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* 3D Perspective Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>
      
      {/* Glowing 3D Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-orange-600/20 via-amber-500/20 to-teal-500/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-md w-full space-y-6 bg-zinc-900/80 backdrop-blur-2xl border border-white/10 p-6 rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative z-10">

        <div className="text-center space-y-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-400 rounded-full text-xs font-bold tracking-wider uppercase mb-1 border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
            🌴 Hacker House Goa 2026
          </span>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-teal-400 drop-shadow-sm">
            3D Builder Pass
          </h1>
          <p className="text-zinc-400 text-sm">Create your holographic Goa badge</p>
        </div>

        <div className="space-y-4">
          <label className="block w-full cursor-pointer bg-zinc-950/80 border-2 border-dashed border-teal-500/40 hover:border-orange-500 transition-all rounded-2xl p-5 text-center group shadow-inner">
            <Upload className="mx-auto h-7 w-7 text-teal-400 group-hover:text-orange-400 transition-colors mb-2 group-hover:scale-110 transform duration-200" />
            <span className="text-sm font-medium text-zinc-300 group-hover:text-white">
              {isLoading ? 'Processing Photo...' : 'Upload Photo (JPG, PNG, HEIC)'}
            </span>
            <input type="file" className="hidden" accept="image/png, image/jpeg, image/jpg, .heic" onChange={handleImageUpload} />
          </label>

          <input
            type="text"
            placeholder="Your Full Name"
            className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl p-3 text-white placeholder-zinc-500 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all shadow-inner"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Tech Stack (e.g. PyTorch, React, Solidity)"
            className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl p-3 text-white placeholder-zinc-500 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all shadow-inner"
            value={stack}
            onChange={(e) => setStack(e.target.value)}
          />
        </div>

        {image && (
          <div className="flex justify-center pt-3 pb-1">
            <div
              ref={idCardRef}
              className="w-[320px] h-[460px] relative rounded-3xl overflow-hidden bg-zinc-950 border border-orange-500/50 shadow-[0_20px_50px_rgba(249,115,22,0.3)] flex flex-col justify-between transform transition-transform hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 via-teal-950/50 to-slate-950 pointer-events-none"></div>
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-500/30 rounded-full blur-2xl pointer-events-none"></div>

              <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/50 backdrop-blur-md relative z-10">
                <div>
                  <h2 className="text-lg font-black tracking-wider text-white uppercase leading-none drop-shadow">HACKER HOUSE</h2>
                  <p className="text-orange-400 text-xs font-bold tracking-widest mt-1">GOA 2026 🌴</p>
                </div>
                <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
              </div>

              <div className="flex-1 flex items-center justify-center p-3 relative z-10">
                <div className="w-36 h-36 rounded-full border-4 shadow-[0_0_35px_rgba(249,115,22,0.6)] overflow-hidden border-orange-500 bg-zinc-900">
                  <img src={image} alt="Profile" className="w-full h-full object-cover" crossOrigin="anonymous" />
                </div>
              </div>

              <div className="p-5 bg-black/90 backdrop-blur-xl border-t border-white/15 space-y-2 relative z-10 shadow-2xl">
                <div>
                  <h3 className="text-xl font-black text-white uppercase tracking-wide truncate drop-shadow">
                    {name || 'BUILDER NAME'}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Zap className="w-4 h-4 text-orange-400" />
                    <p className="text-orange-300 font-bold text-xs tracking-wide uppercase">{title}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800/80 flex justify-between items-center text-xs text-zinc-300">
                  <span className="font-mono text-teal-300 truncate max-w-[180px] font-semibold">
                    {stack || 'FULL STACK BUILDER'}
                  </span>
                  <span className="text-orange-400 font-bold">#FrameInGoa</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {image && (
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-[0_10px_25px_rgba(249,115,22,0.4)] active:scale-95"
            >
              <Download className="w-4 h-4" /> Download 3D Card
            </button>
            <button
              onClick={handleShareToX}
              className="flex-1 flex items-center justify-center gap-2 bg-zinc-800/90 hover:bg-zinc-700 text-white font-bold py-3.5 px-4 rounded-xl border border-zinc-700 transition-all shadow-lg active:scale-95"
            >
              <X className="w-4 h-4 text-teal-400" /> Share on X
            </button>
          </div>
        )}

      </div>
    </div>
  );
}