import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError("Please fill in all fields"); return; }
    setLoading(true);
    setError("");
    try {
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{ width: "100%", maxWidth: 420, animation: "scaleIn 0.4s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: "var(--gradient-primary)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.5rem",
            color: "white", margin: "0 auto 16px",
            boxShadow: "0 8px 24px rgba(6,182,212,0.4)",
            animation: "float 3s ease-in-out infinite",
          }}>N</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.75rem", marginBottom: 8, letterSpacing: "-0.03em" }}>
            Welcome back
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            Sign in to your <span className="text-gradient" style={{ fontWeight: 600 }}>Neural Arc</span> account
          </p>
        </div>

        <div className="glass-card" style={{ padding: "28px 28px 24px" }}>
          <form onSubmit={handleSubmit}>
            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label" htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" className="input"
                placeholder="you@example.com" value={form.email}
                onChange={handleChange} autoComplete="email" required />
            </div>
            <div className="input-group" style={{ marginBottom: 24 }}>
              <label className="input-label" htmlFor="password">Password</label>
              <input id="password" name="password" type="password" className="input"
                placeholder="••••••••" value={form.password}
                onChange={handleChange} autoComplete="current-password" required />
            </div>

            {error && (
              <div style={{
                padding: "10px 14px", background: "rgba(244,63,94,0.12)",
                border: "1px solid rgba(244,63,94,0.25)", borderRadius: "var(--radius-md)",
                color: "#fb7185", fontSize: "0.85rem", marginBottom: 16, animation: "fadeIn 0.2s ease",
              }}>{error}</div>
            )}

            <button type="submit" disabled={loading} className="btn btn-primary"
              style={{ width: "100%", height: 48, fontSize: "0.95rem" }}>
              {loading ? <><div className="spinner" />Signing in...</> : "Sign In →"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: "0.875rem", color: "var(--text-secondary)" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "var(--cyan)", fontWeight: 600 }}>Create one free →</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;