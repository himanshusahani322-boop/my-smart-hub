import { Compass, Sparkles, UserPlus } from "lucide-react";

function DiscoverPanel({ users, followedUsers, onToggleFollow }) {
  return (
    <section className="tab-panel" aria-label="Discover section">
      <div className="panel-card large">
        <div className="panel-header">
          <h2>Explore and discover</h2>
          <Compass size={16} />
        </div>

        <div className="explore-grid">
          <div className="explore-card">
            <div className="panel-header">
              <h3>Suggested users</h3>
              <UserPlus size={16} />
            </div>
            <div className="discover-list">
              {users.map((user) => (
                <div className="discover-item" key={`${user.username}-${user.name}`}>
                  <div>
                    <strong>{user.name}</strong>
                    <p>{user.role}</p>
                  </div>
                  <button type="button" className="ghost-btn small" onClick={() => onToggleFollow(user.username)}>
                    {followedUsers.includes(user.username) ? "Following" : "Follow"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="explore-card">
            <div className="panel-header">
              <h3>Trending spaces</h3>
              <Sparkles size={16} />
            </div>
            <ul className="thought-list">
              <li>AI product launch circles</li>
              <li>Student founders and investors</li>
              <li>Design critique evenings</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DiscoverPanel;
