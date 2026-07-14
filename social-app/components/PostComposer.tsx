import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function PostComposer({ onPosted }: any) {
  const [text, setText] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  const handleFile = (e: any) => {
    const f = e.target.files?.[0]
    if (f) setFile(f)
  }

  const uploadImage = async (f: File) => {
    try {
      const path = `posts/${Date.now()}_${f.name}`
      const { data, error } = await supabase.storage.from('posts').upload(path, f)
      if (error) throw error
      const { publicURL } = supabase.storage.from('posts').getPublicUrl(data.path)
      return publicURL
    } catch (err) {
      console.warn('supabase storage upload failed', err)
      // fallback to base64
      return await toBase64(f)
    }
  }

  const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = (error) => reject(error)
  })

  const handlePost = async (e: any) => {
    e.preventDefault()
    if (!text && !file) return
    setLoading(true)
    let image_url: string | null = null
    try {
      if (file) image_url = await uploadImage(file)

      // try to insert into supabase posts table
      const { error } = await supabase.from('posts').insert([{ content: text, image_url, created_at: new Date() }])
      if (error) {
        // fallback to localStorage
        const existing = JSON.parse(localStorage.getItem('local_posts') || '[]')
        existing.unshift({ id: 'lp_' + Date.now(), content: text, image_url, created_at: new Date() })
        localStorage.setItem('local_posts', JSON.stringify(existing))
      }
      setText('')
      setFile(null)
      onPosted && onPosted()
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handlePost} className="bg-white p-4 rounded shadow space-y-2">
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="What's happening?" className="w-full border rounded p-2" />
      <div className="flex items-center gap-2">
        <input type="file" accept="image/*" onChange={handleFile} />
        <button className="ml-auto bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Posting...' : 'Post'}</button>
      </div>
    </form>
  )
}
