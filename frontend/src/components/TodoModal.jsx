import React, { useState, useEffect, useRef } from "react";

const TodoModal = ({ isOpen, onClose, onSubmit, todo }) => {
  const isEditing = !!todo;
  const [form, setForm] = useState({ title: "", description: "", priority: "medium" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const titleRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setForm(todo ? { title: todo.title || "", description: todo.description || "", priority: todo.priority || "medium" }
                   : { title: "", description: "", priority: "medium" });
      setError("");
      setTimeout(() => titleRef.current?.focus(), 100);
    }
  }, [isOpen, todo]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError("Please enter a title"); titleRef.current?.focus(); return; }
    setLoading(true);
    setError("");
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const priorities = [
    { value: "low", label: "Low", color: "#10b981", icon: "↓" },
    { value: "medium", label: "Medium", color: "#06b6d4", icon: "→" },
    { value: "high", label: "High", color: "#f97316", icon: "↑" },
  ];

  return (
    <>
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(6px)", zIndex: 1000, animation: "fadeIn 0.2s ease",
      }} />
      <div style={{
        position: "fixed", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 1001, width: "min(480px, calc(100vw - 32px))",
        animation: "scaleIn 0.25s ease",
      }}>
        <div className="glass-card" style={{ padding: "28px 28px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.25rem" }}>
                {isEditing ? "Edit Todo" : "New Todo"}
              </h2>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: 2 }}>
                {isEditing ? "Update your task details" : "What do you need to get done?"}
              </p>
            </div>
            <button onClick={onClose} className="btn btn-ghost btn-icon" style={{ fontSize: "1rem", padding: "8px" }}>✕</button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label" htmlFor="title">Title <span style={{ color: "var(--rose)" }}>*</span></label>
              <input ref={titleRef} id="title" name="title" type="text" className="input"
                placeholder="e.g. Review the project proposal"
                value={form.title} onChange={handleChange} maxLength={200} />
            </div>

            <div className="input-group" style={{ marginBottom: 16 }}>
              <label className="input-label" htmlFor="description">Description <span style={{ color: "var(--text-muted)" }}>(optional)</span></label>
              <textarea id="description" name="description" className="input"
                placeholder="Add more details..." value={form.description}
                onChange={handleChange} maxLength={500} rows={3}
                style={{ resize: "vertical", minHeight: 80 }} />
            </div>

            <div className="input-group" style={{ marginBottom: 24 }}>
              <label className="input-label">Priority</label>
              <div style={{ display: "flex", gap: 8 }}>
                {priorities.map((p) => (
                  <button key={p.value} type="button"
                    onClick={() => setForm((prev) => ({ ...prev, priority: p.value }))}
                    style={{
                      flex: 1, padding: "10px 8px", borderRadius: "var(--radius-md)",
                      border: `1.5px solid ${form.priority === p.value ? p.color : "var(--border-color)"}`,
                      background: form.priority === p.value ? `${p.color}18` : "var(--bg-input)",
                      color: form.priority === p.value ? p.color : "var(--text-secondary)",
                      cursor: "pointer", fontFamily: "var(--font-body)", fontWeight: 600,
                      fontSize: "0.82rem", transition: "all var(--transition-base)",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
                    }}>
                    <span>{p.icon}</span>{p.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div style={{
                padding: "10px 14px", background: "rgba(244,63,94,0.12)",
                border: "1px solid rgba(244,63,94,0.25)", borderRadius: "var(--radius-md)",
                color: "#fb7185", fontSize: "0.85rem", marginBottom: 16,
              }}>{error}</div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
              <button type="submit" disabled={loading} className="btn btn-primary" style={{ flex: 2 }}>
                {loading ? <><div className="spinner" style={{ width: 16, height: 16 }} />Saving...</>
                         : isEditing ? "Update Todo" : "+ Create Todo"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default TodoModal;