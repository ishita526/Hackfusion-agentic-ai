import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from "recharts";

// ── Data (same as Analytics.jsx) ─────────────────────────────────────────────
const RECENT_PURCHASES = [
  { no:1,  name:"Ishita Zope",         date:"20-02-2026", medicine:"Paracetamol",         qty:2, unit_price:10,  total:20,  rx:false },
  { no:2,  name:"Rahul Sharma",        date:"20-02-2026", medicine:"Ibuprofen",           qty:1, unit_price:15,  total:15,  rx:false },
  { no:3,  name:"Anaya Patel",         date:"19-02-2026", medicine:"Amoxicillin",         qty:1, unit_price:85,  total:85,  rx:true  },
  { no:4,  name:"Arjun Mehta",         date:"19-02-2026", medicine:"Metformin",           qty:2, unit_price:60,  total:120, rx:true  },
  { no:5,  name:"Neha Verma",          date:"19-02-2026", medicine:"Azithromycin",        qty:1, unit_price:95,  total:95,  rx:true  },
  { no:6,  name:"Karan Singh",         date:"19-02-2026", medicine:"Insulin",             qty:1, unit_price:500, total:500, rx:true  },
  { no:7,  name:"Pooja Nair",          date:"18-02-2026", medicine:"Cetirizine",          qty:3, unit_price:10,  total:30,  rx:false },
  { no:8,  name:"Rohan Desai",         date:"18-02-2026", medicine:"Amlodipine",          qty:2, unit_price:75,  total:150, rx:true  },
  { no:9,  name:"Sneha Kulkarni",      date:"18-02-2026", medicine:"Omeprazole",          qty:1, unit_price:60,  total:60,  rx:false },
  { no:10, name:"Vikram Joshi",        date:"16-02-2026", medicine:"Atorvastatin",        qty:1, unit_price:110, total:110, rx:true  },
  { no:11, name:"Aditi Rao",           date:"16-02-2026", medicine:"Dolo 650",            qty:2, unit_price:20,  total:40,  rx:false },
  { no:12, name:"Manish Gupta",        date:"16-02-2026", medicine:"Telmisartan",         qty:1, unit_price:140, total:140, rx:true  },
  { no:13, name:"Ritika Shah",         date:"16-02-2026", medicine:"Montelukast",         qty:1, unit_price:75,  total:75,  rx:true  },
  { no:14, name:"Suresh Iyer",        date:"14-02-2026", medicine:"Clopidogrel",         qty:1, unit_price:180, total:180, rx:true  },
  { no:15, name:"Meera Joshi",         date:"14-02-2026", medicine:"Levocetirizine",      qty:2, unit_price:25,  total:50,  rx:false },
  { no:16, name:"Ankit Verma",         date:"14-02-2026", medicine:"Losartan",            qty:1, unit_price:130, total:130, rx:true  },
  { no:17, name:"Kavya Menon",         date:"14-02-2026", medicine:"Diclofenac",          qty:1, unit_price:35,  total:35,  rx:false },
  { no:18, name:"Nitin Bansal",        date:"14-02-2026", medicine:"Glibenclamide",       qty:1, unit_price:95,  total:95,  rx:true  },
  { no:19, name:"Shreya Kulkarni",     date:"14-02-2026", medicine:"ORS",                 qty:3, unit_price:20,  total:60,  rx:false },
  { no:20, name:"Deepak Chavan",       date:"13-02-2026", medicine:"Hydrochlorothiazide", qty:1, unit_price:85,  total:85,  rx:true  },
];

const MONTHLY_TREND = [
  { month:"Sep", revenue:31200 },
  { month:"Oct", revenue:34800 },
  { month:"Nov", revenue:33100 },
  { month:"Dec", revenue:41500 },
  { month:"Jan", revenue:36200 },
  { month:"Feb", revenue: RECENT_PURCHASES.reduce((s,p)=>s+p.total,0)+1055 },
];

function getDailyRevenue() {
  const map = {};
  RECENT_PURCHASES.forEach(p => { map[p.date] = (map[p.date]||0)+p.total; });
  return Object.entries(map)
    .sort(([a],[b])=>{ const [da,ma,ya]=a.split("-").map(Number); const [db,mb,yb]=b.split("-").map(Number); return new Date(ya,ma-1,da)-new Date(yb,mb-1,db); })
    .map(([date,revenue])=>{ const [d,m]=date.split("-"); return { label:`${d}/${m}`, revenue }; });
}

