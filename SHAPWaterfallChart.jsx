import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine, 
  Cell 
} from 'recharts';

/**
 * SHAP Waterfall Horizontal Bar Chart
 * Visualizes individual feature attributions driving return risk prediction.
 * Red bars = Positive risk drivers (increase return risk)
 * Green bars = Mitigating factors (decrease return risk)
 */
export default function SHAPWaterfallChart({ factors = [] }) {
  if (!factors || factors.length === 0) {
    return (
      <div className="py-6 text-center text-xs text-slate-400">
        No feature attribution factors available.
      </div>
    );
  }

  // Format data for Recharts horizontal bar chart
  const data = factors.map((f) => ({
    name: f.feature,
    impact: f.raw_impact,
    display: f.display_impact,
    isDriver: f.is_risk_driver
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="rounded-lg bg-slate-900 border border-slate-700 p-2.5 shadow-xl text-xs">
          <div className="font-semibold text-white mb-1">{item.name}</div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">SHAP Attribution:</span>
            <span className={`font-mono font-bold ${item.isDriver ? 'text-rose-400' : 'text-emerald-400'}`}>
              {item.display}
            </span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            {item.isDriver ? 'Increases Return Probability' : 'Decreases Return Probability'}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs mb-2">
        <span className="font-semibold text-slate-700 dark:text-slate-300">
          SHAP Feature Attributions (ML_29 Linear Explainer)
        </span>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1.5 text-rose-500">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            Risk Factor (+)
          </span>
          <span className="flex items-center gap-1.5 text-emerald-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Mitigating (-)
          </span>
        </div>
      </div>

      <div className="h-48 w-full bg-slate-50 dark:bg-slate-950/60 rounded-lg p-2 border border-slate-200/80 dark:border-slate-800">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 8, right: 24, left: 24, bottom: 8 }}
          >
            <XAxis 
              type="number" 
              domain={['dataMin - 0.2', 'dataMax + 0.2']}
              tick={{ fontSize: 10, fill: '#64748b' }}
              tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
            />
            <YAxis 
              type="category" 
              dataKey="name" 
              width={130}
              tick={{ fontSize: 10, fill: '#94a3b8' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine x={0} stroke="#475569" strokeDasharray="3 3" />
            <Bar 
              dataKey="impact" 
              radius={[4, 4, 4, 4]}
              isAnimationActive={true}
              animationDuration={800}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.isDriver ? '#f43f5e' : '#10b981'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
