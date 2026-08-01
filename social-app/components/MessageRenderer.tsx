import React from 'react';

const MessageRenderer = ({ text }: { text: string }) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/g;
  const phoneRegex = /(\+?[0-9]{1,3}?[-. ]?\(?[0-9]{3}\)?[-. ]?[0-9]{3}[-. ]?[0-9]{4})/g;
  const boldRegex = /\*([^*]+)\*/g;
  const italicRegex = /_([^_]+)_/g;
  const hashtagRegex = /#([a-zA-Z0-9_]+)/g;
  const mentionRegex = /@([a-zA-Z0-9_]+)/g;

  // A more robust way would be to use a proper parser, but for this task, regex splitting will work.
  const parts = text.split(
    new RegExp(
      `(${urlRegex.source}|${emailRegex.source}|${phoneRegex.source}|${boldRegex.source}|${italicRegex.source}|${hashtagRegex.source}|${mentionRegex.source})`,
      'g'
    )
  );

  return (
    <p className="whitespace-pre-wrap">
      {parts.map((part, index) => {
        if (!part) return null;

        if (part.match(urlRegex)) {
          return <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{part}</a>; // 20. Clickable URLs
        }
        if (part.match(emailRegex)) {
          return <a key={index} href={`mailto:${part}`} className="text-blue-600 hover:underline">{part}</a>; // 21. Clickable Email Addresses
        }
        if (part.match(phoneRegex)) {
          return <a key={index} href={`tel:${part}`} className="text-blue-600 hover:underline">{part}</a>; // 22. Clickable Phone Numbers
        }
        if (part.match(hashtagRegex)) {
            return <a key={index} href={`/search?q=${part.substring(1)}`} className="text-blue-600 font-medium hover:underline">{part}</a>; // 18. Hashtag Rendering
        }
        if (part.match(mentionRegex)) {
            return <a key={index} href={`/profile/${part.substring(1)}`} className="text-blue-600 font-bold hover:underline">{part}</a>; // 19. Mention Rendering
        }
        if (part.match(boldRegex)) {
            return <strong key={index}>{part.slice(1, -1)}</strong>; // 26. Markdown Support (basic)
        }
        if (part.match(italicRegex)) {
            return <em key={index}>{part.slice(1, -1)}</em>; // 26. Markdown Support (basic)
        }

        return part;
      })}
    </p>
  );
};

export default MessageRenderer;
