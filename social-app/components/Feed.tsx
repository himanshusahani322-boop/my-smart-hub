import { useSocket } from '../context/SocialContext';
import PostCard from './PostCard';
import PostComposer from './PostComposer';

export default function Feed() {
  const { stories } = useSocket();

  return (
    <div className="space-y-4">
      <PostComposer />

      {stories.length === 0 && <div className="text-center text-gray-500">No stories yet — be the first!</div>}

      <div className="space-y-3">
        {stories.map((p: any) => (
          <PostCard key={p.id || p.created_at} post={p} />
        ))}
      </div>
    </div>
  );
}
