import React, { useState, useEffect } from 'react';
import { 
  SlidersHorizontal, 
  Sparkles, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  CreditCard, 
  ShoppingBag, 
  ArrowRight,
  TrendingUp,
  Percent,
  Gauge
} from 'lucide-react';
import { predictReturnRisk } from '../services/simulatorEngine';
import RiskBadge from './RiskBadge';
import SHAPWaterfallChart from './SHAPWaterfallChart';
import { playSliderTick, playClickSound } from '../services/soundEffects';

/**
 * Screen 3: Live Order Simulator with 3D Holographic Dial & Real-Time Sensitivity
 * Fully reactive with audio feedback, animated meter, and live SHAP explanations.
 */
export default function OrderSimulator() {
  const [category, setCategory] = useState('Apparel');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [price, setPrice] = useState(2899);
  const [quantity, setQuantity] = useState(2);
  const [discountPercent, setDiscountPercent] = useState(15);
  const [customerReturnRate, setCustomerReturnRate] = useState(0.40);
  const [modelType, setModelType] = useState('logistic_regression');
  
  const [prediction, setPrediction] = useState(() => {
    return predictReturnRisk({
      category: 'Apparel',
      paymentMethod: 'Cash on Delivery',
      price: 2899,
      quantity: 2,
      discountPercent: 15,
      customerReturnRate: 0.40,
      modelType: 'logistic_regression'
    });
  });

  const [isCalculating, setIsCalculating] = useState(false);

  const runPrediction = () => {
    setIsCalculating(true);
    setTimeout(() => {
      const res = predictReturnRisk({
        category,
        paymentMethod,
        price,
        quantity,
        discountPercent,
        customerReturnRate,
        modelType
      });
      setPrediction(res);
      setIsCalculating(false);
    }, 120);
  };

  useEffect(() => {
    runPrediction();
  }, [category, paymentMethod, price, quantity, discountPercent, customerReturnRate, modelType]);

  const applyPreset = (preset) => {
    playClickSound();
    if (preset === 'high_cod_wardrobing') {
      setCategory('Apparel');
      setPaymentMethod('Cash on Delivery');
      setPrice(3499);
      setQuantity(3);
      setDiscountPercent(25);
      setCustomerReturnRate(0.55);
    } else if (preset === 'low_prepaid_electronics') {
      setCategory('Electronics');
      setPaymentMethod('Credit Card');
      setPrice(14999);
      setQuantity(1);
      setDiscountPercent(5);
      setCustomerReturnRate(0.02);
    } else if (preset === 'medium_upi_footwear') {
      setCategory('Footwear');
      setPaymentMethod('UPI');
      setPrice(4199);
      setQuantity(1);
      setDiscountPercent(10);
      setCustomerReturnRate(0.25);
    }
  };

  const probVal = prediction.return_probability * 100;
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (probVal / 100) * circumference;

  const meterColor = 
    prediction.risk_tier === 'HIGH' ? '#f43f5e' :
    prediction.risk_tier === 'MEDIUM' ? '#f59e0b' : '#10b981';

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-400 border border-sky-500/30">
              Screen 3 · Live Order Simulator
            </span>
            <span className="text-xs text-slate-400 font-mono">Viva Examiner Playground</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Gauge className="w-5 h-5 text-sky-400" />
            Pre-Dispatch Risk Sensitivity Engine
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
            Tweak order parameters live to test model sensitivity, SHAP explanations, and SOP mitigations.
          </p>
        </div>

        {/* Quick Viva Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Presets:</span>
          <button
            onClick={() => applyPreset('high_cod_wardrobing')}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 transition-all"
          >
            🔴 Multi-Size COD
          </button>
          <button
            onClick={() => applyPreset('medium_upi_footwear')}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30 hover:bg-amber-500/25 transition-all"
          >
            🟡 Footwear UPI
          </button>
          <button
            onClick={() => applyPreset('low_prepaid_electronics')}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 transition-all"
          >
            🟢 Safe Prepaid
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Form Controls (Slate-800 Card) */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 p-6 shadow-sm space-y-5">
          
          {/* Model Toggle Switch */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-sky-400" />
                Select ML Model Architecture
              </span>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-400 border border-purple-500/30">
                {modelType === 'logistic_regression' ? 'Mandatory ML_29' : 'Benchmark'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-slate-200/80 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setModelType('logistic_regression');
                }}
                className={`py-2 px-3 rounded-md text-xs font-bold transition-all ${
                  modelType === 'logistic_regression'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-white'
                }`}
              >
                Logistic Regression (ML_29)
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setModelType('random_forest');
                }}
                className={`py-2 px-3 rounded-md text-xs font-bold transition-all ${
                  modelType === 'random_forest'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-white'
                }`}
              >
                Random Forest (Benchmark)
              </button>
            </div>
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Product Category
            </label>
            <select
              value={category}
              onChange={(e) => {
                playClickSound();
                setCategory(e.target.value);
              }}
              className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-sky-500/40"
            >
              <option value="Apparel">Apparel (High Return Variance: ~44%)</option>
              <option value="Footwear">Footwear (Sizing Risk: ~42%)</option>
              <option value="Electronics">Electronics (Low Return Variance: ~15%)</option>
              <option value="Home & Kitchen">Home & Kitchen (Moderate: ~14%)</option>
              <option value="Beauty & Personal Care">Beauty & Personal Care (Low: ~14%)</option>
              <option value="Jewelry">Jewelry (Precious Goods: ~12%)</option>
            </select>
          </div>

          {/* Payment Method Dropdown */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Payment Method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => {
                playClickSound();
                setPaymentMethod(e.target.value);
              }}
              className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-sky-500/40"
            >
              <option value="Cash on Delivery">Cash on Delivery (Highest RTO Weight)</option>
              <option value="UPI">Instant UPI (Verified Prepaid)</option>
              <option value="Credit Card">Credit Card (Lowest Risk Profile)</option>
              <option value="Debit Card">Debit Card (Standard Prepaid)</option>
              <option value="Net Banking">Net Banking (Prepaid)</option>
            </select>
          </div>

          {/* Price Slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                Order Value (₹)
              </span>
              <span className="font-mono font-extrabold text-emerald-400 text-sm px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                ₹{price.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min="299"
              max="29999"
              step="100"
              value={price}
              onChange={(e) => {
                playSliderTick(550);
                setPrice(Number(e.target.value));
              }}
              className="w-full accent-sky-400 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
              <span>₹299</span>
              <span>₹15,000</span>
              <span>₹29,999</span>
            </div>
          </div>

          {/* Quantity Stepper & Discount Slider */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Item Quantity
              </label>
              <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-850 p-1">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setQuantity(Math.max(1, quantity - 1));
                  }}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 flex items-center justify-center text-sm shadow-xs"
                >
                  -
                </button>
                <span className="flex-1 text-center font-mono font-bold text-sm text-slate-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setQuantity(Math.min(10, quantity + 1));
                  }}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 flex items-center justify-center text-sm shadow-xs"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  Discount
                </span>
                <span className="font-mono font-bold text-amber-400">
                  {discountPercent}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="70"
                step="5"
                value={discountPercent}
                onChange={(e) => {
                  playSliderTick(650);
                  setDiscountPercent(Number(e.target.value));
                }}
                className="w-full accent-amber-400 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer mt-2"
              />
            </div>
          </div>

          {/* Past Return Rate Slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                Customer Return History
              </span>
              <span className={`font-mono font-bold text-xs px-2 py-0.5 rounded border ${
                customerReturnRate > 0.35 
                  ? 'bg-rose-500/15 text-rose-400 border-rose-500/30' 
                  : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
              }`}>
                {(customerReturnRate * 100).toFixed(0)}% Return History
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={customerReturnRate}
              onChange={(e) => {
                playSliderTick(750);
                setCustomerReturnRate(Number(e.target.value));
              }}
              className="w-full accent-rose-500 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
              <span>0% (Loyal)</span>
              <span>50% (High Risk)</span>
              <span>100% (Serial)</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Holographic Dial & Real-Time SHAP (Slate-800 Card) */}
        <div className="lg:col-span-6 space-y-5">
          
          {/* Dial Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 transition-all duration-300">
            
            <div className={`relative flex items-center justify-center w-40 h-40 shrink-0 rounded-full transition-all duration-500 ${
              prediction.risk_tier === 'HIGH' ? 'animate-glow-red' : 
              prediction.risk_tier === 'LOW' ? 'animate-glow-green' : ''
            }`}>
              <svg className="w-full h-full transform -rotate-90 drop-shadow-md" viewBox="0 0 150 150">
                <circle
                  cx="75"
                  cy="75"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="11"
                  className="text-slate-100 dark:text-slate-700"
                  fill="transparent"
                />
                <circle
                  cx="75"
                  cy="75"
                  r={radius}
                  stroke={meterColor}
                  strokeWidth="11"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out"
                  fill="transparent"
                />
              </svg>
              
              <div className="absolute inset-4 rounded-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center shadow-inner">
                <span className={`text-2xl font-black font-mono tracking-tight transition-transform duration-200 hover:scale-110 ${
                  prediction.risk_tier === 'HIGH' ? 'text-rose-500' :
                  prediction.risk_tier === 'MEDIUM' ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {prediction.return_risk_percent}
                </span>
                <span className="text-[9px] font-extrabold tracking-wider text-slate-400 uppercase mt-0.5">
                  Return Prob
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-3 text-center sm:text-left">
              <div>
                <span className="text-xs text-slate-400 block mb-1 font-semibold">
                  Return Risk Classification
                </span>
                <RiskBadge 
                  tier={prediction.risk_tier} 
                  percent={prediction.return_risk_percent} 
                  size="lg" 
                />
              </div>

              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 justify-center sm:justify-start">
                <Cpu className="w-3.5 h-3.5 text-sky-400" />
                Algorithm: <strong className="text-slate-700 dark:text-slate-200 font-mono">{prediction.model_used}</strong>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {prediction.risk_tier === 'HIGH' && '🔴 Critical reverse logistics hazard. Merchant policy dictates immediate WhatsApp OTP verification before package leaves warehouse.'}
                {prediction.risk_tier === 'MEDIUM' && '🟡 Moderate return probability. Trigger automated customer sizing & address confirmation.'}
                {prediction.risk_tier === 'LOW' && '🟢 Safe prepaid transaction profile. Warehouse authorized for priority carrier dispatch.'}
              </p>
            </div>

          </div>

          {/* Real-time SHAP Waterfall Breakdown (Slate-800 Card) */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 p-5 shadow-sm">
            <SHAPWaterfallChart factors={prediction.top_factors} />
          </div>

          {/* Grounded Gemini Policy Advice Box */}
          <div className="rounded-2xl border border-purple-300 dark:border-purple-500/40 bg-purple-50/70 dark:bg-purple-950/30 p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-purple-600 text-white shadow-xs">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-purple-900 dark:text-purple-300 block">
                  Google Gemini Policy RAG Engine
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  Grounded Store Standard Operating Procedure (SOP)
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pl-9 mt-1">
              {prediction.mitigation_plan}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
