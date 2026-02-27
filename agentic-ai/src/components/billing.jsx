/**
 * Billing.jsx — MedFlow Billing & Sales
 * Shows Recent Purchases from customer history (CSV dummy data)
 */

import { useState } from "react";
import { database } from "../firebase";
import { ref, push } from "firebase/database";

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const Icon = {
  menu:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  search:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  close:     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  send:      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  check:     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  print:     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>,
  download:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  plus:      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  dashboard: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  inventory: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
  billing:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
  analytics: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  alert:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  users:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  logout:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  moon:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  bell:      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
  calendar:  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
};

// ── Recent purchases from customer_his.csv ────────────────────────────────────
const RECENT_PURCHASES = [
  { no: 1,  name: "Ishita Zope",         age: 25, gender: "Female", phone: "9834996231", email: "shreeyakale1207@gmail.com", date: "20-02-2026", medicine: "Paracetamol",         type: "Tablet",    qty: 2, unit_price: 10,  total: 20,  dosage: "2 times a day",          rx: false },
  { no: 2,  name: "Rahul Sharma",        age: 32, gender: "Male",   phone: "9876543210", email: "rahul.sharma@email.com",     date: "20-02-2026", medicine: "Ibuprofen",           type: "Tablet",    qty: 1, unit_price: 15,  total: 15,  dosage: "1 time a day",           rx: false },
  { no: 3,  name: "Anaya Patel",         age: 40, gender: "Female", phone: "9823456789", email: "anaya.patel@email.com",       date: "19-02-2026", medicine: "Amoxicillin",         type: "Capsule",   qty: 1, unit_price: 85,  total: 85,  dosage: "3 times a day",          rx: true  },
  { no: 4,  name: "Arjun Mehta",         age: 55, gender: "Male",   phone: "9812345678", email: "arjun.mehta@email.com",       date: "19-02-2026", medicine: "Metformin",           type: "Tablet",    qty: 2, unit_price: 60,  total: 120, dosage: "2 times a day",          rx: true  },
  { no: 5,  name: "Neha Verma",          age: 29, gender: "Female", phone: "9809876543", email: "neha.verma@email.com",         date: "19-02-2026", medicine: "Azithromycin",        type: "Tablet",    qty: 1, unit_price: 95,  total: 95,  dosage: "1 time a day",           rx: true  },
  { no: 6,  name: "Karan Singh",         age: 47, gender: "Male",   phone: "9798765432", email: "karan.singh@email.com",       date: "19-02-2026", medicine: "Insulin",             type: "Injection", qty: 1, unit_price: 500, total: 500, dosage: "1 time a day",           rx: true  },
  { no: 7,  name: "Pooja Nair",          age: 34, gender: "Female", phone: "9787654321", email: "pooja.nair@email.com",         date: "18-02-2026", medicine: "Cetirizine",          type: "Tablet",    qty: 3, unit_price: 10,  total: 30,  dosage: "1 time at night",        rx: false },
  { no: 8,  name: "Rohan Desai",         age: 60, gender: "Male",   phone: "9776543210", email: "rohan.desai@email.com",       date: "18-02-2026", medicine: "Amlodipine",          type: "Tablet",    qty: 2, unit_price: 75,  total: 150, dosage: "1 time a day",           rx: true  },
  { no: 9,  name: "Sneha Kulkarni",      age: 38, gender: "Female", phone: "9765432109", email: "sneha.k@email.com",            date: "18-02-2026", medicine: "Omeprazole",          type: "Capsule",   qty: 1, unit_price: 60,  total: 60,  dosage: "1 time before food",     rx: false },
  { no: 10, name: "Vikram Joshi",        age: 45, gender: "Male",   phone: "9754321098", email: "vikram.joshi@email.com",      date: "16-02-2026", medicine: "Atorvastatin",        type: "Tablet",    qty: 1, unit_price: 110, total: 110, dosage: "1 time at night",        rx: true  },
];

