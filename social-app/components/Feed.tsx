import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import PostCard from './PostCard'
import PostComposer from './PostComposer'

export default function Feed() {
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase.from('posts').select('*').order('created_at', { ascending: false }).limit(50)
      if (error || !data) {
        // fallback to local
        const local = JSON.parse(localStorage.getItem('local_posts') || '[]')
        setPosts(local)
      } else {
        setPosts(data)
      }
    } catch (err) {
      console.warn('fetch posts failed', err)
      const local = JSON.parse(localStorage.getItem('local_posts') || '[]')
      setPosts(local)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPosts()
    // realtime subscription optional
  }, [])

  return (
    <div className="space-y-4">
      <PostComposer onPosted={fetchPosts} />

      {loading && <div>Loading feed...</div>}

      {posts.length === 0 && !loading && <div className="text-center text-gray-500">No posts yet — be the first!</div>}

      <div className="space-y-3">
        {posts.map((p) => (
          <PostCard key={p.id || p.created_at} post={p} />
        ))}
      </div>
    </div>
  )
}
