import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '../lib/supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(error.message)
    else window.location.href = '/'
    setLoading(false)
  }

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({ provider: 'google' })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <main className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Login</h2>
        <form onSubmit={handleLogin} className="space-y-3">
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border p-2 rounded" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full border p-2 rounded" required />
          <button className="w-full bg-blue-600 text-white p-2 rounded" disabled={loading}>{loading ? 'Logging...' : 'Login'}</button>
        </form>

        <div className="mt-4">
          <button onClick={handleGoogle} className="w-full bg-red-600 text-white p-2 rounded">Continue with Google</button>
        </div>

        <p className="mt-4 text-sm">Don't have an account? <Link href="/signup"><a className="text-blue-600">Sign up</a></Link></p>
        <p className="mt-2 text-sm">Forgot password? <Link href="/reset-password"><a className="text-blue-600">Reset</a></Link></p>
      </main>
    </div>
  )
}
