import React from "react";

export default function MessageActions({
  message,
  currentUserId,
  onReact,
  onReply,
  onEdit,
  onDelete,
  onCopy,
  onTranslate,
  onShowHistory,
  onClose,
}) {
  const isSender = message.author === "You";

  return (
    <div className="message-action-menu" role="menu">
      {/* Menu Options */}
      <button
        type="button"
        onClick={() => {
          onReply();
          onClose();
        }}
      >
        Reply
      </button>

      <button
        type="button"
        onClick={() => {
          onCopy();
          onClose();
        }}
      >
        Copy with Timestamp
      </button>

      <button
        type="button"
        onClick={() => {
          onTranslate();
          onClose();
        }}
      >
        Translate Message
      </button>

      {isSender && !message.deleted && (
        <button
          type="button"
          onClick={() => {
            onEdit();
            onClose();
          }}
        >
          Edit Message
        </button>
      )}

      {message.edited && message.editHistory && message.editHistory.length > 0 && (
        <button
          type="button"
          onClick={() => {
            onShowHistory();
            onClose();
          }}
        >
          View Edit History
        </button>
      )}

      {isSender && !message.deleted && (
        <button
          type="button"
          onClick={() => {
            onDelete();
            onClose();
          }}
          style={{ color: "#ff4d4d" }}
        >
          Delete Message
        </button>
      )}
    </div>
  );
}