const dailyData    = getDailyRevenue();
const totalRevenue = RECENT_PURCHASES.reduce((s,p)=>s+p.total,0);
const totalOrders  = RECENT_PURCHASES.length;
const avgOrderVal  = (totalRevenue/totalOrders).toFixed(0);

// ── Tooltips ──────────────────────────────────────────────────────────────────
const BarTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"#fff", border:"1px solid #E0E0E0", borderRadius:10, padding:"10px 14px", boxShadow:"0 4px 16px rgba(0,0,0,0.1)", fontSize:12 }}>
      <div style={{ fontWeight:700, color:"#1A237E", marginBottom:6 }}>{label}</div>
      <div style={{ color:"#1976D2" }}>Revenue: <strong>Rs. {payload[0]?.value}</strong></div>
    </div>
  );
};
const LineTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"#fff", border:"1px solid #E0E0E0", borderRadius:10, padding:"10px 14px", boxShadow:"0 4px 16px rgba(0,0,0,0.1)", fontSize:12 }}>
      <div style={{ fontWeight:700, color:"#1A237E", marginBottom:6 }}>{label}</div>
      <div style={{ color:"#1976D2" }}>Revenue: <strong>Rs. {payload[0]?.value?.toLocaleString()}</strong></div>
    </div>
  );
};

// ── Icons ─────────────────────────────────────────────────────────────────────
const I = {
  sales:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>,
  cart:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
  list:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>,
  refund:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 7 12 3 21 7 12 11 3 7"/><polyline points="3 17 12 13 21 17"/><line x1="3" y1="12" x2="3" y2="17"/><line x1="21" y1="12" x2="21" y2="17"/></svg>,
  box:       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
  refresh:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4"/></svg>,
  plus:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>,
  file:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  bell:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  calendar:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  activity:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  users:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  inventory: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  rows:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>,
  truck:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4"/><circle cx="8" cy="19" r="2"/><circle cx="18" cy="19" r="2"/></svg>,
  revenue:   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  orders:    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
  avgIcon:   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  download:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
};

// ── Reusable components ───────────────────────────────────────────────────────
const Badge = ({ count }) => (
  <span style={{ background:"#dc2626", color:"#fff", fontSize:"0.65rem", fontWeight:600, padding:"2px 7px", borderRadius:20, marginLeft:"auto", flexShrink:0 }}>{count}</span>
);

const MenuItem = ({ icon, label, badge, onClick }) => {
  const [hov, setHov] = useState(false);
  return (
    <li onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 10px", borderRadius:8, fontSize:"0.87rem", fontWeight:400, color:hov?"#1976D2":"#6b7280", background:hov?"#E3F2FD":"transparent", cursor:"pointer", transition:"all 0.15s", listStyle:"none" }}>
      <span style={{ width:15, height:15, flexShrink:0, opacity:0.65 }}>{icon}</span>
      {label}
      {badge && <Badge count={badge} />}
    </li>
  );
};

const ModuleCard = ({ cardIcon, title, children }) => {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:"#fff", borderRadius:16, border:`1px solid ${hov?"rgba(25,118,210,0.25)":"#F0F0F0"}`, padding:22, cursor:"pointer", transition:"transform 0.2s, box-shadow 0.2s, border-color 0.2s", transform:hov?"translateY(-3px)":"none", boxShadow:hov?"0 8px 24px rgba(25,118,210,0.10)":"0 1px 4px rgba(0,0,0,0.04)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18, paddingBottom:14, borderBottom:"1px solid #F0F0F0" }}>
        <div style={{ width:40, height:40, borderRadius:10, background:"#E3F2FD", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"#1976D2" }}>{cardIcon}</div>
        <span style={{ fontFamily:"'Georgia', serif", fontSize:"1.05rem", color:"#1A237E", fontWeight:600 }}>{title}</span>
        {title === "Alerts" && <Badge count={10} />}
      </div>
      <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:6 }}>{children}</ul>
    </div>
  );
};

const StatPill = ({ num, label }) => (
  <div style={{ background:"rgba(255,255,255,0.13)", border:"1px solid rgba(255,255,255,0.22)", borderRadius:12, padding:"12px 20px", textAlign:"center", color:"#fff" }}>
    <div style={{ fontSize:"1.4rem", fontWeight:600 }}>{num}</div>
    <div style={{ fontSize:"0.7rem", opacity:0.7, marginTop:2, textTransform:"uppercase", letterSpacing:"0.5px" }}>{label}</div>
  </div>
);

