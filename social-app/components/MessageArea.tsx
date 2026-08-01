import React, { useEffect, useRef } from 'react';
import { useSocial } from '../context/SocialContext';
import { useAuth } from '../context/AuthContext';
import MessageBubble from './MessageBubble';
import DateSeparator from './DateSeparator';

const isSameDay = (d1: Date, d2: Date) => {
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};

const formatDateSeparator = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (isSameDay(date, today)) return 'Today';
    if (isSameDay(date, yesterday)) return 'Yesterday';
    return date.toLocaleDateString();
}

const MessageArea = ({ chat }: { chat: any }) => {
  const { messagesByChat } = useSocial();
  const { user } = useAuth();
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages = messagesByChat[chat?.id]?.messages || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (!chat) {
    return <div className="flex-1 p-6 overflow-y-auto bg-gray-100"></div>;
  }
  
  if (messages.length === 0) {
    return (
        <div className="flex-1 p-6 overflow-y-auto bg-gray-100 text-center text-gray-400">
            This is the beginning of your conversation with {chat.name}.
        </div>
    );
  }

  return (
    <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto bg-gray-100 space-y-4">
      {messages.map((msg: any, index: number) => {
        const prevMsg = messages[index - 1];
        const showDateSeparator = !prevMsg || !isSameDay(new Date(msg.timestamp), new Date(prevMsg.timestamp));

        return (
          <React.Fragment key={msg.id}>
            {showDateSeparator && <DateSeparator date={formatDateSeparator(new Date(msg.timestamp))} />}
            <MessageBubble
              message={msg}
              isOwn={msg.senderId === user.id}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default MessageArea;
