// Mock fallback data — used when Supabase tables are empty or unreachable.
// Replace with real queries via supabase.from(...) in each page.

export const mockSuppliers = [
  { id: "1", company_name: "Seoul Bio Cosmetics Co.", country: "South Korea", country_flag: "🇰🇷", platform: "TradeKorea", confidence_score: 87, status: "verified", relationship: "negotiating", outreach_attempts: 3, max_attempts: 5, last_contacted: "2 days ago", created_at: "2025-04-12" },
  { id: "2", company_name: "Shenzhen Glow Tech Ltd.", country: "China", country_flag: "🇨🇳", platform: "Made-in-China", confidence_score: 72, status: "verified", relationship: "contacted", outreach_attempts: 1, max_attempts: 5, last_contacted: "5 days ago", created_at: "2025-04-20" },
  { id: "3", company_name: "Busan Marine Collagen Inc.", country: "South Korea", country_flag: "🇰🇷", platform: "TradeKorea", confidence_score: 91, status: "verified", relationship: "approved", outreach_attempts: 4, max_attempts: 5, last_contacted: "yesterday", created_at: "2025-03-28" },
  { id: "4", company_name: "Guangzhou Beauty Devices", country: "China", country_flag: "🇨🇳", platform: "Global Sources", confidence_score: 58, status: "partial", relationship: "replied", outreach_attempts: 2, max_attempts: 5, last_contacted: "1 week ago", created_at: "2025-04-05" },
  { id: "5", company_name: "Incheon Skincare Labs", country: "South Korea", country_flag: "🇰🇷", platform: "TradeKorea", confidence_score: 35, status: "rejected", relationship: "rejected", outreach_attempts: 5, max_attempts: 5, last_contacted: "2 weeks ago", created_at: "2025-03-15" },
  { id: "6", company_name: "Hangzhou Wellness Group", country: "China", country_flag: "🇨🇳", platform: "Alibaba", confidence_score: 64, status: "partial", relationship: "new", outreach_attempts: 0, max_attempts: 5, last_contacted: "—", created_at: "2025-05-01" },
  { id: "7", company_name: "Daegu Peptide Solutions", country: "South Korea", country_flag: "🇰🇷", platform: "TradeKorea", confidence_score: 78, status: "verified", relationship: "negotiating", outreach_attempts: 2, max_attempts: 5, last_contacted: "3 days ago", created_at: "2025-04-18" },
  { id: "8", company_name: "Suzhou Aesthetic Devices", country: "China", country_flag: "🇨🇳", platform: "Made-in-China", confidence_score: 81, status: "verified", relationship: "contacted", outreach_attempts: 1, max_attempts: 5, last_contacted: "4 days ago", created_at: "2025-04-25" },
];

export const mockAgents = [
  { name: "Orchestrator", status: "running", last_run: "30s ago", next_run: "in 4m 30s", success_rate: 98.2, total_runs: 1284, avg_duration: 1.2 },
  { name: "Discovery", status: "idle", last_run: "12m ago", next_run: "in 18m", success_rate: 94.5, total_runs: 412, avg_duration: 8.6 },
  { name: "Verification", status: "running", last_run: "1m ago", next_run: "in 9m", success_rate: 91.8, total_runs: 873, avg_duration: 4.2 },
  { name: "Outreach", status: "idle", last_run: "1h ago", next_run: "in 23h", success_rate: 99.1, total_runs: 246, avg_duration: 2.1 },
  { name: "Compliance", status: "error", last_run: "5m ago", next_run: "in 25m", success_rate: 87.3, total_runs: 318, avg_duration: 5.7 },
  { name: "Intelligence", status: "scheduled", last_run: "2h ago", next_run: "in 4h", success_rate: 96.4, total_runs: 142, avg_duration: 12.3 },
  { name: "Standardization", status: "idle", last_run: "45m ago", next_run: "in 1h 15m", success_rate: 99.8, total_runs: 1567, avg_duration: 0.8 },
];

export const mockProducts = [
  { id: "p1", name: "Marine Collagen Peptide Patches", supplier: "Busan Marine Collagen Inc.", category: "Skincare", subcategory: "Anti-aging", moq: "500 boxes", unit_price: 4.2, scientific_score: 88, risk_score: 18, margin_opportunity: 82, gcc_approved: true, halal: true, private_label: true, trending: 84 },
  { id: "p2", name: "Snail Mucin Repair Serum", supplier: "Seoul Bio Cosmetics Co.", category: "Skincare", subcategory: "Repair", moq: "1000 units", unit_price: 6.8, scientific_score: 76, risk_score: 25, margin_opportunity: 74, gcc_approved: true, halal: true, private_label: true, trending: 91 },
  { id: "p3", name: "LED Light Therapy Mask v3", supplier: "Suzhou Aesthetic Devices", category: "Beauty Tech", subcategory: "Devices", moq: "100 units", unit_price: 28.5, scientific_score: 81, risk_score: 32, margin_opportunity: 89, gcc_approved: true, halal: false, private_label: true, trending: 76 },
  { id: "p4", name: "Centella Asiatica Toner", supplier: "Incheon Skincare Labs", category: "Skincare", subcategory: "Hydration", moq: "2000 units", unit_price: 3.1, scientific_score: 72, risk_score: 21, margin_opportunity: 68, gcc_approved: true, halal: true, private_label: false, trending: 62 },
  { id: "p5", name: "Hyaluronic Acid Microneedle Pen", supplier: "Shenzhen Glow Tech Ltd.", category: "Beauty Tech", subcategory: "Devices", moq: "200 units", unit_price: 18.4, scientific_score: 79, risk_score: 41, margin_opportunity: 77, gcc_approved: false, halal: false, private_label: true, trending: 88 },
  { id: "p6", name: "Vitamin C Brightening Ampoule", supplier: "Daegu Peptide Solutions", category: "Skincare", subcategory: "Brightening", moq: "1500 units", unit_price: 5.6, scientific_score: 85, risk_score: 15, margin_opportunity: 80, gcc_approved: true, halal: true, private_label: true, trending: 79 },
];

