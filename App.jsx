import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ParallaxHero from './components/ParallaxHero';
import KPICards from './components/KPICards';
import OrdersTable from './components/OrdersTable';
import RiskInspectorDrawer from './components/RiskInspectorDrawer';
import OrderSimulator from './components/OrderSimulator';
import ModelAnalytics from './components/ModelAnalytics';
import CSVUploadModal from './components/CSVUploadModal';
import Toast from './components/Toast';
import { MOCK_ORDERS } from './services/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [inspectedOrder, setInspectedOrder] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCsvModalOpen, setIsCsvModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const handleInspectOrder = (order) => {
    setInspectedOrder(order);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleDrawerAction = (msg) => {
    setToastMessage(msg);
  };

  const handleOrdersImported = (newOrders) => {
    setOrders(newOrders);
    setToastMessage(`Batch imported: ${newOrders.length} orders screened with ML_29.`);
    setActiveTab('orders');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 transition-colors duration-200 relative overflow-hidden">
      
      {/* Rich Multi-Layered Luminous Aurora (Colorful Tech Aesthetic) */}
      <div 
        className="absolute top-0 left-1/4 -translate-x-1/2 w-[700px] h-[550px] pointer-events-none opacity-60 dark:opacity-90 blur-3xl rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(14, 165, 233, 0.05) 50%, transparent 70%)'
        }}
      />
      <div 
        className="absolute top-20 right-1/4 translate-x-1/2 w-[650px] h-[550px] pointer-events-none opacity-60 dark:opacity-80 blur-3xl rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.16) 0%, rgba(124, 58, 237, 0.05) 50%, transparent 70%)'
        }}
      />
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[850px] h-[400px] pointer-events-none opacity-40 dark:opacity-60 blur-3xl rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(16, 185, 129, 0.09) 0%, transparent 70%)'
        }}
      />

      {/* Modern Frosted Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onUploadClick={() => setIsCsvModalOpen(true)} 
      />

      {/* Main Screen Workspace */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* SCREEN 1: ORDERS RADAR with Flashy Parallax Hero */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fade-in-quick">
            {/* Flashy 3D Parallax Hero Banner */}
            <ParallaxHero 
              onExploreOrders={() => {
                const el = document.getElementById('orders-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenSimulator={() => setActiveTab('simulator')}
            />

            {/* Top 4 KPI Executive Metric Cards */}
            <div id="orders-section">
              <KPICards />
            </div>

            {/* Executive Priority Action Queues */}
            <OrdersTable 
              orders={orders} 
              onInspectOrder={handleInspectOrder}
              onUploadClick={() => setIsCsvModalOpen(true)}
            />
          </div>
        )}

        {/* SCREEN 3: LIVE ORDER SIMULATOR (`simulator`) */}
        {activeTab === 'simulator' && (
          <div className="animate-fade-in-quick">
            <OrderSimulator />
          </div>
        )}

        {/* SCREEN 4: MODEL BENCHMARK & ANALYTICS (`analytics`) */}
        {activeTab === 'analytics' && (
          <div className="animate-fade-in-quick">
            <ModelAnalytics />
          </div>
        )}

      </main>

      {/* SCREEN 2: RISK INSPECTOR SLIDE-OVER DRAWER */}
      <RiskInspectorDrawer
        order={inspectedOrder}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        onAction={handleDrawerAction}
      />

      {/* BATCH CSV UPLOAD MODAL */}
      <CSVUploadModal
        isOpen={isCsvModalOpen}
        onClose={() => setIsCsvModalOpen(false)}
        onOrdersImported={handleOrdersImported}
      />

      {/* TOAST FEEDBACK */}
      <Toast 
        message={toastMessage} 
        onClose={() => setToastMessage(null)} 
      />

    </div>
  );
}
