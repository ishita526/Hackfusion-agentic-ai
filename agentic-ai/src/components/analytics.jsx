/**
 * Analytics.jsx — MedFlow Analytics Dashboard
 * Uses same demo data as Billing.jsx (RECENT_PURCHASES)
 * Charts: recharts (npm install recharts)
 */

import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Area, AreaChart, Legend,
} from "recharts";

// ── Icons ─────────────────────────────────────────────────────────────────────
const Icon = {
  menu:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  search:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  moon:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  bell:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
  plus:      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  download:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  calendar:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  revenue:   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  orders:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
  avg:       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  trend:     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
  trendDown: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>,
  dashboard: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  inventory: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
  billing:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
  analytics: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  alert:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  users:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  logout:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  pill:      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.5 20H4a2 2 0 01-2-2V6a2 2 0 012-2h16a2 2 0 012 2v7"/><path d="M16 19h6"/><path d="M19 16v6"/></svg>,
};

// ── Same demo data as Billing.jsx ─────────────────────────────────────────────
const RECENT_PURCHASES = [
  { no: 1,  name: "Ishita Zope",         phone: "9834996231", age: 25, gender: "Female", date: "20-02-2026", medicine: "Paracetamol",         type: "Tablet",    qty: 2, unit_price: 10,  total: 20,  rx: false },
  { no: 2,  name: "Rahul Sharma",        phone: "9823456781", age: 32, gender: "Male",   date: "20-02-2026", medicine: "Ibuprofen",           type: "Tablet",    qty: 1, unit_price: 15,  total: 15,  rx: false },
  { no: 3,  name: "Anaya Patel",         phone: "9876501234", age: 40, gender: "Female", date: "19-02-2026", medicine: "Amoxicillin",         type: "Capsule",   qty: 1, unit_price: 85,  total: 85,  rx: true  },
  { no: 4,  name: "Arjun Mehta",         phone: "9765432109", age: 55, gender: "Male",   date: "19-02-2026", medicine: "Metformin",           type: "Tablet",    qty: 2, unit_price: 60,  total: 120, rx: true  },
  { no: 5,  name: "Neha Verma",          phone: "9654321098", age: 29, gender: "Female", date: "19-02-2026", medicine: "Azithromycin",        type: "Tablet",    qty: 1, unit_price: 95,  total: 95,  rx: true  },
  { no: 6,  name: "Karan Singh",         phone: "9543210987", age: 47, gender: "Male",   date: "19-02-2026", medicine: "Insulin",             type: "Injection", qty: 1, unit_price: 500, total: 500, rx: true  },
  { no: 7,  name: "Pooja Nair",          phone: "9432109876", age: 34, gender: "Female", date: "18-02-2026", medicine: "Cetirizine",          type: "Tablet",    qty: 3, unit_price: 10,  total: 30,  rx: false },
  { no: 8,  name: "Rohan Desai",         phone: "9321098765", age: 60, gender: "Male",   date: "18-02-2026", medicine: "Amlodipine",          type: "Tablet",    qty: 2, unit_price: 75,  total: 150, rx: true  },
  { no: 9,  name: "Sneha Kulkarni",      phone: "9210987654", age: 38, gender: "Female", date: "18-02-2026", medicine: "Omeprazole",          type: "Capsule",   qty: 1, unit_price: 60,  total: 60,  rx: false },
  { no: 10, name: "Vikram Joshi",        phone: "9109876543", age: 45, gender: "Male",   date: "16-02-2026", medicine: "Atorvastatin",        type: "Tablet",    qty: 1, unit_price: 110, total: 110, rx: true  },
  { no: 11, name: "Aditi Rao",           phone: "9998765432", age: 31, gender: "Female", date: "16-02-2026", medicine: "Dolo 650",            type: "Tablet",    qty: 2, unit_price: 20,  total: 40,  rx: false },
  { no: 12, name: "Manish Gupta",        phone: "9887654321", age: 50, gender: "Male",   date: "16-02-2026", medicine: "Telmisartan",         type: "Tablet",    qty: 1, unit_price: 140, total: 140, rx: true  },
  { no: 13, name: "Ritika Shah",         phone: "9776543210", age: 27, gender: "Female", date: "16-02-2026", medicine: "Montelukast",         type: "Tablet",    qty: 1, unit_price: 75,  total: 75,  rx: true  },
  { no: 14, name: "Suresh Iyer",         phone: "9665432109", age: 62, gender: "Male",   date: "14-02-2026", medicine: "Clopidogrel",         type: "Tablet",    qty: 1, unit_price: 180, total: 180, rx: true  },
  { no: 15, name: "Meera Joshi",         phone: "9554321098", age: 36, gender: "Female", date: "14-02-2026", medicine: "Levocetirizine",      type: "Tablet",    qty: 2, unit_price: 25,  total: 50,  rx: false },
  { no: 16, name: "Ankit Verma",         phone: "9443210987", age: 42, gender: "Male",   date: "14-02-2026", medicine: "Losartan",            type: "Tablet",    qty: 1, unit_price: 130, total: 130, rx: true  },
  { no: 17, name: "Kavya Menon",         phone: "9332109876", age: 33, gender: "Female", date: "14-02-2026", medicine: "Diclofenac",          type: "Tablet",    qty: 1, unit_price: 35,  total: 35,  rx: false },
  { no: 18, name: "Nitin Bansal",        phone: "9221098765", age: 58, gender: "Male",   date: "14-02-2026", medicine: "Glibenclamide",       type: "Tablet",    qty: 1, unit_price: 95,  total: 95,  rx: true  },
  { no: 19, name: "Shreya Kulkarni",     phone: "9110987654", age: 24, gender: "Female", date: "14-02-2026", medicine: "ORS",                 type: "Sachet",    qty: 3, unit_price: 20,  total: 60,  rx: false },
  { no: 20, name: "Deepak Chavan",       phone: "9009876543", age: 46, gender: "Male",   date: "13-02-2026", medicine: "Hydrochlorothiazide", type: "Tablet",    qty: 1, unit_price: 85,  total: 85,  rx: true  },
];

