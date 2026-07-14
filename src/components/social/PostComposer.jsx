import { ImagePlus, Send, Sparkles } from "lucide-react";

function PostComposer({ composer, editingPostId, onComposerChange, onSubmit }) {
  return (
    <div className="composer-card" aria-label="Create a new post">
      <div className="panel-header">
        <h2>{editingPostId ? "Edit post" : "Create a premium post"}</h2>
        <span className="live-pill">
          <Sparkles size={16} /> Secure publishing
        </span>
      </div>

      <form onSubmit={onSubmit} className="composer-form">
        <textarea
          value={composer.text}
          onChange={(event) => onComposerChange({ ...composer, text: event.target.value })}
          placeholder="Share an update, project insight, or polished announcement..."
          aria-label="Post text"
        />
        <input
          value={composer.mediaUrl}
          onChange={(event) => onComposerChange({ ...composer, mediaUrl: event.target.value })}
          placeholder="Add image or video URL"
          aria-label="Media URL"
        />
        <input
          value={composer.location}
          onChange={(event) => onComposerChange({ ...composer, location: event.target.value })}
          placeholder="Location"
          aria-label="Location"
        />
        <input
          value={composer.tags}
          onChange={(event) => onComposerChange({ ...composer, tags: event.target.value })}
          placeholder="Tags"
          aria-label="Tags"
        />
        <div className="composer-actions">
          <label className="inline-select">
            <ImagePlus size={16} />
            <select
              value={composer.mediaType}
              onChange={(event) => onComposerChange({ ...composer, mediaType: event.target.value })}
              aria-label="Media type"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </label>
          <button type="submit" className="hero-cta">
            <Send size={16} /> {editingPostId ? "Save changes" : "Publish"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostComposer;
