import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { setError("Please fill in all fields"); return; }
    if (form.name.trim().length < 2) { setError("Name must be at least 2 characters"); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true); setError("");
    try {
      await register(form.name.trim(), form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{ width: "100%", maxWidth: 420, animation: "scaleIn 0.4s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16, background: "var(--gradient-accent)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.5rem",
            color: "white", margin: "0 auto 16px",
            boxShadow: "0 8px 24px rgba(249,115,22,0.4)", animation: "float 3s ease-in-out infinite",
          }}>✦</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.75rem", marginBottom: 8, letterSpacing: "-0.03em" }}>
            Create account
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            Join <span className="text-gradient-orange" style={{ fontWeight: 600 }}>Neural Arc</span> and start organizing
          </p>
        </div>

        <div className="glass-card" style={{ padding: "28px 28px 24px" }}>
          <form onSubmit={handleSubmit}>
            <div className="input-group" style={{ marginBottom: 14 }}>
              <label className="input-label" htmlFor="name">Your Name</label>
              <input id="name" name="name" type="text" className="input"
                placeholder="Anshul Kumar" value={form.name}
                onChange={handleChange} autoComplete="name" required />
            </div>
            <div className="input-group" style={{ marginBottom: 14 }}>
              <label className="input-label" htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" className="input"
                placeholder="you@example.com" value={form.email}
                onChange={handleChange} autoComplete="email" required />
            </div>
            <div className="input-group" style={{ marginBottom: 24 }}>
              <label className="input-label" htmlFor="password">Password</label>
              <input id="password" name="password" type="password" className="input"
                placeholder="Min. 6 characters" value={form.password}
                onChange={handleChange} autoComplete="new-password" required />
              {form.password.length > 0 && (
                <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                  {[1, 2, 3].map((i) => (
                    <div key={i} style={{
                      flex: 1, height: 3, borderRadius: 2,
                      background: form.password.length < 6 ? (i === 1 ? "var(--rose)" : "var(--border-color)")
                               : form.password.length < 10 ? (i <= 2 ? "var(--orange)" : "var(--border-color)")
                               : "var(--emerald)",
                      transition: "background var(--transition-base)",
                    }} />
                  ))}
                </div>
              )}
            </div>

            {error && (
              <div style={{
                padding: "10px 14px", background: "rgba(244,63,94,0.12)",
                border: "1px solid rgba(244,63,94,0.25)", borderRadius: "var(--radius-md)",
                color: "#fb7185", fontSize: "0.85rem", marginBottom: 16,
              }}>{error}</div>
            )}

            <button type="submit" disabled={loading} className="btn btn-primary"
              style={{ width: "100%", height: 48, fontSize: "0.95rem",
                background: "var(--gradient-accent)", boxShadow: "0 4px 16px rgba(249,115,22,0.3)" }}>
              {loading ? <><div className="spinner" />Creating account...</> : "Create Account →"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: "0.875rem", color: "var(--text-secondary)" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "var(--cyan)", fontWeight: 600 }}>Sign in →</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;