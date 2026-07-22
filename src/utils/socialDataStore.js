const DEFAULT_SOCIAL_STORE_KEY = "smart_hub_social_store";

export const defaultSocialProfile = {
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
  avatar: "SK",
  allowDms: true,
  showOnline: true,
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

const sanitizeUsername = (value) => {
  if (!value) return "@creator";
  const cleaned = `${value}`.trim().toLowerCase().replace(/\s+/g, "");
  return cleaned ? `@${cleaned}` : "@creator";
};

export function normalizeSocialProfile(profile = {}) {
  const base = {
    ...defaultSocialProfile,
    ...profile,
    privacy: {
      ...defaultSocialProfile.privacy,
      ...(profile.privacy || {}),
    },
    socials: {
      ...defaultSocialProfile.socials,
      ...(profile.socials || {}),
    },
  };

  if (!base.name) {
    base.name = "Community Creator";
  }

  if (!base.username && base.handle) {
    base.username = base.handle;
  }

  base.username = base.username || sanitizeUsername(base.name);
  base.handle = base.handle || base.username;
  base.avatar = base.avatar || base.name?.slice(0, 2).toUpperCase() || "SC";
  base.followers = Number(base.followers) || 0;
  base.following = Number(base.following) || 0;
  base.allowDms = Boolean(base.allowDms);
  base.showOnline = Boolean(base.showOnline);
  base.privacy = {
    profileVisible: Boolean(base.privacy?.profileVisible),
    allowMessages: Boolean(base.privacy?.allowMessages),
    showOnline: Boolean(base.privacy?.showOnline),
  };

  return base;
}

export function loadSocialStore(key = DEFAULT_SOCIAL_STORE_KEY) {
  if (typeof window === "undefined") {
    return {
      profile: normalizeSocialProfile(),
      posts: [],
      conversations: [],
      follows: [],
      notifications: [],
      users: [],
      isSignedIn: false,
      theme: "light",
    };
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return {
        profile: normalizeSocialProfile(),
        posts: [],
        conversations: [],
        follows: [],
        notifications: [],
        users: [],
        isSignedIn: false,
        theme: "light",
      };
    }

    const parsed = JSON.parse(raw);
    return {
      profile: normalizeSocialProfile(parsed.profile || {}),
      posts: Array.isArray(parsed.posts) ? parsed.posts : [],
      conversations: Array.isArray(parsed.conversations) ? parsed.conversations : [],
      follows: Array.isArray(parsed.follows) ? parsed.follows : [],
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
      users: Array.isArray(parsed.users) ? parsed.users : [],
      isSignedIn: Boolean(parsed.isSignedIn),
      theme: parsed.theme || "light",
    };
  } catch (error) {
    console.error("Unable to load social store", error);
    return {
      profile: normalizeSocialProfile(),
      posts: [],
      conversations: [],
      follows: [],
      notifications: [],
      users: [],
      isSignedIn: false,
      theme: "light",
    };
  }
}

export function saveSocialStore(key = DEFAULT_SOCIAL_STORE_KEY, data = {}) {
  if (typeof window === "undefined") {
    return data;
  }

  const payload = {
    profile: normalizeSocialProfile(data.profile || {}),
    posts: Array.isArray(data.posts) ? data.posts : [],
    conversations: Array.isArray(data.conversations) ? data.conversations : [],
    follows: Array.isArray(data.follows) ? data.follows : [],
    notifications: Array.isArray(data.notifications) ? data.notifications : [],
    users: Array.isArray(data.users) ? data.users : [],
    isSignedIn: Boolean(data.isSignedIn),
    theme: data.theme || "light",
  };

  window.localStorage.setItem(key, JSON.stringify(payload));
  return payload;
}

export function clearSocialStore(key = DEFAULT_SOCIAL_STORE_KEY) {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(key);
  }
}
