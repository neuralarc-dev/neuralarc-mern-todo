import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      padding: "0 24px", height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: "var(--glass-bg)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      borderBottom: "1px solid var(--border-color)",
      transition: "background var(--transition-slow)",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: "var(--gradient-primary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1rem",
          color: "white", boxShadow: "0 4px 12px rgba(6,182,212,0.4)",
        }}>N</div>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.02em" }}>
          Neural <span className="text-gradient">Arc</span>
        </span>
      </div>

      {/* Right Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button onClick={toggleTheme} className="btn btn-ghost btn-icon"
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          style={{ fontSize: "1.1rem", padding: "8px" }}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <div style={{ position: "relative" }}>
          <button
            onClick={() => setShowUserMenu((v) => !v)}
            style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "6px 12px 6px 6px",
              background: "var(--bg-card)", border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-full)", cursor: "pointer",
              color: "var(--text-primary)", transition: "all var(--transition-base)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--cyan)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-color)"; }}
          >
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: "var(--gradient-primary)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.8rem",
              color: "white", flexShrink: 0,
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: "0.875rem", color: "var(--text-primary)" }}>
              {user?.name}
            </span>
            <span style={{ color: "var(--text-secondary)", fontSize: "0.75rem",
              transform: showUserMenu ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform var(--transition-base)" }}>▾</span>
          </button>

          {showUserMenu && (
            <div className="glass-card animate-scale-in" style={{
              position: "absolute", top: "calc(100% + 8px)", right: 0,
              minWidth: 200, padding: "8px", zIndex: 200, transformOrigin: "top right",
            }}>
              <div style={{ padding: "10px 12px 12px", borderBottom: "1px solid var(--border-color)", marginBottom: 6 }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem" }}>{user?.name}</p>
                <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: 2 }}>{user?.email}</p>
              </div>
              <button
                onClick={() => { setShowUserMenu(false); logout(); }}
                style={{
                  width: "100%", padding: "8px 12px",
                  display: "flex", alignItems: "center", gap: 8,
                  background: "transparent", border: "none",
                  borderRadius: "var(--radius-sm)", cursor: "pointer",
                  color: "var(--rose)", fontSize: "0.875rem",
                  fontFamily: "var(--font-body)", fontWeight: 500, textAlign: "left",
                  transition: "background var(--transition-fast)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(244,63,94,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <span>→</span> Sign out
              </button>
            </div>
          )}
        </div>
      </div>

      {showUserMenu && (
        <div style={{ position: "fixed", inset: 0, zIndex: 150 }}
          onClick={() => setShowUserMenu(false)} />
      )}
    </nav>
  );
};

export default Navbar;