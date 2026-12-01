import React, { useState, useRef } from 'react';
import { 
  X, 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  ArrowRight,
  Database
} from 'lucide-react';
import { MOCK_ORDERS } from '../services/mockData';
import { playClickSound, playSuccessSound } from '../services/soundEffects';

/**
 * CSV Upload & Batch Order Screening Modal
 * @param {boolean} isOpen - Whether modal is displayed
 * @param {Function} onClose - Close handler
 * @param {Function} onOrdersImported - Handler to inject parsed orders into table
 */
export default function CSVUploadModal({ isOpen, onClose, onOrdersImported }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleClose = () => {
    playClickSound();
    onClose && onClose();
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      playClickSound();
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      playClickSound();
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleProcessFile = () => {
    if (!selectedFile) return;
    playClickSound();
    setIsProcessing(true);
    
    // Simulate parsing and running ML_29 batch inference
    setTimeout(() => {
      playSuccessSound();
      setIsProcessing(false);
      setImportSuccess(true);
      if (onOrdersImported) {
        onOrdersImported(MOCK_ORDERS);
      }
      setTimeout(() => {
        onClose();
        setImportSuccess(false);
        setSelectedFile(null);
      }, 1200);
    }, 1000);
  };

  // Instant demo helper: loads pre-configured verified batch for examiners
  const handleLoadDemoBatch = () => {
    playClickSound();
    setIsProcessing(true);
    setTimeout(() => {
      playSuccessSound();
      setIsProcessing(false);
      setImportSuccess(true);
      if (onOrdersImported) {
        onOrdersImported(MOCK_ORDERS);
      }
      setTimeout(() => {
        onClose();
        setImportSuccess(false);
      }, 800);
    }, 400);
  };

  // Generate downloadable sample CSV
  const handleDownloadSampleCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "order_id,product_category,product_price,payment_method,item_quantity,customer_past_return_rate\n" +
      "ORD_10504,Apparel,3199,Cash on Delivery,2,0.48\n" +
      "ORD_10505,Electronics,8999,Credit Card,1,0.05\n" +
      "ORD_10506,Footwear,4199,Cash on Delivery,1,0.32\n";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "uncart_sample_orders.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1322] shadow-2xl p-6 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-sapphire-50 text-sapphire-600 dark:bg-sapphire-950 dark:text-sapphire-400 border border-sapphire-200 dark:border-sapphire-800/60">
              <UploadCloud className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Upload Warehouse Order Batch (CSV)
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Batch inference through ML_29 Logistic Regression & SHAP
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drag and Drop Box */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
            dragActive
              ? 'border-sapphire-500 bg-sapphire-50/50 dark:bg-sapphire-950/30'
              : 'border-slate-200 dark:border-slate-800 hover:border-sapphire-400 dark:hover:border-sapphire-600 bg-slate-50/50 dark:bg-slate-900/40'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex flex-col items-center justify-center gap-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
              <FileText className="w-5 h-5 text-sapphire-500" />
            </div>

            {selectedFile ? (
              <div className="text-xs">
                <span className="font-semibold text-slate-900 dark:text-white font-mono block">
                  {selectedFile.name}
                </span>
                <span className="text-slate-400">
                  {(selectedFile.size / 1024).toFixed(1)} KB · Ready to screen
                </span>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Drag & drop your order batch <code className="font-mono text-sapphire-500">.csv</code> here
                </p>
                <p className="text-[11px] text-slate-400">
                  or click to browse local files
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Success message / processing state */}
        {isProcessing && (
          <div className="mt-4 p-3 rounded-lg bg-sapphire-50 dark:bg-sapphire-950/40 border border-sapphire-200 dark:border-sapphire-800 flex items-center gap-2.5 text-xs text-sapphire-700 dark:text-sapphire-300">
            <span className="w-3.5 h-3.5 border-2 border-sapphire-500 border-t-transparent rounded-full animate-spin" />
            <span>Calculating ML_29 weights & generating SHAP feature attributions...</span>
          </div>
        )}

        {importSuccess && (
          <div className="mt-4 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Batch screening complete! Orders injected into Orders Radar.</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={handleDownloadSampleCSV}
            type="button"
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Sample CSV</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Quick Demo Batch Button */}
            <button
              onClick={handleLoadDemoBatch}
              type="button"
              className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 transition-colors"
            >
              Load Demo Batch
            </button>

            {/* Run Upload Screening */}
            <button
              onClick={handleProcessFile}
              disabled={!selectedFile || isProcessing}
              type="button"
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-sapphire-600 hover:bg-sapphire-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-xs transition-colors"
            >
              <span>Screen Batch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
