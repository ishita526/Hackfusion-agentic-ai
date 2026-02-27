import { useState } from "react";

// ─── Sample Data ─────────────────────────────────────────────────────────────
const INITIAL_ITEMS = [
  { id: 1, name: "Paracetamol 500mg",   category: "Tablet",  currentStock: 12, minStock: 50,  avgDailySales: 8,  supplier: "MedCore Pharma",  unit: "strips", price: 45 },
  { id: 2, name: "Amoxicillin 250mg",   category: "Capsule", currentStock: 8,  minStock: 40,  avgDailySales: 4,  supplier: "LifeCare Labs",   unit: "strips", price: 120 },
  { id: 3, name: "ORS Sachet",          category: "Sachet",  currentStock: 25, minStock: 100, avgDailySales: 14, supplier: "HydraHealth Co.", unit: "pcs",    price: 12 },
  { id: 4, name: "Metformin 500mg",     category: "Tablet",  currentStock: 5,  minStock: 60,  avgDailySales: 3,  supplier: "DiaCare Pharma",  unit: "strips", price: 55 },
  { id: 5, name: "Cetirizine 10mg",     category: "Tablet",  currentStock: 18, minStock: 50,  avgDailySales: 7,  supplier: "AllergyShield",   unit: "strips", price: 38 },
  { id: 6, name: "Surgical Gloves (M)", category: "Supply",  currentStock: 10, minStock: 50,  avgDailySales: 5,  supplier: "SafeGuard Med",   unit: "boxes",  price: 280 },
  { id: 7, name: "Ibuprofen 400mg",     category: "Tablet",  currentStock: 20, minStock: 60,  avgDailySales: 9,  supplier: "MedCore Pharma",  unit: "strips", price: 42 },
  { id: 8, name: "Insulin Syringe 1ml", category: "Supply",  currentStock: 15, minStock: 80,  avgDailySales: 6,  supplier: "DiaCare Pharma",  unit: "boxes",  price: 320 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getDays = (stock, daily) => (daily === 0 ? 999 : Math.floor(stock / daily));

const urgency = (days) => {
  if (days <= 1) return { bg: "#fee2e2", text: "#991b1b", dot: "#dc2626", label: "Critical" };
  if (days <= 3) return { bg: "#ffedd5", text: "#9a3412", dot: "#ea580c", label: "Urgent" };
  if (days <= 7) return { bg: "#fef9c3", text: "#854d0e", dot: "#ca8a04", label: "Low" };
  return          { bg: "#dcfce7",  text: "#166534", dot: "#16a34a", label: "Moderate" };
};

const CATEGORIES = ["All", "Tablet", "Capsule", "Sachet", "Supply"];

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 14, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {d}
  </svg>
);

const Icons = {
  check:   <polyline points="20 6 9 17 4 12" />,
  trash:   <><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /></>,
  pencil:  <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></>,
  cart:    <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>,
  eye:     <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>,
  search:  <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
  close:   <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
  print:   <><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></>,
  info:    <><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></>,
  plus:    <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  minus:   <line x1="5" y1="12" x2="19" y2="12" />,
};

// ─── Small reusable ───────────────────────────────────────────────────────────
const Btn = ({ onClick, bg = "#1a56db", color = "#fff", border = "none", children, title, style = {} }) => (
  <button onClick={onClick} title={title} style={{
    background: bg, color, border, borderRadius: 7,
    padding: "6px 12px", fontSize: "0.78rem", fontWeight: 600,
    cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5,
    fontFamily: "inherit", transition: "opacity 0.15s", ...style,
  }}>{children}</button>
);

const UrgencyBadge = ({ days }) => {
  const u = urgency(days);
  return (
    <span style={{ background: u.bg, color: u.text, fontSize: "0.7rem", fontWeight: 600, padding: "3px 9px", borderRadius: 20, display: "inline-flex", alignItems: "center", gap: 5 }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: u.dot, display: "inline-block" }} />
      {u.label}
    </span>
  );
};

