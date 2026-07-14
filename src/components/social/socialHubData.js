export const defaultProfile = {
  id: "self",
  name: "Shivam Kumar",
  username: "@shivam",
  handle: "@shivam",
  bio: "Founder, builder, and community lead.",
  role: "Founder • Builder • Community Lead",
  photoUrl: "",
  coverImage: "",
  location: "Bhopal, India",
  website: "",
  links: [],
  skills: ["Product Strategy", "UI Systems"],
  interests: ["Design", "Startups"],
  followers: 1280,
  following: 340,
  privacy: {
    profileVisible: true,
    allowMessages: true,
    showOnline: true,
  },
  socials: {
    instagram: "",
    linkedin: "",
    github: "",
  },
};

export const initialPosts = [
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
    shares: 3,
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
    shares: 1,
  },
];

export const initialStories = [
  {
    id: 1,
    name: "Riya",
    label: "UI Preview",
    online: true,
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Aman",
    label: "Prototype",
    online: true,
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1581091870622-3f1e09fe1e74?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Kavya",
    label: "Launch",
    online: false,
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Nisha",
    label: "Mentor",
    online: true,
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
  },
];

export const initialConversations = [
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

export const initialSuggestedUsers = [
  { name: "Nisha Rao", username: "@nisharao", role: "Product Strategist", followers: "4.8k", verified: true },
  { name: "Dev Sharma", username: "@devsharma", role: "Full-Stack Engineer", followers: "2.2k", verified: false },
  { name: "Mina Patel", username: "@minapatel", role: "Community Manager", followers: "3.1k", verified: true },
];

export const initialNotifications = [
  { id: 1, title: "New comment on your post", detail: "Mina liked your recent launch update", unread: true },
  { id: 2, title: "Group invite accepted", detail: "You joined AI Builders Circle", unread: false },
];

export const initialAdminItems = [
  { title: "Reported content", value: "6 pending", tone: "warning" },
  { title: "Community health", value: "94% safe", tone: "good" },
  { title: "Flagged accounts", value: "2 reviewed", tone: "neutral" },
];
