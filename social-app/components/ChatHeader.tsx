import React, { useState, useRef, useEffect } from 'react';
import { useSocial } from '../context/SocialContext';
import MoreOptionsMenu from './MoreOptionsMenu';

// Placeholder icons (assuming they are defined in another file or above)
const VideoCallIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.55a1 1 0 011.45.89V14a1 1 0 01-1.45.89L15 12.5M15 10l-3 2.5-3-2.5M15 10V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2h6a2 2 0 002-2v-3"></path></svg>;
const VoiceCallIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>;
const SearchIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>;
const MoreIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>;


const ChatHeader = ({ chat }: { chat: any }) => {
  const { typing } = useSocial();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const isTyping = typing?.chatId === chat.id;

  const statusText = isTyping
    ? <span className="text-green-500">Typing...</span> // 8. Typing Status
    : chat.online
      ? <span className="text-green-500">Online</span> // 5. Online Indicator
      : <span>Offline</span>; // 6. Offline Indicator

  const handleMenuAction = (action: string) => {
    console.log('Selected action:', action);
    // Logic for each action would go here
    setMenuOpen(false);
  };

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex items-center p-3 border-b border-gray-200 bg-white sticky top-0 z-10">
      <img className="w-10 h-10 rounded-full" src={chat.avatar || `https://api.dicebear.com/8.x/initials/svg?seed=${chat.name}`} alt={`${chat.name}'s avatar`} />
      <div className="flex-1 min-w-0 ml-4">
        <p className="text-base font-bold text-gray-900 truncate">{chat.name}</p>
        <p className="text-sm text-gray-500 truncate">{statusText}</p>
      </div>

      <div className="flex items-center space-x-2 relative" ref={menuRef}>
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full" aria-label="Start voice call" title="Start voice call">
          <VoiceCallIcon />
        </button>
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full" aria-label="Start video call" title="Start video call">
          <VideoCallIcon />
        </button>
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full" aria-label="Search messages" title="Search messages">
          <SearchIcon />
        </button>
        <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full" aria-label="More options" title="More options" aria-haspopup="true" aria-expanded={menuOpen}>
          <MoreIcon />
        </button>
        {menuOpen && <MoreOptionsMenu onSelect={handleMenuAction} />}
      </div>
    </div>
  );
};

export default React.memo(ChatHeader);