const QuickBtn = ({ label }) => {
  const [hov, setHov] = useState(false);
  return (
    <button onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:hov?"#E3F2FD":"#F4F6FA", border:`1px solid ${hov?"#1976D2":"#e5e7eb"}`, borderRadius:8, padding:"7px 14px", fontFamily:"inherit", fontSize:"0.8rem", fontWeight:500, color:hov?"#1976D2":"#111827", cursor:"pointer", transition:"all 0.15s" }}>
      {label}
    </button>
  );
};

// Stat card — matches analytics.jsx style exactly
const StatCard = ({ icon, label, value, change, bg, color }) => (
  <div style={{ background:"#fff", borderRadius:14, padding:"22px", border:"1px solid #F0F0F0", boxShadow:"0 1px 4px rgba(0,0,0,0.04)", display:"flex", alignItems:"center", gap:18 }}>
    <div style={{ width:52, height:52, borderRadius:14, background:bg, display:"flex", alignItems:"center", justifyContent:"center", color, flexShrink:0 }}>{icon}</div>
    <div style={{ flex:1 }}>
      <div style={{ fontSize:12, color:"#9E9E9E", fontWeight:500, marginBottom:4 }}>{label}</div>
      <div style={{ fontSize:22, fontWeight:800, color:"#1A237E", lineHeight:1 }}>{value}</div>
    </div>
    <span style={{ fontSize:12, fontWeight:700, color:"#2E7D32", background:"#E8F5E9", padding:"3px 10px", borderRadius:20, flexShrink:0 }}>{change}</span>
  </div>
);

