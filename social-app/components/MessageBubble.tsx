import React, { useState } from 'react';
import MessageRenderer from './MessageRenderer';
import MessageContextMenu, { MessageAction } from './MessageContextMenu';
import { useSocial } from '../context/SocialContext';
import ReplyPreview from './ReplyPreview';

const MessageBubble = ({ message, isOwn }: { message: any, isOwn: boolean }) => {
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const { deleteMessage, setReplyingTo } = useSocial();

  const bubbleClasses = isOwn
    ? 'bg-blue-500 text-white self-end rounded-l-lg rounded-tr-lg'
    : 'bg-gray-200 text-gray-800 self-start rounded-r-lg rounded-tl-lg';

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu({ x: e.pageX, y: e.pageY });
  };

  const handleAction = (action: MessageAction) => {
    setMenu(null);
    if (action === 'copy') {
      navigator.clipboard.writeText(message.text);
    } else if (action === 'delete') {
      deleteMessage(message.chatId, message.id);
    } else if (action === 'reply') {
      setReplyingTo(message);
    } else {
      console.log(`Action: ${action} on message: ${message.id}`);
    }
  };

  return (
    <div className="relative">
        <div
            className={`flex flex-col w-full ${isOwn ? 'items-end' : 'items-start'}`}
            onContextMenu={handleContextMenu}
        >
            <div className={`max-w-xs md:max-w-md p-3 my-1 ${bubbleClasses}`}>
                {message.replyingTo && <ReplyPreview message={message.replyingTo} />}
                <MessageRenderer text={message.text} />
            </div>
            <span className="text-xs text-gray-400 px-1">
                {formatTime(message.timestamp)}
            </span>
        </div>
        {menu && (
            <MessageContextMenu
                x={menu.x}
                y={menu.y}
                onSelect={handleAction}
                onClose={() => setMenu(null)}
            />
        )}
    </div>
  );
};

export default React.memo(MessageBubble);