// ── Derived analytics data ────────────────────────────────────────────────────

// Daily revenue grouped by date (date-wise bar chart)
function getDailyRevenue() {
  const map = {};
  RECENT_PURCHASES.forEach(p => {
    map[p.date] = (map[p.date] || 0) + p.total;
  });
  // Sort dates ascending (DD-MM-YYYY)
  return Object.entries(map)
    .sort(([a], [b]) => {
      const [da, ma, ya] = a.split("-").map(Number);
      const [db, mb, yb] = b.split("-").map(Number);
      return new Date(ya, ma - 1, da) - new Date(yb, mb - 1, db);
    })
    .map(([date, revenue]) => {
      const [d, m] = date.split("-");
      return { date, label: `${d}/${m}`, revenue, orders: RECENT_PURCHASES.filter(p => p.date === date).length };
    });
}

// Monthly trend (group by month, using dummy progression for 6 months)
const MONTHLY_TREND = [
  { month: "Sep", revenue: 31200 },
  { month: "Oct", revenue: 34800 },
  { month: "Nov", revenue: 33100 },
  { month: "Dec", revenue: 41500 },
  { month: "Jan", revenue: 36200 },
  { month: "Feb", revenue: RECENT_PURCHASES.reduce((s, p) => s + p.total, 0) + 1055 }, // actual + prior days
];

// Top medicines by total sales
function getTopMedicines() {
  const map = {};
  RECENT_PURCHASES.forEach(p => {
    map[p.medicine] = (map[p.medicine] || 0) + p.total;
  });
  return Object.entries(map)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, revenue]) => ({ name, revenue }));
}

// Category breakdown
function getCategoryData() {
  const cats = {
    "Rx": RECENT_PURCHASES.filter(p => p.rx).reduce((s, p) => s + p.total, 0),
    "OTC": RECENT_PURCHASES.filter(p => !p.rx).reduce((s, p) => s + p.total, 0),
  };
  return Object.entries(cats).map(([name, value]) => ({ name, value }));
}

// Gender split
function getGenderData() {
  const m = RECENT_PURCHASES.filter(p => p.gender === "Male").length;
  const f = RECENT_PURCHASES.filter(p => p.gender === "Female").length;
  return [{ name: "Male", value: m }, { name: "Female", value: f }];
}

const dailyData    = getDailyRevenue();
const topMeds      = getTopMedicines();
const totalRevenue = RECENT_PURCHASES.reduce((s, p) => s + p.total, 0);
const totalOrders  = RECENT_PURCHASES.length;
const avgOrderVal  = (totalRevenue / totalOrders).toFixed(2);
const rxCount      = RECENT_PURCHASES.filter(p => p.rx).length;
const maxDailyRev  = Math.max(...dailyData.map(d => d.revenue));

