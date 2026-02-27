import { useState } from "react";

const initialAlerts = [
  {
    id: 1,
    type: "critical",
    icon: "box",
    title: "Critical Stock Alert",
    desc: "Paracetamol 500mg is below minimum threshold (12/50)",
    meta: [{ kind: "product", label: "Paracetamol 500mg" }],
    actions: ["reorder", "resolve", "dismiss"],
    time: "5 min ago",
  },
  {
    id: 2,
    type: "warning",
    icon: "clock",
    title: "Expiry Warning",
    desc: "Omeprazole 20mg batch BAT003 expires in 15 days",
    meta: [{ kind: "product", label: "Omeprazole 20mg" }],
    actions: ["resolve", "dismiss"],
    time: "1 hour ago",
  },
  {
    id: 3,
    type: "info",
    icon: "refresh",
    title: "Refill Prediction",
    desc: "Maria Garcia likely needs Metformin refill in 3 days based on usage pattern",
    meta: [
      { kind: "person", label: "Maria Garcia" },
      { kind: "product", label: "Metformin 500mg" },
    ],
    actions: ["reminder", "resolve", "dismiss"],
    time: "2 hours ago",
  },
  {
    id: 4,
    type: "warning",
    icon: "box",
    title: "Low Stock Warning",
    desc: "Ibuprofen 400mg is running low (8/30)",
    meta: [{ kind: "product", label: "Ibuprofen 400mg" }],
    actions: ["reorder", "resolve", "dismiss"],
    time: "3 hours ago",
  },
  {
    id: 5,
    type: "info",
    icon: "refresh",
    title: "Refill Prediction",
    desc: "James Brown's Lisinopril prescription may need renewal in 5 days",
    meta: [
      { kind: "person", label: "James Brown" },
      { kind: "product", label: "Lisinopril 10mg" },
    ],
    actions: ["reminder", "resolve", "dismiss"],
    time: "4 hours ago",
  },
];

const colors = {
  critical: { bg: "#fef2f2", color: "#ef4444", badge: "#fde8e8", badgeText: "#dc2626" },
  warning:  { bg: "#fffbeb", color: "#f59e0b", badge: "#fef3c7", badgeText: "#d97706" },
  info:     { bg: "#eff6ff", color: "#3b82f6", badge: "#dbeafe", badgeText: "#2563eb" },
};

// SVG Icons
const Icons = {
  search: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  moon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  bell: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  plus: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  sparkle: "✦",
  settings: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  alertTriangle: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m10.29 3.86-8.26 14A1 1 0 0 0 3 19.5h18a1 1 0 0 0 .87-1.5l-8.26-14a1 1 0 0 0-1.72 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  clock: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  check: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
  checkSm: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
  box: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>,
  boxSm: <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>,
  refresh: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.21"/></svg>,
  refreshSm: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.21"/></svg>,
  send: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  xCircle: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  person: <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
};

function AlertIcon({ type, icon }) {
  const c = colors[type];
  const iconEl = icon === "clock" ? Icons.clock : icon === "refresh" ? Icons.refresh : Icons.box;
  return (
    <div style={{
      width: 42, height: 42, borderRadius: 11, flexShrink: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: c.bg, color: c.color,
    }}>
      {iconEl}
    </div>
  );
}

function Badge({ type }) {
  const c = colors[type];
  return (
    <span style={{
      padding: "2px 10px", borderRadius: 50,
      fontSize: 11, fontWeight: 600,
      background: c.badge, color: c.badgeText,
    }}>
      {type}
    </span>
  );
}

function BtnPrimary({ icon, children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        background: hov ? "#2563eb" : "#3b82f6",
        color: "white", border: "none",
        padding: "7px 14px", borderRadius: 8,
        fontSize: 12, fontWeight: 600, cursor: "pointer",
        fontFamily: "inherit", transition: "background 0.2s",
      }}
    >
      {icon}{children}
    </button>
  );
}

function BtnSecondary({ icon, children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 5,
        background: hov ? "#f0f2f5" : "transparent",
        color: hov ? "#111827" : "#6b7280",
        border: "1px solid #e5e7eb",
        padding: "7px 14px", borderRadius: 8,
        fontSize: 12, fontWeight: 500, cursor: "pointer",
        fontFamily: "inherit", transition: "background 0.2s, color 0.2s",
      }}
    >
      {icon}{children}
    </button>
  );
}

