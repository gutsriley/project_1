import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  PauseCircle, 
  CheckCircle, 
  Package, 
  MapPin, 
  CreditCard, 
  Copy,
  Check, 
  ShieldCheck, 
  AlertTriangle
} from 'lucide-react';
import RiskBadge from './RiskBadge';
import SHAPWaterfallChart from './SHAPWaterfallChart';
import { playClickSound, playAlertSound, playSuccessSound } from '../services/soundEffects';

/**
 * Screen 2: Risk Inspector Drawer
 * Beautiful, lighter colorful dark theme (Slate-900 & Slate-800, never white!).
 */
export default function RiskInspectorDrawer({ order, isOpen, onClose, onAction }) {
  const [otpSent, setOtpSent] = useState(false);
  const [packageHeld, setPackageHeld] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen || !order) return null;

  const handleCopy = () => {
    playClickSound();
    navigator.clipboard.writeText(order.order_id);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1800);
  };

  const handleSendOtp = () => {
    playSuccessSound();
    setOtpSent(true);
    if (onAction) {
      onAction('WhatsApp OTP confirmation link dispatched to customer.');
    }
  };

  const handleHoldPackage = () => {
    playAlertSound();
    setPackageHeld(true);
    if (onAction) {
      onAction(`Order ${order.order_id} dispatch held in warehouse manifest.`);
    }
  };

  const handleClose = () => {
    playClickSound();
    onClose && onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity duration-200"
        onClick={handleClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8 sm:pl-10">
        <div className="w-screen max-w-xl bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col transform transition-transform duration-200 ease-in-out">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-850">
            <div className="flex items-center gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white font-mono">
                    {order.order_id}
                  </h2>
                  <button
                    onClick={handleCopy}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded"
                    title="Copy Order ID"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <RiskBadge tier={order.risk_tier} percent={order.return_risk_percent} size="sm" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {order.product_name || order.product_category} · {order.customer_name || 'Customer'}
                </p>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content - Scrollable */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">

            {/* Order Attributes Grid (Slate-800 Cards) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  Order Value
                </span>
                <span className="text-base font-bold text-slate-900 dark:text-emerald-400 font-mono">
                  ₹{order.product_price?.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  Payment Method
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-sky-400" />
                  {order.payment_method}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  Item Quantity
                </span>
                <span className="text-base font-bold text-slate-900 dark:text-white font-mono">
                  {order.item_quantity} {order.item_quantity > 1 ? 'units' : 'unit'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  Past Return Rate
                </span>
                <span className={`text-sm font-bold font-mono ${
                  order.customer_past_return_rate > 0.3 ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {(order.customer_past_return_rate * 100).toFixed(1)}%
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  Destination
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  {order.shipping_city || 'Metro'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  Warehouse State
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {packageHeld ? 'Dispatch Suspended' : (order.warehouse_status || 'Pending')}
                </span>
              </div>
            </div>

            {/* Interactive SHAP Waterfall Horizontal Bar Chart */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4.5 shadow-sm">
              <SHAPWaterfallChart factors={order.top_factors} />
            </div>

            {/* Grounded Gemini Policy SOP Mitigation Box */}
            <div className="rounded-xl border border-purple-300 dark:border-purple-500/40 bg-purple-50/70 dark:bg-purple-950/30 p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center justify-center w-6 h-6 rounded-md bg-purple-600 text-white shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-purple-900 dark:text-purple-300">
                  Grounded Gemini Policy RAG · Store SOP Mitigation
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pl-8">
                {order.mitigation_plan}
              </p>
              <div className="mt-3 pl-8 flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                Verified against merchant return policy & logistics reverse courier rate card.
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex items-center justify-between gap-3">
            <button
              onClick={handleSendOtp}
              disabled={otpSent}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                otpSent 
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white active:scale-95 shadow-sm'
              }`}
            >
              {otpSent ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>OTP Dispatched</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send WhatsApp OTP</span>
                </>
              )}
            </button>

            <button
              onClick={handleHoldPackage}
              disabled={packageHeld}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                packageHeld 
                  ? 'bg-rose-950 text-rose-300 border border-rose-800 cursor-default'
                  : 'bg-rose-500 hover:bg-rose-600 text-white active:scale-95 shadow-sm'
              }`}
            >
              {packageHeld ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>Package On Hold</span>
                </>
              ) : (
                <>
                  <PauseCircle className="w-4 h-4" />
                  <span>Hold Package</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
