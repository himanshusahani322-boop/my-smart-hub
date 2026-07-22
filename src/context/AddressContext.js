import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getUserStorageKey } from "../utils/storageKey";

export const AddressContext = createContext();

export const AddressProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "addresses");
  const [addresses, setAddresses] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setAddresses(saved ? JSON.parse(saved) : []);
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(addresses));
  }, [addresses, storageKey]);

  const addAddress = (address) => {
    const newAddress = {
      id: Date.now(),
      ...address,
      isDefault: addresses.length === 0,
    };

    setAddresses([...addresses, newAddress]);
  };

  const updateAddress = (updatedAddress) => {
    setAddresses(
      addresses.map((item) =>
        item.id === updatedAddress.id ? updatedAddress : item
      )
    );
  };

  const deleteAddress = (id) => {
    setAddresses(addresses.filter((item) => item.id !== id));
  };

  const setDefaultAddress = (id) => {
    setAddresses(
      addresses.map((item) => ({
        ...item,
        isDefault: item.id === id,
      }))
    );
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};