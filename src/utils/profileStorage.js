import { getUserStorageKey } from "./storageKey";

export const emptyProfile = {
  name: "",
  email: "",
  phone: "",
  bio: "",
  avatar: "",
};

export const normalizeProfile = (profile = {}) => {
  return {
    ...emptyProfile,
    ...profile,
  };
};

const getProfileStorageKey = (uid) => getUserStorageKey(uid, "profile");

export const saveProfile = (profile, uid) => {
  const storageKey = getProfileStorageKey(uid);
  localStorage.setItem(storageKey, JSON.stringify(normalizeProfile(profile)));
};

export const saveStoredProfile = saveProfile;

export const getProfile = (uid) => {
  const storageKey = getProfileStorageKey(uid);
  const data = localStorage.getItem(storageKey);

  if (!data) {
    return emptyProfile;
  }

  return normalizeProfile(JSON.parse(data));
};

export const removeProfile = (uid) => {
  const storageKey = getProfileStorageKey(uid);
  localStorage.removeItem(storageKey);
};