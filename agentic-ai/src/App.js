/**
 * App.js — MedFlow root router
 *
 * Screens:
 *   "login"       → Login.jsx
 *   "signup"      → Signup.jsx
 *   "dashboard"   → Dashboard.jsx        (protected - default after login)
 *   "inventory"   → MedFlowInventory.jsx (protected)
 *   "billing"     → Billing.jsx          (protected)
 *   "analytics"   → Analytics.jsx        (protected)
 *   "stock_ledger" → StockLedger.jsx     (protected)
 *   "ai-alerts"   → AIAlerts.jsx         (protected)
 */

import { useState } from "react";
import Login            from "./components/login";
import Signup           from "./components/signup";
import Dashboard        from "./components/Dashboard";
import MedFlowInventory from "./components/inventory";
import Billing          from "./components/billing";
import Analytics        from "./components/analytics";
import StockLedger      from "./components/stock_ledger";
import AIAlerts         from "./components/ai-alerts";
import Reorder          from "./components/reorder";
import CustomerHistory  from "./components/cust-hist";
import ProductMaster   from "./components/product-mastery";
import Navbar           from "./components/Navbar";

export default function App() {
  // "login" | "signup" | "dashboard" | "inventory" | "billing" | "analytics" | "stock_ledger" | "ai-alerts"
  const [screen, setScreen] = useState("login");
  const [user, setUser]     = useState(null);

  const handleLogin = (email) => {
    setUser(email);
    setScreen("dashboard");
  };

  const handleSignup = () => {
    // After signup redirect to login
    setScreen("login");
  };

  const handleLogout = () => {
    setUser(null);
    setScreen("login");
  };

  // Called from sidebar nav clicks inside protected pages
const handleNavigate = (label) => {
    const map = {
      "Dashboard": "dashboard",
      "Inventory": "inventory",
      "Billing":   "billing",
      "Analytics": "analytics",
      "Stock Ledger": "stock_ledger",
      "AI Alerts": "ai-alerts",
      "Reorder Items": "reorder",
      "Customer History": "cust-hist",
      "Product Master": "product-master",
    };
    if (map[label]) setScreen(map[label]);
  };

  // Get current page label for active state in navbar
  const getCurrentPageLabel = () => {
    const labels = {
      "dashboard": "Dashboard",
      "inventory": "Inventory",
      "billing": "Sales",
      "analytics": "Analytics",
      "stock_ledger": "Inventory",
      "ai-alerts": "AI Alerts",
      "reorder": "Reorder Items",
      "cust-hist": "Customer History",
      "product-master": "Product Master",
    };
    return labels[screen] || "Dashboard";
  };

  // ── Auth guard ──────────────────────────────────────────────────────────────
  if (!user) {
    if (screen === "signup") {
      return <Signup onNavigateToLogin={() => setScreen("login")} onSignup={handleSignup} />;
    }
    return <Login onNavigateToSignup={() => setScreen("signup")} onLogin={handleLogin} />;
  }

  // ── Protected routes ────────────────────────────────────────────────────────
  // Wrap content with Navbar
  const renderWithNavbar = (content) => (
    <div style={{ marginTop: '60px' }}>
      <Navbar 
        user={user} 
        onNavigate={handleNavigate} 
        onLogout={handleLogout}
        activePage={getCurrentPageLabel()}
      />
      <div style={{ padding: '20px' }}>
        {content}
      </div>
    </div>
  );

  if (screen === "dashboard") {
    return renderWithNavbar(<Dashboard user={user} onLogout={handleLogout} onNavigate={handleNavigate} />);
  }

  if (screen === "billing") {
    return renderWithNavbar(<Billing onNavigate={handleNavigate} onLogout={handleLogout} />);
  }

  if (screen === "analytics") {
    return renderWithNavbar(<Analytics onNavigate={handleNavigate} onLogout={handleLogout} />);
  }

if (screen === "stock_ledger") {
    return renderWithNavbar(<StockLedger onNavigate={handleNavigate} onLogout={handleLogout} />);
  }

  if (screen === "ai-alerts") {
    return renderWithNavbar(<AIAlerts onNavigate={handleNavigate} onLogout={handleLogout} />);
  }

  if (screen === "reorder") {
    return renderWithNavbar(<Reorder onNavigate={handleNavigate} onLogout={handleLogout} />);
  }

  if (screen === "cust-hist") {
    return renderWithNavbar(<CustomerHistory onNavigate={handleNavigate} onLogout={handleLogout} />);
  }

  if (screen === "product-master") {
    return renderWithNavbar(<ProductMaster onNavigate={handleNavigate} onLogout={handleLogout} />);
  }

  // Default protected: inventory
  return renderWithNavbar(<MedFlowInventory onNavigate={handleNavigate} onLogout={handleLogout} />);
}
