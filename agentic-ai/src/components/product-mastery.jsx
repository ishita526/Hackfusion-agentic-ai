/**
 * ProductMaster.jsx
 * Medicine product master — list, add, edit, search, filter
 * Matches MedFlow dashboard color system (#1A237E / #1976D2)
 */

import { useState } from "react";

// ── Seed data ─────────────────────────────────────────────────────────────────
const SEED = [
  {
    id: 1,
    productName: "Crocin Advance",
    genericName: "Paracetamol 500mg",
    category: "Tablet",
    therapeuticClass: "Analgesic",
    scheduleType: "OTC",
    manufacturer: "GlaxoSmithKline",
    marketingCompany: "GSK Consumer Healthcare",
    supplierName: "MedCore Pharma",
    supplierContact: "9800001111",
    mrp: 30,
    purchasePrice: 18,
    sellingPrice: 26,
  },
  {
    id: 2,
    productName: "Brufen 400",
    genericName: "Ibuprofen 400mg",
    category: "Tablet",
    therapeuticClass: "Analgesic",
    scheduleType: "OTC",
    manufacturer: "Abbott India",
    marketingCompany: "Abbott Healthcare",
    supplierName: "LifeCare Labs",
    supplierContact: "9800002222",
    mrp: 25,
    purchasePrice: 12,
    sellingPrice: 20,
  },
  {
    id: 3,
    productName: "Amoxil 250",
    genericName: "Amoxicillin 250mg",
    category: "Capsule",
    therapeuticClass: "Antibiotic",
    scheduleType: "H",
    manufacturer: "GSK Pharma",
    marketingCompany: "GSK India",
    supplierName: "PharmaBridge",
    supplierContact: "9800003333",
    mrp: 110,
    purchasePrice: 70,
    sellingPrice: 95,
  },
  {
    id: 4,
    productName: "Glycomet 500",
    genericName: "Metformin 500mg",
    category: "Tablet",
    therapeuticClass: "Antidiabetic",
    scheduleType: "H",
    manufacturer: "USV Pvt. Ltd.",
    marketingCompany: "USV Limited",
    supplierName: "DiaCare Pharma",
    supplierContact: "9800004444",
    mrp: 75,
    purchasePrice: 42,
    sellingPrice: 62,
  },
  {
    id: 5,
    productName: "Norvasc 5",
    genericName: "Amlodipine 5mg",
    category: "Tablet",
    therapeuticClass: "Antihypertensive",
    scheduleType: "H",
    manufacturer: "Pfizer India",
    marketingCompany: "Pfizer Limited",
    supplierName: "MedCore Pharma",
    supplierContact: "9800001111",
    mrp: 95,
    purchasePrice: 55,
    sellingPrice: 80,
  },
  {
    id: 6,
    productName: "Zithromax 500",
    genericName: "Azithromycin 500mg",
    category: "Tablet",
    therapeuticClass: "Antibiotic",
    scheduleType: "H",
    manufacturer: "Pfizer India",
    marketingCompany: "Pfizer Limited",
    supplierName: "LifeCare Labs",
    supplierContact: "9800002222",
    mrp: 120,
    purchasePrice: 75,
    sellingPrice: 105,
  },
  {
    id: 7,
    productName: "Zyrtec 10",
    genericName: "Cetirizine 10mg",
    category: "Tablet",
    therapeuticClass: "Antihistamine",
    scheduleType: "OTC",
    manufacturer: "UCB India",
    marketingCompany: "UCB Pharma",
    supplierName: "AllergyShield",
    supplierContact: "9800005555",
    mrp: 20,
    purchasePrice: 10,
    sellingPrice: 16,
  },
  {
    id: 8,
    productName: "Lantus Solostar",
    genericName: "Insulin Glargine 100IU/ml",
    category: "Injection",
    therapeuticClass: "Antidiabetic",
    scheduleType: "H1",
    manufacturer: "Sanofi India",
    marketingCompany: "Sanofi Aventis",
    supplierName: "DiaCare Pharma",
    supplierContact: "9800004444",
    mrp: 650,
    purchasePrice: 480,
    sellingPrice: 590,
  },
  {
    id: 9,
    productName: "Omez 20",
    genericName: "Omeprazole 20mg",
    category: "Capsule",
    therapeuticClass: "Antacid / PPI",
    scheduleType: "OTC",
    manufacturer: "Dr. Reddy's",
    marketingCompany: "Dr. Reddy's Laboratories",
    supplierName: "GutCare Supplies",
    supplierContact: "9800006666",
    mrp: 70,
    purchasePrice: 38,
    sellingPrice: 58,
  },
  {
    id: 10,
    productName: "Clopivas 75",
    genericName: "Clopidogrel 75mg",
    category: "Tablet",
    therapeuticClass: "Antiplatelet",
    scheduleType: "H",
    manufacturer: "Sun Pharma",
    marketingCompany: "Sun Pharmaceutical",
    supplierName: "CardioMed Pvt.",
    supplierContact: "9800007777",
    mrp: 210,
    purchasePrice: 140,
    sellingPrice: 185,
  },
];

