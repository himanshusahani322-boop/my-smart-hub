import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function ProfileEditor({ user }: any) {
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || '')
  const [bio, setBio] = useState(user?.user_metadata?.bio || '')
  const [avatar, setAvatar] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setFullName(user?.user_metadata?.full_name || '')
    setBio(user?.user_metadata?.bio || '')
  }, [user])

  const handleAvatar = (e: any) => setAvatar(e.target.files?.[0] ?? null)

  const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = (error) => reject(error)
  })

  const handleSave = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    try {
      let avatar_url = user?.user_metadata?.avatar_url || null
      if (avatar) {
        try {
          const path = `avatars/${Date.now()}_${avatar.name}`
          const { data, error } = await supabase.storage.from('avatars').upload(path, avatar)
          if (error) throw error
          const { publicURL } = supabase.storage.from('avatars').getPublicUrl(data.path)
          avatar_url = publicURL
        } catch (err) {
          console.warn('avatar upload failed', err)
          avatar_url = await toBase64(avatar)
        }
      }

      await supabase.auth.updateUser({ data: { full_name: fullName, bio, avatar_url } })

      // optionally upsert into profiles table
      await supabase.from('profiles').upsert({ id: user.id, full_name: fullName, bio, avatar_url })

      alert('Profile updated')
    } catch (err) {
      console.error(err)
      alert('Could not update profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSave} className="bg-white p-4 rounded shadow space-y-3">
      <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" className="w-full border p-2 rounded" />
      <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Bio" className="w-full border p-2 rounded" />
      <div>
        <label className="block text-sm">Avatar</label>
        <input type="file" accept="image/*" onChange={handleAvatar} />
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
    </form>
  )
}
