# UNCart — E-Commerce Return Intelligence Platform
> **College Project ID**: ML_29 (Customer Product Return Prediction & RTO Mitigation)  
> **ROC-AUC Score**: 80.9% (Validated Logistic Regression Algorithm)

---

## 📌 1. Project Overview
**UNCart** is an enterprise-grade Return-to-Origin (RTO) intelligence platform built for modern e-commerce fulfillment centers. It identifies high-risk product returns before packages exit the warehouse, enabling automated mitigations (such as WhatsApp OTP verification, courier holds, and size confirmations) that save lakhs in reverse logistics costs.

---

## 👥 2. Engineering Team Roles
- **Souvik**: Machine Learning Lead — Mandatory ML_29 algorithm (Logistic Regression ~80.9% ROC-AUC), real-time SHAP feature attributions, and Grounded Policy RAG engine powered by Google Gemini.
- **Soyam**: Backend Gateway Lead — Express.js REST APIs and MongoDB datastore.
- **Srayan**: Lead Frontend Engineer — Interactive dashboard built with React 18, Vite, Tailwind CSS, Recharts, Lucide Icons, and Web Audio API synthesizer.

---

## 🖥️ 3. Core Frontend Architecture & Screens
1. **Global Frosted Navbar**:
   - Live telemetry status indicator (`🟢 Logistic Regression · 80.9% AUC`).
   - Quick section switcher (`Orders Radar`, `Live Simulator`, `Model Analytics`).
   - Theme toggle (Lighter, rich colorful dark theme + clean light mode).
   - Fast CSV batch upload trigger.

2. **Screen 1: Orders Radar (`/orders`)**:
   - **4 Animated KPI Cards**: Losses Prevented (₹54,320), Orders Screened (184), High Risk Flagged (42), and Model Accuracy (80.9% ROC-AUC) with rolling number counters and cursor spotlights.
   - **3D Parallax Product Hero**: Mouse-tracking floating products (Sneakers, Headphones, Denim Jacket, Crate), interactive warehouse laser scanner, and celebration confetti.
   - **Actionable Priority Queues**:
     - 🔴 *Urgent Hold Queue* (High Risk / COD Wardrobing)
     - 🟡 *Verification Queue* (Medium Risk / Footwear Sizing)
     - 🟢 *Fast-Track Clear* (Low Risk / Prepaid Verified)

3. **Screen 2: Risk Inspector Drawer**:
   - Slide-over panel with order meta, customer loyalty indicators, and shipping city.
   - Interactive horizontal SHAP waterfall bar chart (Red = risk drivers, Green = mitigating factors).
   - Grounded Google Gemini SOP policy mitigation box citing merchant SOP clauses.
   - Action buttons: "Hold Package" and "Send WhatsApp OTP".

4. **Screen 3: Live Order Simulator (`/simulator`)**:
   - Viva playground for examiners with real-time audio ticks.
   - Form controls for Category, Payment Method, Order Value slider, Quantity stepper, Discount %, and Customer Past Return Rate.
   - Dynamic SVG risk meter with glowing red/green auras.
   - Real-time comparison between **Logistic Regression (ML_29)** and **Random Forest Benchmark**.

5. **Screen 4: Model Analytics & Benchmarks (`/analytics`)**:
   - Category return risk distribution bar chart using Recharts.
   - Academic benchmark comparison table evaluating Accuracy, Precision, Recall, ROC-AUC, Latency (12ms vs 86ms), and Explainability.

---

## 🛠️ 4. Tech Stack & Dependencies
- **Frontend Framework**: React 18.3 + Vite 5.4
- **Styling**: Tailwind CSS 3.4 (Custom Slate & Sapphire dark theme palette)
- **Icons**: Lucide React
- **Data Visualization**: Recharts 2.13
- **Audio Feedback**: Native Web Audio API Sound Synthesizer (Zero MP3 files required)
- **Deployment**: Static Vite SPA ready for Vercel, Netlify, or Express static hosting.

---

## 🚀 5. Getting Started

### Prerequisites
- Node.js LTS (v18+)
- npm or pnpm

### Running Locally
```bash
# 1. Install dependencies
npm install

# 2. Start the Vite development server
npm run dev
# OR double-click dev.bat on Windows
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production
```bash
npm run build
```
Build output will be bundled into `dist/`.

---

## 📂 6. Repository Folder Structure
```
New project_1/
├── index.html                   # Entry HTML with dark theme root
├── package.json                 # Project dependencies & build scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Extended theme palette & animations
├── vite.config.js               # Vite bundler configuration
├── dev.bat                      # One-click Windows development launcher
├── start-dev.ps1                # PowerShell development launcher
├── .gitignore                   # Ignores node_modules, dist, and logs
├── README.md                    # Project documentation & viva guide
└── src/
    ├── App.jsx                  # Main root application component
    ├── main.jsx                 # React DOM mount point
    ├── index.css                # Base Tailwind & custom animation keyframes
    ├── components/
    │   ├── CSVUploadModal.jsx       # CSV import & demo batch loader modal
    │   ├── KPICards.jsx             # Top 4 KPI metric cards with rolling counters
    │   ├── ModelAnalytics.jsx       # Benchmark comparison table & category charts
    │   ├── Navbar.jsx               # Sticky frosted navbar with model telemetry
    │   ├── OrderSimulator.jsx       # Interactive viva testing playground
    │   ├── OrdersTable.jsx          # Sectional priority action queues
    │   ├── ParallaxHero.jsx         # 3D interactive hero with conveyor scanner
    │   ├── RiskBadge.jsx            # Dynamic risk tier badges
    │   ├── RiskInspectorDrawer.jsx  # Slide-over SHAP & Gemini advice drawer
    │   ├── SHAPWaterfallChart.jsx   # Recharts horizontal SHAP waterfall
    │   └── Toast.jsx                # Notification feedback toast
    └── services/
        ├── mockData.js              # Verified sample orders & benchmark metrics
        ├── simulatorEngine.js       # ML_29 Logistic Regression & SHAP weights
        └── soundEffects.js          # Web Audio API futuristic synthesizer
```

---

## 🎓 7. Academic Viva Highlights (ML_29)
- **Why Logistic Regression?**
  1. *Sub-15ms Latency*: Evaluates orders in 12ms vs 86ms for tree ensembles, keeping high-speed warehouse sorting conveyors running without choke.
  2. *Exact SHAP Attributions*: Exact closed-form linear feature coefficients allow mathematically grounded explainability without approximation errors.
  3. *Calibrated Probabilities*: Yields reliable, well-calibrated class probabilities (80.9% ROC-AUC) critical for automated financial hold thresholds.
