import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';

/**
 * Pretty Luminous RiskBadge component with Glowing Status Indicators
 */
export default function RiskBadge({ tier = 'LOW', percent = '0.0%', showIcon = true, size = 'md' }) {
  const normalizedTier = (tier || '').toUpperCase();

  const config = {
    HIGH: {
      dot: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.7)] animate-pulse',
      badge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-500/30 shadow-xs',
      icon: ShieldAlert,
      label: 'HIGH'
    },
    MEDIUM: {
      dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)] animate-pulse',
      badge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-500/30 shadow-xs',
      icon: AlertTriangle,
      label: 'MED'
    },
    LOW: {
      dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)] animate-pulse',
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-500/30 shadow-xs',
      icon: CheckCircle2,
      label: 'LOW'
    }
  }[normalizedTier] || {
    dot: 'bg-slate-400',
    badge: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-white/[0.08]',
    icon: CheckCircle2,
    label: normalizedTier
  };

  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[11px] gap-1.5',
    md: 'px-2.5 py-1 text-xs gap-1.5',
    lg: 'px-3.5 py-1.5 text-sm gap-2 font-bold'
  }[size];

  const formattedPercent = typeof percent === 'number' ? `${percent.toFixed(1)}%` : percent;

  return (
    <span className={`inline-flex items-center font-bold rounded-lg border tracking-tight backdrop-blur-xs ${config.badge} ${sizeClasses} transition-all`}>
      <span className={`w-2 h-2 rounded-full ${config.dot} shrink-0`} />
      <span className="font-mono">{formattedPercent}</span>
      <span className="opacity-90 font-extrabold">{config.label}</span>
      {showIcon && <Icon className="w-3.5 h-3.5 opacity-80 shrink-0 ml-0.5" />}
    </span>
  );
}
