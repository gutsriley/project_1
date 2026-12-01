/**
 * UNCart — E-Commerce Return Intelligence Platform (Project ID: ML_29)
 * Mock Data Service for immediate interactive frontend development.
 * Designed for seamless drop-in replacement when the Express.js gateway is deployed.
 */

export const MOCK_ORDERS = [
  {
    order_id: "ORD_10492",
    customer_name: "Aakash Verma",
    product_name: "Urban Slim Fit Denim Jacket",
    product_category: "Apparel",
    product_price: 2899,
    payment_method: "Cash on Delivery",
    item_quantity: 2,
    customer_past_return_rate: 0.45,
    return_probability: 0.814,
    return_risk_percent: "81.4%",
    risk_tier: "HIGH",
    order_date: "2026-11-23 18:42",
    shipping_city: "Delhi NCR",
    warehouse_status: "Pending Dispatch",
    top_factors: [
      { feature: "Customer Return History", raw_impact: 1.002, display_impact: "+100.2%", is_risk_driver: true },
      { feature: "Item Quantity", raw_impact: 0.705, display_impact: "+70.5%", is_risk_driver: true },
      { feature: "Payment: Cash on Delivery", raw_impact: 0.452, display_impact: "+45.2%", is_risk_driver: true }
    ],
    mitigation_plan: "Under Section 2: Cash on Delivery (COD) & RTO Mitigation of your store policy, this order should be held for automated WhatsApp OTP confirmation before warehouse dispatch to avoid courier reverse shipping losses."
  },
  {
    order_id: "ORD_10493",
    customer_name: "Pooja Hegde",
    product_name: "Noise-Cancelling Wireless Headphones Pro",
    product_category: "Electronics",
    product_price: 14999,
    payment_method: "Credit Card",
    item_quantity: 1,
    customer_past_return_rate: 0.02,
    return_probability: 0.085,
    return_risk_percent: "8.5%",
    risk_tier: "LOW",
    order_date: "2026-11-23 18:30",
    shipping_city: "Bengaluru",
    warehouse_status: "Ready to Ship",
    top_factors: [
      { feature: "Payment: Credit Card", raw_impact: -0.52, display_impact: "-52.0%", is_risk_driver: false },
      { feature: "Account Age", raw_impact: -0.38, display_impact: "-38.0%", is_risk_driver: false }
    ],
    mitigation_plan: "Low-risk order with verified prepaid payment and high customer loyalty. Approved for standard immediate dispatch."
  },
  {
    order_id: "ORD_10494",
    customer_name: "Rohan Mukherjee",
    product_name: "Air Motion Running Sneakers (Size 9)",
    product_category: "Footwear",
    product_price: 4499,
    payment_method: "Cash on Delivery",
    item_quantity: 1,
    customer_past_return_rate: 0.38,
    return_probability: 0.682,
    return_risk_percent: "68.2%",
    risk_tier: "HIGH",
    order_date: "2026-11-23 18:15",
    shipping_city: "Kolkata",
    warehouse_status: "Flagged for Verification",
    top_factors: [
      { feature: "Category Sizing Variance", raw_impact: 0.812, display_impact: "+81.2%", is_risk_driver: true },
      { feature: "Payment: Cash on Delivery", raw_impact: 0.485, display_impact: "+48.5%", is_risk_driver: true },
      { feature: "Customer Return History", raw_impact: 0.354, display_impact: "+35.4%", is_risk_driver: true }
    ],
    mitigation_plan: "Under Section 4: Footwear Sizing & Fitment Verification SOP, trigger an automated WhatsApp size-confirmation bot with custom foot measurement guide before dispatch."
  },
  {
    order_id: "ORD_10495",
    customer_name: "Ananya Sharma",
    product_name: "Smart Chef Multi-Cooker Air Fryer",
    product_category: "Home & Kitchen",
    product_price: 6499,
    payment_method: "UPI",
    item_quantity: 1,
    customer_past_return_rate: 0.12,
    return_probability: 0.224,
    return_risk_percent: "22.4%",
    risk_tier: "LOW",
    order_date: "2026-11-23 17:58",
    shipping_city: "Mumbai",
    warehouse_status: "Dispatched",
    top_factors: [
      { feature: "Payment: Instant UPI", raw_impact: -0.421, display_impact: "-42.1%", is_risk_driver: false },
      { feature: "Non-Clothing Category", raw_impact: -0.285, display_impact: "-28.5%", is_risk_driver: false }
    ],
    mitigation_plan: "Prepaid order with safe transaction profile. Low historical RTO variance for small appliances. Expedited dispatch allowed."
  },
  {
    order_id: "ORD_10496",
    customer_name: "Devendra Patel",
    product_name: "Designer Floral Silk Anarkali Suit",
    product_category: "Apparel",
    product_price: 5299,
    payment_method: "Cash on Delivery",
    item_quantity: 3,
    customer_past_return_rate: 0.52,
    return_probability: 0.887,
    return_risk_percent: "88.7%",
    risk_tier: "HIGH",
    order_date: "2026-11-23 17:34",
    shipping_city: "Surat",
    warehouse_status: "Suspended",
    top_factors: [
      { feature: "Multi-size Wardrobing Pattern", raw_impact: 1.245, display_impact: "+124.5%", is_risk_driver: true },
      { feature: "High Customer Return Rate (52%)", raw_impact: 0.912, display_impact: "+91.2%", is_risk_driver: true },
      { feature: "High Value COD Basket", raw_impact: 0.634, display_impact: "+63.4%", is_risk_driver: true }
    ],
    mitigation_plan: "Under Section 3.1: Suspected Wardrobing & Bracket Ordering Policy, multiple sizes detected on COD. Require customer pre-payment deposit or WhatsApp IVR confirmation before packing."
  },
  {
    order_id: "ORD_10497",
    customer_name: "Sneha Nair",
    product_name: "Hydrating Hyaluronic Glow Serum 50ml",
    product_category: "Beauty & Personal Care",
    product_price: 1199,
    payment_method: "Net Banking",
    item_quantity: 1,
    customer_past_return_rate: 0.05,
    return_probability: 0.112,
    return_risk_percent: "11.2%",
    risk_tier: "LOW",
    order_date: "2026-11-23 17:10",
    shipping_city: "Kochi",
    warehouse_status: "Packed",
    top_factors: [
      { feature: "Non-returnable Consumable", raw_impact: -0.65, display_impact: "-65.0%", is_risk_driver: false },
      { feature: "Verified Prepaid Payment", raw_impact: -0.32, display_impact: "-32.0%", is_risk_driver: false }
    ],
    mitigation_plan: "Personal care item covered under hygiene safety seal policy. Extremely low risk of merchant RTO loss."
  },
  {
    order_id: "ORD_10498",
    customer_name: "Vikram Rathore",
    product_name: "Ultra-Fast Mechanical Gaming Keyboard",
    product_category: "Electronics",
    product_price: 4999,
    payment_method: "Cash on Delivery",
    item_quantity: 1,
    customer_past_return_rate: 0.28,
    return_probability: 0.542,
    return_risk_percent: "54.2%",
    risk_tier: "MEDIUM",
    order_date: "2026-11-23 16:50",
    shipping_city: "Jaipur",
    warehouse_status: "Pending Dispatch",
    top_factors: [
      { feature: "Payment: Cash on Delivery", raw_impact: 0.441, display_impact: "+44.1%", is_risk_driver: true },
      { feature: "High-value Peripherals", raw_impact: 0.215, display_impact: "+21.5%", is_risk_driver: true },
      { feature: "Account Age > 1 Year", raw_impact: -0.198, display_impact: "-19.8%", is_risk_driver: false }
    ],
    mitigation_plan: "Under Section 2.4: Moderate Risk Dispatch Rules, trigger an automated SMS/WhatsApp order re-confirmation link with ₹100 discount coupon if converted to prepaid."
  },
  {
    order_id: "ORD_10499",
    customer_name: "Tanvi Kulkarni",
    product_name: "Oversized Cotton Graphic Hoodie",
    product_category: "Apparel",
    product_price: 1899,
    payment_method: "UPI",
    item_quantity: 1,
    customer_past_return_rate: 0.25,
    return_probability: 0.485,
    return_risk_percent: "48.5%",
    risk_tier: "MEDIUM",
    order_date: "2026-11-23 16:22",
    shipping_city: "Pune",
    warehouse_status: "Processing",
    top_factors: [
      { feature: "Apparel Category Variance", raw_impact: 0.384, display_impact: "+38.4%", is_risk_driver: true },
      { feature: "First-time Buyer in Category", raw_impact: 0.211, display_impact: "+21.1%", is_risk_driver: true },
      { feature: "Payment: Instant UPI", raw_impact: -0.315, display_impact: "-31.5%", is_risk_driver: false }
    ],
    mitigation_plan: "Under Section 5: Standard Dispatch with Fit Assurance, send dispatch notification along with sizing exchange guarantee to reduce full refunds."
  },
  {
    order_id: "ORD_10500",
    customer_name: "Manish Agarwal",
    product_name: "Cast Iron Dutch Oven 5.5L",
    product_category: "Home & Kitchen",
    product_price: 3799,
    payment_method: "Debit Card",
    item_quantity: 1,
    customer_past_return_rate: 0.08,
    return_probability: 0.165,
    return_risk_percent: "16.5%",
    risk_tier: "LOW",
    order_date: "2026-11-23 15:55",
    shipping_city: "Hyderabad",
    warehouse_status: "Ready to Ship",
    top_factors: [
      { feature: "Payment: Debit Card", raw_impact: -0.395, display_impact: "-39.5%", is_risk_driver: false },
      { feature: "Heavy Goods Low Returns", raw_impact: -0.27, display_impact: "-27.0%", is_risk_driver: false }
    ],
    mitigation_plan: "Low-risk prepaid kitchenware order. Warehouse may pack with standard heavy-goods protection."
  },
  {
    order_id: "ORD_10501",
    customer_name: "Karan Johar",
    product_name: "Leather Chelsea Boots (Brown)",
    product_category: "Footwear",
    product_price: 3999,
    payment_method: "Cash on Delivery",
    item_quantity: 2,
    customer_past_return_rate: 0.41,
    return_probability: 0.778,
    return_risk_percent: "77.8%",
    risk_tier: "HIGH",
    order_date: "2026-11-23 15:18",
    shipping_city: "Chandigarh",
    warehouse_status: "Flagged for Verification",
    top_factors: [
      { feature: "Multiple Pairs Ordered (Bracketing)", raw_impact: 0.892, display_impact: "+89.2%", is_risk_driver: true },
      { feature: "Payment: Cash on Delivery", raw_impact: 0.512, display_impact: "+51.2%", is_risk_driver: true },
      { feature: "Customer Return History", raw_impact: 0.385, display_impact: "+38.5%", is_risk_driver: true }
    ],
    mitigation_plan: "Under Section 4.2: Footwear Bracketing Policy, customer ordered multiple sizes of the same shoe on COD. Prompt user via WhatsApp to pick their verified size before dispatch to prevent 1 guaranteed return."
  },
  {
    order_id: "ORD_10502",
    customer_name: "Ritika Sen",
    product_name: "Sterling Silver Solitaire Pendant",
    product_category: "Jewelry",
    product_price: 4299,
    payment_method: "Credit Card",
    item_quantity: 1,
    customer_past_return_rate: 0.04,
    return_probability: 0.142,
    return_risk_percent: "14.2%",
    risk_tier: "LOW",
    order_date: "2026-11-23 14:40",
    shipping_city: "Kolkata",
    warehouse_status: "Ready to Ship",
    top_factors: [
      { feature: "Prepaid Verified Payment", raw_impact: -0.55, display_impact: "-55.0%", is_risk_driver: false },
      { feature: "High Customer Trust Score", raw_impact: -0.32, display_impact: "-32.0%", is_risk_driver: false }
    ],
    mitigation_plan: "Prepaid luxury accessory with tamper-evident seal. Approved for secure insured courier shipping."
  },
  {
    order_id: "ORD_10503",
    customer_name: "Arjun Reddy",
    product_name: "Cotton Cargo Jogger Pants",
    product_category: "Apparel",
    product_price: 2199,
    payment_method: "Cash on Delivery",
    item_quantity: 1,
    customer_past_return_rate: 0.31,
    return_probability: 0.589,
    return_risk_percent: "58.9%",
    risk_tier: "MEDIUM",
    order_date: "2026-11-23 14:05",
    shipping_city: "Ahmedabad",
    warehouse_status: "Pending Dispatch",
    top_factors: [
      { feature: "Payment: Cash on Delivery", raw_impact: 0.435, display_impact: "+43.5%", is_risk_driver: true },
      { feature: "Category Return Index", raw_impact: 0.28, display_impact: "+28.0%", is_risk_driver: true },
      { feature: "Clean Delivery Address", raw_impact: -0.16, display_impact: "-16.0%", is_risk_driver: false }
    ],
    mitigation_plan: "Under Section 2: Standard COD Verification, send WhatsApp interactive dispatch confirmation button."
  }
];

