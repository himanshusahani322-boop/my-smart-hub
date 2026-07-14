import Head from 'next/head'
import Link from 'next/link'
import AuthGuard from '../components/AuthGuard'
import { useAuth } from '../context/AuthContext'
import Feed from '../components/Feed'

export default function Home() {
  const { user } = useAuth()

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        <Head>
          <title>Social App - Home</title>
        </Head>

        <main className="max-w-3xl mx-auto p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Home</h1>
            <div className="text-sm text-gray-600">{user?.email}</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              {/* Feed on home screen */}
              <Feed />
            </div>

            <aside className="hidden md:block">
              <div className="bg-white p-4 rounded shadow">Sidebar / Suggestions</div>
            </aside>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
