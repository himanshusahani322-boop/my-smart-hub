import React from "react";

export default function ReplyPreview({ replyTarget, onCancel }) {
  if (!replyTarget) return null;

  return (
    <div className="reply-preview">
      <span>↩ Replying to: {replyTarget.author}</span>
      <p>{replyTarget.text || replyTarget.fileName || "Media file"}</p>
      <button type="button" onClick={onCancel} aria-label="Cancel reply">
        Cancel
      </button>
    </div>
  );
}