export const KPI_SUMMARY = {
  losses_prevented_inr: 54320,
  orders_screened: 184,
  high_risk_flagged: 42,
  model_accuracy_auc: "80.9%",
  model_name: "Logistic Regression (ML_29)"
};

export const MODEL_BENCHMARK_DATA = [
  {
    metric: "Accuracy",
    logistic_regression_ml29: "73.2%",
    random_forest_benchmark: "71.8%",
    difference: "+1.4%",
    winner: "Logistic Regression"
  },
  {
    metric: "Precision",
    logistic_regression_ml29: "75.2%",
    random_forest_benchmark: "72.4%",
    difference: "+2.8%",
    winner: "Logistic Regression"
  },
  {
    metric: "Recall",
    logistic_regression_ml29: "76.5%",
    random_forest_benchmark: "74.1%",
    difference: "+2.4%",
    winner: "Logistic Regression"
  },
  {
    metric: "ROC-AUC Score",
    logistic_regression_ml29: "80.9%",
    random_forest_benchmark: "78.6%",
    difference: "+2.3%",
    winner: "Logistic Regression"
  },
  {
    metric: "Inference Latency",
    logistic_regression_ml29: "12 ms",
    random_forest_benchmark: "86 ms",
    difference: "7.1x Faster",
    winner: "Logistic Regression"
  },
  {
    metric: "Explainability (SHAP)",
    logistic_regression_ml29: "100% Linear Attribution",
    random_forest_benchmark: "Approximated TreeSHAP",
    difference: "Exact & Compliant",
    winner: "Logistic Regression"
  }
];

export const CATEGORY_RETURN_DISTRIBUTION = [
  { category: "Apparel", total_orders: 86, returns_predicted: 38, return_rate: 44.2 },
  { category: "Footwear", total_orders: 45, returns_predicted: 19, return_rate: 42.2 },
  { category: "Electronics", total_orders: 32, returns_predicted: 5, return_rate: 15.6 },
  { category: "Home & Kitchen", total_orders: 14, returns_predicted: 2, return_rate: 14.3 },
  { category: "Beauty", total_orders: 7, returns_predicted: 1, return_rate: 14.3 }
];
