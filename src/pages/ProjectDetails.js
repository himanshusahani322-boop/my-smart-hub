import { useContext, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";
import { ReviewContext } from "../context/ReviewContext";
import { WishlistContext } from "../context/WishlistContext";
import { AuthContext } from "../context/AuthContext";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";
import projectDetails from "../data/projectDetails";
import "./ProjectDetails.css";
import artists from "../data/artists";
function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, setCart } = useContext(CartContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);
  const { hasPurchasedProduct } = useContext(OrderContext);
  const { addReview, getReviewsByProduct, getAverageRating } = useContext(ReviewContext);
  const { currentUser } = useContext(AuthContext);
  const location = useLocation();

  const project = useMemo(() => {
  // Existing engineering project
  const baseProject = projects.find(
    (item) => String(item.id) === String(id)
  );

  // Existing detailed project
  const detailedProject = projectDetails.find(
    (item) => String(item.id) === String(id)
  );

  if (detailedProject) return detailedProject;

  if (baseProject) {
    return {
      ...baseProject,
      images: [
        baseProject.image,
        `https://picsum.photos/600/400?${id}1`,
        `https://picsum.photos/600/400?${id}2`,
        `https://picsum.photos/600/400?${id}3`,
      ],
      description:
        "Ready-made academic project with documentation and support.",
      features: [
        "Ready to Demonstrate",
        "Student Friendly",
        "Documentation Included",
      ],
      components: [
        "Project Files",
        "Report",
        "Required Components",
      ],
    };
  }

  // Search Artwork
  for (const artist of artists) {
    const sketch = artist.sketches.find(
      (item) => item.id === id
    );

    if (sketch) {
      return {
        ...sketch,

        images: [
          sketch.image,
          sketch.image,
          sketch.image,
          sketch.image,
        ],

        description:
          "Premium handmade artwork created by a professional artist.",

        features: [
          "100% Handmade",
          "Premium Paper",
          "Safe Packaging",
          "Artist Verified",
        ],

        components: [
          "Original Sketch",
          "Certificate",
          "Premium Packaging",
        ],

        artistName: artist.name,
      };
    }
  }

  return null;
}, [id]);

  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: "",
    feedback: "",
    images: [],
  });

  const reviews = getReviewsByProduct(project?.id);
  const averageRating = getAverageRating(project?.id, project?.rating);
  const verifiedBuyer = hasPurchasedProduct(project?.id);
  const relatedProducts = project
  ? projects
      .filter(
        (item) =>
          item.branch === project.branch &&
          item.id !== project.id
      )
      .slice(0, 3)
  : [];

  useEffect(() => {
    if (!project?.id) return;

    const saved = localStorage.getItem("recentlyViewed");
    const recent = saved ? JSON.parse(saved) : [];
    const next = [project, ...recent.filter((item) => item.id !== project.id)].slice(0, 6);
    localStorage.setItem("recentlyViewed", JSON.stringify(next));
  }, [project]);

  const galleryItems = useMemo(() => {
    const baseImages = Array.isArray(project?.images) && project.images.length > 0 ? project.images : [project?.image];
    const images = baseImages.filter(Boolean);
    const fallbackImages = [
      project?.image,
      `https://picsum.photos/600/400?${Number(id) + 40}`,
      `https://picsum.photos/600/400?${Number(id) + 80}`,
      `https://picsum.photos/600/400?${Number(id) + 120}`,
    ].filter(Boolean);

    const finalImages = images.length >= 4 ? images : [...images, ...fallbackImages.filter((item) => !images.includes(item))].slice(0, 4);

    return [
      { type: "image", src: finalImages[0] },
      { type: "viewer" },
      { type: "image", src: finalImages[1] },
      { type: "image", src: finalImages[2] },
      { type: "image", src: finalImages[3] || finalImages[2] },
    ];
  }, [id, project]);

  const activeItem = galleryItems[activeImage] || galleryItems[0];

  if (!project || !project.id) {
    return <h2 className="not-found">Project Not Found</h2>;
  }

  const handleBuyNow = () => {
    if (!currentUser) {
      navigate("/login", { state: { from: location } });
      return;
    }
    setCart([{ ...project, image: project.image || project.images?.[0], quantity: 1 }]);
    navigate("/checkout");
  };

  const handleAddToCart = () => {
    if (!currentUser) {
      navigate("/login", { state: { from: location } });
      return;
    }
    addToCart({ ...project, image: project.image || project.images?.[0] });
  };

  const handleWishlistToggle = () => {
    if (!currentUser) {
      navigate("/login", { state: { from: location } });
      return;
    }
    toggleWishlist({ ...project, image: project.image || project.images?.[0] });
  };

  const handleReviewImages = (event) => {
    const files = Array.from(event.target.files || []);

    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(file);
          })
      )
    ).then((images) => {
      setReviewForm((prev) => ({
        ...prev,
        images,
      }));
    });
  };

  const submitReview = (event) => {
    event.preventDefault();

    if (!verifiedBuyer) {
      return;
    }

    addReview({
      productId: project.id,
      productName: project.name,
      rating: Number(reviewForm.rating),
      title: reviewForm.title,
      feedback: reviewForm.feedback,
      images: reviewForm.images,
      verified: true,
    });

    setReviewForm({
      rating: 5,
      title: "",
      feedback: "",
      images: [],
    });
    setShowReviewPopup(false);
  };

  const shareProduct = async () => {
    const shareData = {
      title: project.name,
      text: `Check out ${project.name} on Smart Project Hub`,
      url: window.location.href,
    };

    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <main className="project-details-page">
      <section className="details">
        <div className="left">
          <button type="button" className="gallery-main" onClick={() => setShowLightbox(true)}>
            {activeItem.type === "viewer" ? (
              <div className="viewer-card gallery-viewer">
                <h3>360° / 3D Viewer</h3>
                <p>Interactive view for the product concept, prototype shell, and spatial layout.</p>
                <div className="viewer-stage">
                  <div className="viewer-orbit" />
                </div>
              </div>
            ) : (
              <img src={activeItem.src} alt={project.name} />
            )}
            <span>Open gallery</span>
          </button>
          <div className="thumb-row">
            {galleryItems.map((item, index) => (
              <button key={`${item.type}-${index}`} type="button" className={`thumb-btn ${index === activeImage ? "active" : ""}`} onClick={() => setActiveImage(index)}>
                {item.type === "viewer" ? (
                  <div className="thumb-viewer-card">
                    <span>3D</span>
                    <strong>Viewer</strong>
                  </div>
                ) : (
                  <img src={item.src} alt={`${project.name} ${index + 1}`} />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="right">
          <span className="detail-category">{project.branch}</span>
          <h1>{project.name}</h1>
          {project.artistName && (
  <p className="artist-credit">
    By {project.artistName}
  </p>
)}

          <div className="detail-rating">
            <span>★ {averageRating}</span>
            <button type="button" onClick={() => setShowReviewPopup(true)}>
              {reviews.length} Reviews
            </button>
          </div>

          <h2>₹ {project.price}</h2>
          <p>{project.description}</p>

          <div className="delivery-box">
            <strong>Estimated Delivery</strong>
            <span>3-5 business days</span>
          </div>

          <h3>Features</h3>
          <ul>
            {project.features.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Components</h3>
          <ul>
            {project.components.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <div className="detail-actions">
            <button
              type="button"
              className="cart-action"
              onClick={handleAddToCart}
            >
              Add To Cart
            </button>
            <button type="button" className="buy-action" onClick={handleBuyNow}>
              Buy Now
            </button>
            <button
              type="button"
              className={`wish-action ${isInWishlist(project.id) ? "active" : ""}`}
              onClick={handleWishlistToggle}
            >
              {isInWishlist(project.id) ? "♥ Wishlist" : "♡ Wishlist"}
            </button>
            <button type="button" className="share-action" onClick={shareProduct}>
              Share
            </button>
          </div>
        </div>
      </section>

      <section className="reviews-section">
        <div className="review-heading">
          <div>
            <span className="detail-category">Product Reviews</span>
            <h2>Average Rating: ★ {averageRating}</h2>
            <p>{reviews.length} customer reviews</p>
          </div>
          <button type="button" onClick={() => setShowReviewPopup(true)}>
            Write Review
          </button>
        </div>

        {reviews.length === 0 ? (
          <div className="empty-review">No reviews yet. Verified buyers can be first to review.</div>
        ) : (
          <div className="review-list">
            {reviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-top">
                  <strong>★ {review.rating} - {review.title}</strong>
                  <span>Verified Buyer</span>
                </div>
                <p>{review.feedback}</p>
                {review.images?.length > 0 && (
                  <div className="review-gallery">
                    {review.images.map((image, index) => (
                      <img src={image} alt={`${review.title} ${index + 1}`} key={image} loading="lazy" decoding="async" />
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {relatedProducts.length > 0 && (
        <section className="related-section">
          <h2>Related Products</h2>
          <div className="project-grid">
            {relatedProducts.map((item) => (
              <ProjectCard key={item.id} project={item} />
            ))}
          </div>
        </section>
      )}

      {showLightbox && (
        <div className="lightbox-overlay" role="dialog" aria-modal="true">
          <button type="button" className="lightbox-close" onClick={() => setShowLightbox(false)}>×</button>
          <div className="lightbox-shell">
            {activeItem.type === "viewer" ? (
              <div className="viewer-card gallery-viewer">
                <h3>360° / 3D Viewer</h3>
                <p>Interactive view for the product concept, prototype shell, and spatial layout.</p>
                <div className="viewer-stage">
                  <div className="viewer-orbit" />
                </div>
              </div>
            ) : (
              <img src={activeItem.src} alt={project.name} />
            )}
            <div className="lightbox-thumbs">
              {galleryItems.map((item, index) => (
                <button key={`${item.type}-${index}`} type="button" className={`thumb-btn ${index === activeImage ? "active" : ""}`} onClick={() => setActiveImage(index)}>
                  {item.type === "viewer" ? (
                    <div className="thumb-viewer-card">
                      <span>3D</span>
                      <strong>Viewer</strong>
                    </div>
                  ) : (
                    <img src={item.src} alt={`${project.name} ${index + 1}`} loading="lazy" decoding="async" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Link to="/" className="back-home">
        Back to Home
      </Link>

      {showReviewPopup && (
        <div className="review-popup-overlay">
          <form className="review-popup" onSubmit={submitReview}>
            <button
              type="button"
              className="review-close"
              onClick={() => setShowReviewPopup(false)}
            >
              ×
            </button>

            <h2>Write Product Review</h2>

            {!verifiedBuyer && (
              <div className="verified-warning">
                Only verified buyers can review this product. Please place an order first.
              </div>
            )}

            <label>
              Rating
              <select
                value={reviewForm.rating}
                onChange={(event) =>
                  setReviewForm((prev) => ({ ...prev, rating: event.target.value }))
                }
                disabled={!verifiedBuyer}
              >
                <option value="5">★★★★★</option>
                <option value="4">★★★★☆</option>
                <option value="3">★★★☆☆</option>
                <option value="2">★★☆☆☆</option>
                <option value="1">★☆☆☆☆</option>
              </select>
            </label>

            <label>
              Title
              <input
                type="text"
                value={reviewForm.title}
                onChange={(event) =>
                  setReviewForm((prev) => ({ ...prev, title: event.target.value }))
                }
                disabled={!verifiedBuyer}
                required
              />
            </label>

            <label>
              Feedback
              <textarea
                value={reviewForm.feedback}
                onChange={(event) =>
                  setReviewForm((prev) => ({ ...prev, feedback: event.target.value }))
                }
                disabled={!verifiedBuyer}
                required
              />
            </label>

            <label>
              Optional Product Images
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleReviewImages}
                disabled={!verifiedBuyer}
              />
            </label>

            {reviewForm.images.length > 0 && (
              <div className="review-gallery preview">
                {reviewForm.images.map((image, index) => (
                  <img src={image} alt={`Preview ${index + 1}`} key={image} loading="lazy" decoding="async" />
                ))}
              </div>
            )}

            <button type="submit" disabled={!verifiedBuyer}>
              Submit Review
            </button>
          </form>
        </div>
      )}
    </main>
  );
}

export default ProjectDetails;
