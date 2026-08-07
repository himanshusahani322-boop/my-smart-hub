import React from "react";

const REACTION_EMOJIS = ["❤️", "👍", "😂", "😮", "😢", "🔥"];

export default function ReactionPicker({ onSelectReaction, onClose }) {
  return (
    <div className="reaction-popup" role="dialog" aria-label="Message reactions">
      {REACTION_EMOJIS.map((emoji) => (
        <button
          type="button"
          className="reaction-option"
          key={emoji}
          onClick={() => {
            onSelectReaction(emoji);
            if (onClose) onClose();
          }}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
