import React from "react";

export default function EditHistory({ history, onClose }) {
  if (!history || !history.length) return null;

  const formatTime = (timestamp) => {
    try {
      return new Date(timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    } catch {
      return "Unknown time";
    }
  };

  const formatDate = (timestamp) => {
    try {
      return new Date(timestamp).toLocaleDateString([], {
        month: "short",
        day: "numeric",
      });
    } catch {
      return "";
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h3>Edit History</h3>
            <p>View previous versions of this message.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close dialog">
            ×
          </button>
        </div>
        <div className="modal-body" style={{ maxHeight: "300px", overflowY: "auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {history.map((record, index) => (
              <div
                key={index}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                    marginBottom: "4px",
                  }}
                >
                  <span>Version {index + 1}</span>
                  <span>
                    {formatDate(record.editedAt)} {formatTime(record.editedAt)}
                  </span>
                </div>
                <p style={{ margin: 0, wordBreak: "break-word" }}>{record.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
