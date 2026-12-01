import React, { useState, useRef } from 'react';
import { 
  Sparkles, 
  Zap, 
  ShieldAlert, 
  ShieldCheck, 
  ShoppingBag, 
  Scan, 
  Radio, 
  PartyPopper,
  Flame,
  SlidersHorizontal,
  Bot,
  Activity
} from 'lucide-react';
import { playLaserScanSound, playSuccessSound, playClickSound } from '../services/soundEffects';

/**
 * Funky Interactive 3D Parallax Hero for College Project ML_29
 * Fully interactive with mouse tilt, sound synthesis, and real-time conveyor laser scanner.
 */
export default function ParallaxHero({ onExploreOrders, onOpenSimulator }) {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState(null);
  const [confettiPieces, setConfettiPieces] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const triggerLaserScan = () => {
    setIsScanning(true);
    playLaserScanSound();
    setScanMessage("📡 Scanning warehouse conveyor belt with Logistic Regression ML_29 weights...");

    setTimeout(() => {
      playLaserScanSound();
      setScanMessage("🎯 3 High-Risk COD packages flagged! Auto-held for WhatsApp OTP verification.");
      setTimeout(() => {
        setIsScanning(false);
        setScanMessage(null);
      }, 3500);
    }, 1400);
  };

  const triggerConfetti = () => {
    playSuccessSound();
    const colors = ['#38bdf8', '#f43f5e', '#10b981', '#fbbf24', '#a855f7', '#ec4899'];
    const newPieces = Array.from({ length: 42 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 95,
      top: Math.random() * 20,
      size: Math.random() * 9 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.3,
      duration: Math.random() * 1.6 + 1.2
    }));

    setConfettiPieces(newPieces);
    setTimeout(() => setConfettiPieces([]), 2800);
  };

  const handleProductClick = (name, risk, reason) => {
    playClickSound();
    setSelectedProduct({ name, risk, reason });
    setScanMessage(`🔍 Inspected ${name}: ${risk} Return Risk (${reason})`);
    setTimeout(() => {
      setScanMessage(null);
    }, 3200);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-850 p-6 sm:p-10 shadow-xl overflow-hidden mb-8"
    >
      {/* Laser Sweep Scanner Effect */}
      {isScanning && (
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_#22d3ee] animate-laser z-30 pointer-events-none" />
      )}

      {/* Confetti Particles */}
      {confettiPieces.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            borderRadius: p.size > 10 ? '2px' : '50%',
            animation: `fadeIn ${p.duration}s ease-out forwards`,
            zIndex: 40,
            pointerEvents: 'none',
            transform: 'translateY(150px) rotate(360deg)',
            transition: 'all 2s ease-out'
          }}
        />
      ))}

      {/* Colorful Ambient Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-sky-500/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
        
        {/* LEFT HERO CONTENT */}
        <div className="max-w-xl space-y-5 text-center lg:text-left">
          
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-wide uppercase bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/30">
              <Flame className="w-3.5 h-3.5 animate-bounce" />
              Project ML_29
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300 border border-purple-500/30 shadow-xs">
              <Bot className="w-3.5 h-3.5 text-purple-400" />
              Gemini Policy RAG
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              ⚡ 80.9% ROC-AUC
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Stop E-Commerce Returns{' '}
            <span className="bg-gradient-to-r from-sky-400 via-sapphire-500 to-purple-400 bg-clip-text text-transparent">
              Before Dispatch.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
            Real-time return prediction powered by <strong className="text-slate-900 dark:text-white font-bold">Logistic Regression (ML_29)</strong>, 
            instant <strong className="text-sky-400 font-bold">SHAP waterfall explanations</strong>, and deterministic 
            <strong className="text-purple-400 font-bold"> Google Gemini SOP advice</strong> to save lakhs in reverse shipping.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            
            <button
              onClick={triggerLaserScan}
              disabled={isScanning}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-sky-500 via-sapphire-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-lg shadow-sky-500/30 active:scale-95 transition-all transform hover:-translate-y-0.5"
            >
              <Scan className="w-4 h-4 animate-spin-slow" />
              <span>{isScanning ? 'Scanning Conveyor...' : 'Scan Warehouse Now'}</span>
            </button>

            <button
              onClick={onOpenSimulator}
              className="flex items-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-sm active:scale-95 transition-all"
            >
              <SlidersHorizontal className="w-4 h-4 text-purple-400" />
              <span>Open Simulator</span>
            </button>

            <button
              onClick={triggerConfetti}
              title="Celebrate Savings"
              className="p-3 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/30 transition-all hover:scale-105 active:scale-95"
            >
              <PartyPopper className="w-4 h-4" />
            </button>

          </div>

          {scanMessage && (
            <div className="p-3 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-bold animate-bounce flex items-center gap-2">
              <Radio className="w-4 h-4 text-sky-400 animate-pulse" />
              <span>{scanMessage}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-[11px] text-slate-400 font-mono">
            <span>Engineering Team:</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">Souvik (ML)</span>
            <span>·</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">Soyam (Backend)</span>
            <span>·</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">Srayan (Frontend)</span>
          </div>

        </div>

        {/* RIGHT: 3D Mouse Parallax Floating Product Cards (Dark Slate-800, NOT WHITE) */}
        <div className="relative w-full max-w-md h-80 sm:h-96 flex items-center justify-center perspective-1000">
          
          <div className="absolute w-48 h-48 rounded-full bg-gradient-to-r from-sky-500/20 to-purple-500/20 blur-2xl pointer-events-none" />

          {/* PARALLAX PRODUCT 1: Air Motion Sneakers */}
          <div
            onClick={() => handleProductClick('Air Motion Sneakers', '68.2%', 'Footwear Sizing Bracketing')}
            style={{
              transform: `translate3d(${mousePos.x * -40}px, ${mousePos.y * -35}px, 0px) rotate(${mousePos.x * 12}deg)`,
              transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="absolute top-2 left-2 sm:left-4 z-20 group rounded-2xl border border-rose-500/40 bg-white dark:bg-slate-800 p-3.5 shadow-xl hover:shadow-2xl transition-all cursor-pointer animate-float-1 active:scale-95 hover:border-rose-500"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center text-xl shadow-md shadow-rose-500/30 group-hover:scale-110 transition-transform">
                👟
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Air Motion Sneakers</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold bg-rose-500 text-white animate-pulse">68.2%</span>
                </div>
                <div className="text-[10px] text-rose-400 font-semibold mt-0.5">
                  ⚠️ Footwear Sizing Bracketing
                </div>
              </div>
            </div>
          </div>

          {/* PARALLAX PRODUCT 2: Noise-Cancelling Headphones */}
          <div
            onClick={() => handleProductClick('Headphones Pro', '8.5%', 'Verified Prepaid Credit Card')}
            style={{
              transform: `translate3d(${mousePos.x * 45}px, ${mousePos.y * 40}px, 0px) rotate(${mousePos.y * -10}deg)`,
              transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="absolute bottom-4 left-4 sm:left-10 z-20 group rounded-2xl border border-emerald-500/40 bg-white dark:bg-slate-800 p-3.5 shadow-xl hover:shadow-2xl transition-all cursor-pointer animate-float-2 active:scale-95 hover:border-emerald-500"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-xl shadow-md shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                🎧
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Headphones Pro</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold bg-emerald-500 text-white">8.5%</span>
                </div>
                <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">
                  ✅ Prepaid Credit Card · Low Risk
                </div>
              </div>
            </div>
          </div>

          {/* PARALLAX PRODUCT 3: Urban Denim Jacket */}
          <div
            onClick={() => handleProductClick('Slim Denim Jacket', '81.4%', 'Wardrobing Pattern & Cash on Delivery')}
            style={{
              transform: `translate3d(${mousePos.x * -35}px, ${mousePos.y * 30}px, 0px) rotate(${mousePos.x * -8}deg)`,
              transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="absolute top-16 right-0 sm:right-4 z-20 group rounded-2xl border border-purple-500/40 bg-white dark:bg-slate-800 p-3.5 shadow-xl hover:shadow-2xl transition-all cursor-pointer animate-float-1 active:scale-95 hover:border-purple-500"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-xl shadow-md shadow-purple-500/30 group-hover:scale-110 transition-transform">
                🧥
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Slim Denim Jacket</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold bg-rose-500 text-white animate-pulse">81.4%</span>
                </div>
                <div className="text-[10px] text-purple-400 font-semibold mt-0.5">
                  ⚡ Cash on Delivery Verification
                </div>
              </div>
            </div>
          </div>

          {/* PARALLAX PRODUCT 4: Center Intelligence Crate */}
          <div
            onClick={() => handleProductClick('Central Dispatch Crate', 'Real-time', 'Logistic Regression 80.9% AUC')}
            style={{
              transform: `translate3d(${mousePos.x * 15}px, ${mousePos.y * 15}px, 0px) scale(${1 + Math.abs(mousePos.x * 0.05)})`,
              transition: 'transform 0.1s ease-out',
            }}
            className="z-10 rounded-3xl border border-sky-400/40 bg-white dark:bg-slate-800 p-5 shadow-2xl text-center space-y-2 ring-1 ring-sky-400/30 active:scale-95 cursor-pointer hover:border-sky-400 transition-all"
          >
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-sky-400 to-sapphire-600 flex items-center justify-center text-3xl shadow-lg shadow-sky-500/30">
              📦
            </div>
            <div>
              <span className="text-lg font-black font-mono text-slate-900 dark:text-white block">
                ₹54,320 Saved
              </span>
              <span className="text-[11px] text-sky-400 font-bold uppercase tracking-wider block">
                ML_29 Intercept Shield
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
