import React from "react";

const StatsCard = ({ label, value, icon, gradient, delay = 0 }) => (
  <div
    style={{
      padding: "18px 20px",
      background: "var(--bg-card)",
      backdropFilter: "blur(20px)",
      border: "1px solid var(--border-color)",
      borderRadius: "var(--radius-lg)",
      animation: `fadeIn 0.4s ease ${delay}s both`,
      transition: "all var(--transition-base)",
      position: "relative",
      overflow: "hidden",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-2px)";
      e.currentTarget.style.boxShadow = "0 8px 32px rgba(6,182,212,0.15)";
      e.currentTarget.style.borderColor = "var(--cyan)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
      e.currentTarget.style.borderColor = "var(--border-color)";
    }}
  >
    <div style={{
      position: "absolute", top: -20, right: -20,
      width: 80, height: 80, borderRadius: "50%",
      background: gradient, opacity: 0.15, filter: "blur(20px)",
    }} />
    <div style={{ position: "relative" }}>
      <div style={{ fontSize: "1.5rem", marginBottom: 8 }}>{icon}</div>
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2rem",
        lineHeight: 1, background: gradient,
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        backgroundClip: "text", marginBottom: 4,
      }}>
        {value}
      </div>
      <p style={{
        fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)",
        textTransform: "uppercase", letterSpacing: "0.07em",
      }}>
        {label}
      </p>
    </div>
  </div>
);

export default StatsCard;