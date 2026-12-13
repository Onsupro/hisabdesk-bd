// HisabDesk BD — Bangladesh-localized Business & Accounting Data

window.HISAB_DATA = {
  businessTypes: [
    {
      id: "fb-seller",
      name: "Facebook Seller",
      short: "F-commerce pages, Instagram shops & COD orders",
      desc: "Generate clean customer invoices in seconds, track Steadfast/Pathao COD settlements, and record ad spend.",
      color: "blue"
    },
    {
      id: "retail-shop",
      name: "Retail Shop",
      short: "Grocery, fashion, electronics & pharmacies",
      desc: "Record daily cash and bKash sales, manage product purchase vs. selling prices, and monitor stock levels.",
      color: "brand"
    },
    {
      id: "wholesaler",
      name: "Wholesaler",
      short: "B2B distributors, dealers & bulk suppliers",
      desc: "Track credit sales, partial payments, overdue party balances, and clear monthly profit reports.",
      color: "amber"
    },
    {
      id: "freelancer",
      name: "Freelancer",
      short: "Designers, developers, marketers & agencies",
      desc: "Send branded PDF-ready invoices in BDT or USD, track milestone payments, and log software expenses.",
      color: "violet"
    },
    {
      id: "service-provider",
      name: "Service Provider",
      short: "Repair centers, salons, clinics & agencies",
      desc: "Bill clients for services and parts together, log vendor payouts, and keep every customer balance organized.",
      color: "rose"
    }
  ],

  problems: [
    { title: "Manual calculations.", desc: "Hours lost adding up notebooks and calculators with costly arithmetic mistakes." },
    { title: "Lost invoices.", desc: "Paper receipts and Messenger screenshots vanish when a customer asks for proof." },
    { title: "Untracked expenses.", desc: "Courier fees, rent, and boosting costs slip through the cracks every week." },
    { title: "Customer dues forgotten.", desc: "Baki and partial payments go uncollected without a structured due list." },
    { title: "No clear monthly business summary.", desc: "Hard to tell whether the business actually made profit after expenses." }
  ],

  solutions: [
    { title: "Easy invoice creation.", desc: "Create branded invoices with Paid, Unpaid, or Partial status in under 30 seconds." },
    { title: "Sales and expense tracking.", desc: "Log every daily sale, return, and business expense by category in one place." },
    { title: "Customer balance management.", desc: "Know each customer's total purchases, payments, and remaining due at a glance." },
    { title: "Payment records.", desc: "Track Cash, bKash, Nagad, and Bank payments with automatic invoice status updates." },
    { title: "Business reports.", desc: "Instant Sales, Expense, Profit Summary, Due, and Monthly performance reports." }
  ],

  pricingPlans: [
    {
      id: "starter",
      name: "Starter",
      tagline: "For solo Facebook sellers & freelancers starting out",
      monthlyPrice: 0,
      yearlyPrice: 0,
      cta: "Start Free",
      featured: false,
      features: [
        "Up to 40 invoices / month",
        "Basic sales & expense tracking",
        "Up to 30 customer profiles",
        "Standard invoice template",
        "BDT (৳) & USD ($) support"
      ]
    },
    {
      id: "business",
      name: "Business",
      tagline: "For active retail shops, F-commerce & service teams",
      monthlyPrice: 690,
      yearlyPrice: 550,
      cta: "Start 14-Day Free Trial",
      featured: true,
      features: [
        "Unlimited invoices & sales logs",
        "Customer due list & payment tracking",
        "Product purchase, selling & stock",
        "Custom logo, prefix & 3 invoice designs",
        "Sales, Expense & Profit Summary reports"
      ]
    },
    {
      id: "enterprise",
      name: "Growth Pro",
      tagline: "For wholesalers & multi-user businesses",
      monthlyPrice: 1490,
      yearlyPrice: 1190,
      cta: "Choose Growth Pro",
      featured: false,
      features: [
        "Everything in Business plan",
        "Up to 5 team users & role access",
        "Sales returns & overdue alerts",
        "Monthly exportable statements",
        "Priority WhatsApp support (Dhaka)"
      ]
    }
  ],

  testimonials: [
    {
      quote: "Managing 40+ daily Facebook orders in notebooks was a nightmare. With HisabDesk BD, our delivery invoices, bKash payments, and ad expenses stay balanced every night.",
      author: "Farjana Yasmin",
      role: "Owner, Dhaka Craft Corner (F-Commerce)",
      initials: "FY"
    },
    {
      quote: "As a wholesale electronics supplier in Elephant Road, tracking partial payments from dealers used to take hours. Now our Customer Due List updates the moment we log a payment.",
      author: "Kamrul Hasan",
      role: "Partner, Metro Tech Traders",
      initials: "KH"
    },
    {
      quote: "I send clean, numbered invoices to local agency clients and record every software cost. Seeing my real monthly profit summary changed how I price projects.",
      author: "Tanvir Rahman",
      role: "Independent UI & Web Consultant, Chattogram",
      initials: "TR"
    }
  ],

  faqs: [
    {
      q: "What does HisabDesk BD help me manage?",
      a: "HisabDesk BD combines sales tracking, branded invoice creation, expense logging, customer due management, product/service pricing, payment history, and monthly profit reports in one web dashboard."
    },
    {
      q: "Is there a free plan for small Facebook sellers and freelancers?",
      a: "Yes. Our Starter plan is free (৳0/month) and lets you create up to 40 invoices per month, record expenses, and manage up to 30 customers without needing a credit card."
    },
    {
      q: "Can I track customer dues (বাকি / partial payments)?",
      a: "Yes. Every invoice supports Paid, Unpaid, Partially Paid, and Overdue statuses. Recording a partial payment via Cash, bKash, Nagad, or Bank automatically updates the customer's remaining due balance."
    },
    {
      q: "Can I customize my invoice prefix, logo, and currency?",
      a: "Yes. During registration or inside Business Settings, you can upload your business logo, set a custom invoice prefix (like HD- or INV-), choose BDT (৳) or USD ($), and pick your preferred invoice layout."
    },
    {
      q: "How can I pay for a paid subscription in Bangladesh?",
      a: "You can pay in BDT using bKash, Nagad, Rocket, or Visa/Mastercard debit and credit cards."
    },
    {
      q: "How fast can I get started?",
      a: "Registration takes 5 quick steps: create your account, choose your business type, enter business details, configure invoice preferences, and open your dashboard to create your first invoice."
    }
  ],

  sampleWorkspace: {
    businessName: "Dhaka Craft & Retail",
    prefix: "HD-",
    currency: "৳",
    sales: [
      { id: "SL-204", date: "2026-12-10", customer: "Nadia Boutique", item: "Jamdani Sharee (x3)", total: 13500, status: "Completed" },
      { id: "SL-203", date: "2026-12-09", customer: "Rashedul Islam", item: "Cotton Panjabi Bundle", total: 4800, status: "Completed" },
      { id: "SL-202", date: "2026-12-08", customer: "Sadia Lifestyle", item: "Embroidered Kurti (x5)", total: 8500, status: "Returned (1 pc)" },
      { id: "SL-201", date: "2026-12-07", customer: "Walk-in Cash Sale", item: "Gift Box Packaging", total: 2200, status: "Completed" }
    ],
    invoices: [
      { id: "HD-1042", customer: "Nadia Boutique", date: "2026-12-10", total: 13500, paid: 13500, status: "Paid" },
      { id: "HD-1041", customer: "Metro Gift House", date: "2026-12-09", total: 18000, paid: 10000, status: "Partially Paid" },
      { id: "HD-1040", customer: "Arif Traders", date: "2026-12-06", total: 9200, paid: 0, status: "Unpaid" },
      { id: "HD-1039", customer: "Sylhet Mart BD", date: "2026-11-26", total: 14500, paid: 5000, status: "Overdue" }
    ],
    expenses: [
      { id: "EX-88", date: "2026-12-10", category: "Courier & Delivery", note: "Steadfast COD batch (18 parcels)", amount: 1440 },
      { id: "EX-87", date: "2026-12-09", category: "Marketing & Ads", note: "Facebook Boost Campaign", amount: 3200 },
      { id: "EX-86", date: "2026-12-05", category: "Shop Rent & Utilities", note: "Mirpur showroom electricity", amount: 2850 },
      { id: "EX-85", date: "2026-12-02", category: "Stock Purchase", note: "Packaging cartons & tags", amount: 4100 }
    ],
    customers: [
      { id: "CU-11", name: "Nadia Boutique", phone: "+880 1711-223344", totalBought: 48500, due: 0 },
      { id: "CU-12", name: "Metro Gift House", phone: "+880 1819-556677", totalBought: 34000, due: 8000 },
      { id: "CU-13", name: "Arif Traders", phone: "+880 1912-998877", totalBought: 22400, due: 9200 },
      { id: "CU-14", name: "Sylhet Mart BD", phone: "+880 1614-778899", totalBought: 19500, due: 9500 }
    ],
    products: [
      { id: "PR-01", name: "Jamdani Sharee (Classic)", category: "Apparel", buy: 3100, sell: 4500, stock: 18 },
      { id: "PR-02", name: "Cotton Panjabi", category: "Apparel", buy: 950, sell: 1600, stock: 34 },
      { id: "PR-03", name: "Embroidered Kurti", category: "Apparel", buy: 1050, sell: 1700, stock: 26 },
      { id: "PR-04", name: "Custom Gift Wrapping", category: "Service", buy: 80, sell: 250, stock: null }
    ],
    payments: [
      { id: "PM-501", date: "2026-12-10", invoice: "HD-1042", customer: "Nadia Boutique", method: "bKash", amount: 13500 },
      { id: "PM-500", date: "2026-12-09", invoice: "HD-1041", customer: "Metro Gift House", method: "Bank Transfer", amount: 10000 },
      { id: "PM-499", date: "2026-11-28", invoice: "HD-1039", customer: "Sylhet Mart BD", method: "Nagad", amount: 5000 }
    ]
  }
};
