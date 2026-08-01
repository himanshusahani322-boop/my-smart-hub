import React, { useState, useEffect } from 'react';
import { useSocial } from '../context/SocialContext';
import { useAuth } from '../context/AuthContext';
import ReplyPreview from './ReplyPreview';

const MessageInput = ({ activeChat }: { activeChat: any }) => {
  const [text, setText] = useState('');
  const { socket, replyingTo, setReplyingTo } = useSocial();
  const { user } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !socket || !activeChat) return;

    const message = {
      chatId: activeChat.id,
      senderId: user.id,
      text: text,
      replyingTo: replyingTo ? {
        id: replyingTo.id,
        text: replyingTo.text,
        senderName: replyingTo.senderName || 'User', // Need to ensure senderName is available
      } : null,
    };

    socket.emit('social:message', message);
    setText('');
    setReplyingTo(null); // Clear reply state after sending
  };
  
  // Focus input when a reply is selected
  useEffect(() => {
    if (replyingTo) {
      // you would focus the input here, e.g. with a ref
    }
  }, [replyingTo]);


  if (!activeChat) {
    return null;
  }

  return (
    <div className="p-4 bg-white border-t border-gray-200">
      {replyingTo && (
        <div className="relative">
            <ReplyPreview message={replyingTo} />
            <button 
                onClick={() => setReplyingTo(null)} 
                className="absolute top-0 right-0 p-1 text-gray-500 hover:text-gray-800"
                aria-label="Cancel reply"
            >
                &times;
            </button>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </form>
    </div>
  );
};

export default MessageInput;
