import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getUserStorageKey } from "../utils/storageKey";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "profile");
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(storageKey);

    return savedUser
      ? JSON.parse(savedUser)
      : {
          fullName: "",
          email: "",
          phone: "",
          college: "",
          branch: "",
          image: "",
        };
  });

  useEffect(() => {
    const savedUser = localStorage.getItem(storageKey);
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser({
        fullName: "",
        email: "",
        phone: "",
        college: "",
        branch: "",
        image: "",
      });
    }
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(user));
  }, [user, storageKey]);

  const updateUser = (data) => {
    setUser(data);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};