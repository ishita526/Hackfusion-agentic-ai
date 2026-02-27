/**
 * MedFlow Inventory Management
 * Data is stored in Firebase Realtime Database
 */

import { useState, useEffect } from "react";
import { database } from "../firebase";
import { ref, push, onValue } from "firebase/database";

const Icon = {
  menu:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  search:   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  box:      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  warn:     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  clock:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  refresh:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>,
  download: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  plus:     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  edit:     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  trash:    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
  close:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  dashboard:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  inventory:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>,
  billing:  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
  analytics:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  alert:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  users:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  logout:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  moon:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  bell:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
};

const CATEGORY_COLORS = {
  "Pain Relief": { bg: "#FFF3E0", text: "#E65100" },
  "Antibiotics": { bg: "#E8F5E9", text: "#2E7D32" },
  "Gastric":     { bg: "#E3F2FD", text: "#1565C0" },
  "Diabetes":    { bg: "#F3E5F5", text: "#6A1B9A" },
  "Cholesterol": { bg: "#FCE4EC", text: "#880E4F" },
  "Allergy":     { bg: "#E0F7FA", text: "#006064" },
  "Cardiac":     { bg: "#FFF8E1", text: "#F57F17" },
};

// ── Badges ────────────────────────────────────────────────────────────────────
function StockBadge({ stock, maxStock }) {
  const pct = maxStock > 0 ? stock / maxStock : 0;
  const [bg, color] = stock === 0 ? ["#FFCDD2","#B71C1C"] : pct < 0.35 ? ["#FFEBEE","#D32F2F"] : ["#E8F5E9","#388E3C"];
  return <span style={{ background: bg, color, fontWeight: 700, fontSize: 12, padding: "3px 10px", borderRadius: 20 }}>{stock} / {maxStock}</span>;
}

function ExpiryBadge({ expiry }) {
  const diff = (new Date(expiry) - new Date()) / 86400000;
  const [bg, color] = diff < 0 ? ["#FFEBEE","#C62828"] : diff < 90 ? ["#FFF3E0","#E65100"] : ["#F5F5F5","#616161"];
  return <span style={{ background: bg, color, fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 6 }}>{expiry}</span>;
}

