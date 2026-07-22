import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getUserStorageKey } from "../utils/storageKey";
import { loadSocialStore, normalizeSocialProfile } from "../utils/socialDataStore";
import "./SocialHub.css";

const initialNotifications = [
  { id: 1, title: "New comment on your post", detail: "Mina liked your recent launch update", unread: true },
  { id: 2, title: "Group invite accepted", detail: "You joined AI Builders Circle", unread: false },
];

function SocialNotificationsPage() {
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "social");
  const [profile, setProfile] = useState(() => normalizeSocialProfile());
  const [notifications, setNotifications] = useState(initialNotifications);

  useEffect(() => {
    try {
      const stored = loadSocialStore(storageKey);
      if (stored.profile) {
        setProfile(normalizeSocialProfile(stored.profile));
      }
      if (stored.notifications?.length) {
        setNotifications(stored.notifications);
      }
    } catch (error) {
      console.warn("Unable to restore social notifications:", error);
    }
  }, [storageKey]);

  return (
    <main className="socialhub-page dark">
      <section className="tab-panel">
        <div className="panel-card large">
          <div className="panel-header">
            <h2>Notifications</h2>
          </div>
          <div className="notification-list">
            {notifications.map((item) => (
              <div className={`notification-item ${item.unread ? "unread" : ""}`} key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                <span>{item.unread ? "New" : "Seen"}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default SocialNotificationsPage;
