import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Bookmark,
  Camera,
  CheckCircle2,
  Compass,
  Heart,
  ImagePlus,
  Lock,
  MessageCircle,
  Mic,
  Moon,
  Phone,
  Pencil,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  UserPlus,
  Users,
  Video,
} from "lucide-react";
import "./SocialHub.css";
import { loadSocialStore, normalizeSocialProfile, saveSocialStore } from "../utils/socialDataStore";

const initialPosts = [
  {
    id: 1,
    author: "Aarav",
    role: "Mechanical Builder",
    time: "12 min ago",
    text: "Finished a polished prototype demo for a smart irrigation network. The feedback from the panel was exceptional.",
    likes: 24,
    tag: "Project Update",
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    comments: [{ author: "Riya", text: "This looks very polished." }],
  },
  {
    id: 2,
    author: "Meera",
    role: "UI/UX Designer",
    time: "45 min ago",
    text: "Sharing a fresh dashboard concept for student entrepreneurship projects. Would love your thoughts.",
    likes: 18,
    tag: "Design Idea",
    mediaType: "video",
    mediaUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    comments: [{ author: "Dev", text: "The direction is excellent." }],
  },
];

const initialStories = [
  { name: "Riya", label: "UI Preview", online: true },
  { name: "Aman", label: "Prototype", online: true },
  { name: "Kavya", label: "Launch", online: false },
  { name: "Nisha", label: "Mentor", online: true },
];

const initialConversations = [
  {
    id: 1,
    type: "direct",
    name: "Aarav",
    online: true,
    unread: 2,
    messages: [
      { author: "Aarav", text: "The live demo is ready for review." },
      { author: "You", text: "Perfect. I will join the room in five minutes." },
    ],
  },
  {
    id: 2,
    type: "group",
    name: "AI Builders Circle",
    online: true,
    unread: 4,
    messages: [
      { author: "Mina", text: "Ready for the review session today?" },
      { author: "You", text: "Yes, I will bring the prototype." },
    ],
  },
];

const initialSuggestedUsers = [
  { name: "Nisha Rao", username: "@nisharao", role: "Product Strategist", followers: "4.8k", verified: true },
  { name: "Dev Sharma", username: "@devsharma", role: "Full-Stack Engineer", followers: "2.2k", verified: false },
  { name: "Mina Patel", username: "@minapatel", role: "Community Manager", followers: "3.1k", verified: true },
];

const initialNotifications = [
  { id: 1, title: "New comment on your post", detail: "Mina liked your recent launch update", unread: true },
  { id: 2, title: "Group invite accepted", detail: "You joined AI Builders Circle", unread: false },
];

const initialAdminItems = [
  { title: "Reported content", value: "6 pending", tone: "warning" },
  { title: "Community health", value: "94% safe", tone: "good" },
  { title: "Flagged accounts", value: "2 reviewed", tone: "neutral" },
];

