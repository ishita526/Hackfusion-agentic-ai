import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Signup({ onNavigateToLogin, onSignup }) {
  const [form, setForm] = useState({
    fullName: "", email: "", role: "Pharmacist", password: "", confirm: "",
  });
  const [showPass, setShowPass]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors]         = useState({});
  const [loading, setLoading]       = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.fullName.trim())              e.fullName = "Full name is required.";
    if (!form.email.includes("@"))          e.email    = "Enter a valid email.";
    if (form.password.length < 6)          e.password = "Password must be at least 6 characters.";
    if (form.password !== form.confirm)    e.confirm  = "Passwords do not match.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    
    try {
      // Firebase authentication - create user with email and password
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
      const user = userCredential.user;
      // User created successfully - call onSignup callback
      onSignup && onSignup(user.email);
    } catch (err) {
      // Handle Firebase errors
      const errMsg = {};
      switch (err.code) {
        case "auth/email-already-in-use":
          errMsg.email = "This email is already registered.";
          break;
        case "auth/invalid-email":
          errMsg.email = "Invalid email address.";
          break;
        case "auth/weak-password":
          errMsg.password = "Password is too weak.";
          break;
        case "auth/operation-not-allowed":
          errMsg.email = "Operation not allowed. Please contact support.";
          break;
        default:
          errMsg.email = "Failed to create account. Please try again.";
      }
      setErrors(errMsg);
      setLoading(false);
    }
  };

  const FieldError = ({ field }) =>
    errors[field] ? <span style={styles.fieldError}>{errors[field]}</span> : null;

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6)                   s++;
    if (p.length >= 10)                  s++;
    if (/[A-Z]/.test(p))                 s++;
    if (/[0-9]/.test(p))                 s++;
    if (/[^A-Za-z0-9]/.test(p))         s++;
    return Math.min(s, 4);
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#EF5350", "#FFA726", "#66BB6A", "#2E7D32"][strength];

  return (
    <div style={styles.page}>
      {/* Left panel */}
      <div style={styles.left}>
        <div style={styles.brand}>
          <div style={styles.logo}>M</div>
          <div>
            <div style={styles.brandName}>MedFlow</div>
            <div style={styles.brandTag}>Pharmacy AI</div>
          </div>
        </div>
        <div style={styles.heroText}>
          <h2 style={styles.heroHeading}>Join the future<br />of pharmacy.</h2>
          <p style={styles.heroSub}>Set up your account and start managing inventory smarter from day one.</p>
          <div style={styles.featureList}>
            {["Real-time stock alerts", "CSV-powered sales sync", "Patient history tracking", "AI-powered insights"].map(f => (
              <div key={f} style={styles.featureItem}>
                <div style={styles.checkIcon}>
                  <svg width="10" height="10" viewBox="0 0 12 10" fill="none">
                    <path d="M1 5l3.5 3.5L11 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span style={styles.featureText}>{f}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={styles.dots}>
          {[...Array(12)].map((_, i) => (
            <div key={i} style={{ ...styles.dot, opacity: 0.08 + (i % 4) * 0.06 }} />
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div style={styles.right}>
        <div style={styles.card}>
          <h1 style={styles.title}>Create account</h1>
          <p style={styles.subtitle}>Get started with MedFlow today</p>

          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Full name */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Full name</label>
              <input type="text" value={form.fullName} onChange={e => set("fullName", e.target.value)}
                placeholder="Dr. Priya Sharma"
                style={{ ...styles.input, borderColor: errors.fullName ? "#EF5350" : "#E0E0E0" }}
                onFocus={e => e.target.style.borderColor = errors.fullName ? "#EF5350" : "#1976D2"}
                onBlur={e => e.target.style.borderColor = errors.fullName ? "#EF5350" : "#E0E0E0"}
              />
              <FieldError field="fullName" />
            </div>

            {/* Email */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email address</label>
              <input type="email" value={form.email} onChange={e => set("email", e.target.value)}
                placeholder="you@pharmacy.com"
                style={{ ...styles.input, borderColor: errors.email ? "#EF5350" : "#E0E0E0" }}
                onFocus={e => e.target.style.borderColor = errors.email ? "#EF5350" : "#1976D2"}
                onBlur={e => e.target.style.borderColor = errors.email ? "#EF5350" : "#E0E0E0"}
                autoComplete="email"
              />
              <FieldError field="email" />
            </div>

            {/* Role */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Role</label>
              <select value={form.role} onChange={e => set("role", e.target.value)} style={styles.select}>
                {["Admin", "Pharmacist", "Billing Staff", "Inventory Manager"].map(r => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>

            {/* Password */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <div style={{ position: "relative" }}>
                <input type={showPass ? "text" : "password"} value={form.password}
                  onChange={e => set("password", e.target.value)}
                  placeholder="Min. 6 characters"
                  style={{ ...styles.input, paddingRight: 44, borderColor: errors.password ? "#EF5350" : "#E0E0E0" }}
                  onFocus={e => e.target.style.borderColor = errors.password ? "#EF5350" : "#1976D2"}
                  onBlur={e => e.target.style.borderColor = errors.password ? "#EF5350" : "#E0E0E0"}
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowPass(s => !s)} style={styles.eyeBtn}>
                  {showPass
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
              {/* Strength bar */}
              {form.password && (
                <div style={{ marginTop: 6 }}>
                  <div style={{ display: "flex", gap: 4 }}>
                    {[1,2,3,4].map(i => (
                      <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= strength ? strengthColor : "#E0E0E0", transition: "background 0.3s" }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 11, color: strengthColor, fontWeight: 600, marginTop: 4, display: "block" }}>{strengthLabel}</span>
                </div>
              )}
              <FieldError field="password" />
            </div>

            {/* Confirm password */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Confirm password</label>
              <div style={{ position: "relative" }}>
                <input type={showConfirm ? "text" : "password"} value={form.confirm}
                  onChange={e => set("confirm", e.target.value)}
                  placeholder="Re-enter your password"
                  style={{ ...styles.input, paddingRight: 44, borderColor: errors.confirm ? "#EF5350" : "#E0E0E0" }}
                  onFocus={e => e.target.style.borderColor = errors.confirm ? "#EF5350" : "#1976D2"}
                  onBlur={e => e.target.style.borderColor = errors.confirm ? "#EF5350" : "#E0E0E0"}
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowConfirm(s => !s)} style={styles.eyeBtn}>
                  {showConfirm
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
              <FieldError field="confirm" />
            </div>

            <button type="submit" disabled={loading}
              style={{ ...styles.submitBtn, opacity: loading ? 0.7 : 1 }}>
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p style={styles.switchText}>
            Already have an account?{" "}
            <span style={styles.switchLink} onClick={onNavigateToLogin}>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex", height: "100vh", fontFamily: "'DM Sans','Segoe UI',sans-serif", overflow: "hidden",
  },
  left: {
    width: "42%", background: "linear-gradient(160deg, #0D47A1 0%, #1976D2 60%, #42A5F5 100%)",
    display: "flex", flexDirection: "column", justifyContent: "space-between",
    padding: "48px 52px", position: "relative", overflow: "hidden",
  },
  brand: { display: "flex", alignItems: "center", gap: 12 },
  logo: {
    width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.2)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 22, fontWeight: 800, color: "#fff", backdropFilter: "blur(8px)",
    border: "1px solid rgba(255,255,255,0.3)",
  },
  brandName: { fontWeight: 800, fontSize: 20, color: "#fff", lineHeight: 1 },
  brandTag:  { fontSize: 12, color: "rgba(255,255,255,0.65)", marginTop: 3 },
  heroText:  { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" },
  heroHeading: { fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 800, color: "#fff", lineHeight: 1.15, margin: 0, marginBottom: 14 },
  heroSub:     { fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.6, maxWidth: 300, margin: 0, marginBottom: 28 },
  featureList: { display: "flex", flexDirection: "column", gap: 12 },
  featureItem: { display: "flex", alignItems: "center", gap: 10 },
  checkIcon:   { width: 20, height: 20, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  featureText: { fontSize: 13, color: "rgba(255,255,255,0.85)", fontWeight: 500 },
  dots: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, width: 100 },
  dot:  { width: 6, height: 6, borderRadius: "50%", background: "#fff" },
  right: {
    flex: 1, background: "#F8F9FC", display: "flex", alignItems: "center", justifyContent: "center",
    padding: "40px 32px", overflowY: "auto",
  },
  card: {
    background: "#fff", borderRadius: 20, padding: "40px 40px", width: "100%", maxWidth: 420,
    boxShadow: "0 8px 40px rgba(0,0,0,0.08)", border: "1px solid #F0F0F0",
  },
  title:    { fontSize: 26, fontWeight: 800, color: "#1A237E", margin: 0, marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#9E9E9E", margin: 0, marginBottom: 28 },
  form:       { display: "flex", flexDirection: "column", gap: 16 },
  fieldGroup: { display: "flex", flexDirection: "column", gap: 6 },
  label:      { fontSize: 13, fontWeight: 600, color: "#424242" },
  input: {
    width: "100%", padding: "11px 14px", border: "1.5px solid #E0E0E0",
    borderRadius: 10, fontSize: 14, outline: "none", fontFamily: "inherit",
    color: "#212121", background: "#fff", transition: "border-color 0.2s",
    boxSizing: "border-box",
  },
  select: {
    width: "100%", padding: "11px 14px", border: "1.5px solid #E0E0E0",
    borderRadius: 10, fontSize: 14, outline: "none", fontFamily: "inherit",
    color: "#212121", background: "#fff", cursor: "pointer", boxSizing: "border-box",
  },
  eyeBtn: {
    position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
    border: "none", background: "none", cursor: "pointer", padding: 4,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  fieldError: { fontSize: 11, color: "#EF5350", fontWeight: 600 },
  submitBtn: {
    width: "100%", padding: "13px 0", background: "#1976D2", color: "#fff",
    border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700,
    cursor: "pointer", fontFamily: "inherit", marginTop: 4,
  },
  switchText: { textAlign: "center", fontSize: 14, color: "#616161", margin: "20px 0 0" },
  switchLink: { color: "#1976D2", fontWeight: 700, cursor: "pointer" },
};
