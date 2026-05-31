import React, { useState } from "react";

const PRIORITY_COLORS = {
  high:   { bg: "rgba(249,115,22,0.12)",  color: "#f97316", border: "rgba(249,115,22,0.3)",  dot: "#f97316" },
  medium: { bg: "rgba(6,182,212,0.12)",   color: "#06b6d4", border: "rgba(6,182,212,0.3)",   dot: "#06b6d4" },
  low:    { bg: "rgba(16,185,129,0.12)",  color: "#10b981", border: "rgba(16,185,129,0.3)",  dot: "#10b981" },
};

const TodoCard = ({ todo, onToggle, onEdit, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const [hovered, setHovered] = useState(false);

  const priority = PRIORITY_COLORS[todo.priority] || PRIORITY_COLORS.medium;

  const handleToggle = async () => {
    if (isToggling) return;
    setIsToggling(true);
    try { await onToggle(todo._id); } finally { setIsToggling(false); }
  };

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try { await onDelete(todo._id); } catch { setIsDeleting(false); }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "flex-start", gap: 14,
        padding: "16px 18px",
        background: hovered ? "var(--bg-card-hover)" : "var(--bg-card)",
        backdropFilter: "blur(20px)",
        border: `1px solid ${hovered ? "var(--cyan)" : "var(--border-color)"}`,
        borderRadius: "var(--radius-lg)",
        boxShadow: hovered ? "0 4px 24px rgba(6,182,212,0.12)" : "var(--shadow-sm)",
        transition: "all var(--transition-base)",
        opacity: isDeleting ? 0.4 : 1,
        transform: isDeleting ? "scale(0.96)" : "scale(1)",
        animation: "fadeIn 0.3s ease forwards",
        position: "relative", overflow: "hidden",
      }}
    >
      {todo.completed && (
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 3,
          background: "var(--gradient-primary)", borderRadius: "3px 0 0 3px",
        }} />
      )}

      {/* Checkbox */}
      <button
        onClick={handleToggle} disabled={isToggling}
        style={{
          width: 24, height: 24, borderRadius: 7,
          border: todo.completed ? "2px solid var(--emerald)" : "2px solid var(--border-color)",
          background: todo.completed ? "var(--gradient-primary)" : "transparent",
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, marginTop: 2, transition: "all var(--transition-base)",
          boxShadow: todo.completed ? "0 2px 8px rgba(16,185,129,0.4)" : "none",
          transform: isToggling ? "scale(0.85)" : "scale(1)",
        }}
      >
        {todo.completed && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.95rem",
          color: todo.completed ? "var(--text-muted)" : "var(--text-primary)",
          textDecoration: todo.completed ? "line-through" : "none",
          marginBottom: 4, lineHeight: 1.4, wordBreak: "break-word",
          transition: "color var(--transition-base)",
        }}>
          {todo.title}
        </p>
        {todo.description && (
          <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: 8, lineHeight: 1.5, wordBreak: "break-word" }}>
            {todo.description}
          </p>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "2px 8px", borderRadius: "var(--radius-full)",
            fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
            background: priority.bg, color: priority.color, border: `1px solid ${priority.border}`,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: priority.dot }} />
            {todo.priority}
          </span>
          <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{formatDate(todo.createdAt)}</span>
          {todo.completed && <span style={{ fontSize: "0.7rem", color: "var(--emerald)", fontWeight: 600 }}>✓ Done</span>}
        </div>
      </div>

      {/* Actions */}
      <div style={{
        display: "flex", gap: 4,
        opacity: hovered ? 1 : 0,
        transform: hovered ? "translateX(0)" : "translateX(8px)",
        transition: "all var(--transition-base)", flexShrink: 0,
      }}>
        {[
          { label: "✏️", title: "Edit", onClick: () => onEdit(todo), hoverColor: "var(--cyan)", hoverBg: "rgba(6,182,212,0.1)" },
          { label: "🗑️", title: "Delete", onClick: handleDelete, hoverColor: "var(--rose)", hoverBg: "rgba(244,63,94,0.1)" },
        ].map((btn) => (
          <button
            key={btn.title} onClick={btn.onClick} title={btn.title}
            style={{
              width: 30, height: 30, borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-color)", background: "var(--bg-input)",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.75rem", color: "var(--text-secondary)", transition: "all var(--transition-fast)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = btn.hoverColor; e.currentTarget.style.color = btn.hoverColor; e.currentTarget.style.background = btn.hoverBg; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-color)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "var(--bg-input)"; }}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TodoCard;