// Chart wrapper
const ChartCard = ({ children }) => (
  <div style={{ background:"#fff", borderRadius:14, padding:24, border:"1px solid #F0F0F0", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
    {children}
  </div>
);

const ChartHeader = ({ title, sub, right }) => (
  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20 }}>
    <div>
      <div style={{ fontWeight:800, fontSize:16, color:"#1A237E" }}>{title}</div>
      {sub && <div style={{ fontSize:12, color:"#9E9E9E", marginTop:3 }}>{sub}</div>}
    </div>
    {right}
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
export default function PharmacyDashboard({ onNavigate }) {
  const today = new Date().toLocaleDateString("en-IN", { weekday:"long", year:"numeric", month:"long", day:"numeric" });

  // Handle navigation
  const handleNav = (label) => {
    if (onNavigate) {
      onNavigate(label);
    }
  };

  return (
    <div style={{ fontFamily:"'DM Sans','Segoe UI',sans-serif", background:"#F4F6FA", minHeight:"100vh", padding:24, color:"#111827" }}>

      {/* 1 ── Greeting Banner ─────────────────────────────────────────────── */}
      <div style={{ background:"linear-gradient(135deg,#1A237E 0%,#1976D2 60%,#42A5F5 100%)", borderRadius:18, padding:"28px 36px", marginBottom:20, display:"flex", alignItems:"center", justifyContent:"space-between", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-40, top:-40, width:220, height:220, background:"rgba(255,255,255,0.05)", borderRadius:"50%" }} />
        <div style={{ position:"absolute", right:80, bottom:-60, width:160, height:160, background:"rgba(255,255,255,0.04)", borderRadius:"50%" }} />
        <div style={{ zIndex:1 }}>
          <h1 style={{ fontFamily:"'Georgia', serif", fontSize:"2rem", color:"#fff", letterSpacing:"-0.5px", margin:0 }}>Good Morning!</h1>
          <div style={{ color:"rgba(255,255,255,0.65)", fontSize:"0.88rem", marginTop:4, fontWeight:300 }}>{today}</div>
        </div>
        <div style={{ display:"flex", gap:14, zIndex:1 }}>
          <StatPill num="24" label="Sales Today" />
          <StatPill num="3"  label="Low Stock" />
          <StatPill num="7"  label="Expiring Soon" />
        </div>
      </div>

      {/* 2 ── Performance Stat Cards ──────────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:20 }}>
        <StatCard
          icon={I.revenue} label="Total Revenue"
          value={`Rs. ${totalRevenue.toLocaleString()}`}
          change="+12.5%" bg="#E3F2FD" color="#1976D2"
        />
        <StatCard
          icon={I.orders} label="Total Orders"
          value={totalOrders}
          change="+8.2%" bg="#E8F5E9" color="#388E3C"
        />
        <StatCard
          icon={I.avgIcon} label="Avg Order Value"
          value={`Rs. ${avgOrderVal}`}
          change="+3.1%" bg="#FFF8E1" color="#F57C00"
        />
      </div>

      {/* 3 ── Quick Actions ───────────────────────────────────────────────── */}
      <div style={{ background:"#fff", borderRadius:14, border:"1px solid #F0F0F0", padding:"12px 20px", marginBottom:20, display:"flex", alignItems:"center", gap:10, boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
        <span style={{ fontSize:"0.75rem", color:"#9E9E9E", fontWeight:600, marginRight:4, textTransform:"uppercase", letterSpacing:"0.4px" }}>Quick Actions</span>
        <QuickBtn label="+ New Sale" />
        <QuickBtn label="+ New Purchase" />
        <QuickBtn label="Add Customer" />
        <QuickBtn label="Check Stock" />
      </div>

      {/* 4 ── Module Cards ────────────────────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18, marginBottom:28 }}>
        <ModuleCard cardIcon={I.sales} title="Sales">
          <MenuItem icon={I.cart}    label="Billing / New Sale" onClick={() => handleNav("Billing")} />
          <MenuItem icon={I.list}    label="Sales History" />
          <MenuItem icon={I.refund}  label="Returns & Refunds" />
        </ModuleCard>

        <ModuleCard cardIcon={I.box} title="Purchase">
          <MenuItem icon={I.refresh} label="Reorder Items" />
          <MenuItem icon={I.plus}    label="Add New Entry" />
          <MenuItem icon={I.file}    label="Purchase Invoice" />
        </ModuleCard>

        <ModuleCard cardIcon={I.bell} title="Alerts">
          <MenuItem icon={I.bell} label="AI Alerts & Insights" onClick={() => handleNav("AI Alerts")} />
          <MenuItem icon={I.calendar} label="Expiry Alerts"    badge={7} />
          <MenuItem icon={I.activity} label="Low Stock Alerts" badge={3} />
        </ModuleCard>

        <ModuleCard cardIcon={I.users} title="Customers">
          <MenuItem icon={I.list} label="Purchase History" />
          <MenuItem icon={I.bell} label="Refill Alerts (Pending)" />
        </ModuleCard>

        <ModuleCard cardIcon={I.inventory} title="Inventory">
          <MenuItem icon={I.rows}  label="Product Master" />
          <MenuItem icon={I.truck} label="Stock Ledger" onClick={() => handleNav("Stock Ledger")} />
        </ModuleCard>
      </div>

      {/* 5 ── Charts: Daily Revenue + Monthly Trend ──────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>

        {/* Daily Revenue */}
        <ChartCard>
          <ChartHeader
            title="Daily Revenue"
            sub="Revenue by date from billing records"
            right={
              <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:"#1976D2" }} />
                <span style={{ fontSize:12, color:"#616161" }}>Revenue</span>
              </div>
            }
          />
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={dailyData} margin={{ top:4, right:4, left:-16, bottom:0 }} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize:11, fill:"#9E9E9E" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:"#9E9E9E" }} axisLine={false} tickLine={false} />
              <Tooltip content={<BarTip />} cursor={{ fill:"#F5F5F5" }} />
              <Bar dataKey="revenue" fill="#1976D2" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Monthly Trend */}
        <ChartCard>
          <ChartHeader
            title="Monthly Trend"
            sub="Revenue over past 6 months"
            right={<span style={{ fontSize:13, fontWeight:700, color:"#2E7D32", background:"#E8F5E9", padding:"3px 10px", borderRadius:20 }}>+18.2%</span>}
          />
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={MONTHLY_TREND} margin={{ top:4, right:4, left:-16, bottom:0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#1976D2" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1976D2" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize:11, fill:"#9E9E9E" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:"#9E9E9E" }} axisLine={false} tickLine={false} />
              <Tooltip content={<LineTip />} />
              <Area type="monotone" dataKey="revenue" stroke="#1976D2" strokeWidth={2.5} fill="url(#revGrad)" dot={{ fill:"#1976D2", r:4, strokeWidth:0 }} activeDot={{ r:6 }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
}
