const PROFILE_KEY = "userProfile";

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

export const saveProfile = (profile) => {
  localStorage.setItem(
    PROFILE_KEY,
    JSON.stringify(normalizeProfile(profile))
  );
};

export const saveStoredProfile = (profile) => {
  localStorage.setItem(
    PROFILE_KEY,
    JSON.stringify(normalizeProfile(profile))
  );
};

export const getProfile = () => {
  const data = localStorage.getItem(PROFILE_KEY);

  if (!data) {
    return emptyProfile;
  }

  return normalizeProfile(JSON.parse(data));
};

export const removeProfile = () => {
  localStorage.removeItem(PROFILE_KEY);
};