const DaysBar = ({ days }) => {
  const max = 10;
  const pct = Math.min((days / max) * 100, 100);
  const col = days <= 1 ? "#dc2626" : days <= 3 ? "#ea580c" : days <= 7 ? "#ca8a04" : "#16a34a";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 6, background: "#e5e7eb", borderRadius: 99, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: col, borderRadius: 99, transition: "width 0.3s" }} />
      </div>
      <span style={{ fontSize: "0.8rem", fontWeight: 700, color: col, minWidth: 30, textAlign: "right" }}>{days}d</span>
    </div>
  );
};

const SummaryCard = ({ label, value, sub, color = "#111827" }) => (
  <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e5e7eb", padding: "18px 22px", flex: 1 }}>
    <div style={{ fontSize: "0.7rem", color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
    <div style={{ fontSize: "1.8rem", fontWeight: 700, color, marginTop: 4 }}>{value}</div>
    {sub && <div style={{ fontSize: "0.72rem", color: "#9ca3af", marginTop: 2 }}>{sub}</div>}
  </div>
);

// ─── Product Detail Modal ─────────────────────────────────────────────────────
const DetailModal = ({ item, onClose }) => {
  const days = getDays(item.currentStock, item.avgDailySales);
  const u = urgency(days);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 18, padding: 32, width: 420, boxShadow: "0 24px 60px rgba(0,0,0,0.18)" }}
        onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#111827", margin: 0 }}>{item.name}</h2>
            <span style={{ background: "#e8f0fe", color: "#1a56db", fontSize: "0.72rem", fontWeight: 600, padding: "2px 8px", borderRadius: 20, marginTop: 6, display: "inline-block" }}>{item.category}</span>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af" }}>
            <Icon d={Icons.close} size={18} />
          </button>
        </div>
        {[
          ["Supplier", item.supplier],
          ["Current Stock", `${item.currentStock} ${item.unit}`],
          ["Minimum Stock", `${item.minStock} ${item.unit}`],
          ["Avg. Daily Sales", `${item.avgDailySales} units/day`],
          ["Unit Price", fmt(item.price)],
          ["Days Until Zero", `${days} days`],
          ["Urgency", null],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
            <span style={{ fontSize: "0.83rem", color: "#6b7280" }}>{k}</span>
            {k === "Urgency" ? <UrgencyBadge days={days} /> : <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#111827" }}>{v}</span>}
          </div>
        ))}
        <div style={{ marginTop: 16, background: u.bg, borderRadius: 10, padding: "10px 14px", fontSize: "0.82rem", color: u.text }}>
          <strong>Recommendation:</strong> Reorder at least {item.minStock * 2} {item.unit} to cover 2× minimum threshold.
        </div>
      </div>
    </div>
  );
};

