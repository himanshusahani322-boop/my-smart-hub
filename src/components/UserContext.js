import { createContext, useEffect, useState } from "react";

export const UserContext = createContext();

const emptyUser = {
  fullName: "",
  email: "",
  phone: "",
  college: "",
  branch: "",
  image: "",
};

export function UserProvider({ children }) {
  const [user, setUser] = useState(emptyUser);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      try {
        setUser({
          ...emptyUser,
          ...JSON.parse(savedUser),
        });
      } catch (error) {
        console.error("Failed to load user from localStorage:", error);
      }
    }
  }, []);

  const updateUser = (updatedUser) => {
    const normalizedUser = {
      fullName: updatedUser.fullName || "",
      email: updatedUser.email || "",
      phone: updatedUser.phone || "",
      college: updatedUser.college || "",
      branch: updatedUser.branch || "",
      image: updatedUser.image || "",
    };

    setUser(normalizedUser);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}