function SocialHub() {
  const [theme, setTheme] = useState("light");
  const [activeTab, setActiveTab] = useState("Feed");
  const [searchTerm, setSearchTerm] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [profile, setProfile] = useState(() => normalizeSocialProfile());
  const [posts, setPosts] = useState(initialPosts);
  const [likedIds, setLikedIds] = useState([1]);
  const [savedIds, setSavedIds] = useState([2]);
  const [followedUsers, setFollowedUsers] = useState([]);
  const [composer, setComposer] = useState({ text: "", mediaUrl: "", mediaType: "image" });
  const [editingPostId, setEditingPostId] = useState(null);
  const [commentDrafts, setCommentDrafts] = useState({});
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedConversationId, setSelectedConversationId] = useState(initialConversations[0].id);
  const [chatInput, setChatInput] = useState("");
  const [notifications, setNotifications] = useState(initialNotifications);
  const [callState, setCallState] = useState({ open: false, mode: "video" });
  const [showEditProfile, setShowEditProfile] = useState(false);

  useEffect(() => {
    try {
      const stored = loadSocialStore();
      if (stored.profile) {
        setProfile(normalizeSocialProfile(stored.profile));
      }
      if (stored.posts?.length) {
        setPosts(stored.posts);
      }
      if (stored.conversations?.length) {
        setConversations(stored.conversations);
      }
      if (stored.notifications?.length) {
        setNotifications(stored.notifications);
      }
      if (stored.follows?.length) {
        setFollowedUsers(stored.follows);
      }
      setIsSignedIn(Boolean(stored.profile?.name));
    } catch (error) {
      console.error("Unable to restore social session", error);
    }
  }, []);

  useEffect(() => {
    saveSocialStore({ profile, posts, conversations, follows: followedUsers, users: [], notifications });
  }, [profile, posts, conversations, followedUsers, notifications]);

  const filteredPosts = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return posts.filter((post) => {
      const haystack = `${post.text} ${post.author} ${post.tag}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [posts, searchTerm]);

  const filteredUsers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const pool = [
      ...initialSuggestedUsers,
      { name: profile.name, username: profile.username, role: profile.role, followers: profile.followers.toString(), verified: true },
    ];
    if (!query) return pool;
    return pool.filter((user) => {
      const haystack = `${user.name} ${user.username || ""} ${user.role}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [profile.followers, profile.name, profile.role, profile.username, searchTerm]);

  const selectedConversation = conversations.find((item) => item.id === selectedConversationId) || conversations[0];
  const savedPosts = posts.filter((post) => savedIds.includes(post.id));

  const handleAuthSubmit = (event) => {
    event.preventDefault();
    if (!authForm.email.trim() || !authForm.password.trim()) return;

    const nextName = authForm.name.trim() || (authMode === "login" ? profile.name : "New Creator");
    const nextUsername = authMode === "register" ? `@${nextName.toLowerCase().replace(/\s+/g, "") || "creator"}` : profile.username;

    setProfile((current) => ({ ...current, name: nextName, username: nextUsername }));
    setIsSignedIn(true);
    setNotifications((current) => [
      {
        id: Date.now(),
        title: authMode === "login" ? "Welcome back" : "Account created",
        detail: authMode === "login" ? "Secure session restored" : "Your profile is ready for the community",
        unread: true,
      },
      ...current,
    ]);
  };

  const handlePostSubmit = (event) => {
    event.preventDefault();
    if (!composer.text.trim() && !composer.mediaUrl.trim()) return;

    if (editingPostId) {
      setPosts((current) =>
        current.map((post) =>
          post.id === editingPostId
            ? {
                ...post,
                text: composer.text.trim() || post.text,
                mediaUrl: composer.mediaUrl.trim() || post.mediaUrl,
                mediaType: composer.mediaType || post.mediaType,
              }
            : post
        )
      );
      setEditingPostId(null);
    } else {
      const newPost = {
        id: Date.now(),
        author: profile.name,
        role: profile.role,
        time: "Just now",
        text: composer.text.trim(),
        likes: 0,
        tag: "New Post",
        mediaType: composer.mediaType,
        mediaUrl: composer.mediaUrl.trim() || null,
        comments: [],
      };
      setPosts((current) => [newPost, ...current]);
    }

    setComposer({ text: "", mediaUrl: "", mediaType: "image" });
    setActiveTab("Feed");
  };

  const handleEditPost = (postId) => {
    const post = posts.find((item) => item.id === postId);
    if (!post) return;
    setComposer({ text: post.text, mediaUrl: post.mediaUrl || "", mediaType: post.mediaType || "image" });
    setEditingPostId(postId);
    setActiveTab("Feed");
  };

  const toggleLike = (postId) => {
    setLikedIds((current) => {
      const isLiked = current.includes(postId);
      const next = isLiked ? current.filter((id) => id !== postId) : [...current, postId];
      setPosts((items) =>
        items.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + (isLiked ? -1 : 1) } : post
        )
      );
      return next;
    });
  };

  const toggleSave = (postId) => {
    setSavedIds((current) =>
      current.includes(postId) ? current.filter((id) => id !== postId) : [...current, postId]
    );
  };

  const handleCommentSubmit = (postId, event) => {
    event.preventDefault();
    const text = commentDrafts[postId]?.trim();
    if (!text) return;

    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? { ...post, comments: [...(post.comments || []), { author: "You", text }] }
          : post
      )
    );
    setCommentDrafts((current) => ({ ...current, [postId]: "" }));
  };

  const handleShare = (postId) => {
    setPosts((current) =>
      current.map((post) => (post.id === postId ? { ...post, shares: (post.shares || 0) + 1 } : post))
    );
    setNotifications((current) => [
      { id: Date.now(), title: "Post shared", detail: "Your post reached a wider audience", unread: true },
      ...current,
    ]);
  };

  const handleChatSend = (event) => {
    event.preventDefault();
    if (!chatInput.trim()) return;

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === selectedConversationId
          ? {
              ...conversation,
              messages: [...conversation.messages, { author: "You", text: chatInput.trim() }],
            }
          : conversation
      )
    );
    setChatInput("");
  };

  const startCall = (mode) => {
    setCallState({ open: true, mode });
    setActiveTab("Messages");
  };

  const handleProfileSave = () => {
    setShowEditProfile(false);
    setNotifications((current) => [
      { id: Date.now(), title: "Profile updated", detail: "Your profile details were saved successfully", unread: true },
      ...current,
    ]);
  };

  const followUser = (username) => {
    setFollowedUsers((current) => (current.includes(username) ? current.filter((item) => item !== username) : [...current, username]));
  };

  const handleAvatarUpload = (event, field) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile((current) => ({ ...current, [field]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const tabs = ["Feed", "Explore", "Messages", "Notifications", "Admin"];

  return (
    <main className={`socialhub-page ${theme === "dark" ? "dark" : ""}`}>
      <section className="profile-topbar">
        <div className="profile-topbar-left">
          <div className="avatar small" style={{ backgroundImage: profile.photoUrl ? `url(${profile.photoUrl})` : undefined, backgroundSize: "cover", backgroundPosition: "center" }}>
            {!profile.photoUrl ? profile.name?.slice(0, 2).toUpperCase() : null}
          </div>
          <div>
            <strong>{profile.name}</strong>
            <p>{profile.username}</p>
          </div>
        </div>
        <div className="profile-topbar-actions">
          <button type="button" className="ghost-btn small" onClick={() => setShowEditProfile(true)}>
            <Pencil size={14} /> Edit profile
          </button>
          <button type="button" className="ghost-btn small" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? <Moon size={14} /> : <Sun size={14} />} Theme
          </button>
        </div>
      </section>

      <section className="socialhub-hero">
        <div className="socialhub-card">
          <div className="profile-top">
            <div className="avatar" style={{ backgroundImage: profile.photoUrl ? `url(${profile.photoUrl})` : undefined, backgroundSize: "cover", backgroundPosition: "center" }}>
              {!profile.photoUrl ? profile.name?.slice(0, 2).toUpperCase() : null}
            </div>
            <div>
              <span className="section-kicker">Premium Social Workspace</span>
              <h1>{profile.name}</h1>
              <p>{profile.role}</p>
              <p className="profile-handle">{profile.username}</p>
            </div>
          </div>

          <p className="profile-summary">{profile.bio}</p>

          <div className="hero-actions">
            <Link to="/" className="hero-cta">
              Back to Home
            </Link>
            <button type="button" className="hero-cta secondary" onClick={() => setShowEditProfile(true)}>
              <Pencil size={16} /> Edit Profile
            </button>
            <button type="button" className="hero-cta secondary" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />} {theme === "light" ? "Dark" : "Light"} Mode
            </button>
          </div>
        </div>

        <div className="socialhub-stats">
          <div>
            <strong>{profile.followers.toLocaleString()}</strong>
            <span>Followers</span>
          </div>
          <div>
            <strong>{profile.following.toLocaleString()}</strong>
            <span>Following</span>
          </div>
          <div>
            <strong>24</strong>
            <span>Active Rooms</span>
          </div>
          <div>
            <strong>98%</strong>
            <span>Engagement</span>
          </div>
        </div>
      </section>

      {showEditProfile ? (
        <section className="profile-editor-shell">
          <div className="panel-card large">
            <div className="panel-header">
              <h2>Edit profile</h2>
              <button type="button" className="ghost-btn small" onClick={() => setShowEditProfile(false)}>
                Close
              </button>
            </div>

            <div className="profile-editor-grid">
              <div className="panel-card inner-card">
                <div className="panel-header">
                  <h3>Identity</h3>
                  <Camera size={16} />
                </div>
                <div className="profile-preview">
                  <div className="avatar large" style={{ backgroundImage: profile.photoUrl ? `url(${profile.photoUrl})` : undefined, backgroundSize: "cover", backgroundPosition: "center" }}>
                    {!profile.photoUrl ? profile.name?.slice(0, 2).toUpperCase() : null}
                  </div>
                  <label className="upload-field">
                    <span>Upload profile photo</span>
                    <input type="file" accept="image/*" onChange={(event) => handleAvatarUpload(event, "photoUrl")} />
                  </label>
                  <label className="upload-field">
                    <span>Upload cover image</span>
                    <input type="file" accept="image/*" onChange={(event) => handleAvatarUpload(event, "coverImage")} />
                  </label>
                  <input
                    value={profile.photoUrl}
                    onChange={(event) => setProfile((current) => ({ ...current, photoUrl: event.target.value }))}
                    placeholder="Or paste profile photo URL"
                  />
                  <input
                    value={profile.coverImage}
                    onChange={(event) => setProfile((current) => ({ ...current, coverImage: event.target.value }))}
                    placeholder="Or paste cover image URL"
                  />
                </div>
                <input value={profile.name} onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))} placeholder="Full name" />
                <input value={profile.username} onChange={(event) => setProfile((current) => ({ ...current, username: event.target.value }))} placeholder="Username" />
                <input value={profile.role} onChange={(event) => setProfile((current) => ({ ...current, role: event.target.value }))} placeholder="Role or headline" />
                <textarea value={profile.bio} onChange={(event) => setProfile((current) => ({ ...current, bio: event.target.value }))} placeholder="Short bio" />
              </div>

              <div className="panel-card inner-card">
                <div className="panel-header">
                  <h3>Details</h3>
                  <Sparkles size={16} />
                </div>
                <input value={profile.location} onChange={(event) => setProfile((current) => ({ ...current, location: event.target.value }))} placeholder="Location" />
                <input value={profile.website} onChange={(event) => setProfile((current) => ({ ...current, website: event.target.value }))} placeholder="Website" />
                <textarea value={profile.links.join("\n")} onChange={(event) => setProfile((current) => ({ ...current, links: event.target.value.split(/\n+/).filter(Boolean) }))} placeholder="Links (one per line)" />
                <textarea value={profile.skills.join(", ")} onChange={(event) => setProfile((current) => ({ ...current, skills: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) }))} placeholder="Skills (comma separated)" />
                <textarea value={profile.interests.join(", ")} onChange={(event) => setProfile((current) => ({ ...current, interests: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) }))} placeholder="Interests (comma separated)" />
                <div className="inline-toggle-row">
                  <label><input type="checkbox" checked={profile.privacy.profileVisible} onChange={(event) => setProfile((current) => ({ ...current, privacy: { ...current.privacy, profileVisible: event.target.checked } }))} /> Public profile</label>
                  <label><input type="checkbox" checked={profile.privacy.allowMessages} onChange={(event) => setProfile((current) => ({ ...current, privacy: { ...current.privacy, allowMessages: event.target.checked } }))} /> Allow DMs</label>
                </div>
                <label className="inline-toggle-row compact"><input type="checkbox" checked={profile.privacy.showOnline} onChange={(event) => setProfile((current) => ({ ...current, privacy: { ...current.privacy, showOnline: event.target.checked } }))} /> Show online status</label>
              </div>
            </div>

            <div className="editor-actions">
              <button type="button" className="ghost-btn" onClick={() => setShowEditProfile(false)}>Cancel</button>
              <button type="button" className="hero-cta" onClick={handleProfileSave}>Save profile</button>
            </div>
          </div>
        </section>
      ) : null}

      <section className="socialhub-toolbar">
        <div className="search-field">
          <Search size={18} />
          <input
            aria-label="Search social content"
            placeholder="Search posts, people, or topics"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="community-tabs">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      <section className="story-strip">
        {initialStories.map((story) => (
          <div className="story-card" key={story.name}>
            <div className="story-avatar">{story.name.charAt(0)}</div>
            <div>
              <strong>{story.name}</strong>
              <p>{story.label}</p>
            </div>
            <span className={`story-status ${story.online ? "online" : ""}`}>{story.online ? "Live" : "24h"}</span>
          </div>
        ))}
      </section>

      {activeTab === "Feed" ? (
        <section className="socialhub-layout">
          <div className="social-main">
            <div className="composer-card">
              <div className="panel-header">
                <h2>{editingPostId ? "Edit post" : "Create a premium post"}</h2>
                <span className="live-pill">
                  <Sparkles size={16} /> Secure publishing
                </span>
              </div>

              <form onSubmit={handlePostSubmit} className="composer-form">
                <textarea
                  value={composer.text}
                  onChange={(event) => setComposer((current) => ({ ...current, text: event.target.value }))}
                  placeholder="Share an update, project insight, or polished announcement..."
                />
                <input
                  value={composer.mediaUrl}
                  onChange={(event) => setComposer((current) => ({ ...current, mediaUrl: event.target.value }))}
                  placeholder="Add image or video URL"
                />
                <div className="composer-actions">
                  <label className="inline-select">
                    <ImagePlus size={16} />
                    <select
                      value={composer.mediaType}
                      onChange={(event) => setComposer((current) => ({ ...current, mediaType: event.target.value }))}
                    >
                      <option value="image">Image</option>
                      <option value="video">Video</option>
                    </select>
                  </label>
                  <button type="submit">
                    <Send size={16} /> {editingPostId ? "Save changes" : "Publish"}
                  </button>
                </div>
              </form>
            </div>

            <div className="auth-card">
              <div className="panel-header">
                <h2>{isSignedIn ? "Secure session active" : "Access your social workspace"}</h2>
                <ShieldCheck size={16} />
              </div>

              {isSignedIn ? (
                <div className="auth-state">
                  <p>Signed in as {profile.name}. Your profile, chat state, and privacy controls are saved locally.</p>
                  <button type="button" className="ghost-btn" onClick={() => setIsSignedIn(false)}>
                    Sign out
                  </button>
                </div>
              ) : (
                <form className="auth-form" onSubmit={handleAuthSubmit}>
                  <div className="auth-toggle">
                    <button type="button" className={authMode === "login" ? "active" : ""} onClick={() => setAuthMode("login")}>
                      Login
                    </button>
                    <button type="button" className={authMode === "register" ? "active" : ""} onClick={() => setAuthMode("register")}>
                      Register
                    </button>
                  </div>

                  {authMode === "register" ? (
                    <input
                      value={authForm.name}
                      onChange={(event) => setAuthForm((current) => ({ ...current, name: event.target.value }))}
                      placeholder="Full name"
                    />
                  ) : null}
                  <input
                    type="email"
                    value={authForm.email}
                    onChange={(event) => setAuthForm((current) => ({ ...current, email: event.target.value }))}
                    placeholder="Email"
                  />
                  <input
                    type="password"
                    value={authForm.password}
                    onChange={(event) => setAuthForm((current) => ({ ...current, password: event.target.value }))}
                    placeholder="Password"
                  />
                  <button type="submit" className="hero-cta">
                    {authMode === "login" ? "Sign in" : "Create account"}
                  </button>
                </form>
              )}
            </div>

            {filteredPosts.map((post) => (
              <article className="post-card" key={post.id}>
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
                  <button type="button" onClick={() => toggleLike(post.id)}>
                    <Heart size={16} fill={likedIds.includes(post.id) ? "currentColor" : "none"} />
                    {post.likes} Likes
                  </button>
                  <button type="button">
                    <MessageCircle size={16} /> Comment
                  </button>
                  <button type="button" onClick={() => handleShare(post.id)}>
                    <Users size={16} /> Share
                  </button>
                  <button type="button" onClick={() => toggleSave(post.id)}>
                    <Bookmark size={16} fill={savedIds.includes(post.id) ? "currentColor" : "none"} />
                    Save
                  </button>
                  <button type="button" onClick={() => handleEditPost(post.id)}>
                    <Pencil size={16} /> Edit
                  </button>
                </div>

                <form className="comment-form" onSubmit={(event) => handleCommentSubmit(post.id, event)}>
                  <input
                    value={commentDrafts[post.id] || ""}
                    onChange={(event) => setCommentDrafts((current) => ({ ...current, [post.id]: event.target.value }))}
                    placeholder="Write a comment"
                  />
                  <button type="submit">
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
            ))}
          </div>

          <aside className="social-sidebar">
            <section className="panel-card">
              <div className="panel-header">
                <h2>Profile</h2>
                <Camera size={16} />
              </div>
              <div className="profile-editor">
                <input
                  value={profile.name}
                  onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Display name"
                />
                <input
                  value={profile.handle}
                  onChange={(event) => setProfile((current) => ({ ...current, handle: event.target.value }))}
                  placeholder="Handle"
                />
                <input
                  value={profile.avatar}
                  onChange={(event) => setProfile((current) => ({ ...current, avatar: event.target.value }))}
                  placeholder="Avatar initials"
                />
                <textarea
                  value={profile.bio}
                  onChange={(event) => setProfile((current) => ({ ...current, bio: event.target.value }))}
                  placeholder="Write a professional bio"
                />
                <div className="inline-toggle-row">
                  <label>
                    <input
                      type="checkbox"
                      checked={profile.privacy}
                      onChange={(event) => setProfile((current) => ({ ...current, privacy: event.target.checked }))}
                    />
                    Private account
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={profile.allowDms}
                      onChange={(event) => setProfile((current) => ({ ...current, allowDms: event.target.checked }))}
                    />
                    Allow DMs
                  </label>
                </div>
                <label className="inline-toggle-row compact">
                  <input
                    type="checkbox"
                    checked={profile.showOnline}
                    onChange={(event) => setProfile((current) => ({ ...current, showOnline: event.target.checked }))}
                  />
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
                {filteredUsers.map((user) => (
                  <div className="discover-item" key={user.name}>
                    <div>
                      <strong>{user.name}</strong>
                      <p>{user.role}</p>
                    </div>
                    <span>{user.followers}</span>
                  </div>
                ))}
              </div>
              <button type="button" className="ghost-btn">
                <UserPlus size={16} /> Suggest more
              </button>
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
        </section>
      ) : null}

      {activeTab === "Explore" ? (
        <section className="tab-panel">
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
                  {filteredUsers.map((user) => (
                    <div className="discover-item" key={`${user.name}-explore`}>
                      <div>
                        <strong>{user.name}</strong>
                        <p>{user.role}</p>
                      </div>
                      <button type="button" className="ghost-btn small" onClick={() => followUser(user.username || user.name)}>
                        {followedUsers.includes(user.username || user.name) ? "Following" : "Follow"}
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
      ) : null}

      {activeTab === "Messages" ? (
        <section className="tab-panel messages-panel">
          <div className="panel-card conversation-list">
            <div className="panel-header">
              <h2>Conversations</h2>
              <MessageCircle size={16} />
            </div>
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                className={`conversation-item ${selectedConversationId === conversation.id ? "active" : ""}`}
                onClick={() => setSelectedConversationId(conversation.id)}
              >
                <div>
                  <strong>{conversation.name}</strong>
                  <p>{conversation.type === "group" ? "Group" : "Direct"}</p>
                </div>
                <span className={`status-badge ${conversation.online ? "online" : ""}`}>{conversation.unread}</span>
              </button>
            ))}
          </div>

          <div className="panel-card chat-panel">
            <div className="panel-header">
              <h2>{selectedConversation?.name}</h2>
              <div className="call-actions">
                <button type="button" className="ghost-btn small" onClick={() => startCall("audio")}>
                  <Mic size={14} /> Audio
                </button>
                <button type="button" className="ghost-btn small" onClick={() => startCall("video")}>
                  <Video size={14} /> Video
                </button>
              </div>
            </div>

            <div className="chat-window">
              {selectedConversation?.messages.map((message, index) => (
                <div className={`chat-bubble ${message.author === "You" ? "mine" : ""}`} key={`${selectedConversation.id}-${index}`}>
                  <strong>{message.author}</strong>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>

            <form className="comment-form" onSubmit={handleChatSend}>
              <input
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
                placeholder={`Message ${selectedConversation?.name}`}
              />
              <button type="submit">
                <Send size={14} />
              </button>
            </form>

            {callState.open ? (
              <div className="call-room">
                <div className="call-room-header">
                  <div>
                    <strong>{callState.mode === "video" ? "Video call" : "Audio call"} ready</strong>
                    <p>Enterprise-grade room • encrypted</p>
                  </div>
                  <button type="button" onClick={() => setCallState((current) => ({ ...current, open: false }))}>
                    Close
                  </button>
                </div>
                <div className="call-screen">
                  <div className="call-spotlight">{callState.mode === "video" ? "Live video stream" : "Live audio room"}</div>
                  <div className="call-controls">
                    <button type="button"><Mic size={14} /> Mute</button>
                    <button type="button"><Phone size={14} /> Switch</button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {activeTab === "Notifications" ? (
        <section className="tab-panel">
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
                  <span>{item.unread ? "New" : "Seen"}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {activeTab === "Admin" ? (
        <section className="tab-panel admin-grid">
          <div className="panel-card">
            <div className="panel-header">
              <h2>Moderation queue</h2>
              <ShieldCheck size={16} />
            </div>
            <div className="admin-list">
              {initialAdminItems.map((item) => (
                <div className={`admin-item ${item.tone}`} key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="panel-card">
            <div className="panel-header">
              <h2>Privacy insights</h2>
              <Lock size={16} />
            </div>
            <ul className="thought-list">
              <li>Your profile is {profile.privacy ? "private" : "public"} to new visitors.</li>
              <li>{profile.allowDms ? "Direct messaging" : "Direct messaging disabled"} is enabled for trusted connections.</li>
              <li>{profile.showOnline ? "Online presence is visible" : "Online presence is hidden"} for your audience.</li>
            </ul>
          </div>
          <div className="panel-card">
            <div className="panel-header">
              <h2>Community health</h2>
              <CheckCircle2 size={16} />
            </div>
            <p className="panel-note">Your modular social workspace is prepared for enterprise rollout with accessible navigation, responsive layouts, and polished interactions.</p>
          </div>
        </section>
      ) : null}
    </main>
  );
}

export default SocialHub;
