import { useContext } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import { WishlistContext } from "../context/WishlistContext";
import "./Wishlist.css";

function Wishlist() {
  const { wishlist } = useContext(WishlistContext);

  return (
    <main className="wishlist-page">
      <div className="wishlist-header">
        <span>Saved Products</span>
        <h1>My Wishlist</h1>
        <p>Your favorite projects are saved here and stay after refresh.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <h3>No Items Added</h3>
          <p>Tap the heart icon on any product to save it here.</p>
          <Link to="/">Explore Products</Link>
        </div>
      ) : (
        <div className="project-grid">
          {wishlist.map((item) => (
            <ProjectCard key={item.id} project={item} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
