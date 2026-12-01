import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  CartesianGrid, 
  Cell 
} from 'recharts';
import { 
  BarChart3, 
  Cpu, 
  Award, 
  BookOpen, 
  CheckCircle2
} from 'lucide-react';
import { CATEGORY_RETURN_DISTRIBUTION, MODEL_BENCHMARK_DATA } from '../services/mockData';
import { playClickSound } from '../services/soundEffects';

/**
 * Screen 4: Model Benchmark & Analytics View (`/analytics`)
 * Fully styled for rich colorful Slate-800 dark theme.
 */
export default function ModelAnalytics() {
  const chartData = CATEGORY_RETURN_DISTRIBUTION.map(d => ({
    name: d.category,
    'Total Orders': d.total_orders,
    'Returns Predicted': d.returns_predicted,
    'Return Rate %': d.return_rate
  }));

  const CustomChartTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl bg-slate-900 border border-slate-700 p-3 shadow-xl text-xs space-y-1">
          <div className="font-bold text-white mb-1.5">{label}</div>
          <div className="flex items-center justify-between gap-4 text-slate-300">
            <span>Total Orders:</span>
            <span className="font-mono font-bold text-white">{payload[0]?.value}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-rose-400">
            <span>Predicted Returns:</span>
            <span className="font-mono font-bold">{payload[1]?.value}</span>
          </div>
          <div className="pt-1 mt-1 border-t border-slate-800 flex items-center justify-between gap-4 text-sky-400 font-semibold">
            <span>Return Risk Rate:</span>
            <span className="font-mono">
              {((payload[1]?.value / payload[0]?.value) * 100).toFixed(1)}%
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-400 border border-sky-500/30">
              Screen 4 · Academic Model Analytics
            </span>
            <span className="text-xs text-slate-400 font-mono">College Project ID: ML_29</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Algorithm Performance & Category Distribution
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
            Empirical benchmark comparing mandatory Logistic Regression (ML_29) against Random Forest baseline.
          </p>
        </div>

        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
          <Award className="w-5 h-5 text-emerald-400" />
          <div>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
              ML_29 Validated ROC-AUC
            </span>
            <span className="text-lg font-mono font-extrabold text-emerald-300">
              80.9%
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 1: Category Return Distribution Recharts Bar Chart */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-sky-400" />
              Category-Wise Return Risk Distribution
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Analysis across screened e-commerce order batches highlighting Apparel & Footwear vulnerability.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span className="w-3 h-3 rounded-xs bg-sky-500" />
              Total Orders
            </span>
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span className="w-3 h-3 rounded-xs bg-rose-500" />
              Predicted Returns
            </span>
          </div>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11, fill: '#94a3b8' }} 
              />
              <YAxis 
                tick={{ fontSize: 11, fill: '#94a3b8' }} 
              />
              <Tooltip content={<CustomChartTooltip />} />
              <Bar 
                dataKey="Total Orders" 
                fill="#0284c7" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1100}
                animationEasing="ease-out"
              />
              <Bar 
                dataKey="Returns Predicted" 
                fill="#f43f5e" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1300}
                animationEasing="ease-out"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-700">
          {CATEGORY_RETURN_DISTRIBUTION.map(item => (
            <div key={item.category} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700">
              <span className="text-[10px] font-semibold text-slate-400 block truncate">{item.category}</span>
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-emerald-400">
                {item.return_rate}% RTO
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Academic Benchmark Comparison Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 shadow-sm overflow-hidden">
        
        <div className="p-5 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-sky-400" />
              Academic Benchmark Evaluation Table
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Empirical evaluation comparing ML_29 Logistic Regression against Random Forest.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-sky-500/15 text-sky-400 border border-sky-500/30">
            <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
            Tested on 5,000 E-Commerce Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-5">Evaluation Metric</th>
                <th className="py-3 px-5 text-sky-400 font-extrabold">
                  Logistic Regression (ML_29)
                </th>
                <th className="py-3 px-5 text-slate-500 dark:text-slate-400">
                  Random Forest (Benchmark)
                </th>
                <th className="py-3 px-5">Margin Delta</th>
                <th className="py-3 px-5 text-right">Optimal Model</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-xs">
              {MODEL_BENCHMARK_DATA.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-slate-900 dark:text-slate-100">
                    {row.metric}
                  </td>
                  <td className="py-3.5 px-5 font-mono font-bold text-sky-400">
                    {row.logistic_regression_ml29}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-slate-600 dark:text-slate-400">
                    {row.random_forest_benchmark}
                  </td>
                  <td className="py-3.5 px-5 font-mono font-bold text-emerald-400">
                    {row.difference}
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {row.winner}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Academic Notes */}
        <div className="p-4 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-700 flex items-start gap-3">
          <BookOpen className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">
              Viva Defense Note (Project ID: ML_29):
            </span>
            <p>
              While tree models show benchmark viability, 
              <strong> Logistic Regression achieved superior calibrated ROC-AUC (80.9%)</strong>, 
              <strong> 7.1x lower inference latency (12ms vs 86ms)</strong> for warehouse dispatch throughput, 
              and <strong>exact linear SHAP feature attribution</strong> required for policy compliance.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
