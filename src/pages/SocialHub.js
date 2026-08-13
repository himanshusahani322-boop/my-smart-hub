import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Bell, Bookmark, ChevronLeft, ChevronRight, Compass, FileText, Heart, Home, Image, LayoutGrid, MessageCircle, MoreHorizontal, Paperclip, Plus, Search, Send, Settings, Share2, Trash2, User, Users, Video, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { getApp } from "firebase/app";
import { addDoc, collection, doc, getFirestore, onSnapshot, runTransaction, serverTimestamp } from "firebase/firestore";
import { getUserStorageKey } from "../utils/storageKey";
import { loadSocialStore, normalizeSocialProfile, saveSocialStore } from "../utils/socialDataStore";
import { normalizeSocialPost } from "../utils/socialLikeUtils";
import ChatHub from "../components/social/ChatHub";
import "./SocialHub.css";
import EmojiPicker from "emoji-picker-react";
import { Smile } from "lucide-react";

const people = [
  { name: "Maya Wilson", handle: "@mayawilson", role: "Product designer", avatar: "https://i.pravatar.cc/160?img=47", followers: "18.2k" },
  { name: "Ethan Chen", handle: "@ethanbuilds", role: "Indie developer", avatar: "https://i.pravatar.cc/160?img=12", followers: "9.4k" },
  { name: "Aisha Khan", handle: "@aishakhan", role: "Creative director", avatar: "https://i.pravatar.cc/160?img=32", followers: "12.8k" },
];
const seedPosts = [
  { id: "welcome", author: "Maya Wilson", handle: "@mayawilson", role: "Product designer", avatar: people[0].avatar, time: "18 min", text: "The smallest details make a product feel inevitable. Sharing a few explorations from this week’s interface study. #DesignSystems #BuildInPublic", mediaType: "image", mediaUrl: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85", likes: 248, loves: 41, comments: [{ author: "Ethan Chen", text: "The depth and restraint here are perfect." }], shares: 18, bookmarked: false },
  { id: "project", author: "Ethan Chen", handle: "@ethanbuilds", role: "Indie developer", avatar: people[1].avatar, time: "1 hr", text: "Project showcase: a calmer way for small teams to ship, review, and celebrate work together. The prototype is finally live. #IndieHacker #Product", mediaType: "project", mediaUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85", likes: 156, loves: 29, comments: [], shares: 11, bookmarked: false },
  { id: "community", author: "Aisha Khan", handle: "@aishakhan", role: "Creative director", avatar: people[2].avatar, time: "3 hrs", text: "A gentle reminder: your next great idea might arrive while you’re making something imperfect. Keep going. #CreativeLife #Community", mediaType: "image", mediaUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85", likes: 392, loves: 86, comments: [], shares: 34, bookmarked: false },
];
const stories = [
  { id: "you", name: "Your story", mine: true, avatar: "" },
  { id: "maya", name: "Maya", avatar: people[0].avatar, image: seedPosts[0].mediaUrl, type: "image" },
  { id: "ethan", name: "Ethan", avatar: people[1].avatar, image: seedPosts[1].mediaUrl, type: "image" },
  { id: "aisha", name: "Aisha", avatar: people[2].avatar, image: seedPosts[2].mediaUrl, type: "image" },
];
const pageLabels = { "/social": "Home", "/social/explore": "Explore", "/social/messages": "Messages", "/social/notifications": "Notifications", "/social/profile": "Profile", "/social/settings": "Settings", "/social/groups": "Groups", "/social/events": "Events", "/social/bookmarks": "Bookmarks", };

function SocialHub() {
  const navigate = useNavigate();
  const location = useLocation();
  const { postId } = useParams();
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "social");
  const [profile, setProfile] = useState(() => normalizeSocialProfile());
  const [posts, setPosts] = useState(() => seedPosts.map(normalizeSocialPost));
  const [notifications, setNotifications] = useState([]);
  const [pendingLikeIds, setPendingLikeIds] = useState([]);
  const optimisticLikeStateRef = useRef({});
  const [following, setFollowing] = useState([]);
  const [query, setQuery] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [story, setStory] = useState(null);
  const [visibleCount, setVisibleCount] = useState(3);
  const [theme, setTheme] = useState("dark");
  const bottomRef = useRef(null);

  useEffect(() => {
    const stored = loadSocialStore(storageKey);
    if (stored.profile) setProfile(normalizeSocialProfile(stored.profile));
    if (stored.posts?.length) setPosts(stored.posts);
    if (stored.notifications?.length) setNotifications(stored.notifications);
    if (stored.follows?.length) setFollowing(stored.follows);
    if (stored.theme) setTheme(stored.theme);
  }, [storageKey]);
  useEffect(() => {
    saveSocialStore(storageKey, { profile, posts, notifications, follows: following, theme });
  }, [profile, posts, notifications, following, theme, storageKey]);
  useEffect(() => {
    if (!bottomRef.current || location.pathname !== "/social") return undefined;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisibleCount((count) => Math.min(posts.length, count + 2)); }, { rootMargin: "260px" });
    observer.observe(bottomRef.current); return () => observer.disconnect();
  }, [posts.length, location.pathname]);

  useEffect(() => {
    const db = getFirestore(getApp());
    const postsRef = collection(db, "socialPosts");
    const unsubscribe = onSnapshot(
      postsRef,
      (snapshot) => {
        const serverPosts = snapshot.docs.map((docSnapshot) => normalizeSocialPost({ ...docSnapshot.data(), id: docSnapshot.id }));
        const serverMap = new Map(serverPosts.map((post) => [String(post.id), post]));

        setPosts((currentPosts) => {
          const mergedPosts = currentPosts.map((post) => {
            const postId = String(post.id);
            const pendingLikeState = optimisticLikeStateRef.current[postId];
            const serverPost = serverMap.get(postId);

            if (!serverPost) return normalizeSocialPost(post);
            if (pendingLikeState) {
              return normalizeSocialPost({
                ...post,
                ...serverPost,
                likedBy: pendingLikeState.likedBy,
                likes: pendingLikeState.likes,
              });
            }

            return normalizeSocialPost({
              ...post,
              ...serverPost,
              likes: typeof serverPost.likes === "number" ? serverPost.likes : (Array.isArray(serverPost.likedBy) ? serverPost.likedBy.length : 0),
              likedBy: Array.isArray(serverPost.likedBy) ? serverPost.likedBy : [],
              comments: Array.isArray(serverPost.comments) ? serverPost.comments : post.comments || [],
              shares: typeof serverPost.shares === "number" ? serverPost.shares : post.shares || 0,
              loves: typeof serverPost.loves === "number" ? serverPost.loves : post.loves || 0,
              bookmarked: Boolean(serverPost.bookmarked ?? post.bookmarked),
            });
          });

          serverPosts.forEach((post) => {
            const existingIndex = mergedPosts.findIndex((item) => String(item.id) === String(post.id));
            if (existingIndex === -1) {
              mergedPosts.push(normalizeSocialPost(post));
            }
          });

          return mergedPosts;
        });
      },
      (error) => {
        console.warn("Unable to sync social post likes:", error);
      }
    );

    return unsubscribe;
  }, []);

  const isFeed = location.pathname === "/social";
  const isCreateRoute = location.pathname === "/social/create";
  const selectedPost = postId ? posts.find((post) => String(post.id) === postId) : null;
  const filteredPosts = useMemo(() => posts.filter((post) => `${post.author} ${post.text} ${post.handle}`.toLowerCase().includes(query.toLowerCase())), [posts, query]);
  const addNotice = (title, detail) => setNotifications((current) => [{ id: Date.now(), title, detail, unread: true }, ...current]);
  const changePost = (id, update) => setPosts((current) => current.map((post) => post.id === id ? { ...post, ...update(post) } : post));
  const react = (id, type) => changePost(id, (post) => ({ [type]: Math.max(0, (post[type] || 0) + 1) }));
  const toggleBookmark = (id) => changePost(id, (post) => ({ bookmarked: !post.bookmarked }));
  const toggleLike = async (postId) => {
    const uid = currentUser?.uid;
    const likeKey = String(postId);
    if (!uid || pendingLikeIds.includes(likeKey)) return;

    const post = posts.find((item) => String(item.id) === likeKey);
    if (!post) return;

    const previousLikeState = normalizeSocialPost(post);
    const isLiked = (previousLikeState.likedBy || []).includes(uid);
    const nextLikedBy = isLiked
      ? (previousLikeState.likedBy || []).filter((value) => value !== uid)
      : [...new Set([...(previousLikeState.likedBy || []), uid])];
    const nextLikes = nextLikedBy.length;

    optimisticLikeStateRef.current[likeKey] = { likedBy: nextLikedBy, likes: nextLikes };
    setPendingLikeIds((current) => [...current, likeKey]);
    setPosts((currentPosts) =>
      currentPosts.map((item) =>
        String(item.id) === likeKey
          ? normalizeSocialPost({ ...item, likedBy: nextLikedBy, likes: nextLikes })
          : item
      )
    );

    const db = getFirestore(getApp());
    const postRef = doc(db, "socialPosts", likeKey);

    try {
      await runTransaction(db, async (transaction) => {
        const snapshot = await transaction.get(postRef);
        const serverData = snapshot.exists() ? snapshot.data() : null;
        const serverLikedBy = Array.isArray(serverData?.likedBy) ? serverData.likedBy.filter(Boolean) : [];
        const serverIsLiked = serverLikedBy.includes(uid);
        const mergedLikedBy = serverIsLiked
          ? serverLikedBy.filter((value) => value !== uid)
          : [...new Set([...serverLikedBy, uid])];

        transaction.set(
          postRef,
          {
            id: likeKey,
            author: post.author,
            handle: post.handle,
            role: post.role,
            avatar: post.avatar,
            time: post.time,
            text: post.text,
            mediaType: post.mediaType,
            mediaUrl: post.mediaUrl || null,
            likes: mergedLikedBy.length,
            likedBy: mergedLikedBy,
            loves: post.loves || 0,
            shares: post.shares || 0,
            comments: Array.isArray(post.comments) ? post.comments : [],
            bookmarked: Boolean(post.bookmarked),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      });
    } catch (error) {
      console.warn("Unable to persist like state:", error);
      setPosts((currentPosts) =>
        currentPosts.map((item) =>
          String(item.id) === likeKey
            ? normalizeSocialPost({
                ...item,
                likedBy: previousLikeState.likedBy || [],
                likes: previousLikeState.likes || 0,
              })
            : item
        )
      );
    } finally {
      delete optimisticLikeStateRef.current[likeKey];
      setPendingLikeIds((current) => current.filter((value) => value !== likeKey));
    }
  };
  const removePost = (id) => { setPosts((current) => current.filter((post) => post.id !== id)); navigate("/social"); addNotice("Post deleted", "Your post has been removed from the feed."); };
  const savePost = (draft) => {
    if (!draft.text.trim() && !draft.mediaUrl.trim()) return;
    if (editing) changePost(editing.id, () => ({ ...editing, text: draft.text, mediaUrl: draft.mediaUrl, mediaType: draft.mediaType }));
    else setPosts((current) => [{ id: Date.now(), author: profile.name, handle: profile.username, role: profile.role, avatar: profile.photoUrl, time: "now", text: draft.text, mediaUrl: draft.mediaUrl, mediaType: draft.mediaType, likes: 0, loves: 0, shares: 0, comments: [], bookmarked: false }, ...current]);
    setEditing(null); setComposerOpen(false); navigate("/social"); addNotice(editing ? "Post updated" : "Post published", "Your update is now visible to your community.");
  };
  const isMine = (post) => post.author === profile.name || (post.id === "welcome" && profile.name === "Smart Hub");

  const handleCoverImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfile((current) => normalizeSocialProfile({ ...current, coverImage: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return <main className={`vision-social ${theme === "light" ? "light" : ""}`}>
    <SocialSidebar active={pageLabels[location.pathname]} profile={profile} onCreate={() => { setEditing(null); setComposerOpen(true); }} />
    <section className="social-content">
      <SocialTopbar query={query} setQuery={setQuery} unread={notifications.filter((note) => note.unread).length} />
      {isFeed && <><StoriesRow profile={profile} onOpen={setStory} onCreate={() => setStory(stories[0])} />
        <div className="social-columns"><section className="social-feed"><FeedIntro profile={profile} onCreate={() => setComposerOpen(true)} />
          {filteredPosts.slice(0, visibleCount).map((post) => <PostCard key={post.id} post={post} mine={isMine(post)} isLiked={Boolean(currentUser?.uid && (post.likedBy || []).includes(currentUser.uid))} pendingLike={pendingLikeIds.includes(post.id)} onLike={() => toggleLike(post.id)} onReact={react} onBookmark={toggleBookmark} onComment={(text) => changePost(post.id, (item) => ({ comments: [...item.comments, { author: profile.name, text, replies: [] }] }))} onReply={(index, text) => changePost(post.id, (item) => ({ comments: item.comments.map((comment, i) => i === index ? { ...comment, replies: [...(comment.replies || []), { author: profile.name, text }] } : comment) }))} onShare={() => { react(post.id, "shares"); addNotice("Post shared", "A link has been copied for your community."); }} onEdit={() => { setEditing(post); setComposerOpen(true); }} onDelete={() => removePost(post.id)} />)}
          <div className="feed-sentinel" ref={bottomRef}>{visibleCount < filteredPosts.length ? "Loading more moments…" : "You’re all caught up"}</div></section>
          <SocialRightRail following={following} setFollowing={setFollowing} /></div></>}
      {location.pathname === "/social/explore" && <Explore posts={posts} onOpen={(post) => navigate(`/social/post/${post.id}`)} />}
      {location.pathname === "/social/messages" && <section className="social-messages-page"><ChatHub currentUser={currentUser} profile={profile} /></section>}
      {location.pathname === "/social/notifications" && <Notifications notifications={notifications} onRead={() => setNotifications((items) => items.map((item) => ({ ...item, unread: false })))} />}
      {location.pathname === "/social/profile" && <ProfilePage profile={profile} posts={posts.filter(isMine)} onEdit={() => navigate("/social/settings")} onCoverImageChange={handleCoverImageChange} />}
      {location.pathname === "/social/settings" && (
        <SettingsPage
          profile={profile}
          theme={theme}
          setTheme={setTheme}
          onSave={(updatedProfile) => {
            setProfile(updatedProfile);
            navigate("/social/profile");
            addNotice("Profile updated", "Your profile has been successfully saved.");
          }}
        />
      )}
      {location.pathname === "/social/groups" && <SocialCollection title="Engineering communities" collectionName="socialGroups" categories={["EEE", "ECE", "CSE", "Mechanical", "Civil"]} profile={profile} action="Create community" />}
      {location.pathname === "/social/events" && <SocialCollection title="Events" collectionName="socialEvents" categories={["Hackathon", "Seminar", "Workshop", "College event"]} profile={profile} action="Create event" rsvp />}
      {location.pathname === "/social/marketplace" && <SocialCollection title="Marketplace" collectionName="socialMarketplace" categories={["Project", "Books", "Electronics", "Components", "Used equipment"]} profile={profile} action="List item" />}
      {location.pathname === "/social/bookmarks" && <BookmarkPage posts={posts.filter((post) => post.bookmarked)} />}
      {location.pathname === "/social/room-rent" && <SocialCollection title="Room Rent Hub" collectionName="socialRoomPosts" categories={["Room post", "Nearby room", "Recommendation", "Room alert"]} profile={profile} action="Post room" />}
      {selectedPost && <section className="social-page-panel detail-view"><button className="back-link" onClick={() => navigate("/social")}><ChevronLeft size={18} /> Back to feed</button><PostCard post={selectedPost} mine={isMine(selectedPost)} isLiked={Boolean(currentUser?.uid && (selectedPost.likedBy || []).includes(currentUser.uid))} pendingLike={pendingLikeIds.includes(selectedPost.id)} onLike={() => toggleLike(selectedPost.id)} onReact={react} onBookmark={toggleBookmark} onComment={(text) => changePost(selectedPost.id, (item) => ({ comments: [...item.comments, { author: profile.name, text }] }))} onReply={() => {}} onShare={() => react(selectedPost.id, "shares")} onEdit={() => { setEditing(selectedPost); setComposerOpen(true); }} onDelete={() => removePost(selectedPost.id)} /></section>}
    </section>
    <button className="social-fab" aria-label="Create post" onClick={() => { setEditing(null); setComposerOpen(true); }}><Plus size={26} /></button>
    {(composerOpen || isCreateRoute) && <Composer draft={editing} onClose={() => { setComposerOpen(false); setEditing(null); navigate("/social"); }} onSubmit={savePost} />}
    {story && <StoryViewer story={story} profile={profile} onClose={() => setStory(null)} />}
  </main>;
}

function SocialSidebar({ active, profile, onCreate }) { const nav = [{ label: "Home", to: "/social", icon: Home }, { label: "Explore", to: "/social/explore", icon: Compass }, { label: "Messages", to: "/social/messages", icon: MessageCircle }, { label: "Groups", to: "/social/groups", icon: Users }, { label: "Events", to: "/social/events", icon: Bell }, { label: "Marketplace", to: "/social/marketplace", icon: LayoutGrid }, { label: "Bookmarks", to: "/social/bookmarks", icon: Bookmark }, { label: "Room Rent", to: "/social/room-rent", icon: Home }, { label: "Notifications", to: "/social/notifications", icon: Bell }, { label: "Profile", to: "/social/profile", icon: User }, { label: "Settings", to: "/social/settings", icon: Settings }]; return <aside className="social-sidebar"><Link className="social-brand" to="/social"><span>✦</span> nexus</Link><nav>{nav.map(({ label, to, icon: Icon }) => <Link key={label} className={active === label ? "active" : ""} to={to}><Icon size={20} /> <span>{label}</span>{label === "Notifications" && <i />}</Link>)}</nav><button className="create-button" onClick={onCreate}><Plus size={18} /> Create</button><Link to="/social/profile" className="sidebar-profile"><Avatar person={profile} /><span><b>{profile.name}</b><small>{profile.username}</small></span><MoreHorizontal size={18} /></Link></aside>; }
function SocialTopbar({ query, setQuery, unread }) { return <header className="social-topbar"><div className="mobile-logo">✦</div><label className="social-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people, posts and topics" /></label><div className="topbar-actions"><Link to="/social/notifications" className="icon-button"><Bell size={20} />{unread > 0 && <em>{unread}</em>}</Link><Link to="/social/messages" className="icon-button"><MessageCircle size={20} /></Link></div></header>; }
function StoriesRow({ profile, onOpen, onCreate }) { return <section className="stories-shell"><div className="section-heading"><h2>Stories</h2><button onClick={() => onOpen(stories[1])}>Watch all <ChevronRight size={16} /></button></div><div className="stories-row">{stories.map((story) => <button className="story" key={story.id} onClick={() => story.mine ? onCreate() : onOpen(story)}><span className={`story-ring ${story.mine ? "mine" : ""}`}><Avatar person={story.mine ? profile : story} />{story.mine && <b><Plus size={12} /></b>}</span><small>{story.mine ? "Your story" : story.name}</small></button>)}</div></section>; }
function FeedIntro({ profile, onCreate }) { return <article className="quick-post"><Avatar person={profile} /><button onClick={onCreate}>What’s on your mind, {profile.name.split(" ")[0]}?</button><span><Image size={17} /> Photo</span><span><Video size={17} /> Video</span></article>; }
function Avatar({ person }) {
  const imageUrl =
    person?.photoUrl && (person.photoUrl.startsWith("http") || person.photoUrl.startsWith("data:image"))
      ? person.photoUrl
      : person?.avatar && (person.avatar.startsWith("http") || person.avatar.startsWith("data:image"))
      ? person.avatar
      : null;

  return (
    <span className="person-avatar" style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : {}}>
      {!imageUrl && (person?.name?.slice(0, 2).toUpperCase() || "SC")}
    </span>
  );
}
function PostCard({ post, mine, isLiked, pendingLike, onLike, onReact, onBookmark, onComment, onReply, onShare, onEdit, onDelete }) { const [menu, setMenu] = useState(false); const [comment, setComment] = useState(""); const [reply, setReply] = useState({}); const submit = (event) => { event.preventDefault(); if (comment.trim()) { onComment(comment.trim()); setComment(""); } }; return <article className="social-post"><header><button className="author-link"><Avatar person={post} /><span><b>{post.author}</b><small>{post.handle} · {post.time}</small></span></button><button className="more-button" onClick={() => setMenu(!menu)}><MoreHorizontal size={20} /></button>{menu && <div className="post-menu">{mine ? <><button onClick={onEdit}>Edit post</button><button className="danger" onClick={onDelete}><Trash2 size={15} /> Delete post</button></> : <button>Report post</button>}</div>}</header><p className="post-copy">{post.text}</p>{post.mediaUrl && <PostMedia post={post} />}{post.mediaType === "project" && <div className="project-chip"><LayoutGrid size={15} /> Project showcase <ChevronRight size={15} /></div>}<div className="post-stats"><span>♥ {post.likes + post.loves}</span><span>{post.comments.length} comments</span><span>{post.shares} shares</span></div><div className="post-actions"><button disabled={pendingLike} aria-pressed={isLiked} onClick={onLike}><Heart size={19} fill={isLiked ? "currentColor" : "none"} /> {isLiked ? "Liked" : "Like"}</button><button onClick={() => onReact(post.id, "loves")}><span className="love-icon">♥</span> Love</button><button onClick={() => document.getElementById(`comment-${post.id}`)?.focus()}><MessageCircle size={19} /> Comment</button><button onClick={onShare}><Share2 size={19} /> Share</button><button aria-label="Bookmark post" onClick={() => onBookmark(post.id)} className={post.bookmarked ? "saved" : ""}><Bookmark size={19} fill={post.bookmarked ? "currentColor" : "none"} /></button></div><div className="comments">{post.comments.map((item, index) => <div className="comment" key={`${item.author}-${index}`}><Avatar person={{ name: item.author }} /><div><p><b>{item.author}</b> {item.text}</p><button onClick={() => setReply((state) => ({ ...state, [index]: !state[index] }))}>Reply</button>{reply[index] && <form className="reply-form" onSubmit={(event) => { event.preventDefault(); const text = event.currentTarget.reply.value.trim(); if (text) { onReply(index, text); event.currentTarget.reset(); setReply((state) => ({ ...state, [index]: false })); } }}><input name="reply" autoFocus placeholder="Write a reply…" /></form>}{item.replies?.map((itemReply, replyIndex) => <p className="nested-reply" key={replyIndex}><b>{itemReply.author}</b> {itemReply.text}</p>)}</div></div>)}</div><form className="comment-box" onSubmit={submit}><Avatar person={{ name: "You" }} /><input id={`comment-${post.id}`} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a comment…" /><button aria-label="Send comment"><Send size={17} /></button></form></article>; }
function PostMedia({ post }) { if (post.mediaType === "video") return <video className="post-media" controls src={post.mediaUrl} />; if (post.mediaType === "pdf") return <a className="pdf-card" href={post.mediaUrl} target="_blank" rel="noreferrer"><FileText size={32} /><span><b>Shared document</b><small>Open PDF attachment</small></span></a>; return <img className="post-media" src={post.mediaUrl} alt="Post attachment" />; }
function SocialRightRail({ following, setFollowing }) { return <aside className="right-rail"><section className="rail-card trend-card"><div className="section-heading"><h3>Trending now</h3><MoreHorizontal size={19} /></div>{["The future of creative tools", "Designing for quiet confidence", "Build in public, together"].map((title, index) => <button className="trend" key={title}><small>{index + 1} · Trending in India</small><b>{title}</b><span>{["12.4K", "8.9K", "6.2K"][index]} posts</span></button>)}</section><section className="rail-card"><div className="section-heading"><h3>Suggested for you</h3><Link to="/social/explore">See all</Link></div>{people.map((person) => <div className="suggestion" key={person.handle}><Avatar person={person} /><span><b>{person.name}</b><small>{person.handle}</small></span><button onClick={() => setFollowing((current) => current.includes(person.handle) ? current.filter((item) => item !== person.handle) : [...current, person.handle])}>{following.includes(person.handle) ? "Following" : "Follow"}</button></div>)}</section><section className="rail-card hashtags"><div className="section-heading"><h3>Trending hashtags</h3></div>{["#DesignInspiration", "#BuildInPublic", "#StudentFounders", "#SmartHub"].map((tag) => <button key={tag}>{tag}<small>Explore</small></button>)}</section></aside>; }
function Composer({ draft, onClose, onSubmit }) { const [form, setForm] = useState({ text: draft?.text || "", mediaUrl: draft?.mediaUrl || "", mediaType: draft?.mediaType || "image" }); return <div className="modal-backdrop"><section className="composer-modal"><header><div><small>{draft ? "EDIT POST" : "CREATE POST"}</small><h2>{draft ? "Refine your update" : "Share something worth seeing"}</h2></div><button className="icon-button" onClick={onClose}><X /></button></header><textarea autoFocus value={form.text} onChange={(event) => setForm({ ...form, text: event.target.value })} placeholder="Write your story… Use #hashtags and @mentions" /><label className="media-field"><Paperclip size={18} /><input value={form.mediaUrl} onChange={(event) => setForm({ ...form, mediaUrl: event.target.value })} placeholder="Paste an image, video, or PDF URL" /></label><div className="composer-footer"><div className="type-buttons">{[["image", Image], ["video", Video], ["pdf", FileText], ["project", LayoutGrid]].map(([type, Icon]) => <button className={form.mediaType === type ? "selected" : ""} key={type} onClick={() => setForm({ ...form, mediaType: type })}><Icon size={17} /> {type}</button>)}</div><button className="publish-button" onClick={() => onSubmit(form)}><Send size={17} /> {draft ? "Save changes" : "Publish"}</button></div></section></div>; }
function StoryViewer({ story, profile, onClose }) {
  const [reply, setReply] = useState("");
const [showEmoji, setShowEmoji] = useState(false);

const addEmoji = (emojiData) => {
  setReply((prev) => prev + emojiData.emoji);
  setShowEmoji(false);
};
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 20000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="story-viewer">

      <div className="story-progress">
        <div className="story-progress-fill"></div>
      </div>

      <button
        className="story-close"
        onClick={onClose}
        aria-label="Close Story"
      >
        <ChevronLeft size={22} />
      </button>

      <section>
        {story.mine ? (
          <div className="your-story">
            <Avatar person={profile} />

            <h2>Your Story</h2>

            <p>Stories disappear after 24 hours.</p>

            <button onClick={onClose}>
              Add photo or video
            </button>
          </div>
        ) : (
          <>
            <header>
              <Avatar person={story} />

              <span>
                <b>{story.name}</b>
                <small>Viewed just now · 24h</small>
              </span>
            </header>

            <img
              src={story.image}
              alt={story.name}
              className="story-image"
            />

            <form
  className="story-reply-form"
  onSubmit={(e) => {
    e.preventDefault();

    if (!reply.trim()) return;

    // yaha Firebase ya Socket me send kar sakte ho

    setReply("");
    setShowEmoji(false);
  }}
>

  <div className="story-input-wrapper">

    <input
      value={reply}
      onChange={(e) => setReply(e.target.value)}
      placeholder={`Reply to ${story.name}...`}
    />

    <button
      type="button"
      className="emoji-btn"
      onClick={() => setShowEmoji(!showEmoji)}
    >
      <Smile size={20} />
    </button>

    <button type="submit">
      <Send size={18} />
    </button>

  </div>

  {showEmoji && (
    <div className="story-emoji-picker">
      <EmojiPicker
        onEmojiClick={addEmoji}
        width={300}
        height={350}
      />
    </div>
  )}

</form>
          </>
        )}
      </section>
    </div>
  );
}
function Explore({ posts, onOpen }) { return <section className="social-page-panel"><div className="page-title"><small>DISCOVER</small><h1>Find your next inspiration</h1><p>Trending posts, creators, projects and people in the Smart Hub community.</p></div><div className="discover-sections"><div><h2>Trending posts & projects</h2><div className="explore-grid">{posts.map((post) => <button onClick={() => onOpen(post)} key={post.id} className="explore-tile" style={{ backgroundImage: `url(${post.mediaUrl || ""})` }}><span>{post.author}</span><b>{post.text.slice(0, 72)}…</b></button>)}</div></div><div className="discover-list"><h2>Trending creators · Popular engineers</h2>{people.map((person) => <article key={person.handle}><Avatar person={person} /><span><b>{person.name}</b><small>{person.role} · {person.followers} followers</small></span><button>Follow</button></article>)}</div><div className="ai-suggestion"><span>✦ AI suggestion</span><b>Follow creators working on AI, design systems, and student-led projects to personalise your feed.</b><p>#BuildInPublic · #AIEngineering · #SmartHubProjects</p></div></div></section>; }
function Notifications({ notifications, onRead }) { return <section className="social-page-panel"><div className="page-title row"><div><small>ACTIVITY</small><h1>Notifications</h1></div><button className="text-button" onClick={onRead}>Mark all as read</button></div><div className="notifications-list">{notifications.length ? notifications.map((note) => <article className={note.unread ? "unread" : ""} key={note.id}><span className="notice-icon"><Heart size={18} /></span><div><b>{note.title}</b><p>{note.detail}</p></div><small>Now</small></article>) : <p className="empty-state">You’re all caught up. New activity will appear here.</p>}</div></section>; }
function ProfilePage({ profile, posts, onEdit, onCoverImageChange }) {
  const coverImageInput = useRef(null);

  const handleCoverClick = () => {
    coverImageInput.current.click();
  };

  const items = useMemo(() => {
    const allPosts = posts || [];
    const grouped = allPosts.reduce((acc, post) => {
      const mediaType = post.mediaType || 'Post';
      const key = mediaType.charAt(0).toUpperCase() + mediaType.slice(1);
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(post);
      return acc;
    }, {});
    return { All: allPosts, ...grouped };
  }, [posts]);

  const [tab, setTab] = useState("All");

  return (
    <section className="social-page-panel profile-page">
      <div className="profile-cover" style={profile.coverImage ? { backgroundImage: `url(${profile.coverImage})` } : {}}>
        <button className="cover-edit-button" onClick={handleCoverClick}>
          Edit Cover
        </button>
        <input
          type="file"
          ref={coverImageInput}
          style={{ display: "none" }}
          accept="image/*"
          onChange={onCoverImageChange}
        />
      </div>
      <div className="profile-identity">
        <Avatar person={profile} />
        <button onClick={onEdit}>Edit profile</button>
        <h1>{profile.name} <span className="verified">✓</span></h1>
        <p>{profile.username} · {profile.role}</p>
        <p className="profile-bio">{profile.bio}</p>
        <p className="profile-meta">{profile.location} · {profile.website || "Add website"} · Education: {profile.education || "Add education"}</p>
        <div>
          <b>{profile.followers.toLocaleString()} <small>followers</small></b>
          <b>{profile.following.toLocaleString()} <small>following</small></b>
        </div>
      </div>
      <div className="profile-details">
        <section>
          <h3>Skills</h3>
          <p>{(profile.skills || []).join(" · ") || "Add your skills"}</p>
        </section>
        <section>
          <h3>Achievements & badges</h3>
          <p>✦ Community Builder &nbsp; ◈ Project Maker &nbsp; ★ Early Creator</p>
        </section>
        <section>
          <h3>Projects</h3>
          <p>{posts.filter((post) => post.mediaType === "project").length} showcased projects</p>
        </section>
      </div>
      <div className="profile-tabs">
        {Object.keys(items).map((item) => (
          <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      <h2>{tab}</h2>
      {items[tab] && items[tab].length > 0 ? (
        items[tab].map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onReact={() => {}}
            onBookmark={() => {}}
            onComment={() => {}}
            onReply={() => {}}
            onShare={() => {}}
          />
        ))
      ) : (
        <p className="empty-state">Your {tab.toLowerCase()} will appear here.</p>
      )}
    </section>
  );
}
function SettingsPage({ profile, theme, setTheme, onSave }) {
  const [form, setForm] = useState(profile);
  const update = (field, value) => setForm({ ...form, [field]: value });

  const handleFileChange = (event, field) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        update(field, e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="social-page-panel settings-page">
      <div className="page-title">
        <small>PREFERENCES</small>
        <h1>Settings</h1>
        <p>Shape how you show up on Social Hub.</p>
      </div>
      <div className="settings-card">
        <h2>Profile</h2>
        
        {[["name", "Your name"], ["username", "Username"], ["role", "Headline"]].map(([field, label]) => (
          <label key={field}>{label}<input value={form[field] || ""} onChange={(event) => update(field, event.target.value)} /></label>
        ))}

        <label>
          Avatar image
          <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "photoUrl")} />
        </label>
        {form.photoUrl && <img src={form.photoUrl} alt="Avatar Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%' }} />}

        <label>
          Cover image
          <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "coverImage")} />
        </label>
        {form.coverImage && <img src={form.coverImage} alt="Cover Preview" style={{ width: '100%', height: '150px', objectFit: 'cover' }} />}
        
        <label>Bio<textarea value={form.bio || ""} onChange={(event) => update("bio", event.target.value)} /></label>
        <button className="publish-button" onClick={() => onSave(normalizeSocialProfile(form))}>Save profile</button>
      </div>
      <div className="settings-card">
        <h2>Appearance</h2>
        <div className="setting-line">
          <span><b>Light appearance</b><small>Switch the Social Hub canvas.</small></span>
          <button className={`toggle ${theme === "light" ? "on" : ""}`} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><i /></button>
        </div>
      </div>
    </section>
  );
}
function SocialCollection({ title, collectionName, categories, profile, action, rsvp }) { const [items, setItems] = useState([]); const [category, setCategory] = useState(categories[0]); const [text, setText] = useState(""); useEffect(() => { try { return onSnapshot(collection(getFirestore(getApp()), collectionName), (snapshot) => setItems(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })))); } catch (error) { return undefined; } }, [collectionName]); const submit = async (event) => { event.preventDefault(); if (!text.trim()) return; await addDoc(collection(getFirestore(getApp()), collectionName), { title: text.trim(), category, author: profile.name, createdAt: serverTimestamp(), rsvps: [] }); setText(""); }; return <section className="social-page-panel"><div className="page-title"><small>LIVE SOCIAL HUB</small><h1>{title}</h1><p>Live listings from the community.</p></div><form className="comment-box" onSubmit={submit}><input value={text} onChange={(event) => setText(event.target.value)} placeholder={`${action} title`} /><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select><button>{action}</button></form><div className="notifications-list">{items.length ? items.map((item) => <article key={item.id}><span className="notice-icon"><LayoutGrid size={18} /></span><div><b>{item.title}</b><p>{item.category} · {item.author}</p></div>{rsvp && <button className="text-button">RSVP</button>}</article>) : <p className="empty-state">No live entries yet. Be the first to add one.</p>}</div></section>; }
function BookmarkPage({ posts }) { return <section className="social-page-panel"><div className="page-title"><small>YOUR LIBRARY</small><h1>Bookmarks & collections</h1><p>Saved posts are private to your Social Hub profile.</p></div>{posts.length ? posts.map((post) => <PostCard key={post.id} post={post} onReact={() => {}} onBookmark={() => {}} onComment={() => {}} onReply={() => {}} onShare={() => {}} />) : <p className="empty-state">You have no saved posts yet.</p>}</section>; }

export default SocialHub;