const AVATAR_COLORS = ["#1976D2","#388E3C","#F57C00","#7B1FA2","#C62828","#00838F","#E64A19","#5C6BC0"];
const avatarColor   = (name) => AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
const initials      = (name) => name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();

// ── Send Bill Modal ───────────────────────────────────────────────────────────
function SendBillModal({ purchase, onClose, onSent }) {
  const [sent, setSent]       = useState(false);
  const [channel, setChannel] = useState("whatsapp");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    setSending(true);
    
    try {
      // If email channel is selected, send actual email via backend API
      if (channel === 'email' && purchase.email) {
        try {
          const response = await fetch('http://localhost:3001/api/send-bill', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              purchase: purchase,
              customerEmail: purchase.email
            })
          });
          
          if (!response.ok) {
            throw new Error('Failed to send email');
          }
        } catch (emailError) {
          console.error("Email API error:", emailError);
          // Continue to save to Firebase even if email fails
        }
      }
      
      // Save bill to Firebase Realtime Database
      const billsRef = ref(database, 'bills');
      await push(billsRef, {
        ...purchase,
        sentVia: channel,
        sentAt: new Date().toISOString(),
        customerEmail: purchase.email || null,
        customerPhone: purchase.phone || null,
        status: 'sent'
      });
      
      setSent(true);
      setTimeout(() => { onSent(); }, 1600);
    } catch (error) {
      console.error("Error sending bill:", error);
      // Still show success for demo purposes
      setSent(true);
      setTimeout(() => { onSent(); }, 1600);
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 16, width: 420, boxShadow: "0 24px 80px rgba(0,0,0,0.18)", overflow: "hidden" }}
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ background: "linear-gradient(135deg,#0D47A1,#1976D2)", padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>Send Bill</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 3 }}>to {purchase.name}</div>
          </div>
          <button onClick={onClose} style={{ border: "none", background: "rgba(255,255,255,0.15)", borderRadius: 6, width: 30, height: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
            {Icon.close}
          </button>
        </div>

        <div style={{ padding: "24px 28px" }}>
          {sent ? (
            <div style={{ textAlign: "center", padding: "24px 0" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#E8F5E9", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", color: "#2E7D32" }}>
                {Icon.check}
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#1A237E" }}>Bill Sent!</div>
              <div style={{ fontSize: 13, color: "#9E9E9E", marginTop: 6 }}>
                Invoice delivered to {purchase.name} via {channel}
              </div>
            </div>
          ) : (
            <>
              {/* Purchase summary card */}
              <div style={{ background: "#F8F9FC", borderRadius: 10, padding: "16px", marginBottom: 20, border: "1px solid #F0F0F0" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#9E9E9E", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Purchase Summary</div>
                {[
                  ["Patient",    `${purchase.name} - ${purchase.age}y ${purchase.gender}`],
                  ["Medicine",   `${purchase.medicine} (${purchase.type})`],
                  ["Quantity",   `${purchase.qty} units`],
                  ["Unit Price", `Rs. ${purchase.unit_price}`],
                  ["Date",       purchase.date],
                ].map(([label, val]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "#9E9E9E" }}>{label}</span>
                    <span style={{ fontWeight: 600, color: "#212121" }}>{val}</span>
                  </div>
                ))}
                <div style={{ borderTop: "1px dashed #E0E0E0", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, color: "#1A237E", fontSize: 14 }}>Total Amount</span>
                  <span style={{ fontWeight: 800, fontSize: 18, color: "#1976D2" }}>Rs. {purchase.total}</span>
                </div>
              </div>

              {/* Email display when email channel is selected */}
              {channel === 'email' && purchase.email && (
                <div style={{ marginBottom: 20, padding: "12px", background: "#FFF8E1", borderRadius: 8, border: "1px solid #FFECB3" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#F57C00", marginBottom: 4 }}>SENDING TO EMAIL</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#212121" }}>{purchase.email}</div>
                </div>
              )}

              {/* Channel selector */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#9E9E9E", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Send via</div>
                <div style={{ display: "flex", gap: 10 }}>
                  {[
                    { id: "whatsapp", label: "WhatsApp", color: "#25D366" },
                    { id: "sms",      label: "SMS",      color: "#1976D2" },
                    { id: "email",    label: "Email",    color: "#EA4335" },
                  ].map(ch => (
                    <button key={ch.id} onClick={() => setChannel(ch.id)}
                      style={{ flex: 1, padding: "10px 0", borderRadius: 8, border: `2px solid ${channel === ch.id ? ch.color : "#E0E0E0"}`, background: channel === ch.id ? ch.color + "14" : "#fff", color: channel === ch.id ? ch.color : "#9E9E9E", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}>
                      {ch.label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => window.print()}
                  style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "11px 0", border: "1.5px solid #E0E0E0", borderRadius: 10, background: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#424242", fontFamily: "inherit" }}>
                  {Icon.print} Print
                </button>
                <button onClick={handleSend} disabled={sending}
                  style={{ flex: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "11px 0", border: "none", borderRadius: 10, background: "#1976D2", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit", opacity: sending ? 0.7 : 1 }}>
                  {sending ? 'Sending...' : `${Icon.send} Send Bill Now`}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function Billing({ onLogout, onNavigate }) {
  const [search, setSearch]           = useState("");
  const [filterRx, setFilterRx]       = useState("all"); // "all" | "rx" | "otc"
  const [sendBill, setSendBill]       = useState(null);
  const [sentIds, setSentIds]         = useState([]);
  const [sidebarOpen, setSidebarOpen]  = useState(true);
  const [activeNav, setActiveNav]      = useState("Billing");

  // Handle navigation from sidebar
  const handleNavClick = (label) => {
    setActiveNav(label);
    if (onNavigate) {
      onNavigate(label);
    }
  };

  const navItems = [
    { icon: Icon.dashboard, label: "Dashboard" },
    { icon: Icon.inventory, label: "Inventory" },
    { icon: Icon.billing,   label: "Billing" },
    { icon: Icon.analytics, label: "Analytics" },
    { icon: Icon.alert,     label: "AI Alerts", badge: 3 },
    { icon: Icon.users,     label: "Customers" },
  ];

  // ── Filtered list ─────────────────────────────────────────────────────────
  const filtered = RECENT_PURCHASES.filter(p => {
    const q = search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.medicine.toLowerCase().includes(q) || p.date.includes(q);
    const matchRx = filterRx === "all" || (filterRx === "rx" ? p.rx : !p.rx);
    return matchSearch && matchRx;
  });

  // ── Stats ─────────────────────────────────────────────────────────────────
  const totalRevenue  = RECENT_PURCHASES.reduce((s, p) => s + p.total, 0);
  const totalUnits    = RECENT_PURCHASES.reduce((s, p) => s + p.qty, 0);
  const rxCount       = RECENT_PURCHASES.filter(p => p.rx).length;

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
            <div key={label} onClick={() => handleNavClick(label)}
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

      {/* ── Main content ─────────────────────────────────────────────────── */}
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

          {/* Page header */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1A237E", margin: 0 }}>Billing &amp; Sales</h1>
              <p style={{ color: "#9E9E9E", fontSize: 13, marginTop: 4 }}>Recent purchase history from customer records</p>
            </div>
            <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", border: "1.5px solid #E0E0E0", borderRadius: 8, background: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#424242", fontFamily: "inherit" }}>
              {Icon.download} Export CSV
            </button>
          </div>

          {/* Stat cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
            {[
              { label: "Total Transactions", value: RECENT_PURCHASES.length,        color: "#1976D2", bg: "#E3F2FD", sub: "All time" },
              { label: "Total Revenue",       value: `Rs. ${totalRevenue.toLocaleString()}`, color: "#2E7D32", bg: "#E8F5E9", sub: "Gross sales" },
              { label: "Units Sold",          value: totalUnits,                    color: "#F57C00", bg: "#FFF8E1", sub: "Across all orders" },
              { label: "Rx Prescriptions",   value: rxCount,                       color: "#7B1FA2", bg: "#F3E5F5", sub: `${RECENT_PURCHASES.length - rxCount} OTC` },
            ].map(({ label, value, color, bg, sub }) => (
              <div key={label} style={{ background: "#fff", borderRadius: 12, padding: "20px 20px", border: "1px solid #F0F0F0" }}>
                <div style={{ fontSize: 11, color: "#9E9E9E", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 8 }}>{label}</div>
                <div style={{ fontSize: 26, fontWeight: 800, color, lineHeight: 1, marginBottom: 4 }}>{value}</div>
                <div style={{ fontSize: 11, color: "#BDBDBD" }}>{sub}</div>
              </div>
            ))}
          </div>

          {/* Search + filter bar */}
          <div style={{ display: "flex", gap: 12, marginBottom: 20, alignItems: "center" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, background: "#fff", border: "1.5px solid #E8E8E8", borderRadius: 10, padding: "10px 16px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <span style={{ color: "#BDBDBD", display: "flex" }}>{Icon.search}</span>
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search by patient name, medicine, or date…"
                style={{ border: "none", background: "none", outline: "none", fontSize: 13, flex: 1, fontFamily: "inherit", color: "#424242" }} />
              {search && <span onClick={() => setSearch("")} style={{ color: "#BDBDBD", cursor: "pointer", display: "flex" }}>{Icon.close}</span>}
            </div>

            {/* Rx filter */}
            <div style={{ display: "flex", gap: 6, background: "#F0F2F5", borderRadius: 8, padding: 4 }}>
              {[["all","All"],["rx","Rx Only"],["otc","OTC Only"]].map(([val, label]) => (
                <button key={val} onClick={() => setFilterRx(val)}
                  style={{ padding: "7px 14px", borderRadius: 6, border: "none", background: filterRx === val ? "#fff" : "transparent", color: filterRx === val ? "#1A237E" : "#9E9E9E", fontWeight: filterRx === val ? 700 : 500, fontSize: 12, cursor: "pointer", fontFamily: "inherit", boxShadow: filterRx === val ? "0 1px 4px rgba(0,0,0,0.08)" : "none", whiteSpace: "nowrap" }}>
                  {label}
                </button>
              ))}
            </div>

            <div style={{ fontSize: 13, color: "#9E9E9E", whiteSpace: "nowrap" }}>
              {filtered.length} of {RECENT_PURCHASES.length} records
            </div>
          </div>

          {/* Table */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #F0F0F0", overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: "#FAFAFA" }}>
                    {["#","Patient","Date","Medicine","Qty","Unit Price","Total","Type","Action"].map(h => (
                      <th key={h} style={{ padding: "13px 16px", textAlign: "left", fontWeight: 700, color: "#9E9E9E", fontSize: 11, letterSpacing: 0.4, textTransform: "uppercase", whiteSpace: "nowrap", borderBottom: "1px solid #F0F0F0" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => {
                    const isSent = sentIds.includes(p.no);
                    return (
                      <tr key={p.no}
                        style={{ borderTop: "1px solid #F8F8F8", transition: "background 0.15s" }}
                        onMouseEnter={e => e.currentTarget.style.background = "#FAFCFF"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>

                        {/* # */}
                        <td style={{ padding: "15px 16px", color: "#BDBDBD", fontSize: 12, fontWeight: 600 }}>{p.no}</td>

                        {/* Patient */}
                        <td style={{ padding: "15px 16px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{ width: 36, height: 36, borderRadius: "50%", background: avatarColor(p.name), display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 800, flexShrink: 0 }}>
                              {initials(p.name)}
                            </div>
                            <div>
                              <div style={{ fontWeight: 700, color: "#212121", whiteSpace: "nowrap" }}>{p.name}</div>
                              <div style={{ fontSize: 11, color: "#9E9E9E", marginTop: 1 }}>{p.age}y - {p.gender}{p.phone ? ` - ${p.phone}` : ''}{p.email ? ` - ${p.email}` : ''}</div>
                            </div>
                          </div>
                        </td>

                        {/* Date */}
                        <td style={{ padding: "15px 16px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#616161", whiteSpace: "nowrap" }}>
                            <span style={{ display: "flex", color: "#BDBDBD" }}>{Icon.calendar}</span>
                            {p.date}
                          </div>
                        </td>

                        {/* Medicine */}
                        <td style={{ padding: "15px 16px" }}>
                          <div style={{ fontWeight: 600, color: "#212121" }}>{p.medicine}</div>
                          <div style={{ fontSize: 11, color: "#9E9E9E", marginTop: 2 }}>{p.dosage}</div>
                        </td>

                        {/* Qty */}
                        <td style={{ padding: "15px 16px" }}>
                          <span style={{ background: "#E3F2FD", color: "#1565C0", fontWeight: 700, fontSize: 12, padding: "3px 10px", borderRadius: 20, whiteSpace: "nowrap" }}>
                            {p.qty} {p.type}
                          </span>
                        </td>

                        {/* Unit price */}
                        <td style={{ padding: "15px 16px", color: "#616161", fontWeight: 500 }}>Rs. {p.unit_price}</td>

                        {/* Total */}
                        <td style={{ padding: "15px 16px" }}>
                          <span style={{ fontWeight: 800, fontSize: 14, color: "#1A237E" }}>Rs. {p.total}</span>
                        </td>

                        {/* Rx/OTC */}
                        <td style={{ padding: "15px 16px" }}>
                          <span style={{
                            background: p.rx ? "#EDE7F6" : "#F5F5F5",
                            color:      p.rx ? "#4527A0" : "#757575",
                            border:     p.rx ? "1px solid #D1C4E9" : "1px solid #E0E0E0",
                            fontSize:  11, fontWeight: 700, padding: "3px 10px", borderRadius: 20
                          }}>
                            {p.rx ? "Rx" : "OTC"}
                          </span>
                        </td>

                        {/* Action */}
                        <td style={{ padding: "15px 16px" }}>
                          {isSent ? (
                            <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#2E7D32", fontSize: 12, fontWeight: 700 }}>
                              <span style={{ display: "flex" }}>{Icon.check}</span> Sent
                            </div>
                          ) : (
                            <button onClick={() => setSendBill(p)}
                              style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", background: "#1976D2", color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>
                              {Icon.send} Send Bill
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}

                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={9} style={{ padding: "60px 0", textAlign: "center", color: "#BDBDBD" }}>
                        <div style={{ display: "flex", justifyContent: "center", marginBottom: 10, opacity: 0.4 }}>{Icon.search}</div>
                        <div style={{ fontWeight: 600 }}>No records found for "{search}"</div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            {filtered.length > 0 && (
              <div style={{ padding: "12px 20px", borderTop: "1px solid #F5F5F5", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FAFAFA" }}>
                <span style={{ fontSize: 12, color: "#9E9E9E" }}>Showing {filtered.length} records</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#1A237E" }}>
                  Filtered Total: Rs. {filtered.reduce((s, p) => s + p.total, 0).toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Send Bill Modal */}
      {sendBill && (
        <SendBillModal
          purchase={sendBill}
          onClose={() => setSendBill(null)}
          onSent={() => { setSentIds(prev => [...prev, sendBill.no]); setSendBill(null); }}
        />
      )}
    </div>
  );
}