function AlertCard({ alert, onDismiss, onResolve, onNavigate }) {
  const [resolved, setResolved] = useState(false);

  const handleResolve = () => {
    setResolved(true);
    setTimeout(() => onResolve(alert.id), 400);
  };

  const handleReorder = () => {
    if (onNavigate) {
      onNavigate("Reorder Items");
    }
  };

  return (
    <div style={{
      background: "white", border: "1px solid #e5e7eb",
      borderRadius: 14, padding: "20px 22px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      display: "flex", gap: 16, alignItems: "flex-start",
      opacity: resolved ? 0.4 : 1,
      transition: "opacity 0.3s",
      pointerEvents: resolved ? "none" : "auto",
    }}>
      <AlertIcon type={alert.type} icon={alert.icon} />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>{alert.title}</span>
          <Badge type={alert.type} />
        </div>
        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 10 }}>{alert.desc}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          {alert.meta.map((m, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#9ca3af" }}>
              {m.kind === "person" ? Icons.person : Icons.boxSm}
              {m.label}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {alert.actions.includes("reorder") && (
            <BtnPrimary icon={Icons.refreshSm} onClick={handleReorder}>Create Reorder</BtnPrimary>
          )}
          {alert.actions.includes("reminder") && (
            <BtnPrimary icon={Icons.send}>Send Reminder</BtnPrimary>
          )}
          {alert.actions.includes("resolve") && (
            <BtnSecondary icon={Icons.checkSm} onClick={handleResolve}>Resolve</BtnSecondary>
          )}
          {alert.actions.includes("dismiss") && (
            <BtnSecondary icon={Icons.xCircle} onClick={() => onDismiss(alert.id)}>Dismiss</BtnSecondary>
          )}
        </div>
      </div>
      <span style={{ fontSize: 12, color: "#9ca3af", flexShrink: 0 }}>{alert.time}</span>
    </div>
  );
}

export default function AIAlerts({ onNavigate, onLogout }) {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [activeTab, setActiveTab] = useState("All Alerts");
  const [search, setSearch] = useState("");

  const dismiss = (id) => setAlerts(a => a.filter(x => x.id !== id));
  const resolve = (id) => setAlerts(a => a.filter(x => x.id !== id));

  const tabMap = { "All Alerts": null, "Critical": "critical", "Warning": "warning", "Info": "info" };
  const filtered = alerts.filter(a => {
    const typeMatch = !tabMap[activeTab] || a.type === tabMap[activeTab];
    const searchMatch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.desc.toLowerCase().includes(search.toLowerCase());
    return typeMatch && searchMatch;
  });

  const counts = {
    active: alerts.length,
    critical: alerts.filter(a => a.type === "critical").length,
    warning: alerts.filter(a => a.type === "warning").length,
  };

  const stats = [
    { label: "Active Alerts", value: counts.active, iconType: "purple", icon: Icons.bell },
    { label: "Critical", value: counts.critical, iconType: "red", icon: Icons.alertTriangle },
    { label: "Warnings", value: counts.warning, iconType: "orange", icon: Icons.clock },
    { label: "Resolved Today", value: 1, iconType: "green", icon: Icons.check },
  ];

  const statColors = {
    purple: { bg: "#f5f3ff", color: "#8b5cf6" },
    red:    { bg: "#fef2f2", color: "#ef4444" },
    orange: { bg: "#fffbeb", color: "#f59e0b" },
    green:  { bg: "#ecfdf5", color: "#10b981" },
  };

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#f0f2f5", minHeight: "100vh" }}>

      {/* Topbar */}
      <div style={{ background: "white", borderBottom: "1px solid #e5e7eb", padding: "12px 24px", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ position: "relative", flex: 1, maxWidth: 420 }}>
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }}>{Icons.search}</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search medicines, orders, customers..."
            style={{
              width: "100%", padding: "9px 16px 9px 40px",
              border: "1px solid #e5e7eb", borderRadius: 50,
              fontSize: 14, fontFamily: "inherit", color: "#6b7280",
              background: "#f0f2f5", outline: "none",
            }}
          />
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          {[Icons.moon, Icons.bell].map((ic, i) => (
            <button key={i} style={{
              width: 38, height: 38, borderRadius: "50%", border: "none",
              background: "transparent", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#6b7280", position: "relative",
            }}>
              {ic}
              {i === 1 && <span style={{ position: "absolute", top: 6, right: 6, width: 8, height: 8, background: "#ef4444", borderRadius: "50%", border: "2px solid white" }} />}
            </button>
          ))}
          <button style={{
            background: "#3b82f6", color: "white", border: "none",
            padding: "9px 18px", borderRadius: 50,
            fontSize: 14, fontWeight: 600, fontFamily: "inherit",
            cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
          }}>
            {Icons.plus} New Sale
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ padding: "28px 32px", maxWidth: 1100 }}>

        {/* Page Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: "#8b5cf6", fontSize: 22 }}>{Icons.sparkle}</span>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>AI Alerts & Insights</h1>
            </div>
            <p style={{ fontSize: 13, color: "#6b7280", marginTop: 3 }}>Proactive alerts and AI-powered predictions</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{
              border: "1px solid #e5e7eb", background: "white",
              padding: "8px 16px", borderRadius: 50, fontSize: 13, fontWeight: 500,
              fontFamily: "inherit", cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
              color: "#111827",
            }}>
              {Icons.settings} Settings
            </button>
            <button style={{
              background: "#3b82f6", color: "white", border: "none",
              padding: "8px 18px", borderRadius: 50, fontSize: 13, fontWeight: 600,
              fontFamily: "inherit", cursor: "pointer",
            }}>
              Mark All Read
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
          {stats.map((s) => {
            const sc = statColors[s.iconType];
            return (
              <div key={s.label} style={{
                background: "white", border: "1px solid #e5e7eb", borderRadius: 14,
                padding: "18px 20px", display: "flex", alignItems: "center", gap: 14,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: sc.bg, color: sc.color }}>
                  {s.icon}
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: "#111827" }}>{s.value}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["All Alerts", "Critical", "Warning", "Info"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "7px 18px", borderRadius: 50,
                border: activeTab === tab ? "none" : "1px solid #e5e7eb",
                background: activeTab === tab ? "#3b82f6" : "white",
                color: activeTab === tab ? "white" : "#6b7280",
                fontSize: 13, fontWeight: 500, fontFamily: "inherit",
                cursor: "pointer", transition: "all 0.2s",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Alerts List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 0", color: "#9ca3af", fontSize: 14 }}>
              No alerts to show
            </div>
          ) : (
            filtered.map(alert => (
              <AlertCard key={alert.id} alert={alert} onDismiss={dismiss} onResolve={resolve} onNavigate={onNavigate} />
            ))
          )}
        </div>

      </div>
    </div>
  );
}
