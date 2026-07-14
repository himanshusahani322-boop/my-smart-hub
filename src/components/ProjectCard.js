import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { ReviewContext } from "../context/ReviewContext";
import "./ProjectCard.css";

function ProjectCard({ project }) {
  const navigate = useNavigate();
  const { addToCart, setCart } = useContext(CartContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);
  const { getReviewsByProduct, getAverageRating } = useContext(ReviewContext);

  const wished = isInWishlist(project.id);
  const reviews = getReviewsByProduct(project.id);
  const averageRating = getAverageRating(project.id, project.rating);

  const handleBuyNow = () => {
    setCart([{ ...project, quantity: 1 }]);
    navigate("/checkout");
  };

  return (
    <div className="project-card">
      <div className="project-image-wrap">
        <img src={project.image} alt={project.name} />
        <button
          type="button"
          className={`wish-heart ${wished ? "active" : ""}`}
          onClick={() => toggleWishlist(project)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        >
          {wished ? "♥" : "♡"}
        </button>
      </div>

      <div className="content">
        <span className="branch">{project.branch}</span>
        <h3>{project.name}</h3>

        <div className="rating-row">
          <span className="rating">★ {averageRating}</span>
          <span className="review-count">({reviews.length} reviews)</span>
        </div>

        <h2>₹ {project.price}</h2>

        <div className="meta-row">
          <span>{project.stock || "In Stock"}</span>
          <span>Delivery in 3-5 days</span>
        </div>

        <div className="buttons">
          <button type="button" className="cart" onClick={() => addToCart(project)}>
            Add to Cart
          </button>

          <button type="button" className="buy" onClick={handleBuyNow}>
            Buy Now
          </button>
        </div>

        <Link className="details-btn" to={`/project/${project.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProjectCard;
