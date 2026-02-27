/**
 * CustomerHistory.jsx
 * Purchases grouped by visit date — 2-5 medicines per date
 */

import { useState } from "react";

// ── Data: visits grouped by date ──────────────────────────────────────────────
// Each visit = { date, rx, medicines: [{medicine, type, qty, bill}] }
const CUSTOMERS = [
  {
    id: 1, name: "Ishita Zope", age: 25, phone: "9834996231", gender: "Female",
    regularMeds: [],
    symptoms: [],
    visits: [
      {
        date: "20-02-2026", rx: false,
        medicines: [
          { medicine: "Paracetamol 500mg",  type: "Tablet",  qty: 2, bill: 20 },
          { medicine: "Cetirizine 10mg",    type: "Tablet",  qty: 1, bill: 10 },
          { medicine: "ORS Sachet",         type: "Sachet",  qty: 2, bill: 40 },
        ],
      },
      {
        date: "05-01-2026", rx: false,
        medicines: [
          { medicine: "Ibuprofen 400mg",    type: "Tablet",  qty: 1, bill: 15 },
          { medicine: "Vitamin C 500mg",    type: "Tablet",  qty: 1, bill: 25 },
        ],
      },
    ],
  },
  {
    id: 2, name: "Rahul Sharma", age: 32, phone: "9823456781", gender: "Male",
    regularMeds: [],
    symptoms: [],
    visits: [
      {
        date: "20-02-2026", rx: false,
        medicines: [
          { medicine: "Ibuprofen 400mg",    type: "Tablet",  qty: 1, bill: 15 },
          { medicine: "Pantoprazole 40mg",  type: "Tablet",  qty: 1, bill: 55 },
          { medicine: "ORS Sachet",         type: "Sachet",  qty: 3, bill: 60 },
        ],
      },
      {
        date: "10-01-2026", rx: false,
        medicines: [
          { medicine: "Paracetamol 650mg",  type: "Tablet",  qty: 2, bill: 30 },
          { medicine: "Cetirizine 10mg",    type: "Tablet",  qty: 1, bill: 10 },
        ],
      },
    ],
  },
  {
    id: 3, name: "Arjun Mehta", age: 55, phone: "9765432109", gender: "Male",
    regularMeds: ["Metformin 500mg", "Amlodipine 5mg", "Atorvastatin 10mg"],
    symptoms: ["Diabetes (Type 2)", "Hypertension", "High Cholesterol"],
    visits: [
      {
        date: "19-02-2026", rx: true,
        medicines: [
          { medicine: "Metformin 500mg",    type: "Tablet",  qty: 2, bill: 120 },
          { medicine: "Amlodipine 5mg",     type: "Tablet",  qty: 1, bill: 75  },
          { medicine: "Atorvastatin 10mg",  type: "Tablet",  qty: 1, bill: 110 },
          { medicine: "Aspirin 75mg",       type: "Tablet",  qty: 1, bill: 40  },
        ],
      },
      {
        date: "18-01-2026", rx: true,
        medicines: [
          { medicine: "Metformin 500mg",    type: "Tablet",  qty: 2, bill: 120 },
          { medicine: "Amlodipine 5mg",     type: "Tablet",  qty: 1, bill: 75  },
          { medicine: "Glibenclamide 5mg",  type: "Tablet",  qty: 1, bill: 95  },
        ],
      },
      {
        date: "05-12-2025", rx: true,
        medicines: [
          { medicine: "Metformin 500mg",    type: "Tablet",  qty: 2, bill: 120 },
          { medicine: "Atorvastatin 10mg",  type: "Tablet",  qty: 1, bill: 110 },
          { medicine: "Amlodipine 5mg",     type: "Tablet",  qty: 1, bill: 75  },
          { medicine: "Vitamin D3 60K",     type: "Capsule", qty: 1, bill: 85  },
          { medicine: "Aspirin 75mg",       type: "Tablet",  qty: 1, bill: 40  },
        ],
      },
    ],
  },
  {
    id: 4, name: "Neha Verma", age: 29, phone: "9654321098", gender: "Female",
    regularMeds: [],
    symptoms: [],
    visits: [
      {
        date: "19-02-2026", rx: true,
        medicines: [
          { medicine: "Azithromycin 500mg", type: "Tablet",  qty: 1, bill: 95  },
          { medicine: "Ibuprofen 400mg",    type: "Tablet",  qty: 2, bill: 30  },
          { medicine: "Pantoprazole 40mg",  type: "Tablet",  qty: 1, bill: 55  },
        ],
      },
      {
        date: "10-12-2025", rx: false,
        medicines: [
          { medicine: "Cetirizine 10mg",    type: "Tablet",  qty: 2, bill: 20  },
          { medicine: "Montelukast 10mg",   type: "Tablet",  qty: 1, bill: 75  },
        ],
      },
    ],
  },
  {
    id: 5, name: "Karan Singh", age: 47, phone: "9543210987", gender: "Male",
    regularMeds: ["Insulin Glargine 100IU", "Metformin 1000mg"],
    symptoms: ["Diabetes (Type 1)", "Neuropathy"],
    visits: [
      {
        date: "19-02-2026", rx: true,
        medicines: [
          { medicine: "Insulin Glargine",   type: "Injection", qty: 1, bill: 500 },
          { medicine: "Metformin 1000mg",   type: "Tablet",    qty: 2, bill: 130 },
          { medicine: "Vitamin B12",        type: "Tablet",    qty: 1, bill: 65  },
        ],
      },
      {
        date: "01-02-2026", rx: true,
        medicines: [
          { medicine: "Insulin Glargine",   type: "Injection", qty: 1, bill: 500 },
          { medicine: "Metformin 1000mg",   type: "Tablet",    qty: 2, bill: 130 },
          { medicine: "Gabapentin 300mg",   type: "Capsule",   qty: 1, bill: 110 },
          { medicine: "Vitamin B12",        type: "Tablet",    qty: 1, bill: 65  },
        ],
      },
      {
        date: "01-01-2026", rx: true,
        medicines: [
          { medicine: "Insulin Glargine",   type: "Injection", qty: 1, bill: 500 },
          { medicine: "Metformin 1000mg",   type: "Tablet",    qty: 2, bill: 130 },
        ],
      },
    ],
  },
  {
    id: 6, name: "Pooja Nair", age: 34, phone: "9432109876", gender: "Female",
    regularMeds: ["Cetirizine 10mg"],
    symptoms: ["Chronic Allergic Rhinitis"],
    visits: [
      {
        date: "18-02-2026", rx: false,
        medicines: [
          { medicine: "Cetirizine 10mg",    type: "Tablet",  qty: 3, bill: 30  },
          { medicine: "Montelukast 10mg",   type: "Tablet",  qty: 1, bill: 75  },
          { medicine: "Fluticasone Spray",  type: "Spray",   qty: 1, bill: 180 },
        ],
      },
      {
        date: "10-01-2026", rx: false,
        medicines: [
          { medicine: "Cetirizine 10mg",    type: "Tablet",  qty: 3, bill: 30  },
          { medicine: "Levocetirizine 5mg", type: "Tablet",  qty: 2, bill: 50  },
        ],
      },
      {
        date: "05-12-2025", rx: true,
        medicines: [
          { medicine: "Montelukast 10mg",   type: "Tablet",  qty: 1, bill: 75  },
          { medicine: "Cetirizine 10mg",    type: "Tablet",  qty: 2, bill: 20  },
          { medicine: "Prednisolone 5mg",   type: "Tablet",  qty: 1, bill: 35  },
        ],
      },
    ],
  },
  {
    id: 7, name: "Rohan Desai", age: 60, phone: "9321098765", gender: "Male",
    regularMeds: ["Amlodipine 5mg", "Telmisartan 40mg", "Clopidogrel 75mg"],
    symptoms: ["Hypertension", "Coronary Artery Disease", "Post-Angioplasty"],
    visits: [
      {
        date: "18-02-2026", rx: true,
        medicines: [
          { medicine: "Amlodipine 5mg",     type: "Tablet",  qty: 2, bill: 150 },
          { medicine: "Telmisartan 40mg",   type: "Tablet",  qty: 1, bill: 140 },
          { medicine: "Clopidogrel 75mg",   type: "Tablet",  qty: 1, bill: 180 },
          { medicine: "Aspirin 75mg",       type: "Tablet",  qty: 1, bill: 40  },
          { medicine: "Atorvastatin 40mg",  type: "Tablet",  qty: 1, bill: 130 },
        ],
      },
      {
        date: "15-01-2026", rx: true,
        medicines: [
          { medicine: "Amlodipine 5mg",     type: "Tablet",  qty: 2, bill: 150 },
          { medicine: "Clopidogrel 75mg",   type: "Tablet",  qty: 1, bill: 180 },
          { medicine: "Telmisartan 40mg",   type: "Tablet",  qty: 1, bill: 140 },
        ],
      },
      {
        date: "10-12-2025", rx: true,
        medicines: [
          { medicine: "Clopidogrel 75mg",   type: "Tablet",  qty: 1, bill: 180 },
          { medicine: "Amlodipine 5mg",     type: "Tablet",  qty: 2, bill: 150 },
          { medicine: "Nitroglycerin SL",   type: "Tablet",  qty: 1, bill: 90  },
          { medicine: "Furosemide 40mg",    type: "Tablet",  qty: 1, bill: 55  },
        ],
      },
    ],
  },
  {
    id: 8, name: "Sneha Kulkarni", age: 38, phone: "9210987654", gender: "Female",
    regularMeds: ["Omeprazole 20mg"],
    symptoms: ["GERD", "Acid Reflux"],
    visits: [
      {
        date: "18-02-2026", rx: false,
        medicines: [
          { medicine: "Omeprazole 20mg",    type: "Capsule", qty: 1, bill: 60  },
          { medicine: "Domperidone 10mg",   type: "Tablet",  qty: 2, bill: 40  },
          { medicine: "Sucralfate 1g",      type: "Tablet",  qty: 1, bill: 70  },
        ],
      },
      {
        date: "20-01-2026", rx: false,
        medicines: [
          { medicine: "Omeprazole 20mg",    type: "Capsule", qty: 1, bill: 60  },
          { medicine: "Antacid Syrup",      type: "Syrup",   qty: 1, bill: 45  },
        ],
      },
      {
        date: "10-12-2025", rx: false,
        medicines: [
          { medicine: "Pantoprazole 40mg",  type: "Tablet",  qty: 1, bill: 55  },
          { medicine: "Domperidone 10mg",   type: "Tablet",  qty: 1, bill: 20  },
          { medicine: "Magnesium Hydroxide",type: "Tablet",  qty: 2, bill: 30  },
        ],
      },
    ],
  },
  {
    id: 9, name: "Vikram Joshi", age: 45, phone: "9109876543", gender: "Male",
    regularMeds: ["Atorvastatin 20mg", "Losartan 50mg"],
    symptoms: ["Hypertension", "Dyslipidemia"],
    visits: [
      {
        date: "16-02-2026", rx: true,
        medicines: [
          { medicine: "Atorvastatin 20mg",  type: "Tablet",  qty: 1, bill: 110 },
          { medicine: "Losartan 50mg",      type: "Tablet",  qty: 1, bill: 130 },
          { medicine: "Aspirin 75mg",       type: "Tablet",  qty: 1, bill: 40  },
          { medicine: "Vitamin D3",         type: "Capsule", qty: 1, bill: 85  },
        ],
      },
      {
        date: "10-01-2026", rx: true,
        medicines: [
          { medicine: "Atorvastatin 20mg",  type: "Tablet",  qty: 1, bill: 110 },
          { medicine: "Losartan 50mg",      type: "Tablet",  qty: 1, bill: 130 },
        ],
      },
    ],
  },
  {
    id: 10, name: "Suresh Iyer", age: 62, phone: "9665432109", gender: "Male",
    regularMeds: ["Clopidogrel 75mg", "Aspirin 75mg", "Metoprolol 25mg"],
    symptoms: ["Heart Failure", "Atrial Fibrillation", "Hypertension"],
    visits: [
      {
        date: "14-02-2026", rx: true,
        medicines: [
          { medicine: "Clopidogrel 75mg",   type: "Tablet",  qty: 1, bill: 180 },
          { medicine: "Aspirin 75mg",       type: "Tablet",  qty: 1, bill: 40  },
          { medicine: "Metoprolol 25mg",    type: "Tablet",  qty: 2, bill: 90  },
          { medicine: "Furosemide 40mg",    type: "Tablet",  qty: 1, bill: 55  },
          { medicine: "Spironolactone 25mg",type: "Tablet",  qty: 1, bill: 75  },
        ],
      },
      {
        date: "05-01-2026", rx: true,
        medicines: [
          { medicine: "Clopidogrel 75mg",   type: "Tablet",  qty: 1, bill: 180 },
          { medicine: "Aspirin 75mg",       type: "Tablet",  qty: 1, bill: 40  },
          { medicine: "Metoprolol 25mg",    type: "Tablet",  qty: 2, bill: 90  },
        ],
      },
      {
        date: "01-12-2025", rx: true,
        medicines: [
          { medicine: "Warfarin 5mg",       type: "Tablet",  qty: 1, bill: 120 },
          { medicine: "Digoxin 0.25mg",     type: "Tablet",  qty: 1, bill: 95  },
          { medicine: "Furosemide 40mg",    type: "Tablet",  qty: 1, bill: 55  },
          { medicine: "Metoprolol 25mg",    type: "Tablet",  qty: 2, bill: 90  },
        ],
      },
    ],
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const symptomMeta = (sym) => {
  const s = sym.toLowerCase();
  if (s.includes("diabetes"))     return { color:"#F57C00", bg:"#FFF8E1", icon:"🩸" };
  if (s.includes("hypertension") || s.includes("bp")) return { color:"#D32F2F", bg:"#FFEBEE", icon:"❤️" };
  if (s.includes("heart") || s.includes("cardiac") || s.includes("coronary") || s.includes("angioplasty") || s.includes("fibrillation")) return { color:"#C62828", bg:"#FFCDD2", icon:"🫀" };
  if (s.includes("cholesterol") || s.includes("dyslipidemia")) return { color:"#7B1FA2", bg:"#F3E5F5", icon:"🧪" };
  if (s.includes("allerg"))        return { color:"#0288D1", bg:"#E1F5FE", icon:"🌿" };
  if (s.includes("gerd") || s.includes("acid") || s.includes("reflux")) return { color:"#388E3C", bg:"#E8F5E9", icon:"💊" };
  if (s.includes("neuropathy"))    return { color:"#5E35B1", bg:"#EDE7F6", icon:"🧠" };
  return { color:"#546E7A", bg:"#ECEFF1", icon:"⚕️" };
};

const visitTotal  = (v) => v.medicines.reduce((s, m) => s + m.bill, 0);
const totalSpend  = (visits) => visits.reduce((s, v) => s + visitTotal(v), 0);
const totalMedCount = (visits) => visits.reduce((s, v) => s + v.medicines.length, 0);

// ── Icons ─────────────────────────────────────────────────────────────────────
const Ic = {
  search:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  close:   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  pill:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.5 20H4a2 2 0 01-2-2V6a2 2 0 012-2h16a2 2 0 012 2v7"/><path d="M16 19h6"/><path d="M19 16v6"/></svg>,
  repeat:  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>,
  user:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  phone:   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.38a16 16 0 006.29 6.29l1.46-1.26a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15.67v1.25z"/></svg>,
  calendar:<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  alert:   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  check:   <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  rx:      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h7l7 18"/><path d="M6 12h7"/><path d="M14 12l5 6"/></svg>,
};

// ── Detail Panel ──────────────────────────────────────────────────────────────
function DetailPanel({ customer, onClose }) {
  const [tab, setTab] = useState("history");
  const spend    = totalSpend(customer.visits);
  const rxVisits = customer.visits.filter(v => v.rx).length;

  return (
    <>
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.35)", zIndex:100, backdropFilter:"blur(2px)" }} />
      <div style={{ position:"fixed", top:0, right:0, bottom:0, width:580, background:"#fff", zIndex:101, display:"flex", flexDirection:"column", boxShadow:"-8px 0 40px rgba(0,0,0,0.15)", overflow:"hidden" }}>

        {/* ── Header ── */}
        <div style={{ background:"linear-gradient(135deg,#1A237E 0%,#1976D2 100%)", padding:"24px 24px 20px", position:"relative", overflow:"hidden", flexShrink:0 }}>
          <div style={{ position:"absolute", right:-20, top:-20, width:130, height:130, background:"rgba(255,255,255,0.06)", borderRadius:"50%" }} />
          <div style={{ position:"absolute", right:70, bottom:-30, width:90, height:90, background:"rgba(255,255,255,0.04)", borderRadius:"50%" }} />

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", position:"relative", zIndex:1 }}>
            <div style={{ display:"flex", gap:14, alignItems:"center" }}>
              <div style={{ width:52, height:52, borderRadius:"50%", background:"rgba(255,255,255,0.18)", border:"2px solid rgba(255,255,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:800, color:"#fff", flexShrink:0 }}>
                {customer.name.charAt(0)}
              </div>
              <div>
                <h2 style={{ color:"#fff", fontWeight:800, fontSize:"1.2rem", margin:0 }}>{customer.name}</h2>
                <div style={{ display:"flex", gap:14, marginTop:5 }}>
                  <span style={{ color:"rgba(255,255,255,0.75)", fontSize:"0.78rem", display:"flex", alignItems:"center", gap:4 }}>
                    {Ic.user} {customer.age} yrs · {customer.gender}
                  </span>
                  <span style={{ color:"rgba(255,255,255,0.75)", fontSize:"0.78rem", display:"flex", alignItems:"center", gap:4 }}>
                    {Ic.phone} {customer.phone}
                  </span>
                </div>
              </div>
            </div>
            <button onClick={onClose} style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:8, padding:8, cursor:"pointer", color:"#fff", display:"flex" }}>
              {Ic.close}
            </button>
          </div>

          <div style={{ display:"flex", gap:10, marginTop:16, position:"relative", zIndex:1 }}>
            {[
              { label:"Total Visits",   val: customer.visits.length },
              { label:"Total Spent",    val:`Rs. ${spend}` },
              { label:"Rx Visits",      val: rxVisits },
              { label:"Medicines",      val: totalMedCount(customer.visits) },
            ].map(({ label, val }) => (
              <div key={label} style={{ background:"rgba(255,255,255,0.13)", border:"1px solid rgba(255,255,255,0.2)", borderRadius:10, padding:"8px 12px", textAlign:"center", flex:1 }}>
                <div style={{ color:"#fff", fontWeight:700, fontSize:"0.9rem" }}>{val}</div>
                <div style={{ color:"rgba(255,255,255,0.65)", fontSize:"0.64rem", marginTop:2, textTransform:"uppercase", letterSpacing:"0.4px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Tabs ── */}
        <div style={{ display:"flex", borderBottom:"1px solid #F0F0F0", background:"#fff", flexShrink:0 }}>
          {[
            { id:"history",  label:"Purchase History" },
            { id:"regular",  label:"Regular Medicines" },
            { id:"symptoms", label:"Critical Conditions" },
          ].map(t => (
            <button key={t.id} onClick={()=>setTab(t.id)}
              style={{ flex:1, padding:"12px 8px", border:"none", background:"transparent", cursor:"pointer", fontFamily:"inherit", fontSize:"0.82rem", fontWeight: tab===t.id?700:500, color: tab===t.id?"#1976D2":"#9E9E9E", borderBottom: tab===t.id?"2px solid #1976D2":"2px solid transparent", transition:"all 0.15s" }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Content ── */}
        <div style={{ flex:1, overflowY:"auto", padding:"20px 24px" }}>

          {/* ── Purchase History tab ────────────────────────────────────── */}
          {tab === "history" && (
            <div>
              <div style={{ fontSize:"0.75rem", color:"#9E9E9E", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:16 }}>
                {customer.visits.length} Visit{customer.visits.length !== 1 ? "s" : ""} · {totalMedCount(customer.visits)} Medicines Total
              </div>

              {customer.visits.length === 0 ? (
                <div style={{ textAlign:"center", color:"#9E9E9E", padding:"40px 0" }}>No purchase records found.</div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                  {customer.visits.map((visit, vi) => (
                    <div key={vi} style={{ border:"1px solid #E8ECF5", borderRadius:14, overflow:"hidden" }}>

                      {/* Visit header */}
                      <div style={{ background:"#F0F4FF", padding:"12px 16px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <span style={{ color:"#1976D2", display:"flex" }}>{Ic.calendar}</span>
                          <span style={{ fontWeight:700, fontSize:"0.88rem", color:"#1A237E" }}>{visit.date}</span>
                          <span style={{ fontSize:"0.72rem", color:"#9E9E9E" }}>· {visit.medicines.length} medicine{visit.medicines.length !== 1 ? "s" : ""}</span>
                        </div>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <span style={{ fontWeight:800, fontSize:"0.9rem", color:"#1A237E" }}>
                            Rs. {visitTotal(visit)}
                          </span>
                          {visit.rx ? (
                            <span style={{ display:"inline-flex", alignItems:"center", gap:4, background:"#E8F5E9", color:"#2E7D32", fontSize:"0.67rem", fontWeight:700, padding:"3px 8px", borderRadius:20 }}>
                              {Ic.check} Rx Uploaded
                            </span>
                          ) : (
                            <span style={{ background:"#F5F5F5", color:"#9E9E9E", fontSize:"0.67rem", fontWeight:600, padding:"3px 8px", borderRadius:20 }}>
                              OTC
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Medicines list */}
                      <div style={{ background:"#fff" }}>
                        {visit.medicines.map((med, mi) => (
                          <div key={mi} style={{ display:"flex", alignItems:"center", padding:"11px 16px", borderTop: mi===0?"none":"1px solid #F5F7FF" }}>
                            {/* Index dot */}
                            <div style={{ width:22, height:22, borderRadius:"50%", background:"#E3F2FD", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.65rem", fontWeight:800, color:"#1976D2", flexShrink:0, marginRight:12 }}>
                              {mi + 1}
                            </div>

                            {/* Medicine name + type */}
                            <div style={{ flex:1 }}>
                              <span style={{ fontWeight:600, fontSize:"0.88rem", color:"#111827" }}>{med.medicine}</span>
                              <span style={{ marginLeft:8, background:"#E3F2FD", color:"#1976D2", fontSize:"0.67rem", fontWeight:600, padding:"2px 7px", borderRadius:20 }}>{med.type}</span>
                            </div>

                            {/* Qty */}
                            <span style={{ fontSize:"0.78rem", color:"#9E9E9E", marginRight:16 }}>Qty: {med.qty}</span>

                            {/* Bill */}
                            <span style={{ fontWeight:700, fontSize:"0.88rem", color:"#1A237E", minWidth:60, textAlign:"right" }}>Rs. {med.bill}</span>
                          </div>
                        ))}

                        {/* Visit subtotal footer */}
                        <div style={{ display:"flex", justifyContent:"flex-end", alignItems:"center", padding:"10px 16px", background:"#FAFBFF", borderTop:"1px solid #EEF1FA" }}>
                          <span style={{ fontSize:"0.75rem", color:"#9E9E9E", marginRight:12 }}>Visit Total</span>
                          <span style={{ fontWeight:800, fontSize:"1rem", color:"#1A237E" }}>Rs. {visitTotal(visit)}</span>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Regular Medicines tab ───────────────────────────────────── */}
          {tab === "regular" && (
            <div>
              <div style={{ fontSize:"0.75rem", color:"#9E9E9E", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:16 }}>
                Daily / Regular Medications
              </div>
              {customer.regularMeds.length === 0 ? (
                <div style={{ textAlign:"center", padding:"40px 20px" }}>
                  <div style={{ fontSize:"2rem", marginBottom:10 }}>💊</div>
                  <div style={{ color:"#9E9E9E", fontSize:"0.88rem" }}>No regular medications on record.</div>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {customer.regularMeds.map((med, i) => (
                    <div key={i} style={{ display:"flex", alignItems:"center", gap:14, background:"#F8F9FC", borderRadius:12, padding:"14px 16px", border:"1px solid #F0F0F0" }}>
                      <div style={{ width:38, height:38, borderRadius:10, background:"#E3F2FD", display:"flex", alignItems:"center", justifyContent:"center", color:"#1976D2", flexShrink:0 }}>{Ic.pill}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontWeight:700, fontSize:"0.9rem", color:"#1A237E" }}>{med}</div>
                        <div style={{ fontSize:"0.73rem", color:"#9E9E9E", marginTop:2 }}>Daily prescription</div>
                      </div>
                      <span style={{ display:"inline-flex", alignItems:"center", gap:4, background:"#E8F5E9", color:"#2E7D32", fontSize:"0.7rem", fontWeight:700, padding:"4px 10px", borderRadius:20 }}>
                        {Ic.repeat} Recurring
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {customer.regularMeds.length > 0 && (
                <div style={{ marginTop:18, background:"#E3F2FD", borderRadius:12, padding:"14px 16px", display:"flex", gap:12, alignItems:"flex-start" }}>
                  <div style={{ color:"#1976D2", marginTop:1 }}>{Ic.alert}</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:"0.85rem", color:"#1A237E" }}>Refill Reminder Active</div>
                    <div style={{ fontSize:"0.78rem", color:"#1565C0", marginTop:3 }}>
                      {customer.regularMeds.length} regular medication{customer.regularMeds.length > 1 ? "s" : ""} on record. Consider sending a monthly refill reminder.
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Critical Conditions tab ─────────────────────────────────── */}
          {tab === "symptoms" && (
            <div>
              <div style={{ fontSize:"0.75rem", color:"#9E9E9E", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:16 }}>
                Critical Conditions & Symptoms
              </div>
              {customer.symptoms.length === 0 ? (
                <div style={{ textAlign:"center", padding:"40px 20px" }}>
                  <div style={{ fontSize:"2rem", marginBottom:10 }}>✅</div>
                  <div style={{ color:"#9E9E9E", fontSize:"0.88rem" }}>No critical conditions on record.</div>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {customer.symptoms.map((sym, i) => {
                    const meta = symptomMeta(sym);
                    return (
                      <div key={i} style={{ display:"flex", alignItems:"center", gap:14, background:meta.bg, borderRadius:12, padding:"16px 18px", border:`1px solid ${meta.color}22` }}>
                        <div style={{ fontSize:"1.4rem", flexShrink:0 }}>{meta.icon}</div>
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:700, fontSize:"0.92rem", color:meta.color }}>{sym}</div>
                          <div style={{ fontSize:"0.73rem", color:meta.color, opacity:0.75, marginTop:2 }}>Ongoing condition — monitor regularly</div>
                        </div>
                        <span style={{ background:meta.color, color:"#fff", fontSize:"0.68rem", fontWeight:700, padding:"3px 10px", borderRadius:20, flexShrink:0 }}>Critical</span>
                      </div>
                    );
                  })}
                </div>
              )}
              {customer.symptoms.length > 0 && (
                <div style={{ marginTop:18, background:"#FFF8E1", border:"1px solid #FFE082", borderRadius:12, padding:"14px 16px", display:"flex", gap:12, alignItems:"flex-start" }}>
                  <div style={{ color:"#F57C00", marginTop:1 }}>{Ic.alert}</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:"0.85rem", color:"#E65100" }}>Medical Attention Required</div>
                    <div style={{ fontSize:"0.78rem", color:"#E65100", marginTop:3, opacity:0.85 }}>
                      Ensure prescriptions are verified before dispensing medicines for critical conditions.
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function CustomerHistory() {
  const [search, setSearch]       = useState("");
  const [genderFilter, setGender] = useState("All");
  const [selected, setSelected]   = useState(null);
  const [hovRow, setHovRow]       = useState(null);

  const filtered = CUSTOMERS
    .filter(c => genderFilter === "All" || c.gender === genderFilter)
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search));

  const hasCondition = (c) => c.symptoms.length > 0;

  return (
    <div style={{ fontFamily:"'DM Sans','Segoe UI',sans-serif", background:"#F4F6FA", minHeight:"100vh", padding:24, color:"#111827" }}>

      {selected && <DetailPanel customer={selected} onClose={() => setSelected(null)} />}

      {/* Header */}
      <div style={{ marginBottom:22 }}>
        <h1 style={{ fontSize:"1.5rem", fontWeight:800, color:"#1A237E", margin:0 }}>Customer History</h1>
        <p style={{ color:"#9E9E9E", fontSize:"0.85rem", margin:"4px 0 0" }}>View patient purchase records, prescriptions, and medical conditions</p>
      </div>

      {/* Summary cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:22 }}>
        {[
          { label:"Total Patients",      val: CUSTOMERS.length,                                              color:"#1976D2", bg:"#E3F2FD" },
          { label:"With Critical Cases", val: CUSTOMERS.filter(hasCondition).length,                        color:"#D32F2F", bg:"#FFEBEE" },
          { label:"Regular Medication",  val: CUSTOMERS.filter(c=>c.regularMeds.length>0).length,           color:"#388E3C", bg:"#E8F5E9" },
          { label:"Total Visits",        val: CUSTOMERS.reduce((s,c)=>s+c.visits.length,0),                 color:"#F57C00", bg:"#FFF8E1" },
        ].map(({ label, val, color, bg }) => (
          <div key={label} style={{ background:"#fff", borderRadius:14, padding:"18px 20px", border:"1px solid #F0F0F0", boxShadow:"0 1px 4px rgba(0,0,0,0.04)", display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:bg, display:"flex", alignItems:"center", justifyContent:"center", color, flexShrink:0, fontWeight:800, fontSize:"1.1rem" }}>{val}</div>
            <div style={{ fontSize:"0.78rem", color:"#9E9E9E", fontWeight:500, lineHeight:1.4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ background:"#fff", borderRadius:14, border:"1px solid #F0F0F0", padding:"12px 18px", marginBottom:16, display:"flex", alignItems:"center", gap:12, boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
        <div style={{ position:"relative", flex:1, maxWidth:340 }}>
          <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", color:"#9E9E9E", display:"flex" }}>{Ic.search}</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or phone..."
            style={{ width:"100%", padding:"8px 12px 8px 32px", border:"1px solid #E0E0E0", borderRadius:8, fontSize:"0.85rem", outline:"none", fontFamily:"inherit", boxSizing:"border-box" }} />
        </div>
        <div style={{ display:"flex", gap:6 }}>
          {["All","Male","Female"].map(g => (
            <button key={g} onClick={()=>setGender(g)}
              style={{ padding:"6px 14px", borderRadius:8, fontSize:"0.78rem", fontWeight:500, cursor:"pointer", border:"1px solid", background:genderFilter===g?"#1976D2":"#fff", color:genderFilter===g?"#fff":"#6b7280", borderColor:genderFilter===g?"#1976D2":"#E0E0E0", fontFamily:"inherit", transition:"all 0.15s" }}>
              {g}
            </button>
          ))}
        </div>
        <div style={{ marginLeft:"auto", fontSize:"0.78rem", color:"#9E9E9E" }}>
          Showing <strong style={{ color:"#1A237E" }}>{filtered.length}</strong> patients
        </div>
      </div>

      {/* Table */}
      <div style={{ background:"#fff", borderRadius:16, border:"1px solid #F0F0F0", overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#F8F9FC", borderBottom:"1px solid #F0F0F0" }}>
              {["#","Patient Name","Age","Phone","Gender","Visits","Total Spent","Conditions","Actions"].map(h => (
                <th key={h} style={{ padding:"12px 16px", textAlign:["Actions","Visits","Total Spent"].includes(h)?"center":"left", fontSize:"0.72rem", fontWeight:700, color:"#9E9E9E", textTransform:"uppercase", letterSpacing:"0.5px" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, idx) => (
              <tr key={c.id} onMouseEnter={()=>setHovRow(c.id)} onMouseLeave={()=>setHovRow(null)}
                style={{ background:hovRow===c.id?"#F8FAFF":"#fff", borderBottom:"1px solid #F9F9F9", transition:"background 0.12s" }}>

                <td style={{ padding:"14px 16px", fontSize:"0.82rem", color:"#9E9E9E", fontWeight:500 }}>{idx+1}</td>

                <td style={{ padding:"14px 16px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:34, height:34, borderRadius:"50%", background:"#E3F2FD", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:"0.85rem", color:"#1976D2", flexShrink:0 }}>
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:"0.88rem", color:"#111827" }}>{c.name}</div>
                      {c.regularMeds.length > 0 && <div style={{ fontSize:"0.68rem", color:"#388E3C", fontWeight:600, marginTop:1 }}>Regular patient</div>}
                    </div>
                  </div>
                </td>

                <td style={{ padding:"14px 16px", fontSize:"0.88rem", color:"#374151" }}>{c.age} yrs</td>
                <td style={{ padding:"14px 16px", fontSize:"0.85rem", color:"#374151", fontFamily:"monospace" }}>{c.phone}</td>

                <td style={{ padding:"14px 16px" }}>
                  <span style={{ background:c.gender==="Female"?"#FCE4EC":"#E3F2FD", color:c.gender==="Female"?"#C2185B":"#1565C0", fontSize:"0.72rem", fontWeight:700, padding:"3px 10px", borderRadius:20 }}>
                    {c.gender}
                  </span>
                </td>

                <td style={{ padding:"14px 16px", textAlign:"center", fontWeight:700, fontSize:"0.92rem", color:"#1A237E" }}>{c.visits.length}</td>
                <td style={{ padding:"14px 16px", textAlign:"center", fontWeight:700, fontSize:"0.88rem", color:"#1A237E" }}>Rs. {totalSpend(c.visits)}</td>

                <td style={{ padding:"14px 16px" }}>
                  {c.symptoms.length === 0 ? (
                    <span style={{ fontSize:"0.75rem", color:"#9E9E9E" }}>—</span>
                  ) : (
                    <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                      {c.symptoms.slice(0,2).map((sym,i) => {
                        const meta = symptomMeta(sym);
                        return <span key={i} style={{ background:meta.bg, color:meta.color, fontSize:"0.65rem", fontWeight:700, padding:"2px 7px", borderRadius:20 }}>{sym.split(" ")[0]}</span>;
                      })}
                      {c.symptoms.length > 2 && <span style={{ background:"#F5F5F5", color:"#9E9E9E", fontSize:"0.65rem", fontWeight:600, padding:"2px 7px", borderRadius:20 }}>+{c.symptoms.length-2}</span>}
                    </div>
                  )}
                </td>

                <td style={{ padding:"14px 16px", textAlign:"center" }}>
                  <button onClick={()=>setSelected(c)}
                    style={{ background:"#1976D2", color:"#fff", border:"none", borderRadius:8, padding:"7px 16px", fontSize:"0.78rem", fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}
                    onMouseEnter={e=>e.target.style.background="#1565C0"}
                    onMouseLeave={e=>e.target.style.background="#1976D2"}>
                    View Details
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={9} style={{ padding:"48px 16px", textAlign:"center", color:"#9E9E9E" }}>No patients match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}