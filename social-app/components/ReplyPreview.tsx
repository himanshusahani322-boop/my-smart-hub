import React from 'react';

const ReplyPreview = ({ message }: { message: any }) => {
  if (!message) return null;

  return (
    <div className="p-2 bg-gray-100 bg-opacity-50 border-l-4 border-blue-400 rounded-lg mb-2">
      <p className="text-sm font-bold">{message.senderName || 'User'}</p>
      <p className="text-sm truncate">{message.text}</p>
    </div>
  );
};

export default ReplyPreview;
