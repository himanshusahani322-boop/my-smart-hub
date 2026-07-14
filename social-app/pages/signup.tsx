import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '../lib/supabaseClient'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
    if (error) alert(error.message)
    else {
      alert('Please check your email for verification link (Supabase).')
      window.location.href = '/'
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <main className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Create Account</h2>
        <form onSubmit={handleSignup} className="space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full border p-2 rounded" required />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border p-2 rounded" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full border p-2 rounded" required />
          <button className="w-full bg-blue-600 text-white p-2 rounded" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
        </form>

        <p className="mt-4 text-sm">Already have an account? <Link href="/login"><a className="text-blue-600">Login</a></Link></p>
      </main>
    </div>
  )
}