export const mockComms = [
  { id: "c1", supplier: "Busan Marine Collagen Inc.", direction: "out", subject: "Sample request — Marine Collagen Patches", language: "EN", status: "sent", date: "2 days ago", follow_up_due: "in 3 days", ai_generated: true },
  { id: "c2", supplier: "Busan Marine Collagen Inc.", direction: "in", subject: "Re: Sample request — pricing attached", language: "EN", status: "replied", date: "yesterday", follow_up_due: "—", ai_generated: false },
  { id: "c3", supplier: "Seoul Bio Cosmetics Co.", direction: "out", subject: "협력 제안 / Partnership inquiry", language: "KR", status: "sent", date: "3 days ago", follow_up_due: "in 2 days", ai_generated: true },
  { id: "c4", supplier: "Shenzhen Glow Tech Ltd.", direction: "out", subject: "微针笔批量询价 / MOQ inquiry", language: "CN", status: "sent", date: "4 days ago", follow_up_due: "OVERDUE 1 day", ai_generated: true },
  { id: "c5", supplier: "Suzhou Aesthetic Devices", direction: "out", subject: "LED Mask v3 — distribution rights GCC", language: "EN", status: "sent", date: "5 days ago", follow_up_due: "OVERDUE 2 days", ai_generated: true },
  { id: "c6", supplier: "Daegu Peptide Solutions", direction: "in", subject: "Re: Vitamin C Ampoule samples shipped", language: "EN", status: "replied", date: "today", follow_up_due: "—", ai_generated: false },
];

export const mockCompliance = [
  { id: "r1", risk_level: "high", risk_type: "Banned ingredient", supplier: "Hangzhou Wellness Group", product: "Whitening cream X", description: "Contains hydroquinone above GCC limit (>2%)", recommendation: "Reformulate or reject SKU", status: "open", created_at: "today" },
  { id: "r2", risk_level: "medium", risk_type: "Missing certification", supplier: "Guangzhou Beauty Devices", product: "Microcurrent device", description: "No CE mark documentation provided", recommendation: "Request CE certificate before order", status: "open", created_at: "yesterday" },
  { id: "r3", risk_level: "high", risk_type: "Halal claim unsupported", supplier: "Shenzhen Glow Tech Ltd.", product: "Collagen drink", description: "Halal claim not backed by certification body", recommendation: "Obtain JAKIM/ESMA certificate", status: "open", created_at: "2 days ago" },
  { id: "r4", risk_level: "low", risk_type: "Labeling", supplier: "Incheon Skincare Labs", product: "Toner 250ml", description: "Arabic translation missing on secondary label", recommendation: "Add bilingual label before shipment", status: "open", created_at: "3 days ago" },
];

export const discoveryTimeline = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  return {
    date: d.toISOString().slice(5, 10),
    TradeKorea: Math.round(2 + Math.random() * 8),
    "Made-in-China": Math.round(1 + Math.random() * 6),
    "Global Sources": Math.round(Math.random() * 4),
  };
});

export const verificationDistribution = [
  { bucket: "0-40 (rejected)", count: 18, fill: "var(--color-destructive)" },
  { bucket: "40-70 (partial)", count: 31, fill: "var(--color-warning)" },
  { bucket: "70-100 (verified)", count: 64, fill: "var(--color-success)" },
];

export const commActivity = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (13 - i));
  return {
    date: d.toISOString().slice(5, 10),
    outbound: Math.round(5 + Math.random() * 18),
    inbound: Math.round(1 + Math.random() * 8),
  };
});

export const recentActivity = [
  { time: "12s ago", agent: "Verification", task: "Score supplier #2871", status: "ok", duration: "1.2s" },
  { time: "45s ago", agent: "Discovery", task: "Scrape TradeKorea — 'collagen patches'", status: "ok", duration: "8.4s" },
  { time: "2m ago", agent: "Outreach", task: "Send follow-up batch (12)", status: "ok", duration: "3.1s" },
  { time: "4m ago", agent: "Compliance", task: "Review SKU ingredients", status: "error", duration: "5.7s" },
  { time: "6m ago", agent: "Intelligence", task: "GCC trend snapshot — skincare", status: "ok", duration: "12.3s" },
  { time: "9m ago", agent: "Standardization", task: "Normalize 28 product specs", status: "ok", duration: "0.8s" },
  { time: "12m ago", agent: "Discovery", task: "Scrape Made-in-China — 'LED mask'", status: "ok", duration: "9.2s" },
  { time: "15m ago", agent: "Verification", task: "Batch verify (24 suppliers)", status: "ok", duration: "42s" },
];
