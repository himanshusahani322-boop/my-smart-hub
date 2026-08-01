import React from 'react';

const menuItems = [
  { id: 'profile', label: 'View Profile' }, // 16
  { id: 'media', label: 'Shared Media' }, // 17
  { id: 'pins', label: 'Pinned Messages' }, // 18
  { id: 'notifications', label: 'Mute Notifications' }, // 19, 20
  { id: 'archive', label: 'Archive Chat' }, // 21
  { id: 'block', label: 'Block User' }, // 22
  { id: 'clear', label: 'Clear Chat' }, // 24
  { id: 'delete', label: 'Delete Conversation' }, // 26
];

const MoreOptionsMenu = ({ onSelect }: { onSelect: (action: string) => void }) => {
  return (
    <div className="absolute top-12 right-4 w-56 mt-2 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg outline-none" role="menu">
      <div className="py-1">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            role="menuitem"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoreOptionsMenu;