// ── Custom Tooltip ────────────────────────────────────────────────────────────
const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#fff", border: "1px solid #E0E0E0", borderRadius: 10, padding: "10px 14px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", fontSize: 12 }}>
      <div style={{ fontWeight: 700, color: "#1A237E", marginBottom: 6 }}>{label}</div>
      <div style={{ color: "#1976D2" }}>Revenue: <strong>Rs. {payload[0]?.value}</strong></div>
      {payload[1] && <div style={{ color: "#42A5F5" }}>Orders: <strong>{payload[1]?.value}</strong></div>}
    </div>
  );
};

const CustomLineTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#fff", border: "1px solid #E0E0E0", borderRadius: 10, padding: "10px 14px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", fontSize: 12 }}>
      <div style={{ fontWeight: 700, color: "#1A237E", marginBottom: 6 }}>{label}</div>
      <div style={{ color: "#1976D2" }}>Revenue: <strong>Rs. {payload[0]?.value?.toLocaleString()}</strong></div>
    </div>
  );
};

// ── Main component ────────────────────────────────────────────────────────────
export default function Analytics({ onNavigate, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav]     = useState("Analytics");
  const [dateRange, setDateRange]     = useState("7days");

  const navItems = [
    { icon: Icon.dashboard, label: "Dashboard" },
    { icon: Icon.inventory, label: "Inventory" },
    { icon: Icon.billing,   label: "Billing" },
    { icon: Icon.analytics, label: "Analytics" },
    { icon: Icon.alert,     label: "AI Alerts", badge: 3 },
    { icon: Icon.users,     label: "Customers" },
  ];

  const statCards = [
    {
      icon: Icon.revenue, label: "Total Revenue",
      value: `Rs. ${totalRevenue.toLocaleString()}`,
      change: "+12.5%", up: true,
      bg: "#E3F2FD", color: "#1976D2",
    },
    {
      icon: Icon.orders, label: "Total Orders",
      value: totalOrders,
      change: "+8.2%", up: true,
      bg: "#E8F5E9", color: "#388E3C",
    },
    {
      icon: Icon.avg, label: "Avg Order Value",
      value: `Rs. ${avgOrderVal}`,
      change: "+3.1%", up: true,
      bg: "#FFF8E1", color: "#F57C00",
    },
    {
      icon: Icon.trendDown, label: "Return Rate",
      value: "2.4%",
      change: "-0.5%", up: false,
      bg: "#FFEBEE", color: "#D32F2F",
    },
  ];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans','Segoe UI',sans-serif", background: "#F4F6FA", overflow: "hidden" }}>

      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <div style={{ width: sidebarOpen ? 220 : 0, minWidth: sidebarOpen ? 220 : 0, background: "#fff", borderRight: "1px solid #EEE", display: "flex", flexDirection: "column", transition: "width .25s,min-width .25s", overflow: "hidden" }}>
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid #F0F0F0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#1976D2,#42A5F5)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, fontWeight: 800 }}>M</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: "#1A237E", lineHeight: 1 }}>MedFlow</div>
              <div style={{ fontSize: 11, color: "#9E9E9E", marginTop: 2 }}>Pharmacy AI</div>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "12px 10px" }}>
          {navItems.map(({ icon, label, badge }) => (
            <div key={label} onClick={() => { setActiveNav(label); onNavigate && onNavigate(label); }}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, cursor: "pointer", marginBottom: 2,
                background: activeNav === label ? "#E3F2FD" : "transparent",
                color:      activeNav === label ? "#1976D2" : "#616161",
                fontWeight: activeNav === label ? 700 : 500, fontSize: 14 }}>
              <span style={{ display: "flex", color: "inherit" }}>{icon}</span>
              <span style={{ flex: 1, whiteSpace: "nowrap" }}>{label}</span>
              {badge > 0 && <span style={{ background: "#EF5350", color: "#fff", fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10 }}>{badge}</span>}
            </div>
          ))}
        </nav>

        <div style={{ padding: "12px 10px", borderTop: "1px solid #F0F0F0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#E3F2FD", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: "#1976D2", flexShrink: 0 }}>AP</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#212121" }}>Admin User</div>
              <div style={{ fontSize: 11, color: "#9E9E9E" }}>admin@medflow.com</div>
            </div>
          </div>
          <div onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", cursor: "pointer", color: "#9E9E9E", fontSize: 13, borderRadius: 8 }}>
            <span style={{ display: "flex" }}>{Icon.logout}</span> Sign out
          </div>
        </div>
      </div>

      {/* ── Main ─────────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Topbar */}
        <div style={{ background: "#fff", borderBottom: "1px solid #EEE", padding: "12px 24px", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setSidebarOpen(s => !s)} style={{ border: "none", background: "none", cursor: "pointer", color: "#9E9E9E", display: "flex", padding: 4 }}>{Icon.menu}</button>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#F5F5F5", borderRadius: 24, padding: "8px 16px", maxWidth: 400 }}>
            <span style={{ color: "#9E9E9E", display: "flex" }}>{Icon.search}</span>
            <input placeholder="Search medicines, orders, customers…" style={{ border: "none", background: "none", outline: "none", fontSize: 13, color: "#424242", flex: 1, fontFamily: "inherit" }} />
          </div>
          <div style={{ flex: 1 }} />
          <button style={{ border: "none", background: "none", cursor: "pointer", color: "#9E9E9E", display: "flex" }}>{Icon.moon}</button>
          <div style={{ position: "relative" }}>
            <button style={{ border: "none", background: "none", cursor: "pointer", color: "#9E9E9E", display: "flex" }}>{Icon.bell}</button>
            <div style={{ position: "absolute", top: 0, right: 0, width: 8, height: 8, borderRadius: "50%", background: "#EF5350" }} />
          </div>
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "#1976D2", color: "#fff", border: "none", borderRadius: 8, padding: "9px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>
            {Icon.plus} New Sale
          </button>
        </div>

        {/* Page */}
        <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1A237E", margin: 0 }}>Analytics Dashboard</h1>
              <p style={{ color: "#9E9E9E", fontSize: 13, marginTop: 4 }}>Track your pharmacy performance and insights</p>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              {/* Date range toggle */}
              <div style={{ display: "flex", gap: 4, background: "#F0F2F5", borderRadius: 8, padding: 4 }}>
                {[["7days","Last 7 Days"],["30days","Last 30 Days"],["all","All Time"]].map(([val, label]) => (
                  <button key={val} onClick={() => setDateRange(val)}
                    style={{ padding: "7px 14px", borderRadius: 6, border: "none", background: dateRange === val ? "#fff" : "transparent", color: dateRange === val ? "#1A237E" : "#9E9E9E", fontWeight: dateRange === val ? 700 : 500, fontSize: 12, cursor: "pointer", fontFamily: "inherit", boxShadow: dateRange === val ? "0 1px 4px rgba(0,0,0,0.08)" : "none", whiteSpace: "nowrap" }}>
                    {label}
                  </button>
                ))}
              </div>
              <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px", border: "1.5px solid #E0E0E0", borderRadius: 8, background: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#424242", fontFamily: "inherit" }}>
                {Icon.download} Export Report
              </button>
            </div>
          </div>

          {/* ── Stat cards ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
            {statCards.map(({ icon, label, value, change, up, bg, color }) => (
              <div key={label} style={{ background: "#fff", borderRadius: 14, padding: "22px 22px", border: "1px solid #F0F0F0", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", color }}>{icon}</div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: up ? "#2E7D32" : "#C62828", background: up ? "#E8F5E9" : "#FFEBEE", padding: "3px 10px", borderRadius: 20 }}>
                    {change}
                  </span>
                </div>
                <div style={{ fontSize: 26, fontWeight: 800, color: "#1A237E", lineHeight: 1, marginBottom: 4 }}>{value}</div>
                <div style={{ fontSize: 12, color: "#9E9E9E", fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* ── Charts row 1: Daily Revenue + Monthly Trend ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>

            {/* Daily Revenue Bar Chart */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", border: "1px solid #F0F0F0", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, color: "#1A237E" }}>Daily Revenue</div>
                  <div style={{ fontSize: 12, color: "#9E9E9E", marginTop: 3 }}>Revenue by date from purchase records</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#1976D2" }} />
                  <span style={{ fontSize: 12, color: "#616161" }}>Revenue</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={dailyData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }} barSize={32}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9E9E9E" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9E9E9E" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomBarTooltip />} cursor={{ fill: "#F5F5F5" }} />
                  <Bar dataKey="revenue" fill="#1976D2" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Monthly Trend Line Chart */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", border: "1px solid #F0F0F0", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, color: "#1A237E" }}>Monthly Trend</div>
                  <div style={{ fontSize: 12, color: "#9E9E9E", marginTop: 3 }}>Revenue over past 6 months</div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#2E7D32", background: "#E8F5E9", padding: "3px 10px", borderRadius: 20 }}>
                  +18.2%
                </span>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={MONTHLY_TREND} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1976D2" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#1976D2" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9E9E9E" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9E9E9E" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomLineTooltip />} />
                  <Area type="monotone" dataKey="revenue" stroke="#1976D2" strokeWidth={2.5} fill="url(#revenueGrad)" dot={{ fill: "#1976D2", r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ── Charts row 2: Top Medicines + Daily Orders + Breakdown ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 20 }}>

            {/* Top Medicines */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", border: "1px solid #F0F0F0", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#1A237E", marginBottom: 4 }}>Top Medicines by Revenue</div>
              <div style={{ fontSize: 12, color: "#9E9E9E", marginBottom: 20 }}>Best performing products</div>
              {topMeds.map((med, i) => {
                const pct = Math.round((med.revenue / topMeds[0].revenue) * 100);
                const colors = ["#1976D2","#42A5F5","#388E3C","#F57C00","#7B1FA2"];
                return (
                  <div key={med.name} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: colors[i], flexShrink: 0 }} />
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#212121" }}>{med.name}</span>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#1A237E" }}>Rs. {med.revenue}</span>
                    </div>
                    <div style={{ height: 6, background: "#F0F2F5", borderRadius: 10, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: colors[i], borderRadius: 10, transition: "width 0.6s ease" }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Daily Orders bar */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", border: "1px solid #F0F0F0", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#1A237E", marginBottom: 4 }}>Orders by Date</div>
              <div style={{ fontSize: 12, color: "#9E9E9E", marginBottom: 16 }}>Number of transactions per day</div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={dailyData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }} barSize={18}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#9E9E9E" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#9E9E9E" }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<CustomBarTooltip />} cursor={{ fill: "#F5F5F5" }} />
                  <Bar dataKey="orders" fill="#42A5F5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 16 }}>
                {[
                  { label: "Peak Day", value: dailyData.reduce((a, b) => a.orders > b.orders ? a : b).label, color: "#1976D2" },
                  { label: "Avg/Day",  value: (totalOrders / dailyData.length).toFixed(1),                   color: "#388E3C" },
                ].map(({ label, value, color }) => (
                  <div key={label} style={{ background: "#F8F9FC", borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ fontSize: 10, color: "#9E9E9E", fontWeight: 600, marginBottom: 3, textTransform: "uppercase" }}>{label}</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rx vs OTC + Gender breakdown */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", border: "1px solid #F0F0F0", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column", gap: 20 }}>

              {/* Rx vs OTC */}
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#1A237E", marginBottom: 4 }}>Rx vs OTC</div>
                <div style={{ fontSize: 12, color: "#9E9E9E", marginBottom: 14 }}>Revenue split by prescription type</div>
                {getCategoryData().map(({ name, value }, i) => {
                  const total = getCategoryData().reduce((s, d) => s + d.value, 0);
                  const pct = Math.round((value / total) * 100);
                  const colors = ["#7B1FA2", "#1976D2"];
                  return (
                    <div key={name} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#424242" }}>{name}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: colors[i] }}>{pct}%  ·  Rs. {value}</span>
                      </div>
                      <div style={{ height: 8, background: "#F0F2F5", borderRadius: 10, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: colors[i], borderRadius: 10 }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Divider */}
              <div style={{ borderTop: "1px solid #F0F0F0" }} />

              {/* Gender split */}
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#1A237E", marginBottom: 4 }}>Patient Gender</div>
                <div style={{ fontSize: 12, color: "#9E9E9E", marginBottom: 14 }}>Distribution of patients</div>
                {getGenderData().map(({ name, value }, i) => {
                  const total = totalOrders;
                  const pct   = Math.round((value / total) * 100);
                  const colors = ["#1976D2", "#E91E63"];
                  return (
                    <div key={name} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#424242" }}>{name}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: colors[i] }}>{pct}%  ·  {value} patients</span>
                      </div>
                      <div style={{ height: 8, background: "#F0F2F5", borderRadius: 10, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: colors[i], borderRadius: 10 }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick stat */}
              <div style={{ background: "#E3F2FD", borderRadius: 10, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 11, color: "#1565C0", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4 }}>Total Units Sold</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#1A237E" }}>{RECENT_PURCHASES.reduce((s, p) => s + p.qty, 0)}</div>
                </div>
                <div style={{ color: "#1976D2" }}>{Icon.pill}</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
