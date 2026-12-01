import React, { useState, useMemo, useRef } from 'react';
import { 
  Search, 
  ArrowRight, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Copy, 
  Check, 
  CreditCard, 
  Banknote, 
  MapPin, 
  Shirt, 
  Laptop, 
  Footprints, 
  Utensils, 
  Sparkles, 
  Gem, 
  Send, 
  PauseCircle,
  Eye,
  X
} from 'lucide-react';
import RiskBadge from './RiskBadge';
import { playClickSound, playAlertSound, playSuccessSound } from '../services/soundEffects';

/**
 * Screen 1: Executive Return Intelligence Radar
 * Uses rich, colorful slate-800 cards (never white in dark mode!) with reactive spotlight & sounds.
 */
export default function OrdersTable({ orders = [], onInspectOrder, onUploadClick }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQueueTab, setActiveQueueTab] = useState('ALL'); // 'ALL' | 'HIGH' | 'MEDIUM' | 'LOW'
  const [copiedId, setCopiedId] = useState(null);
  const [heldOrders, setHeldOrders] = useState({});
  const [otpSentOrders, setOtpSentOrders] = useState({});

  const handleCopyId = (id, e) => {
    e.stopPropagation();
    playClickSound();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleQuickHold = (id, e) => {
    e.stopPropagation();
    playAlertSound();
    setHeldOrders(prev => ({ ...prev, [id]: true }));
  };

  const handleQuickOtp = (id, e) => {
    e.stopPropagation();
    playSuccessSound();
    setOtpSentOrders(prev => ({ ...prev, [id]: true }));
  };

  const handleTabChange = (tab) => {
    playClickSound();
    setActiveQueueTab(tab);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Apparel': return Shirt;
      case 'Footwear': return Footprints;
      case 'Electronics': return Laptop;
      case 'Home & Kitchen': return Utensils;
      case 'Beauty & Personal Care': return Sparkles;
      case 'Jewelry': return Gem;
      default: return Shirt;
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = 
        !searchQuery ||
        order.order_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (order.customer_name && order.customer_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        order.product_category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesQueue = 
        activeQueueTab === 'ALL' || 
        order.risk_tier === activeQueueTab;

      return matchesSearch && matchesQueue;
    });
  }, [orders, searchQuery, activeQueueTab]);

  const counts = useMemo(() => {
    return {
      all: orders.length,
      high: orders.filter(o => o.risk_tier === 'HIGH').length,
      medium: orders.filter(o => o.risk_tier === 'MEDIUM').length,
      low: orders.filter(o => o.risk_tier === 'LOW').length,
    };
  }, [orders]);

  const highRiskGroup = filteredOrders.filter(o => o.risk_tier === 'HIGH');
  const mediumRiskGroup = filteredOrders.filter(o => o.risk_tier === 'MEDIUM');
  const lowRiskGroup = filteredOrders.filter(o => o.risk_tier === 'LOW');

  return (
    <div className="space-y-6">

      {/* ========================================================
          CONTROL BAR: Colorful Filter Bar
         ======================================================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800/90 p-4 shadow-md flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search order ID (e.g. ORD_10492), customer, category..."
            className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50 font-mono transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                playClickSound();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Priority Filter Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          
          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => handleTabChange('ALL')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeQueueTab === 'ALL'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              All ({counts.all})
            </button>

            <button
              onClick={() => handleTabChange('HIGH')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeQueueTab === 'HIGH'
                  ? 'bg-rose-500 text-white shadow-sm shadow-rose-500/40'
                  : 'text-rose-500 dark:text-rose-400 hover:bg-rose-500/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>Urgent Hold ({counts.high})</span>
            </button>

            <button
              onClick={() => handleTabChange('MEDIUM')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeQueueTab === 'MEDIUM'
                  ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/40'
                  : 'text-amber-500 dark:text-amber-400 hover:bg-amber-500/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Verify ({counts.medium})</span>
            </button>

            <button
              onClick={() => handleTabChange('LOW')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeQueueTab === 'LOW'
                  ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/40'
                  : 'text-emerald-500 dark:text-emerald-400 hover:bg-emerald-500/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Clear ({counts.low})</span>
            </button>
          </div>

          <button
            onClick={onUploadClick}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-750 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <UploadCloud className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">Import CSV</span>
          </button>

        </div>

      </div>

      {/* ========================================================
          COLORFUL SECTIONAL QUEUES (Rich Slate-800 Cards)
         ======================================================== */}
      
      {/* 🔴 SECTION 1: URGENT COD & RTO HOLD QUEUE */}
      {(activeQueueTab === 'ALL' || activeQueueTab === 'HIGH') && highRiskGroup.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
                <ShieldAlert className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Urgent Action Queue · Severe RTO Risk ({highRiskGroup.length})
              </h3>
              <span className="text-xs text-rose-400/90 font-medium hidden sm:inline">
                Hold packages before warehouse exit to prevent reverse courier loss
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {highRiskGroup.map((order) => (
              <OrderCard
                key={order.order_id}
                order={order}
                isHeld={heldOrders[order.order_id]}
                isOtpSent={otpSentOrders[order.order_id]}
                onInspect={() => onInspectOrder && onInspectOrder(order)}
                onHold={(e) => handleQuickHold(order.order_id, e)}
                onOtp={(e) => handleQuickOtp(order.order_id, e)}
                onCopyId={(e) => handleCopyId(order.order_id, e)}
                isCopied={copiedId === order.order_id}
                getCategoryIcon={getCategoryIcon}
                accentColor="rose"
              />
            ))}
          </div>
        </div>
      )}

      {/* 🟡 SECTION 2: VERIFICATION & SIZING QUEUE */}
      {(activeQueueTab === 'ALL' || activeQueueTab === 'MEDIUM') && mediumRiskGroup.length > 0 && (
        <div className="space-y-3 pt-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <AlertTriangle className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Verification Queue · Moderate Probability ({mediumRiskGroup.length})
              </h3>
              <span className="text-xs text-amber-400/90 font-medium hidden sm:inline">
                Customer size confirmation & prepaid discount link dispatched
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {mediumRiskGroup.map((order) => (
              <OrderCard
                key={order.order_id}
                order={order}
                isHeld={heldOrders[order.order_id]}
                isOtpSent={otpSentOrders[order.order_id]}
                onInspect={() => onInspectOrder && onInspectOrder(order)}
                onHold={(e) => handleQuickHold(order.order_id, e)}
                onOtp={(e) => handleQuickOtp(order.order_id, e)}
                onCopyId={(e) => handleCopyId(order.order_id, e)}
                isCopied={copiedId === order.order_id}
                getCategoryIcon={getCategoryIcon}
                accentColor="amber"
              />
            ))}
          </div>
        </div>
      )}

      {/* 🟢 SECTION 3: FAST-TRACK DISPATCH QUEUE */}
      {(activeQueueTab === 'ALL' || activeQueueTab === 'LOW') && lowRiskGroup.length > 0 && (
        <div className="space-y-3 pt-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Fast-Track Queue · Cleared for Dispatch ({lowRiskGroup.length})
              </h3>
              <span className="text-xs text-emerald-400/90 font-medium hidden sm:inline">
                Prepaid verified orders ready for automated carrier label generation
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {lowRiskGroup.map((order) => (
              <OrderCard
                key={order.order_id}
                order={order}
                isHeld={heldOrders[order.order_id]}
                isOtpSent={otpSentOrders[order.order_id]}
                onInspect={() => onInspectOrder && onInspectOrder(order)}
                onHold={(e) => handleQuickHold(order.order_id, e)}
                onOtp={(e) => handleQuickOtp(order.order_id, e)}
                onCopyId={(e) => handleCopyId(order.order_id, e)}
                isCopied={copiedId === order.order_id}
                getCategoryIcon={getCategoryIcon}
                accentColor="emerald"
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center mx-auto mb-3 text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-800 dark:text-white">No matching orders found</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Try resetting your search query or switching filters above.
          </p>
        </div>
      )}

    </div>
  );
}

/**
 * Individual Order Intelligence Card
 * High-contrast, rich slate-800 surface in dark mode (NEVER WHITE!)
 */
function OrderCard({ 
  order, 
  isHeld, 
  isOtpSent, 
  onInspect, 
  onHold, 
  onOtp, 
  onCopyId, 
  isCopied, 
  getCategoryIcon,
  accentColor = 'rose'
}) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const CatIcon = getCategoryIcon(order.product_category);
  const topFactor = order.top_factors && order.top_factors[0];

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const stripColor = 
    accentColor === 'rose' ? 'bg-gradient-to-b from-rose-500 to-red-600 shadow-[0_0_12px_rgba(244,63,94,0.4)]' :
    accentColor === 'amber' ? 'bg-gradient-to-b from-amber-400 to-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.4)]' :
    'bg-gradient-to-b from-emerald-400 to-teal-500 shadow-[0_0_12px_rgba(16,185,129,0.4)]';

  const spotlightBg = 
    accentColor === 'rose' ? 'rgba(244, 63, 94, 0.08)' :
    accentColor === 'amber' ? 'rgba(245, 158, 11, 0.08)' :
    'rgba(16, 185, 129, 0.08)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onInspect}
      className={`group relative rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-800 hover:dark:bg-slate-750 p-4 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 overflow-hidden ${
        isHeld ? 'ring-2 ring-rose-500/50' : ''
      }`}
    >
      {/* Reactive Mouse Spotlight */}
      {isHovered && (
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 180px at ${mousePos.x}px ${mousePos.y}px, ${spotlightBg}, transparent 80%)`,
          }}
        />
      )}

      {/* Left Colored Status Indicator Strip */}
      <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${stripColor}`} />

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pl-2.5">
        
        {/* COL 1: Order Identifier & Customer Meta */}
        <div className="flex items-start gap-3 min-w-[210px]">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 shrink-0">
            <CatIcon className="w-5 h-5 text-sky-400" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                {order.order_id}
              </span>
              <button
                type="button"
                onClick={onCopyId}
                title="Copy Order ID"
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded transition-colors"
              >
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">{order.customer_name || 'Customer'}</span>
              <span>·</span>
              <span className="flex items-center gap-0.5 text-[11px]">
                <MapPin className="w-3 h-3 text-slate-400" />
                {order.shipping_city || 'Metro'}
              </span>
            </div>
          </div>
        </div>

        {/* COL 2: Product & Commercial Profile */}
        <div className="flex-1 min-w-[200px]">
          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
            {order.product_name || order.product_category}
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400 mt-1">
            <span className="font-mono font-extrabold text-slate-900 dark:text-emerald-400">
              ₹{order.product_price?.toLocaleString('en-IN')}
            </span>
            <span className="px-2 py-0.2 rounded-md text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
              Qty: {order.item_quantity}
            </span>
            <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md ${
              order.payment_method === 'Cash on Delivery'
                ? 'bg-rose-500/15 text-rose-500 dark:text-rose-400 border border-rose-500/30'
                : 'text-slate-600 dark:text-slate-300'
            }`}>
              {order.payment_method === 'Cash on Delivery' ? <Banknote className="w-3.5 h-3.5" /> : <CreditCard className="w-3.5 h-3.5" />}
              {order.payment_method}
            </span>
          </div>
        </div>

        {/* COL 3: Primary Risk Driver (Displayed Upfront) */}
        <div className="hidden xl:block min-w-[220px]">
          <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 block mb-0.5">
            Primary Risk Driver
          </span>
          {topFactor ? (
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <span className={`w-2 h-2 rounded-full ${
                topFactor.is_risk_driver ? 'bg-rose-500' : 'bg-emerald-400'
              }`} />
              <span className="text-slate-700 dark:text-slate-300 truncate max-w-[170px]">
                {topFactor.feature}
              </span>
              <span className={`font-mono font-bold text-[11px] ${
                topFactor.is_risk_driver ? 'text-rose-400' : 'text-emerald-400'
              }`}>
                {topFactor.display_impact}
              </span>
            </div>
          ) : (
            <span className="text-xs text-slate-400">—</span>
          )}
        </div>

        {/* COL 4: Risk Badge & Quick Actions */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-700">
          <RiskBadge 
            tier={order.risk_tier} 
            percent={order.return_risk_percent} 
            size="md" 
          />

          <div className="flex items-center gap-1.5">
            {order.risk_tier === 'HIGH' && (
              <button
                type="button"
                onClick={onHold}
                title="Hold Package in Warehouse"
                className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                  isHeld 
                    ? 'bg-rose-500 text-white border-rose-500 shadow-sm' 
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20'
                }`}
              >
                <PauseCircle className="w-4 h-4" />
              </button>
            )}

            {(order.risk_tier === 'HIGH' || order.risk_tier === 'MEDIUM') && (
              <button
                type="button"
                onClick={onOtp}
                title="Send WhatsApp OTP"
                className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                  isOtpSent 
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm' 
                    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onInspect}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-sky-400 hover:text-white bg-sky-500/15 hover:bg-sky-500/30 border border-sky-500/30 transition-all"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Inspect</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