const CATEGORIES   = ["Tablet", "Capsule", "Syrup", "Injection", "Ointment", "Spray", "Drops", "Sachet"];
const THERAPEUTICS = ["Analgesic", "Antibiotic", "Antacid / PPI", "Antihistamine", "Antihypertensive", "Antidiabetic", "Antiplatelet", "Antifungal", "Antiviral", "Antidepressant", "Anticoagulant", "Bronchodilator", "Corticosteroid", "Diuretic", "Immunosuppressant", "Laxative", "Muscle Relaxant", "Vitamin / Supplement", "Other"];
const SCHEDULES    = ["OTC", "H", "H1", "X"];

const EMPTY_FORM = {
  productName: "", genericName: "", category: "Tablet", therapeuticClass: "",
  scheduleType: "OTC", manufacturer: "", marketingCompany: "",
  supplierName: "", supplierContact: "", mrp: "", purchasePrice: "", sellingPrice: "",
};

// ── Helpers ───────────────────────────────────────────────────────────────────
const scheduleColor = (s) => {
  if (s === "X")   return { bg:"#FFCDD2", color:"#C62828" };
  if (s === "H1")  return { bg:"#F3E5F5", color:"#7B1FA2" };
  if (s === "H")   return { bg:"#E3F2FD", color:"#1565C0" };
  return               { bg:"#E8F5E9", color:"#2E7D32" };
};

const margin = (mrp, purchase) => {
  if (!mrp || !purchase) return null;
  return (((mrp - purchase) / mrp) * 100).toFixed(1);
};

// ── Icons ─────────────────────────────────────────────────────────────────────
const Ic = {
  plus:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  search:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  edit:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  trash:   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
  close:   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  pill:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.5 20H4a2 2 0 01-2-2V6a2 2 0 012-2h16a2 2 0 012 2v7"/><path d="M16 19h6"/><path d="M19 16v6"/></svg>,
  filter:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  check:   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  rupee:   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="18" y2="3"/><line x1="6" y1="8" x2="18" y2="8"/><line x1="6" y1="13" x2="12" y2="21"/><path d="M6 8a6 6 0 000 0h6a3 3 0 000-6"/></svg>,
};

