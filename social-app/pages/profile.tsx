import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabaseClient'
import ProfileEditor from '../components/ProfileEditor'

export default function Profile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<any>(null)

  useEffect(() => {
    if (!user) return
    const fetch = async () => {
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single().maybeSingle()
      setProfile(data)
    }
    fetch()
  }, [user])

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-2xl font-semibold">Profile</h1>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="bg-white p-4 rounded shadow">
            <p className="text-sm text-gray-500">Email</p>
            <div>{user?.email}</div>
            <p className="mt-3 text-sm text-gray-500">Full name</p>
            <div>{user?.user_metadata?.full_name || profile?.full_name || '—'}</div>
          </div>
        </div>

        <div className="md:col-span-2">
          <ProfileEditor user={user} />
        </div>
      </div>
    </div>
  )
}
