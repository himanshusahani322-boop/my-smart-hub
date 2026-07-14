import { createContext, useEffect, useState } from "react";

export const ReviewContext = createContext();

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem("reviews");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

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
