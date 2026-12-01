import React, { useState, useEffect, useRef } from 'react';
import { 
  IndianRupee, 
  ShieldCheck, 
  AlertOctagon, 
  Cpu, 
  ArrowUpRight,
  TrendingDown,
  Sparkles
} from 'lucide-react';
import { KPI_SUMMARY } from '../services/mockData';
import { playClickSound } from '../services/soundEffects';

/**
 * Animated Number Counter Hook
 */
function useAnimatedCounter(endValue, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const startVal = 0;
    const end = typeof endValue === 'number' ? endValue : parseFloat(endValue) || 0;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(startVal + (end - startVal) * easeProgress);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [endValue, duration]);

  return count;
}

/**
 * Interactive KPI Card with Cursor Spotlight
 */
function InteractiveKPICard({ card, rawNumber, isCurrency, isPercent, metricLabel }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const animatedNum = useAnimatedCounter(rawNumber, 1100);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const formattedValue = isCurrency 
    ? `₹${Math.round(animatedNum).toLocaleString('en-IN')}`
    : isPercent
    ? `${animatedNum.toFixed(1)}%`
    : Math.round(animatedNum).toString();

  const Icon = card.icon;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={playClickSound}
      className={`group relative rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-800 p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden ${card.border}`}
    >
      {/* Reactive Mouse Spotlight Effect */}
      {isHovered && (
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 140px at ${mousePos.x}px ${mousePos.y}px, ${card.spotlightColor}, transparent 80%)`,
          }}
        />
      )}

      {/* Header: Title + Radiant Icon */}
      <div className="relative z-10 flex items-center justify-between mb-3">
        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          {card.title}
        </span>

        <div className={`flex items-center justify-center w-9 h-9 rounded-xl ${card.badge} transition-transform duration-300 group-hover:scale-115 group-hover:rotate-3 shadow-xs`}>
          <Icon className="w-4.5 h-4.5" />
        </div>
      </div>

      {/* Metric Value with Live Rolling Counter */}
      <div className="relative z-10 flex items-baseline gap-1.5 mb-2">
        <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight font-mono transition-transform duration-200 group-hover:scale-105 inline-block ${card.valueColor}`}>
          {formattedValue}
        </span>
        {metricLabel && (
          <span className="text-xs font-bold text-slate-400 font-mono">
            {metricLabel}
          </span>
        )}
      </div>

      {/* Subtext: Context Tag */}
      <div className="relative z-10 flex items-center gap-1.5 text-xs">
        <span className={`inline-flex items-center font-bold px-1.5 py-0.5 rounded-md ${card.tagBadge}`}>
          {card.change}
        </span>
        <span className="text-slate-400 text-[11px]">
          {card.period}
        </span>
      </div>

      <p className="relative z-10 mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
        {card.description}
      </p>
    </div>
  );
}

/**
 * Top 4 KPI Cards - Rich Slate-800 Dark Mode with Interactive Counters & Spotlight
 */
export default function KPICards({ stats = KPI_SUMMARY }) {
  const cards = [
    {
      id: 'losses',
      title: 'Losses Prevented',
      rawNumber: stats.losses_prevented_inr || 54320,
      isCurrency: true,
      change: '+18.4%',
      period: 'vs last week',
      description: 'Reverse freight & courier costs averted',
      icon: IndianRupee,
      border: 'dark:border-emerald-500/30 hover:dark:border-emerald-500/60',
      badge: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
      spotlightColor: 'rgba(16, 185, 129, 0.12)',
      valueColor: 'text-slate-900 dark:text-emerald-400',
      tagBadge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
    },
    {
      id: 'orders',
      title: 'Orders Screened',
      rawNumber: stats.orders_screened || 184,
      isCurrency: false,
      change: '+32 orders',
      period: 'today',
      description: 'Pre-dispatch warehouse batch',
      icon: ShieldCheck,
      border: 'dark:border-sky-500/30 hover:dark:border-sky-500/60',
      badge: 'bg-sky-500/15 text-sky-400 border border-sky-500/30',
      spotlightColor: 'rgba(56, 189, 248, 0.12)',
      valueColor: 'text-slate-900 dark:text-sky-400',
      tagBadge: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20',
    },
    {
      id: 'flagged',
      title: 'High Risk Flagged',
      rawNumber: stats.high_risk_flagged || 42,
      isCurrency: false,
      change: '22.8%',
      period: 'of screened queue',
      description: 'Held for automated OTP verification',
      icon: AlertOctagon,
      border: 'dark:border-rose-500/30 hover:dark:border-rose-500/60',
      badge: 'bg-rose-500/15 text-rose-400 border border-rose-500/30',
      spotlightColor: 'rgba(244, 63, 94, 0.14)',
      valueColor: 'text-slate-900 dark:text-rose-400',
      tagBadge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20',
    },
    {
      id: 'accuracy',
      title: 'Model Accuracy',
      rawNumber: 80.9,
      isPercent: true,
      metricLabel: 'ROC-AUC',
      change: 'ML_29 Algorithm',
      period: 'Logistic Regression',
      description: 'Linear SHAP explainable baseline',
      icon: Cpu,
      border: 'dark:border-purple-500/30 hover:dark:border-purple-500/60',
      badge: 'bg-purple-500/15 text-purple-400 border border-purple-500/30',
      spotlightColor: 'rgba(168, 85, 247, 0.14)',
      valueColor: 'text-slate-900 dark:text-purple-400',
      tagBadge: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20',
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => (
        <InteractiveKPICard
          key={card.id}
          card={card}
          rawNumber={card.rawNumber}
          isCurrency={card.isCurrency}
          isPercent={card.isPercent}
          metricLabel={card.metricLabel}
        />
      ))}
    </div>
  );
}
