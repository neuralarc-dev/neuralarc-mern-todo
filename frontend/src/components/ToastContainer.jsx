import React from "react";

const Toast = ({ toast, onRemove }) => (
  <div className={`toast toast-${toast.type}`} onClick={() => onRemove(toast.id)}
    style={{ cursor: "pointer" }}>
    <span style={{
      width: 22, height: 22, borderRadius: "50%",
      background: toast.type === "success" ? "rgba(16,185,129,0.3)" : "rgba(244,63,94,0.3)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "0.75rem", fontWeight: 700, flexShrink: 0,
    }}>
      {toast.type === "success" ? "✓" : "✕"}
    </span>
    <span>{toast.message}</span>
  </div>
);

const ToastContainer = ({ toasts, removeToast }) => {
  if (toasts.length === 0) return null;
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  );
};

export default ToastContainer;