import { useState } from 'react';
import { useSocket } from '../context/SocialContext';

export default function PostComposer() {
  const { socket } = useSocket();
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (e: any) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  };

  const toBase64 = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = (error) => reject(error);
    });

  const handlePost = async (e: any) => {
    e.preventDefault();
    if (!text && !file) return;
    setLoading(true);
    let image_url: string | null = null;
    try {
      if (file) image_url = await toBase64(file);

      if (socket) {
        socket.emit('social:story', { content: text, image_url });
      }

      setText('');
      setFile(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handlePost} className="bg-white p-4 rounded shadow space-y-2">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What's happening?"
        className="w-full border rounded p-2"
      />
      <div className="flex items-center gap-2">
        <input type="file" accept="image/*" onChange={handleFile} />
        <button
          className="ml-auto bg-blue-600 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? 'Posting...' : 'Post'}
        </button>
      </div>
    </form>
  );
}
