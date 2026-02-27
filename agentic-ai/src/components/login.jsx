import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login({ onNavigateToSignup, onLogin }) {
  const [form, setForm]     = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    
    try {
      // Firebase authentication
      const userCredential = await signInWithEmailAndPassword(auth, form.email, form.password);
      const user = userCredential.user;
      onLogin && onLogin(user.email);
    } catch (err) {
      // Handle Firebase errors
      switch (err.code) {
        case "auth/invalid-email":
          setError("Invalid email address.");
          break;
        case "auth/user-disabled":
          setError("This account has been disabled.");
          break;
        case "auth/user-not-found":
          setError("No account found with this email.");
          break;
        case "auth/wrong-password":
          setError("Incorrect password.");
          break;
        case "auth/invalid-credential":
          setError("Invalid email or password.");
          break;
        default:
          setError("Failed to sign in. Please try again.");
      }
      setLoading(false);
    }
  };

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
          <h2 style={styles.heroHeading}>Smart inventory,<br />seamless care.</h2>
          <p style={styles.heroSub}>Real-time stock tracking and patient history — all in one place.</p>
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
          <h1 style={styles.title}>Welcome back</h1>
          <p style={styles.subtitle}>Sign in to your MedFlow account</p>

          {error && <div style={styles.errorBox}>{error}</div>}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email address</label>
              <input
                type="email"
                value={form.email}
                onChange={e => set("email", e.target.value)}
                placeholder="admin@medflow.com"
                style={styles.input}
                onFocus={e => e.target.style.borderColor = "#1976D2"}
                onBlur={e => e.target.style.borderColor = "#E0E0E0"}
                autoComplete="email"
              />
            </div>

            <div style={styles.fieldGroup}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <label style={styles.label}>Password</label>
                <span style={styles.forgot} onClick={() => {}}>Forgot password?</span>
              </div>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={e => set("password", e.target.value)}
                  placeholder="Enter your password"
                  style={{ ...styles.input, paddingRight: 44 }}
                  onFocus={e => e.target.style.borderColor = "#1976D2"}
                  onBlur={e => e.target.style.borderColor = "#E0E0E0"}
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  style={styles.eyeBtn}>
                  {showPass ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} style={{ ...styles.submitBtn, opacity: loading ? 0.7 : 1 }}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <div style={styles.divider}><span style={styles.dividerText}>or</span></div>

          <p style={styles.switchText}>
            Don't have an account?{" "}
            <span style={styles.switchLink} onClick={onNavigateToSignup}>Create account</span>
          </p>

          <p style={styles.hint}>Demo: admin@medflow.com / admin123</p>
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
  heroHeading: { fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.15, margin: 0, marginBottom: 16 },
  heroSub:   { fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: 1.6, maxWidth: 320, margin: 0 },
  dots: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, width: 100 },
  dot:  { width: 6, height: 6, borderRadius: "50%", background: "#fff" },
  right: {
    flex: 1, background: "#F8F9FC", display: "flex", alignItems: "center", justifyContent: "center",
    padding: "40px 32px",
  },
  card: {
    background: "#fff", borderRadius: 20, padding: "44px 40px", width: "100%", maxWidth: 420,
    boxShadow: "0 8px 40px rgba(0,0,0,0.08)", border: "1px solid #F0F0F0",
  },
  title:    { fontSize: 26, fontWeight: 800, color: "#1A237E", margin: 0, marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#9E9E9E", margin: 0, marginBottom: 28 },
  errorBox: {
    background: "#FFEBEE", border: "1px solid #FFCDD2", borderRadius: 8,
    padding: "10px 14px", marginBottom: 20, color: "#C62828", fontSize: 13,
  },
  form:       { display: "flex", flexDirection: "column", gap: 20 },
  fieldGroup: { display: "flex", flexDirection: "column", gap: 6 },
  label:      { fontSize: 13, fontWeight: 600, color: "#424242" },
  input: {
    width: "100%", padding: "11px 14px", border: "1.5px solid #E0E0E0",
    borderRadius: 10, fontSize: 14, outline: "none", fontFamily: "inherit",
    color: "#212121", background: "#fff", transition: "border-color 0.2s",
    boxSizing: "border-box",
  },
  eyeBtn: {
    position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
    border: "none", background: "none", cursor: "pointer", padding: 4,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  forgot: { fontSize: 12, color: "#1976D2", cursor: "pointer", fontWeight: 600 },
  submitBtn: {
    width: "100%", padding: "13px 0", background: "#1976D2", color: "#fff",
    border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700,
    cursor: "pointer", transition: "background 0.2s", marginTop: 4,
    fontFamily: "inherit",
  },
  divider: {
    display: "flex", alignItems: "center", gap: 12, margin: "24px 0 20px",
    borderTop: "1px solid #F0F0F0",
  },
  dividerText: { fontSize: 12, color: "#BDBDBD", background: "#fff", padding: "0 8px", marginTop: -14 },
  switchText: { textAlign: "center", fontSize: 14, color: "#616161", margin: 0 },
  switchLink: { color: "#1976D2", fontWeight: 700, cursor: "pointer" },
  hint: { textAlign: "center", fontSize: 11, color: "#BDBDBD", marginTop: 16 },
};