// ── Form Modal ────────────────────────────────────────────────────────────────
function MedicineModal({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.productName.trim())     e.productName = "Required";
    if (!form.genericName.trim())     e.genericName = "Required";
    if (!form.therapeuticClass.trim())e.therapeuticClass = "Required";
    if (!form.manufacturer.trim())    e.manufacturer = "Required";
    if (!form.supplierName.trim())    e.supplierName = "Required";
    if (!form.mrp || isNaN(form.mrp)) e.mrp = "Required";
    if (!form.purchasePrice || isNaN(form.purchasePrice)) e.purchasePrice = "Required";
    if (!form.sellingPrice || isNaN(form.sellingPrice))   e.sellingPrice = "Required";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSave({ ...form, mrp: +form.mrp, purchasePrice: +form.purchasePrice, sellingPrice: +form.sellingPrice });
  };

  const Field = ({ label, k, type="text", placeholder="", required=false }) => (
    <div>
      <label style={{ fontSize:"0.75rem", fontWeight:600, color:"#424242", display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.3px" }}>
        {label}{required && <span style={{ color:"#D32F2F", marginLeft:3 }}>*</span>}
      </label>
      <input
        type={type}
        value={form[k]}
        onChange={e => { set(k, e.target.value); if(errors[k]) setErrors(er=>({...er,[k]:null})); }}
        placeholder={placeholder}
        style={{ width:"100%", padding:"9px 12px", border:`1px solid ${errors[k]?"#EF5350":"#E0E0E0"}`, borderRadius:8, fontSize:"0.85rem", outline:"none", fontFamily:"inherit", boxSizing:"border-box", background:errors[k]?"#FFF8F8":"#fff", color:"#111827" }}
      />
      {errors[k] && <div style={{ fontSize:"0.7rem", color:"#D32F2F", marginTop:3 }}>{errors[k]}</div>}
    </div>
  );

  const Select = ({ label, k, options, required=false }) => (
    <div>
      <label style={{ fontSize:"0.75rem", fontWeight:600, color:"#424242", display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.3px" }}>
        {label}{required && <span style={{ color:"#D32F2F", marginLeft:3 }}>*</span>}
      </label>
      <select value={form[k]} onChange={e => set(k, e.target.value)}
        style={{ width:"100%", padding:"9px 12px", border:"1px solid #E0E0E0", borderRadius:8, fontSize:"0.85rem", outline:"none", fontFamily:"inherit", background:"#fff", color:"#111827", cursor:"pointer", boxSizing:"border-box" }}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  const isEdit = !!initial;

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:200, backdropFilter:"blur(3px)" }} />

      {/* Modal */}
      <div style={{ position:"fixed", inset:0, zIndex:201, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
        <div style={{ background:"#fff", borderRadius:18, width:"100%", maxWidth:720, maxHeight:"92vh", overflow:"auto", boxShadow:"0 24px 64px rgba(0,0,0,0.2)" }}>

          {/* Modal header */}
          <div style={{ background:"linear-gradient(135deg,#1A237E 0%,#1976D2 100%)", padding:"22px 28px", borderRadius:"18px 18px 0 0", display:"flex", justifyContent:"space-between", alignItems:"center", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", right:-20, top:-20, width:110, height:110, background:"rgba(255,255,255,0.06)", borderRadius:"50%" }} />
            <div style={{ zIndex:1 }}>
              <h2 style={{ color:"#fff", fontWeight:800, fontSize:"1.1rem", margin:0 }}>
                {isEdit ? "Edit Medicine" : "Add New Medicine"}
              </h2>
              <p style={{ color:"rgba(255,255,255,0.65)", fontSize:"0.78rem", margin:"3px 0 0" }}>
                {isEdit ? "Update product details in the master" : "Add a new product to the medicine master"}
              </p>
            </div>
            <button onClick={onClose} style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:8, padding:8, cursor:"pointer", color:"#fff", display:"flex", zIndex:1 }}>
              {Ic.close}
            </button>
          </div>

          {/* Form body */}
          <div style={{ padding:"24px 28px 28px" }}>

            {/* Section: Product Info */}
            <div style={{ marginBottom:22 }}>
              <div style={{ fontSize:"0.72rem", fontWeight:700, color:"#1976D2", textTransform:"uppercase", letterSpacing:"0.6px", marginBottom:14, display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:3, height:14, background:"#1976D2", borderRadius:2 }} />
                Product Information
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <Field label="Product Name (Brand)" k="productName" placeholder="e.g. Crocin Advance" required />
                <Field label="Generic Name (Salt)" k="genericName" placeholder="e.g. Paracetamol 500mg" required />
                <Select label="Medicine Category" k="category" options={CATEGORIES} required />
                <div>
                  <label style={{ fontSize:"0.75rem", fontWeight:600, color:"#424242", display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.3px" }}>
                    Therapeutic Class<span style={{ color:"#D32F2F", marginLeft:3 }}>*</span>
                  </label>
                  <select value={form.therapeuticClass} onChange={e=>{ set("therapeuticClass",e.target.value); if(errors.therapeuticClass) setErrors(er=>({...er,therapeuticClass:null})); }}
                    style={{ width:"100%", padding:"9px 12px", border:`1px solid ${errors.therapeuticClass?"#EF5350":"#E0E0E0"}`, borderRadius:8, fontSize:"0.85rem", outline:"none", fontFamily:"inherit", background: errors.therapeuticClass?"#FFF8F8":"#fff", color: form.therapeuticClass?"#111827":"#9E9E9E", cursor:"pointer", boxSizing:"border-box" }}>
                    <option value="">Select class...</option>
                    {THERAPEUTICS.map(o=><option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.therapeuticClass && <div style={{ fontSize:"0.7rem", color:"#D32F2F", marginTop:3 }}>{errors.therapeuticClass}</div>}
                </div>
                <Select label="Schedule Type" k="scheduleType" options={SCHEDULES} required />
              </div>
            </div>

            {/* Section: Manufacturer */}
            <div style={{ marginBottom:22 }}>
              <div style={{ fontSize:"0.72rem", fontWeight:700, color:"#1976D2", textTransform:"uppercase", letterSpacing:"0.6px", marginBottom:14, display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:3, height:14, background:"#1976D2", borderRadius:2 }} />
                Manufacturer & Supplier
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <Field label="Manufacturer Name" k="manufacturer" placeholder="e.g. Sun Pharma" required />
                <Field label="Marketing Company" k="marketingCompany" placeholder="e.g. Sun Pharmaceutical" />
                <Field label="Supplier Name" k="supplierName" placeholder="e.g. MedCore Pharma" required />
                <Field label="Supplier Contact" k="supplierContact" type="tel" placeholder="e.g. 9800001111" />
              </div>
            </div>

            {/* Section: Pricing */}
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:"0.72rem", fontWeight:700, color:"#1976D2", textTransform:"uppercase", letterSpacing:"0.6px", marginBottom:14, display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:3, height:14, background:"#1976D2", borderRadius:2 }} />
                Pricing (Rs.)
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
                <Field label="MRP" k="mrp" type="number" placeholder="0.00" required />
                <Field label="Purchase Price" k="purchasePrice" type="number" placeholder="0.00" required />
                <Field label="Selling Price" k="sellingPrice" type="number" placeholder="0.00" required />
              </div>

              {/* Live margin preview */}
              {form.mrp && form.purchasePrice && (
                <div style={{ marginTop:12, background:"#F0F4FF", borderRadius:10, padding:"10px 14px", display:"flex", gap:24, alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:"0.68rem", color:"#9E9E9E", textTransform:"uppercase", letterSpacing:"0.4px" }}>Gross Margin</div>
                    <div style={{ fontSize:"1rem", fontWeight:800, color:"#1A237E" }}>{margin(+form.mrp, +form.purchasePrice)}%</div>
                  </div>
                  <div>
                    <div style={{ fontSize:"0.68rem", color:"#9E9E9E", textTransform:"uppercase", letterSpacing:"0.4px" }}>Profit per Unit</div>
                    <div style={{ fontSize:"1rem", fontWeight:800, color:"#388E3C" }}>Rs. {(+form.mrp - +form.purchasePrice).toFixed(2)}</div>
                  </div>
                  {form.sellingPrice && (
                    <div>
                      <div style={{ fontSize:"0.68rem", color:"#9E9E9E", textTransform:"uppercase", letterSpacing:"0.4px" }}>Sell Margin</div>
                      <div style={{ fontSize:"1rem", fontWeight:800, color:"#F57C00" }}>{margin(+form.sellingPrice, +form.purchasePrice)}%</div>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>

          {/* Footer */}
          <div style={{ padding:"16px 28px 22px", display:"flex", justifyContent:"flex-end", gap:10, borderTop:"1px solid #F0F0F0" }}>
            <button onClick={onClose}
              style={{ padding:"9px 20px", border:"1px solid #E0E0E0", borderRadius:8, background:"#fff", color:"#616161", fontWeight:600, fontSize:"0.85rem", cursor:"pointer", fontFamily:"inherit" }}>
              Cancel
            </button>
            <button onClick={handleSave}
              style={{ padding:"9px 24px", border:"none", borderRadius:8, background:"linear-gradient(135deg,#1A237E,#1976D2)", color:"#fff", fontWeight:700, fontSize:"0.85rem", cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", gap:7 }}>
              {Ic.check} {isEdit ? "Update Medicine" : "Save Medicine"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Delete confirm ────────────────────────────────────────────────────────────
function DeleteConfirm({ name, onConfirm, onCancel }) {
  return (
    <>
      <div onClick={onCancel} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:200, backdropFilter:"blur(3px)" }} />
      <div style={{ position:"fixed", inset:0, zIndex:201, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ background:"#fff", borderRadius:16, padding:"32px 28px", width:400, boxShadow:"0 20px 60px rgba(0,0,0,0.2)", textAlign:"center" }}>
          <div style={{ width:56, height:56, borderRadius:"50%", background:"#FFEBEE", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", color:"#D32F2F" }}>
            {Ic.trash}
          </div>
          <h3 style={{ fontSize:"1rem", fontWeight:800, color:"#111827", margin:"0 0 8px" }}>Delete Medicine?</h3>
          <p style={{ fontSize:"0.85rem", color:"#9E9E9E", margin:"0 0 24px" }}>
            <strong style={{ color:"#1A237E" }}>{name}</strong> will be permanently removed from the product master.
          </p>
          <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
            <button onClick={onCancel} style={{ padding:"9px 22px", border:"1px solid #E0E0E0", borderRadius:8, background:"#fff", color:"#616161", fontWeight:600, fontSize:"0.85rem", cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
            <button onClick={onConfirm} style={{ padding:"9px 22px", border:"none", borderRadius:8, background:"#D32F2F", color:"#fff", fontWeight:700, fontSize:"0.85rem", cursor:"pointer", fontFamily:"inherit" }}>Delete</button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function ProductMaster() {
  const [medicines, setMedicines] = useState(SEED);
  const [search, setSearch]       = useState("");
  const [catFilter, setCat]       = useState("All");
  const [schFilter, setSch]       = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem]   = useState(null);
  const [deleteTarget, setDelete] = useState(null);
  const [hovRow, setHovRow]       = useState(null);

  // ── Filtered list ──────────────────────────────────────────────────────────
  const filtered = medicines
    .filter(m => catFilter === "All" || m.category === catFilter)
    .filter(m => schFilter === "All" || m.scheduleType === schFilter)
    .filter(m =>
      m.productName.toLowerCase().includes(search.toLowerCase()) ||
      m.genericName.toLowerCase().includes(search.toLowerCase()) ||
      m.therapeuticClass.toLowerCase().includes(search.toLowerCase()) ||
      m.supplierName.toLowerCase().includes(search.toLowerCase())
    );

  // ── CRUD ───────────────────────────────────────────────────────────────────
  const handleSave = (form) => {
    if (editItem) {
      setMedicines(prev => prev.map(m => m.id === editItem.id ? { ...form, id: editItem.id } : m));
    } else {
      setMedicines(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setShowModal(false);
    setEditItem(null);
  };

  const handleDelete = (id) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
    setDelete(null);
  };

  const openEdit = (m) => { setEditItem(m); setShowModal(true); };
  const openAdd  = ()  => { setEditItem(null); setShowModal(true); };

  return (
    <div style={{ fontFamily:"'DM Sans','Segoe UI',sans-serif", background:"#F4F6FA", minHeight:"100vh", padding:24, color:"#111827" }}>

      {/* Modals */}
      {showModal && <MedicineModal initial={editItem} onSave={handleSave} onClose={()=>{ setShowModal(false); setEditItem(null); }} />}
      {deleteTarget && <DeleteConfirm name={deleteTarget.productName} onConfirm={()=>handleDelete(deleteTarget.id)} onCancel={()=>setDelete(null)} />}

      {/* ── Page header ──────────────────────────────────────────────────── */}
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:22 }}>
        <div>
          <h1 style={{ fontSize:"1.5rem", fontWeight:800, color:"#1A237E", margin:0 }}>Product Master</h1>
          <p style={{ color:"#9E9E9E", fontSize:"0.85rem", margin:"4px 0 0" }}>Manage your complete medicine catalogue — pricing, suppliers, and classifications</p>
        </div>
        <button onClick={openAdd}
          style={{ display:"flex", alignItems:"center", gap:7, background:"linear-gradient(135deg,#1A237E,#1976D2)", color:"#fff", border:"none", borderRadius:10, padding:"10px 20px", fontWeight:700, fontSize:"0.88rem", cursor:"pointer", fontFamily:"inherit", boxShadow:"0 4px 14px rgba(25,118,210,0.35)" }}>
          {Ic.plus} New Medicine
        </button>
      </div>

      {/* ── Summary cards ─────────────────────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:22 }}>
        {[
          { label:"Total Products",  val: medicines.length,                                            color:"#1976D2", bg:"#E3F2FD" },
          { label:"Schedule H / H1", val: medicines.filter(m=>m.scheduleType==="H"||m.scheduleType==="H1").length, color:"#7B1FA2", bg:"#F3E5F5" },
          { label:"Schedule X",      val: medicines.filter(m=>m.scheduleType==="X").length,           color:"#D32F2F", bg:"#FFEBEE" },
          { label:"OTC Medicines",   val: medicines.filter(m=>m.scheduleType==="OTC").length,         color:"#388E3C", bg:"#E8F5E9" },
        ].map(({ label, val, color, bg }) => (
          <div key={label} style={{ background:"#fff", borderRadius:14, padding:"18px 20px", border:"1px solid #F0F0F0", boxShadow:"0 1px 4px rgba(0,0,0,0.04)", display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:bg, display:"flex", alignItems:"center", justifyContent:"center", color, flexShrink:0, fontWeight:800, fontSize:"1.15rem" }}>{val}</div>
            <div style={{ fontSize:"0.78rem", color:"#9E9E9E", fontWeight:500, lineHeight:1.4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* ── Filters ──────────────────────────────────────────────────────── */}
      <div style={{ background:"#fff", borderRadius:14, border:"1px solid #F0F0F0", padding:"12px 18px", marginBottom:16, display:"flex", alignItems:"center", gap:12, flexWrap:"wrap", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>

        {/* Search */}
        <div style={{ position:"relative", flex:1, minWidth:220, maxWidth:360 }}>
          <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", color:"#9E9E9E", display:"flex" }}>{Ic.search}</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search product, generic name, supplier..."
            style={{ width:"100%", padding:"8px 12px 8px 32px", border:"1px solid #E0E0E0", borderRadius:8, fontSize:"0.85rem", outline:"none", fontFamily:"inherit", boxSizing:"border-box" }} />
        </div>

        {/* Category filter */}
        <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
          <span style={{ fontSize:"0.72rem", color:"#9E9E9E", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.4px", display:"flex", alignItems:"center", gap:4 }}>{Ic.filter} Category</span>
          {["All", ...CATEGORIES.slice(0,5)].map(c => (
            <button key={c} onClick={()=>setCat(c)}
              style={{ padding:"5px 12px", borderRadius:7, fontSize:"0.76rem", fontWeight:500, cursor:"pointer", border:"1px solid", background:catFilter===c?"#1976D2":"#fff", color:catFilter===c?"#fff":"#6b7280", borderColor:catFilter===c?"#1976D2":"#E0E0E0", fontFamily:"inherit", transition:"all 0.15s" }}>
              {c}
            </button>
          ))}
        </div>

        {/* Schedule filter */}
        <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:"auto" }}>
          <span style={{ fontSize:"0.72rem", color:"#9E9E9E", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.4px" }}>Schedule</span>
          {["All","OTC","H","H1","X"].map(s => (
            <button key={s} onClick={()=>setSch(s)}
              style={{ padding:"5px 11px", borderRadius:7, fontSize:"0.76rem", fontWeight:600, cursor:"pointer", border:"1px solid", background:schFilter===s?"#1976D2":"#fff", color:schFilter===s?"#fff":"#6b7280", borderColor:schFilter===s?"#1976D2":"#E0E0E0", fontFamily:"inherit", transition:"all 0.15s" }}>
              {s}
            </button>
          ))}
        </div>

        <div style={{ fontSize:"0.78rem", color:"#9E9E9E" }}>
          <strong style={{ color:"#1A237E" }}>{filtered.length}</strong> products
        </div>
      </div>

      {/* ── Table ────────────────────────────────────────────────────────── */}
      <div style={{ background:"#fff", borderRadius:16, border:"1px solid #F0F0F0", overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#F8F9FC", borderBottom:"2px solid #F0F0F0" }}>
              {["#","Product Name","Category","Therapeutic Class","Schedule","Supplier","MRP","Purchase","Selling","Margin","Actions"].map(h => (
                <th key={h} style={{ padding:"12px 14px", textAlign:["MRP","Purchase","Selling","Margin","Actions"].includes(h)?"center":"left", fontSize:"0.7rem", fontWeight:700, color:"#9E9E9E", textTransform:"uppercase", letterSpacing:"0.5px", whiteSpace:"nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, idx) => {
              const sc = scheduleColor(m.scheduleType);
              const mg = margin(m.mrp, m.purchasePrice);
              return (
                <tr key={m.id}
                  onMouseEnter={()=>setHovRow(m.id)}
                  onMouseLeave={()=>setHovRow(null)}
                  style={{ background:hovRow===m.id?"#F8FAFF":"#fff", borderBottom:"1px solid #F9F9F9", transition:"background 0.12s" }}>

                  {/* # */}
                  <td style={{ padding:"13px 14px", fontSize:"0.8rem", color:"#BDBDBD", fontWeight:500 }}>{idx+1}</td>

                  {/* Product Name */}
                  <td style={{ padding:"13px 14px", minWidth:160 }}>
                    <div style={{ fontWeight:700, fontSize:"0.88rem", color:"#111827" }}>{m.productName}</div>
                    <div style={{ fontSize:"0.73rem", color:"#9E9E9E", marginTop:2 }}>{m.genericName}</div>
                  </td>

                  {/* Category */}
                  <td style={{ padding:"13px 14px" }}>
                    <span style={{ background:"#E3F2FD", color:"#1565C0", fontSize:"0.72rem", fontWeight:600, padding:"3px 9px", borderRadius:20 }}>{m.category}</span>
                  </td>

                  {/* Therapeutic Class */}
                  <td style={{ padding:"13px 14px", fontSize:"0.82rem", color:"#424242" }}>{m.therapeuticClass}</td>

                  {/* Schedule */}
                  <td style={{ padding:"13px 14px" }}>
                    <span style={{ background:sc.bg, color:sc.color, fontSize:"0.72rem", fontWeight:700, padding:"3px 10px", borderRadius:20 }}>{m.scheduleType}</span>
                  </td>

                  {/* Supplier */}
                  <td style={{ padding:"13px 14px" }}>
                    <div style={{ fontSize:"0.82rem", color:"#374151", fontWeight:500 }}>{m.supplierName}</div>
                    {m.supplierContact && <div style={{ fontSize:"0.7rem", color:"#BDBDBD", marginTop:1, fontFamily:"monospace" }}>{m.supplierContact}</div>}
                  </td>

                  {/* MRP */}
                  <td style={{ padding:"13px 14px", textAlign:"center", fontWeight:700, fontSize:"0.88rem", color:"#111827" }}>₹{m.mrp}</td>

                  {/* Purchase Price */}
                  <td style={{ padding:"13px 14px", textAlign:"center", fontWeight:600, fontSize:"0.85rem", color:"#D32F2F" }}>₹{m.purchasePrice}</td>

                  {/* Selling Price */}
                  <td style={{ padding:"13px 14px", textAlign:"center", fontWeight:600, fontSize:"0.85rem", color:"#388E3C" }}>₹{m.sellingPrice}</td>

                  {/* Margin */}
                  <td style={{ padding:"13px 14px", textAlign:"center" }}>
                    <span style={{ background: +mg >= 30 ? "#E8F5E9" : +mg >= 15 ? "#FFF8E1" : "#FFEBEE", color: +mg >= 30 ? "#2E7D32" : +mg >= 15 ? "#F57C00" : "#C62828", fontSize:"0.75rem", fontWeight:700, padding:"3px 9px", borderRadius:20 }}>
                      {mg}%
                    </span>
                  </td>

                  {/* Actions */}
                  <td style={{ padding:"13px 14px" }}>
                    <div style={{ display:"flex", gap:6, justifyContent:"center" }}>
                      <button onClick={()=>openEdit(m)}
                        style={{ background:"#E3F2FD", color:"#1976D2", border:"none", borderRadius:7, padding:"6px 10px", cursor:"pointer", display:"flex", alignItems:"center", gap:5, fontSize:"0.75rem", fontWeight:600, fontFamily:"inherit" }}>
                        {Ic.edit} Edit
                      </button>
                      <button onClick={()=>setDelete(m)}
                        style={{ background:"#FFEBEE", color:"#D32F2F", border:"none", borderRadius:7, padding:"6px 10px", cursor:"pointer", display:"flex", alignItems:"center", gap:5, fontSize:"0.75rem", fontWeight:600, fontFamily:"inherit" }}>
                        {Ic.trash}
                      </button>
                    </div>
                  </td>

                </tr>
              );
            })}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={11} style={{ padding:"52px 16px", textAlign:"center" }}>
                  <div style={{ fontSize:"2rem", marginBottom:10 }}>💊</div>
                  <div style={{ color:"#9E9E9E", fontSize:"0.9rem", fontWeight:500 }}>No medicines match your filters.</div>
                  <button onClick={openAdd} style={{ marginTop:14, display:"inline-flex", alignItems:"center", gap:6, background:"#1976D2", color:"#fff", border:"none", borderRadius:8, padding:"8px 18px", fontSize:"0.82rem", fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
                    {Ic.plus} Add First Medicine
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}