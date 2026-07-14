import { useContext, useState } from "react";
import { ReviewContext } from "../context/ReviewContext";
import "./Reviews.css";

function Reviews() {
  const { reviews, addReview } = useContext(ReviewContext);

  const [form, setForm] = useState({
    name: "",
    rating: 5,
    comment: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    addReview(form);

    setForm({
      name: "",
      rating: 5,
      comment: "",
    });
  };

  return (
    <div className="reviews-page">

      <h1>Customer Reviews</h1>

      <form
        className="review-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
          required
        />

        <select
          value={form.rating}
          onChange={(e) =>
            setForm({
              ...form,
              rating: e.target.value,
            })
          }
        >
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={form.comment}
          onChange={(e) =>
            setForm({
              ...form,
              comment: e.target.value,
            })
          }
          required
        />

        <button type="submit">
          Submit Review
        </button>

      </form>

      <div className="review-list">

        {reviews.map((item) => (

          <div
            className="review-card"
            key={item.id}
          >

            <h3>{item.name}</h3>

            <p>⭐ {item.rating}</p>

            <p>{item.comment}</p>

            <small>{item.date}</small>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Reviews;