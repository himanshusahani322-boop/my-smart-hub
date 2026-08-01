import Head from 'next/head';
import { useState } from 'react';
import AuthGuard from '../components/AuthGuard';
import { useAuth } from '../context/AuthContext';
import ChatList from '../components/ChatList';
import ChatView from '../components/ChatView';

export default function Home() {
  const { user } = useAuth();
  const [activeChat, setActiveChat] = useState(null);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Head>
          <title>Social App - Home</title>
        </Head>

        <div className="flex h-screen">
          <div className="w-1/4 h-full">
            <ChatList onChatSelect={setActiveChat} />
          </div>

          <main className="w-3/4 h-full">
            <ChatView chat={activeChat} />
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