// ─── Order List Modal (printable) ─────────────────────────────────────────────
const OrderListModal = ({ cart, items, onClose, onConfirmOrder }) => {
  const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const cartItems = cart.map(({ id, qty }) => {
    const item = items.find((i) => i.id === id);
    return { ...item, orderQty: qty, total: item.price * qty };
  });
  const grandTotal = cartItems.reduce((s, i) => s + i.total, 0);

  // Group by supplier
  const bySupplier = cartItems.reduce((acc, i) => {
    if (!acc[i.supplier]) acc[i.supplier] = [];
    acc[i.supplier].push(i);
    return acc;
  }, {});

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
      onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 18, width: "100%", maxWidth: 680, maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 60px rgba(0,0,0,0.2)" }}
        onClick={(e) => e.stopPropagation()}>

        {/* Modal header */}
        <div style={{ padding: "24px 28px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#1e429f", margin: 0 }}>Purchase Order List</h2>
            <p style={{ color: "#9ca3af", fontSize: "0.8rem", margin: "4px 0 0" }}>Date: {today} &nbsp;|&nbsp; {cartItems.length} items from {Object.keys(bySupplier).length} supplier(s)</p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af" }}>
            <Icon d={Icons.close} size={20} />
          </button>
        </div>

        <div style={{ padding: "20px 28px 28px" }}>
          {/* Per supplier sections */}
          {Object.entries(bySupplier).map(([supplier, sItems]) => (
            <div key={supplier} style={{ marginBottom: 24 }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1a56db", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10, paddingBottom: 6, borderBottom: "2px solid #e8f0fe" }}>
                {supplier}
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f8faff" }}>
                    {["Product", "Category", "Qty", "Unit Price", "Total"].map((h) => (
                      <th key={h} style={{ padding: "8px 12px", fontSize: "0.72rem", fontWeight: 600, color: "#6b7280", textAlign: h === "Qty" || h === "Unit Price" || h === "Total" ? "right" : "left", textTransform: "uppercase", letterSpacing: "0.4px" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sItems.map((item) => (
                    <tr key={item.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "10px 12px", fontSize: "0.87rem", fontWeight: 600, color: "#111827" }}>{item.name}</td>
                      <td style={{ padding: "10px 12px" }}>
                        <span style={{ background: "#e8f0fe", color: "#1a56db", fontSize: "0.68rem", fontWeight: 600, padding: "2px 7px", borderRadius: 20 }}>{item.category}</span>
                      </td>
                      <td style={{ padding: "10px 12px", textAlign: "right", fontSize: "0.87rem", color: "#374151" }}>{item.orderQty} {item.unit}</td>
                      <td style={{ padding: "10px 12px", textAlign: "right", fontSize: "0.87rem", color: "#374151" }}>{fmt(item.price)}</td>
                      <td style={{ padding: "10px 12px", textAlign: "right", fontSize: "0.87rem", fontWeight: 700, color: "#111827" }}>{fmt(item.total)}</td>
                    </tr>
                  ))}
                  <tr style={{ background: "#f8faff" }}>
                    <td colSpan={4} style={{ padding: "8px 12px", fontSize: "0.78rem", color: "#6b7280", textAlign: "right", fontWeight: 600 }}>Subtotal</td>
                    <td style={{ padding: "8px 12px", textAlign: "right", fontWeight: 700, color: "#1a56db", fontSize: "0.88rem" }}>
                      {fmt(sItems.reduce((s, i) => s + i.total, 0))}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}

          {/* Grand total */}
          <div style={{ borderTop: "2px solid #1a56db", paddingTop: 16, display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "#374151" }}>Grand Total:</span>
            <span style={{ fontSize: "1.4rem", fontWeight: 800, color: "#1e429f" }}>{fmt(grandTotal)}</span>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <Btn bg="#fff" color="#6b7280" border="1px solid #e5e7eb" onClick={onClose}>Cancel</Btn>
            <Btn bg="#fff" color="#1a56db" border="1px solid #1a56db" onClick={() => window.print()}>
              <Icon d={Icons.print} size={13} /> Print / Save PDF
            </Btn>
            <Btn bg="linear-gradient(135deg,#1e429f,#1a56db)" onClick={() => { onConfirmOrder(cartItems); onClose(); }}>
              <Icon d={Icons.check} size={13} /> Confirm Order
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Cart Sidebar ─────────────────────────────────────────────────────────────
const CartSidebar = ({ cart, items, onUpdateQty, onRemoveFromCart, onOpenOrderList }) => {
  const cartItems = cart.map(({ id, qty }) => {
    const item = items.find((i) => i.id === id);
    return { ...item, orderQty: qty };
  });
  const total = cartItems.reduce((s, i) => s + i.price * i.orderQty, 0);

  if (cart.length === 0) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 200, color: "#9ca3af", gap: 10 }}>
      <Icon d={Icons.cart} size={32} color="#d1d5db" />
      <span style={{ fontSize: "0.85rem" }}>Cart is empty</span>
      <span style={{ fontSize: "0.75rem", textAlign: "center" }}>Add items using the cart icon in each row</span>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {cartItems.map((item) => (
        <div key={item.id} style={{ background: "#f8faff", borderRadius: 10, padding: "12px 14px", border: "1px solid #e8f0fe" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ fontSize: "0.83rem", fontWeight: 600, color: "#111827", flex: 1, lineHeight: 1.3 }}>{item.name}</div>
            <button onClick={() => onRemoveFromCart(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", padding: 0, marginLeft: 8 }}>
              <Icon d={Icons.close} size={13} />
            </button>
          </div>
          <div style={{ fontSize: "0.72rem", color: "#9ca3af", margin: "2px 0 8px" }}>{item.supplier}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* Qty stepper */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button onClick={() => onUpdateQty(item.id, item.orderQty - 1)}
                style={{ width: 24, height: 24, borderRadius: 6, border: "1px solid #e5e7eb", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#374151" }}>
                <Icon d={Icons.minus} size={11} />
              </button>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, minWidth: 28, textAlign: "center", color: "#111827" }}>{item.orderQty}</span>
              <button onClick={() => onUpdateQty(item.id, item.orderQty + 1)}
                style={{ width: 24, height: 24, borderRadius: 6, border: "1px solid #e5e7eb", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#374151" }}>
                <Icon d={Icons.plus} size={11} />
              </button>
              <span style={{ fontSize: "0.7rem", color: "#9ca3af" }}>{item.unit}</span>
            </div>
            <span style={{ fontSize: "0.83rem", fontWeight: 700, color: "#1e429f" }}>{fmt(item.price * item.orderQty)}</span>
          </div>
        </div>
      ))}

      <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.82rem", color: "#6b7280", fontWeight: 500 }}>Estimated Total</span>
        <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "#1e429f" }}>{fmt(total)}</span>
      </div>

      <Btn onClick={onOpenOrderList} style={{ width: "100%", justifyContent: "center", padding: "10px 16px", fontSize: "0.85rem", borderRadius: 10, background: "linear-gradient(135deg,#1e429f,#1a56db)" }}>
        <Icon d={Icons.print} size={14} /> Generate Order List
      </Btn>
    </div>
  );
};

// ─── Table Row ────────────────────────────────────────────────────────────────
function ReorderRow({ item, onMarkOrdered, onRemove, onQtyChange, onAddToCart, inCart, onViewDetail }) {
  const [qty, setQty] = useState(item.suggestedQty || item.minStock * 2);
  const [editing, setEditing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const days = getDays(item.currentStock, item.avgDailySales);

  return (
    <tr onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: hovered ? "#f8faff" : "#fff", transition: "background 0.15s", borderBottom: "1px solid #f1f5f9" }}>

      {/* Product */}
      <td style={{ padding: "14px 16px" }}>
        <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "#111827" }}>{item.name}</div>
        <div style={{ fontSize: "0.73rem", color: "#9ca3af", marginTop: 2 }}>{item.supplier}</div>
      </td>

      {/* Category */}
      <td style={{ padding: "14px 16px" }}>
        <span style={{ background: "#e8f0fe", color: "#1a56db", fontSize: "0.72rem", fontWeight: 600, padding: "3px 9px", borderRadius: 20 }}>{item.category}</span>
      </td>

      {/* Stock */}
      <td style={{ padding: "14px 16px", textAlign: "center" }}>
        <span style={{ fontWeight: 700, color: "#dc2626", fontSize: "1rem" }}>{item.currentStock}</span>
        <span style={{ fontSize: "0.7rem", color: "#9ca3af", marginLeft: 4 }}>{item.unit}</span>
        <div style={{ fontSize: "0.68rem", color: "#9ca3af", marginTop: 1 }}>min: {item.minStock}</div>
      </td>

      {/* Days Until Zero */}
      <td style={{ padding: "14px 16px", minWidth: 150 }}>
        <DaysBar days={days} />
        <div style={{ fontSize: "0.7rem", color: "#9ca3af", marginTop: 4 }}>~{item.avgDailySales} units/day</div>
      </td>

      {/* Urgency */}
      <td style={{ padding: "14px 16px", textAlign: "center" }}>
        <UrgencyBadge days={days} />
      </td>

      {/* Reorder Qty */}
      <td style={{ padding: "14px 16px", textAlign: "center" }}>
        {editing ? (
          <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
            <input type="number" value={qty} min={1} autoFocus
              onChange={(e) => setQty(Number(e.target.value))}
              style={{ width: 64, padding: "4px 8px", border: "1px solid #1a56db", borderRadius: 6, fontSize: "0.85rem", textAlign: "center", outline: "none", fontFamily: "inherit" }} />
            <Btn onClick={() => { onQtyChange(item.id, qty); setEditing(false); }} style={{ padding: "5px 10px" }}>
              <Icon d={Icons.check} size={12} />
            </Btn>
          </div>
        ) : (
          <div onClick={() => setEditing(true)} title="Click to edit"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer", padding: "4px 10px", border: "1px dashed #cbd5e1", borderRadius: 6, fontSize: "0.85rem", color: "#374151" }}>
            {qty} <span style={{ fontSize: "0.65rem", color: "#9ca3af" }}>{item.unit}</span>
            <Icon d={Icons.pencil} size={11} color="#9ca3af" />
          </div>
        )}
      </td>

      {/* Actions */}
      <td style={{ padding: "14px 16px" }}>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>

          {/* Add to Cart */}
          <Btn onClick={() => onAddToCart(item.id, qty)}
            bg={inCart ? "#dcfce7"  : "#e8f0fe"}
            color={inCart ? "#16a34a" : "#1a56db"}
            border={inCart ? "1px solid #bbf7d0" : "1px solid #bfdbfe"}
            title={inCart ? "In Cart" : "Add to Cart"}
            style={{ padding: "6px 10px" }}>
            <Icon d={Icons.cart} size={13} />
            {inCart ? "In Cart" : "Add"}
          </Btn>

          {/* View Details */}
          <Btn onClick={() => onViewDetail(item)} bg="#fff" color="#6b7280" border="1px solid #e5e7eb" title="View Details" style={{ padding: "6px 10px" }}>
            <Icon d={Icons.eye} size={13} />
          </Btn>

          {/* Mark Ordered */}
          <Btn onClick={() => onMarkOrdered(item.id)} bg="#fff" color="#16a34a" border="1px solid #bbf7d0" title="Mark as Ordered" style={{ padding: "6px 10px" }}>
            <Icon d={Icons.check} size={13} />
          </Btn>

          {/* Remove */}
          <Btn onClick={() => onRemove(item.id)} bg="#fff" color="#dc2626" border="1px solid #fca5a5" title="Remove from list" style={{ padding: "6px 10px" }}>
            <Icon d={Icons.trash} size={13} />
          </Btn>

        </div>
      </td>
    </tr>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ReorderPage() {
  const [items, setItems]           = useState(INITIAL_ITEMS);
  const [ordered, setOrdered]       = useState([]);
  const [cart, setCart]             = useState([]);           // [{id, qty}]
  const [filter, setFilter]         = useState("All");
  const [search, setSearch]         = useState("");
  const [sortBy, setSortBy]         = useState("days");
  const [detailItem, setDetailItem] = useState(null);
  const [showOrder, setShowOrder]   = useState(false);
  const [cartOpen, setCartOpen]     = useState(true);

  // ── Cart actions ────────────────────────────────────────────────────────────
  const handleAddToCart = (id, qty) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === id);
      if (exists) return prev.filter((c) => c.id !== id); // toggle off
      return [...prev, { id, qty }];
    });
  };

  const handleUpdateCartQty = (id, qty) => {
    if (qty < 1) return handleRemoveFromCart(id);
    setCart((prev) => prev.map((c) => c.id === id ? { ...c, qty } : c));
  };

  const handleRemoveFromCart = (id) => setCart((prev) => prev.filter((c) => c.id !== id));

  // ── Row actions ─────────────────────────────────────────────────────────────
  const handleMarkOrdered = (id) => {
    const item = items.find((i) => i.id === id);
    setOrdered((prev) => [...prev, item]);
    setItems((prev) => prev.filter((i) => i.id !== id));
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const handleRemove = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const handleQtyChange = (id, qty) => {
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, suggestedQty: qty } : i));
    setCart((prev) => prev.map((c) => c.id === id ? { ...c, qty } : c));
  };

  const handleConfirmOrder = (cartItems) => {
    const ids = new Set(cartItems.map((i) => i.id));
    const newOrdered = items.filter((i) => ids.has(i.id));
    setOrdered((prev) => [...prev, ...newOrdered]);
    setItems((prev) => prev.filter((i) => !ids.has(i.id)));
    setCart([]);
  };

  // ── Filtered list ───────────────────────────────────────────────────────────
  const filtered = items
    .filter((i) => filter === "All" || i.category === filter)
    .filter((i) => i.name.toLowerCase().includes(search.toLowerCase()) || i.supplier.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "days")  return getDays(a.currentStock, a.avgDailySales) - getDays(b.currentStock, b.avgDailySales);
      if (sortBy === "stock") return a.currentStock - b.currentStock;
      if (sortBy === "name")  return a.name.localeCompare(b.name);
      return 0;
    });

  const critical = items.filter((i) => getDays(i.currentStock, i.avgDailySales) <= 1).length;
  const urgent   = items.filter((i) => { const d = getDays(i.currentStock, i.avgDailySales); return d > 1 && d <= 3; }).length;
  const minDays  = items.length ? Math.min(...items.map((i) => getDays(i.currentStock, i.avgDailySales))) : 0;
  const cartInIds = new Set(cart.map((c) => c.id));

  return (
    <div style={{ fontFamily: "sans-serif", background: "#f0f4f9", minHeight: "100vh", color: "#111827" }}>

      {/* Modals */}
      {detailItem && <DetailModal item={detailItem} onClose={() => setDetailItem(null)} />}
      {showOrder  && (
        <OrderListModal
          cart={cart}
          items={items}
          onClose={() => setShowOrder(false)}
          onConfirmOrder={handleConfirmOrder}
        />
      )}

      {/* Layout: Main + Cart Sidebar */}
      <div style={{ display: "flex", gap: 0, alignItems: "flex-start" }}>

        {/* ── Main content ── */}
        <div style={{ flex: 1, padding: 24, minWidth: 0 }}>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
            <div>
              <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1e429f", margin: 0 }}>Reorder Management</h1>
              <p style={{ color: "#6b7280", fontSize: "0.85rem", margin: "4px 0 0" }}>
                Items below minimum stock — sorted by urgency
              </p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn onClick={() => setCartOpen((v) => !v)} bg="#fff" color="#1a56db" border="1px solid #bfdbfe" style={{ padding: "8px 16px", borderRadius: 10, fontSize: "0.85rem", position: "relative" }}>
                <Icon d={Icons.cart} size={15} />
                Order Cart
                {cart.length > 0 && (
                  <span style={{ position: "absolute", top: -6, right: -6, background: "#dc2626", color: "#fff", fontSize: "0.65rem", fontWeight: 700, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{cart.length}</span>
                )}
              </Btn>
            </div>
          </div>

          {/* Summary Cards */}
          <div style={{ display: "flex", gap: 14, marginBottom: 22 }}>
            <SummaryCard label="Low Stock Items"   value={items.length}    sub="need reorder" />
            <SummaryCard label="Critical (≤1 day)" value={critical}        color="#dc2626" sub="order immediately" />
            <SummaryCard label="Urgent (≤3 days)"  value={urgent}          color="#ea580c" sub="order today" />
            <SummaryCard label="Lowest Days Left"  value={`${minDays}d`}   color="#1a56db" sub="most critical item" />
            <SummaryCard label="In Cart"           value={cart.length}     color="#1a56db" sub="ready to order" />
          </div>

          {/* Filters */}
          <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e5e7eb", padding: "12px 18px", marginBottom: 18, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            {/* Search */}
            <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
              <Icon d={Icons.search} size={15} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", stroke: "#9ca3af" }} />
              <input type="text" placeholder="Search product or supplier..." value={search} onChange={(e) => setSearch(e.target.value)}
                style={{ width: "100%", padding: "8px 12px 8px 32px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: "0.85rem", outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>
            {/* Category */}
            <div style={{ display: "flex", gap: 6 }}>
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setFilter(c)}
                  style={{ padding: "6px 13px", borderRadius: 8, fontSize: "0.78rem", fontWeight: 500, cursor: "pointer", border: "1px solid", background: filter === c ? "#1a56db" : "#fff", color: filter === c ? "#fff" : "#6b7280", borderColor: filter === c ? "#1a56db" : "#e5e7eb", transition: "all 0.15s", fontFamily: "inherit" }}>
                  {c}
                </button>
              ))}
            </div>
            {/* Sort */}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              style={{ padding: "7px 12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: "0.82rem", color: "#374151", background: "#fff", cursor: "pointer", outline: "none", fontFamily: "inherit" }}>
              <option value="days">Sort: Days Left</option>
              <option value="stock">Sort: Stock Qty</option>
              <option value="name">Sort: Name A–Z</option>
            </select>
          </div>

          {/* Table */}
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #e5e7eb", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8faff", borderBottom: "1px solid #e5e7eb" }}>
                  {["Product", "Category", "Current Stock", "Days Until Zero", "Urgency", "Reorder Qty", "Actions"].map((h) => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: ["Urgency", "Current Stock", "Actions", "Reorder Qty"].includes(h) ? "center" : "left", fontSize: "0.72rem", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} style={{ padding: "48px 16px", textAlign: "center", color: "#9ca3af", fontSize: "0.9rem" }}>No items match your filters.</td></tr>
                ) : (
                  filtered.map((item) => (
                    <ReorderRow
                      key={item.id}
                      item={item}
                      inCart={cartInIds.has(item.id)}
                      onMarkOrdered={handleMarkOrdered}
                      onRemove={handleRemove}
                      onQtyChange={handleQtyChange}
                      onAddToCart={handleAddToCart}
                      onViewDetail={setDetailItem}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Ordered section */}
          {ordered.length > 0 && (
            <div style={{ marginTop: 28 }}>
              <h2 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#16a34a", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <Icon d={Icons.check} size={15} color="#16a34a" /> Ordered Items ({ordered.length})
              </h2>
              <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #bbf7d0", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "#f0fdf4", borderBottom: "1px solid #bbf7d0" }}>
                      {["Product", "Supplier", "Stock at Order", "Status"].map((h) => (
                        <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: "0.72rem", fontWeight: 600, color: "#15803d", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ordered.map((item) => (
                      <tr key={item.id} style={{ borderBottom: "1px solid #f0fdf4" }}>
                        <td style={{ padding: "12px 16px", fontSize: "0.88rem", fontWeight: 600, color: "#111827" }}>{item.name}</td>
                        <td style={{ padding: "12px 16px", fontSize: "0.85rem", color: "#6b7280" }}>{item.supplier}</td>
                        <td style={{ padding: "12px 16px", fontSize: "0.85rem", color: "#374151" }}>{item.currentStock} {item.unit}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{ background: "#dcfce7", color: "#16a34a", fontSize: "0.72rem", fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>Ordered</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* ── Cart Sidebar ── */}
        {cartOpen && (
          <div style={{ width: 300, flexShrink: 0, background: "#fff", borderLeft: "1px solid #e5e7eb", minHeight: "100vh", padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#1e429f", margin: 0 }}>Order Cart</h2>
                <p style={{ fontSize: "0.73rem", color: "#9ca3af", margin: "2px 0 0" }}>{cart.length} item{cart.length !== 1 ? "s" : ""} added</p>
              </div>
              {cart.length > 0 && (
                <Btn onClick={() => setShowOrder(true)} bg="linear-gradient(135deg,#1e429f,#1a56db)" style={{ padding: "6px 12px", fontSize: "0.75rem", borderRadius: 8 }}>
                  <Icon d={Icons.print} size={12} /> Order List
                </Btn>
              )}
            </div>

            <CartSidebar
              cart={cart}
              items={items}
              onUpdateQty={handleUpdateCartQty}
              onRemoveFromCart={handleRemoveFromCart}
              onOpenOrderList={() => setShowOrder(true)}
            />
          </div>
        )}
      </div>
    </div>
  );
}