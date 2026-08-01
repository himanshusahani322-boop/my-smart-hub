import React from 'react';

// A simple check icon for read status
const ReadStatusIcon = () => (
  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

const ChatItem = ({ chat, onSelect }: { chat: any, onSelect: () => void }) => {
  const lastMessageOrTyping = chat.typing
    ? <span className="text-green-500 italic">Typing...</span>
    : <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>;

  return (
    <div
      className="flex items-center p-3 hover:bg-gray-100 cursor-pointer"
      role="button"
      aria-label={`Chat with ${chat.name}, last message ${chat.lastMessage}`}
      onClick={onSelect}
    >
      <div className="relative">
        <img className="w-12 h-12 rounded-full" src={chat.avatar || `https://api.dicebear.com/8.x/initials/svg?seed=${chat.name}`} alt={`${chat.name}'s avatar`} />
        {chat.online && (
          <span className="absolute bottom-0 right-0 block h-3 w-3 bg-green-500 rounded-full border-2 border-white" title="Online"></span>
        )}
        {!chat.online && (
            <span className="absolute bottom-0 right-0 block h-3 w-3 bg-gray-400 rounded-full border-2 border-white" title="Offline"></span>
        )}
      </div>
      <div className="flex-1 min-w-0 ml-4">
        <p className="text-sm font-bold text-gray-900 truncate">{chat.name}</p>
        <div className="flex items-center">
          {chat.isRead && <ReadStatusIcon />}
          <div className="ml-1">{lastMessageOrTyping}</div>
        </div>
      </div>
      <div className="flex flex-col items-end text-xs text-gray-500">
        <span>{chat.lastTime}</span>
        {chat.unread > 0 && (
          <span className="mt-1 px-2 py-0.5 bg-blue-500 text-white rounded-full" aria-label={`${chat.unread} unread messages`}>{chat.unread}</span>
        )}
      </div>
    </div>
  );
};

export default React.memo(ChatItem);
