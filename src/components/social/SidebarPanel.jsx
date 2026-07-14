import { Bookmark, Camera, Compass } from "lucide-react";

function SidebarPanel({ profile, users, savedPosts, onToggleFollow }) {
  return (
    <aside className="social-sidebar" aria-label="Sidebar panels">
      <section className="panel-card">
        <div className="panel-header">
          <h2>Profile</h2>
          <Camera size={16} />
        </div>
        <div className="profile-editor">
          <input value={profile.name} readOnly placeholder="Display name" aria-label="Display name" />
          <input value={profile.handle} readOnly placeholder="Handle" aria-label="Handle" />
          <textarea value={profile.bio} readOnly placeholder="Write a professional bio" aria-label="Bio" />
          <div className="inline-toggle-row">
            <label>
              <input type="checkbox" checked={!profile.privacy.profileVisible} readOnly />
              Private account
            </label>
            <label>
              <input type="checkbox" checked={profile.privacy.allowMessages} readOnly />
              Allow DMs
            </label>
          </div>
          <label className="inline-toggle-row compact">
            <input type="checkbox" checked={profile.privacy.showOnline} readOnly />
            Show online status
          </label>
        </div>
      </section>

      <section className="panel-card">
        <div className="panel-header">
          <h2>Discover</h2>
          <Compass size={16} />
        </div>
        <div className="discover-list">
          {users.map((user) => (
            <div className="discover-item" key={`${user.username}-${user.name}`}>
              <div>
                <strong>{user.name}</strong>
                <p>{user.role}</p>
              </div>
              <button type="button" className="ghost-btn small" onClick={() => onToggleFollow(user.username)}>
                {user.followers}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="panel-card">
        <div className="panel-header">
          <h2>Saved posts</h2>
          <Bookmark size={16} />
        </div>
        <div className="saved-list">
          {savedPosts.length ? (
            savedPosts.map((post) => (
              <div className="saved-item" key={post.id}>
                <strong>{post.author}</strong>
                <p>{post.text}</p>
              </div>
            ))
          ) : (
            <p className="panel-note">Save a post to keep it handy.</p>
          )}
        </div>
      </section>
    </aside>
  );
}

export default SidebarPanel;
