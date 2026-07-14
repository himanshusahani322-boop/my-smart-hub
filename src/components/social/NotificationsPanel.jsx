import { Bell } from "lucide-react";

function NotificationsPanel({ notifications, onMarkRead, onMarkAllRead, onDelete }) {
  return (
    <section className="tab-panel" aria-label="Notifications section">
      <div className="panel-card large">
        <div className="panel-header">
          <h2>Notifications</h2>
          <Bell size={16} />
        </div>
        <div className="notification-list">
          {notifications.map((item) => (
            <div className={`notification-item ${item.unread ? "unread" : ""}`} key={item.id}>
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
              <div className="notification-actions">
                {item.unread && (
                  <button type="button" className="ghost-btn small" onClick={() => onMarkRead(item.id)}>
                    Mark read
                  </button>
                )}
                <button type="button" className="ghost-btn small" onClick={() => onDelete(item.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="hero-cta" onClick={onMarkAllRead}>
          Mark all read
        </button>
      </div>
    </section>
  );
}

export default NotificationsPanel;
