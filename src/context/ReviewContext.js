import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getUserStorageKey } from "../utils/storageKey";

export const ReviewContext = createContext();

export const ReviewProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  const storageKey = getUserStorageKey(currentUser?.uid, "reviews");
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setReviews(saved ? JSON.parse(saved) : []);
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(reviews));
  }, [reviews, storageKey]);

  const addReview = (review) => {
    setReviews([
      {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        ...review,
      },
      ...reviews,
    ]);
  };

  const getReviewsByProduct = (productId) => {
    return reviews.filter((review) => Number(review.productId) === Number(productId));
  };

  const getAverageRating = (productId, fallbackRating = 0) => {
    const productReviews = getReviewsByProduct(productId);

    if (productReviews.length === 0) {
      return Number(fallbackRating || 0);
    }

    const total = productReviews.reduce(
      (sum, review) => sum + Number(review.rating || 0),
      0
    );

    return Number((total / productReviews.length).toFixed(1));
  };

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        addReview,
        getReviewsByProduct,
        getAverageRating,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
};
