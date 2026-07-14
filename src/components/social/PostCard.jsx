import { Bookmark, Heart, MessageCircle, Pencil, Send, Users } from "lucide-react";

function PostCard({ post, isLiked, isSaved, onLike, onSave, onShare, onEdit, onDelete, commentDraft, onCommentChange, onCommentSubmit }) {
  return (
    <article className="post-card" aria-label={`Post by ${post.author}`}>
      <div className="post-header">
        <div>
          <h3>{post.author}</h3>
          <p>
            {post.role} • {post.time}
          </p>
        </div>
        <span className="tag-pill">{post.tag}</span>
      </div>

      <p className="post-text">{post.text}</p>
      {post.mediaUrl ? (
        post.mediaType === "video" ? (
          <video className="post-media" controls src={post.mediaUrl} />
        ) : (
          <img className="post-media" src={post.mediaUrl} alt={post.text} />
        )
      ) : null}

      <div className="post-actions">
        <button type="button" onClick={() => onLike(post.id)}>
          <Heart size={16} fill={isLiked ? "currentColor" : "none"} /> {post.likes} Likes
        </button>
        <button type="button">
          <MessageCircle size={16} /> Comment
        </button>
        <button type="button" onClick={() => onShare(post.id)}>
          <Users size={16} /> Share
        </button>
        <button type="button" onClick={() => onSave(post.id)}>
          <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} /> Save
        </button>
        <button type="button" onClick={() => onEdit(post.id)}>
          <Pencil size={16} /> Edit
        </button>
        <button type="button" onClick={() => onDelete(post.id)}>
          Delete
        </button>
      </div>

      <form className="comment-form" onSubmit={(event) => onCommentSubmit(post.id, event)}>
        <input
          value={commentDraft}
          onChange={(event) => onCommentChange(post.id, event.target.value)}
          placeholder="Write a comment"
          aria-label="Comment draft"
        />
        <button type="submit" aria-label="Submit comment">
          <Send size={14} />
        </button>
      </form>

      <div className="comments-list">
        {(post.comments || []).map((comment, index) => (
          <div className="comment-item" key={`${post.id}-${index}`}>
            <strong>{comment.author}</strong>
            <span>{comment.text}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

export default PostCard;
