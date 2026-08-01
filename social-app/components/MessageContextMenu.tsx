import React from 'react';

// Define action types
export type MessageAction = 'copy' | 'reply' | 'edit' | 'delete';

const menuItems: { id: MessageAction; label: string }[] = [
  { id: 'reply', label: 'Reply' },         // #1
  { id: 'copy', label: 'Copy Message' },    // #9
  { id: 'edit', label: 'Edit Message' },    // #3
  { id: 'delete', label: 'Delete' },       // #5, #6
];

const MessageContextMenu = ({
  x,
  y,
  onSelect,
  onClose,
}: {
  x: number;
  y: number;
  onSelect: (action: MessageAction) => void;
  onClose: () => void;
}) => {
  return (
    <div
      style={{ top: y, left: x }}
      className="absolute z-20"
      onMouseLeave={onClose} // Close when mouse leaves the menu
    >
      <div className="bg-white border border-gray-200 rounded-md shadow-lg py-1">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className="flex items-center w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-100"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MessageContextMenu;
