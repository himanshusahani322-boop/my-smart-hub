export const getUserStorageKey = (uid, suffix) => {
  const prefix = typeof uid === "string" && uid.trim() ? `smart_hub_user_${uid.trim()}` : "smart_hub_guest";
  return `${prefix}_${suffix}`;
};

export const getSocialStoreKey = (uid) => {
  const prefix = typeof uid === "string" && uid.trim() ? `smart_hub_social_store_${uid.trim()}` : "smart_hub_social_store_guest";
  return prefix;
};
