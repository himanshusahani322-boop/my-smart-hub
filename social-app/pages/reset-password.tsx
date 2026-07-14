import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '../lib/supabaseClient'

export default function ResetPassword() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleReset = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/login' })
    if (error) setMessage(error.message)
    else setMessage('Password reset email sent. Check your inbox.')
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <main className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Reset Password</h2>
        <form onSubmit={handleReset} className="space-y-3">
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="w-full border p-2 rounded" required />
          <button className="w-full bg-blue-600 text-white p-2 rounded" disabled={loading}>{loading ? 'Sending...' : 'Send reset email'}</button>
        </form>
        {message && <p className="mt-3">{message}</p>}
        <p className="mt-4 text-sm">Back to <Link href="/login"><a className="text-blue-600">Login</a></Link></p>
      </main>
    </div>
  )
}