function RxBadge({ rx }) {
  return (
    <span style={{ background: rx === "Rx" ? "#EDE7F6" : "#F5F5F5", color: rx === "Rx" ? "#4527A0" : "#757575", border: rx === "Rx" ? "1px solid #D1C4E9" : "1px solid #E0E0E0", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>
      {rx}
    </span>
  );
}

// ── Add Medicine Modal ───────────────────────────────────────────────────────
function AddMedicineModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    displayName: "",
    salt: "",
    category: "Pain Relief",
    baseStock: 50,
    maxStock: 50,
    expiry: "",
    batch: "",
    price: "",
    rx: "OTC"
  });
  const [saving, setSaving] = useState(false);

  const categories = ["Pain Relief", "Antibiotics", "Gastric", "Diabetes", "Cholesterol", "Allergy", "Cardiac"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSave({
      ...formData,
      id: Date.now(),
      baseStock: parseInt(formData.baseStock) || 0,
      maxStock: parseInt(formData.maxStock) || 0,
      price: parseFloat(formData.price) || 0,
      sold: 0,
      stock: parseInt(formData.baseStock) || 0
    });
    setSaving(false);
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
      <div style={{ position: "relative", background: "#fff", borderRadius: 16, width: 500, maxHeight: "90vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "24px 24px 16px", borderBottom: "1px solid #F0F0F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontWeight: 800, fontSize: 18, color: "#1A237E" }}>Add New Medicine</div>
          <button onClick={onClose} style={{ border: "none", background: "#F5F5F5", borderRadius: 6, width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#9E9E9E" }}>
            {Icon.close}
          </button>
        </div>
        <form onSubmit={handleSubmit} style={{ padding: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ gridColumn: "span 2" }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Medicine Name *</label>
              <input name="displayName" value={formData.displayName} onChange={handleChange} required placeholder="e.g., Paracetamol 500mg" style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Salt Name *</label>
              <input name="salt" value={formData.salt} onChange={handleChange} required placeholder="e.g., Paracetamol" style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Stock Quantity *</label>
              <input type="number" name="baseStock" value={formData.baseStock} onChange={handleChange} required min="0" style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Max Stock</label>
              <input type="number" name="maxStock" value={formData.maxStock} onChange={handleChange} required min="0" style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Expiry Date *</label>
              <input type="date" name="expiry" value={formData.expiry} onChange={handleChange} required style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Batch Number</label>
              <input name="batch" value={formData.batch} onChange={handleChange} placeholder="e.g., BAT001" style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Price (Rs.) *</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" step="0.01" placeholder="0.00" style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#616161", marginBottom: 6 }}>Prescription Required</label>
              <select name="rx" value={formData.rx} onChange={handleChange} style={{ width: "100%", padding: "10px 12px", border: "1px solid #E0E0E0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }}>
                <option value="OTC">OTC (Over The Counter)</option>
                <option value="Rx">Rx (Prescription Required)</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: "12px 20px", border: "1px solid #E0E0E0", borderRadius: 8, background: "#fff", fontWeight: 600, fontSize: 14, cursor: "pointer", color: "#616161" }}>Cancel</button>
            <button type="submit" disabled={saving} style={{ flex: 1, padding: "12px 20px", border: "none", borderRadius: 8, background: "#1976D2", fontWeight: 700, fontSize: 14, cursor: "pointer", color: "#fff", opacity: saving ? 0.7 : 1 }}>
              {saving ? "Saving..." : "Add Medicine"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function MedFlowInventory({ onLogout, onNavigate }) {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [showAddMedicine, setShowAddMedicine] = useState(false);
  const [activeNav, setActiveNav] = useState("Inventory");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Load medicines from Firebase on mount
  useEffect(() => {
    const medicinesRef = ref(database, 'medicines');
    const unsubscribe = onValue(medicinesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const fbMeds = Object.entries(data).map(([key, value]) => ({
          ...value,
          firebaseKey: key
        }));
        setMedicines(fbMeds);
      } else {
        setMedicines([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Add medicine to Firebase
  const handleAddMedicine = async (medicine) => {
    const medicinesRef = ref(database, 'medicines');
    await push(medicinesRef, medicine);
  };

  // Handle navigation from sidebar
  const handleNavClick = (label) => {
    setActiveNav(label);
    if (onNavigate) {
      onNavigate(label);
    }
  };

  // Filter medicines based on search
  const filtered = medicines.filter(m => [m.displayName, m.salt, m.category].some(v => v?.toLowerCase().includes(search.toLowerCase())));
  
  // Calculate stats
  const lowStock = medicines.filter(m => m.maxStock > 0 && m.stock / m.maxStock < 0.35).length;
  const expiringSoon = medicines.filter(m => { 
    if (!m.expiry) return false;
    const d = (new Date(m.expiry) - new Date()) / 86400000;
    return d >= 0 && d < 90;
  }).length;

  const navItems = [
    { icon: Icon.dashboard, label: "Dashboard" },
    { icon: Icon.inventory, label: "Inventory" },
    { icon: Icon.billing, label: "Billing" },
    { icon: Icon.analytics, label: "Analytics" },
    { icon: Icon.alert, label: "AI Alerts", badge: lowStock },
    { icon: Icon.users, label: "Customers" },
  ];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans','Segoe UI',sans-serif", background: "#F4F6FA", overflow: "hidden" }}>
      {/* Sidebar */}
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
                color: activeNav === label ? "#1976D2" : "#616161",
                fontWeight: activeNav === label ? 700 : 500, fontSize: 14 }}>
              <span style={{ display: "flex", color: "inherit" }}>{icon}</span>
              <span style={{ flex: 1, whiteSpace: "nowrap" }}>{label}</span>
              {badge > 0 && <span style={{ background: "#EF5350", color: "#fff", fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10 }}>{badge}</span>}
            </div>
          ))}
        </nav>

        <div style={{ padding: "12px 10px", borderTop: "1px solid #F0F0F0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#E3F2FD", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: "#1976D2" }}>AP</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#212121" }}>Admin User</div>
              <div style={{ fontSize: 11, color: "#9E9E9E" }}>admin@medflow.com</div>
            </div>
          </div>
          <div onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", cursor: "pointer", color: "#9E9E9E", fontSize: 13, borderRadius: 8 }}>
            <span style={{ display: "flex" }}>{Icon.logout}</span> Sign out
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Topbar */}
        <div style={{ background: "#fff", borderBottom: "1px solid #EEE", padding: "12px 24px", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setSidebarOpen(s => !s)} style={{ border: "none", background: "none", cursor: "pointer", color: "#9E9E9E", display: "flex", padding: 4 }}>{Icon.menu}</button>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#F5F5F5", borderRadius: 24, padding: "8px 16px", maxWidth: 400 }}>
            <span style={{ color: "#9E9E9E", display: "flex" }}>{Icon.search}</span>
            <input placeholder="Search medicines, orders, customers…" style={{ border: "none", background: "none", outline: "none", fontSize: 13, color: "#424242", flex: 1, fontFamily: "inherit" }} />
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#E8F5E9", border: "1px solid #66BB6A33", borderRadius: 20, padding: "5px 12px" }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#66BB6A" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#2E7D32" }}>Firebase Connected</span>
          </div>
          <button style={{ display: "flex", alignItems: "center", gap: 6, background: "#1976D2", color: "#fff", border: "none", borderRadius: 8, padding: "9px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
            {Icon.plus} New Sale
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1A237E", margin: 0 }}>Inventory Management</h1>
              <p style={{ color: "#9E9E9E", fontSize: 13, marginTop: 4 }}>
                Data loaded from Firebase Realtime Database
              </p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", border: "1.5px solid #E0E0E0", borderRadius: 8, background: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#424242" }}>
                {Icon.download} Export
              </button>
              <button onClick={() => setShowAddMedicine(true)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", background: "#1976D2", border: "none", borderRadius: 8, color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                {Icon.plus} Add Medicine
              </button>
            </div>
          </div>

          {/* Stat cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
            {[
              { icon: Icon.box, label: "Total Items", value: medicines.length, bg: "#E3F2FD", color: "#1976D2" },
              { icon: Icon.warn, label: "Low Stock", value: lowStock, bg: "#FFF8E1", color: "#F57C00" },
              { icon: Icon.clock, label: "Expiring Soon", value: expiringSoon, bg: "#FFEBEE", color: "#D32F2F" },
            ].map(({ icon, label, value, bg, color }) => (
              <div key={label} style={{ background: "#fff", borderRadius: 12, padding: "20px 24px", border: "1px solid #F0F0F0", display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", color }}>{icon}</div>
                <div>
                  <div style={{ fontSize: 12, color: "#9E9E9E", fontWeight: 600, marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: "#1A237E", lineHeight: 1 }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Table */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #F0F0F0", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid #F0F0F0" }}>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#F9F9F9", border: "1px solid #EEE", borderRadius: 8, padding: "8px 14px" }}>
                <span style={{ color: "#BDBDBD", display: "flex" }}>{Icon.search}</span>
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search by medicine name, salt, or category…"
                  style={{ border: "none", background: "none", outline: "none", fontSize: 13, flex: 1, fontFamily: "inherit", color: "#424242" }} />
                {search && <span style={{ cursor: "pointer", color: "#BDBDBD", display: "flex" }} onClick={() => setSearch("")}>{Icon.close}</span>}
              </div>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: "#FAFAFA" }}>
                    {["Medicine","Category","Stock","Expiry","Batch","Price","Rx","Actions"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 700, color: "#757575", fontSize: 12, letterSpacing: 0.3, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(m => (
                    <tr key={m.id || m.firebaseKey}
                      style={{ borderTop: "1px solid #F5F5F5" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#FAFAFA"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ fontWeight: 700, color: "#212121" }}>{m.displayName}</div>
                        <div style={{ fontSize: 11, color: "#9E9E9E", marginTop: 2 }}>{m.salt}</div>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ background: CATEGORY_COLORS[m.category]?.bg || "#F5F5F5", color: CATEGORY_COLORS[m.category]?.text || "#616161", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{m.category}</span>
                      </td>
                      <td style={{ padding: "14px 16px" }}><StockBadge stock={m.stock || 0} maxStock={m.maxStock || 0} /></td>
                      <td style={{ padding: "14px 16px" }}><ExpiryBadge expiry={m.expiry || "N/A"} /></td>
                      <td style={{ padding: "14px 16px", color: "#616161", fontWeight: 500 }}>{m.batch || "N/A"}</td>
                      <td style={{ padding: "14px 16px", fontWeight: 700, color: "#212121" }}>Rs. {(m.price || 0).toFixed(2)}</td>
                      <td style={{ padding: "14px 16px" }}><RxBadge rx={m.rx || "OTC"} /></td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button style={{ border: "1px solid #E0E0E0", background: "#fff", borderRadius: 6, width: 30, height: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#616161" }}>{Icon.edit}</button>
                          <button style={{ border: "1px solid #FFCDD2", background: "#FFEBEE", borderRadius: 6, width: 30, height: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#C62828" }}>{Icon.trash}</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={8} style={{ padding: 48, textAlign: "center", color: "#BDBDBD", fontWeight: 600 }}>No medicines found. Click "Add Medicine" to add your first medicine.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {showAddMedicine && <AddMedicineModal onClose={() => setShowAddMedicine(false)} onSave={handleAddMedicine} />}
    </div>
  );
}
