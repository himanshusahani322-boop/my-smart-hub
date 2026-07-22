import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getUserStorageKey } from "../utils/storageKey";

export const WishlistContext = createContext({
  wishlist: [],
  wishlistCount: 0,
  addToWishlist: () => {},
  removeFromWishlist: () => {},
  toggleWishlist: () => {},
  isInWishlist: () => false,
});

export const WishlistProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "wishlist");
  const [wishlist, setWishlist] = useState(() => {
    const data = localStorage.getItem(storageKey);
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setWishlist(saved ? JSON.parse(saved) : []);
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(wishlist));
  }, [wishlist, storageKey]);

  const addToWishlist = (project) => {
    const exists = wishlist.find((item) => item.id === project.id);

    if (!exists) {
      setWishlist([...wishlist, project]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  const isInWishlist = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  const toggleWishlist = (project) => {
    if (isInWishlist(project.id)) {
      removeFromWishlist(project.id);
    } else {
      addToWishlist(project);
    }
  };

  const wishlistCount = useMemo(() => wishlist.length, [wishlist]);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
