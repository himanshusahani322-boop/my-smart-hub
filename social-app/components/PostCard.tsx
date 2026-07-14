import { useState } from 'react'

export default function PostCard({ post }: any) {
  const [liked, setLiked] = useState(false)
  const toggleLike = () => setLiked((s) => !s)

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="text-sm text-gray-600">{new Date(post.created_at).toLocaleString()}</div>
      <div className="mt-2 text-gray-900">{post.content}</div>
      {post.image_url && (
        <img src={post.image_url} alt="post" className="mt-3 max-h-80 w-full object-cover rounded" />
      )}

      <div className="mt-3 flex items-center gap-4">
        <button onClick={toggleLike} className={`px-2 py-1 rounded ${liked ? 'bg-red-100' : 'bg-gray-100'}`}>{liked ? '♥ Liked' : '♡ Like'}</button>
        <button className="px-2 py-1 rounded bg-gray-100">Comment</button>
        <button className="px-2 py-1 rounded bg-gray-100">Share</button>
      </div>
    </div>
  )
}
