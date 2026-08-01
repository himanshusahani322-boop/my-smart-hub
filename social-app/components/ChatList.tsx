import React, { useState } from 'react';
import SearchBar from './SearchBar';
import ChatItem from './ChatItem';
import ChatFilter from './ChatFilter';
import { useSocial } from '../context/SocialContext';

const ChatList = ({ onChatSelect }: { onChatSelect: (chat: any) => void }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const { chats, onlineUsers, typing, loading, error } = useSocial();

  const chatsWithStatus = chats.map((chat: any) => {
    const isOnline = onlineUsers.some((user: any) => user.userId === chat.id);
    const isTyping = typing?.chatId === chat.id;
    return { ...chat, online: isOnline, typing: isTyping };
  });

  const filteredChats = chatsWithStatus
    .filter((chat: any) => {
      if (filter === 'Unread') {
        return chat.unread > 0;
      }
      return true;
    })
    .filter((chat: any) =>
      chat.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const renderContent = () => {
    if (loading) {
      return (
        <div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center p-3">
              <div className="w-12 h-12 bg-gray-300 rounded-full animate-pulse"></div>
              <div className="flex-1 min-w-0 ml-4">
                <div className="h-4 bg-gray-300 rounded w-3/4 animate-pulse"></div>
                <div className="h-3 bg-gray-300 rounded w-1/2 mt-2 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return <div className="p-4 text-red-500">Error loading chats. Try again later.</div>;
    }

    if (filteredChats.length === 0) {
      return <div className="p-4 text-gray-500 text-center">No active chats. Start a new conversation!</div>;
    }

    return (
      <div className="overflow-y-auto">
        {filteredChats.map((chat: any) => (
          <ChatItem key={chat.id} chat={chat} onSelect={() => onChatSelect(chat)} />
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200" style={{maxHeight: '100vh'}}>
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold">Chats</h1>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <ChatFilter currentFilter={filter} setFilter={setFilter} />
      </div>
      <div className="flex-1 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default ChatList;

