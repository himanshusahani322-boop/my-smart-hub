import { createContext, useEffect, useState } from "react";

export const AddressContext = createContext();

export const AddressProvider = ({ children }) => {
  const [addresses, setAddresses] = useState(() => {
    const saved = localStorage.getItem("addresses");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("addresses", JSON.stringify(addresses));
  }, [addresses]);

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