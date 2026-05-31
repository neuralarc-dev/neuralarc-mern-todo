import React, { useState, useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import useTodos from "../hooks/useTodos";
import useToast from "../hooks/useToast";
import Navbar from "../components/Navbar";
import TodoCard from "../components/TodoCard";
import TodoModal from "../components/TodoModal";
import StatsCard from "../components/StatsCard";
import ToastContainer from "../components/ToastContainer";

const Dashboard = () => {
  const { user } = useAuth();
  const { todos, loading, error, createTodo, updateTodo, toggleTodo, deleteTodo, stats } = useTodos();
  const { toasts, addToast, removeToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const statusMatch = activeFilter === "all"
        || (activeFilter === "active" && !todo.completed)
        || (activeFilter === "completed" && todo.completed);
      const priorityMatch = priorityFilter === "all" || todo.priority === priorityFilter;
      return statusMatch && priorityMatch;
    });
  }, [todos, activeFilter, priorityFilter]);

  const handleOpenCreate = () => { setEditingTodo(null); setIsModalOpen(true); };
  const handleOpenEdit = (todo) => { setEditingTodo(todo); setIsModalOpen(true); };
  const handleCloseModal = () => { setIsModalOpen(false); setEditingTodo(null); };

  const handleSubmitTodo = async (formData) => {
    if (editingTodo) {
      await updateTodo(editingTodo._id, formData);
      addToast("Todo updated successfully!", "success");
    } else {
      await createTodo(formData);
      addToast("Todo created! 🎉", "success");
    }
  };

  const handleToggle = async (id) => {
    try { const result = await toggleTodo(id); addToast(result.message, "success"); }
    catch { addToast("Failed to update todo", "error"); }
  };

  const handleDelete = async (id) => {
    try { await deleteTodo(id); addToast("Todo deleted", "success"); }
    catch { addToast("Failed to delete todo", "error"); }
  };

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  const filterTabs = [
    { key: "all", label: "All", count: stats.total },
    { key: "active", label: "Active", count: stats.pending },
    { key: "completed", label: "Done", count: stats.completed },
  ];

  const priorityOptions = [
    { value: "all", label: "All priorities" },
    { value: "high", label: "🔥 High" },
    { value: "medium", label: "💧 Medium" },
    { value: "low", label: "🌿 Low" },
  ];

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />

      <main style={{ maxWidth: 820, margin: "0 auto", padding: "32px 24px 60px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32, gap: 16 }}>
          <div style={{ animation: "slideInLeft 0.4s ease" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
              {getGreeting()},
            </p>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.5rem, 4vw, 2.2rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              <span className="text-gradient">{user?.name?.split(" ")[0]}</span>
              <span style={{ display: "block", color: "var(--text-primary)" }}>Here's your day.</span>
            </h1>
          </div>
          <button onClick={handleOpenCreate} className="btn btn-primary"
            style={{ flexShrink: 0, animation: "fadeIn 0.5s ease 0.1s both" }}>
            <span style={{ fontSize: "1.1rem", lineHeight: 1 }}>+</span> New Todo
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
          <StatsCard label="Total"  value={stats.total}     icon="📋" gradient="linear-gradient(135deg, #06b6d4, #22d3ee)" delay={0.05} />
          <StatsCard label="Done"   value={stats.completed} icon="✅" gradient="linear-gradient(135deg, #10b981, #34d399)" delay={0.1}  />
          <StatsCard label="Active" value={stats.pending}   icon="⚡" gradient="linear-gradient(135deg, #f97316, #fb923c)" delay={0.15} />
          <StatsCard label="Urgent" value={stats.high}      icon="🔥" gradient="linear-gradient(135deg, #f43f5e, #fb7185)" delay={0.2}  />
        </div>

        {/* Filters */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 20, flexWrap: "wrap", animation: "fadeIn 0.4s ease 0.2s both" }}>
          <div style={{ display: "flex", gap: 4, background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-lg)", padding: 4 }}>
            {filterTabs.map((tab) => (
              <button key={tab.key} onClick={() => setActiveFilter(tab.key)}
                style={{
                  padding: "6px 14px", borderRadius: "var(--radius-md)", border: "none",
                  background: activeFilter === tab.key ? "var(--gradient-primary)" : "transparent",
                  color: activeFilter === tab.key ? "white" : "var(--text-secondary)",
                  fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.82rem",
                  cursor: "pointer", transition: "all var(--transition-base)",
                  display: "flex", alignItems: "center", gap: 6,
                  boxShadow: activeFilter === tab.key ? "0 2px 8px rgba(6,182,212,0.3)" : "none",
                }}>
                {tab.label}
                <span style={{
                  fontSize: "0.72rem", opacity: 0.7,
                  background: activeFilter === tab.key ? "rgba(255,255,255,0.2)" : "var(--bg-input)",
                  padding: "1px 6px", borderRadius: 10, color: "inherit",
                }}>{tab.count}</span>
              </button>
            ))}
          </div>

          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}
            className="input select"
            style={{ width: "auto", minWidth: 150, height: 40, padding: "0 36px 0 14px" }}>
            {priorityOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Todo List */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{
                height: 72, background: "var(--bg-card)", borderRadius: "var(--radius-lg)",
                border: "1px solid var(--border-color)",
                animation: "shimmer 1.5s ease infinite",
                backgroundImage: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)",
                backgroundSize: "200% 100%",
              }} />
            ))}
          </div>
        ) : error ? (
          <div className="glass-card" style={{ padding: 32, textAlign: "center" }}>
            <span style={{ fontSize: "2rem", display: "block", marginBottom: 12 }}>⚠️</span>
            <p style={{ color: "var(--rose)", fontWeight: 600 }}>{error}</p>
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">{activeFilter === "completed" ? "🎉" : "✨"}</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", marginBottom: 8 }}>
              {activeFilter === "completed" ? "No completed todos yet"
               : activeFilter === "active" ? "No active todos!" : "Your list is empty"}
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: 20 }}>
              {activeFilter === "completed" ? "Complete some tasks to see them here."
               : "Ready to be productive? Add your first todo!"}
            </p>
            {activeFilter !== "completed" && (
              <button onClick={handleOpenCreate} className="btn btn-primary">+ Add Todo</button>
            )}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filteredTodos.map((todo) => (
              <TodoCard key={todo._id} todo={todo}
                onToggle={handleToggle} onEdit={handleOpenEdit} onDelete={handleDelete} />
            ))}
            <p style={{ textAlign: "center", fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 8, paddingTop: 12, borderTop: "1px solid var(--border-color)" }}>
              Showing {filteredTodos.length} of {todos.length} todos
            </p>
          </div>
        )}
      </main>

      <TodoModal isOpen={isModalOpen} onClose={handleCloseModal} onSubmit={handleSubmitTodo} todo={editingTodo} />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default Dashboard;