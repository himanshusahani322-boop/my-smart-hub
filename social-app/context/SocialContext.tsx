import { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocialContext = createContext<any>(null);

export function SocketProvider({ children }: any) {
  const { user } = useAuth();
  const [socket, setSocket] = useState<any>(null);
  const [stories, setStories] = useState<any[]>([]);
  const [chats, setChats] = useState<any>({});
  const [onlineUsers, setOnlineUsers] = useState<any[]>([]);
  const [typing, setTyping] = useState<any>(null);
  const [replyingTo, setReplyingTo] = useState<any>(null); // State for replying

  useEffect(() => {
    if (!user) return;
    const newSocket = io(process.env.NEXT_PUBLIC_SOCIAL_SOCKET_URL || 'http://localhost:4001');
    setSocket(newSocket);
    newSocket.emit('social:join', { userId: user.id, name: user.email });
    newSocket.on('social:presence', (users: any) => setOnlineUsers(users));
    newSocket.on('social:typing', (typingStatus: any) => {
      setTyping(typingStatus);
      setTimeout(() => setTyping((prev: any) => (prev?.chatId === typingStatus.chatId ? null : prev)), 3000);
    });
    newSocket.on('social:stories', (initialStories: any) => setStories(initialStories));
    newSocket.on('social:story', (newStory: any) => setStories(prev => [newStory, ...prev]));
    newSocket.on('social:story:delete', (deletedStoryId: any) => setStories(prev => prev.filter(s => s.id !== deletedStoryId)));
    newSocket.on('social:message', (message: any) => {
      setChats(prevChats => {
        const { chatId } = message;
        const existingChat = prevChats[chatId];
        const newMessage = { ...message, id: Date.now(), timestamp: new Date() };
        const updatedChat = {
          ...existingChat,
          id: chatId,
          name: existingChat?.name || `Chat ${chatId}`,
          lastMessage: message.text,
          lastTime: new Date().toLocaleTimeString(),
          unread: (existingChat?.unread || 0) + 1,
          messages: [...(existingChat?.messages || []), newMessage],
        };
        return { ...prevChats, [chatId]: updatedChat };
      });
    });
    return () => newSocket.close();
  }, [user]);

  const deleteMessage = (chatId: string, messageId: number) => {
    setChats(prevChats => {
      const chat = prevChats[chatId];
      if (!chat) return prevChats;
      const updatedMessages = chat.messages.filter((m: any) => m.id !== messageId);
      const updatedChat = { ...chat, messages: updatedMessages };
      return { ...prevChats, [chatId]: updatedChat };
    });
  };

  const chatList = Object.values(chats).sort((a: any, b: any) => (b.lastTime || 0) > (a.lastTime || 0) ? 1 : -1);

  return (
    <SocialContext.Provider value={{ socket, stories, chats: chatList, messagesByChat: chats, onlineUsers, typing, deleteMessage, replyingTo, setReplyingTo }}>
      {children}
    </SocialContext.Provider>
  );
}

export const useSocial = () => useContext(SocialContext);
export const useSocket = () => useContext(SocialContext);

