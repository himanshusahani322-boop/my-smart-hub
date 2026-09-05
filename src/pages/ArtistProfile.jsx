import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import artists from "../data/artists";
import ProjectCard from "../components/ProjectCard";

import "./ArtistProfile.css";

function ArtistProfile() {
  const { artistId } = useParams();

  const artist = artists.find((item) => item.id === artistId);

  const [coverImage, setCoverImage] = useState(artist ? artist.coverImage : '');
  const [profileImage, setProfileImage] = useState(artist ? artist.profileImage : '');

  useEffect(() => {
    if (artist) {
      const savedCoverImage = localStorage.getItem(`coverImage_${artistId}`);
      const savedProfileImage = localStorage.getItem(`profileImage_${artistId}`);

      if (savedCoverImage) {
        setCoverImage(savedCoverImage);
      }
      if (savedProfileImage) {
        setProfileImage(savedProfileImage);
      }
    }
  }, [artistId, artist]);

  if (!artist) {
    return (
      <div className="artist-not-found">
        <h2>Artist Not Found</h2>
        <Link to="/">Back Home</Link>
      </div>
    );
  }

  const handleCoverImageChange = () => {
    const newCoverImage = prompt("Enter new cover image URL:");
    if (newCoverImage) {
      setCoverImage(newCoverImage);
      localStorage.setItem(`coverImage_${artistId}`, newCoverImage);
    }
  };

  const handleProfileImageChange = () => {
    const newProfileImage = prompt("Enter new profile image URL:");
    if (newProfileImage) {
      setProfileImage(newProfileImage);
      localStorage.setItem(`profileImage_${artistId}`, newProfileImage);
    }
  };

  return (
    <main className="artist-profile-page">
      <div className="artist-coming-soon-notice">
        <span>🎨 Coming Soon</span>
        <p>Artist profiles, handmade sketch purchasing, and custom drawing requests are launching soon!</p>
      </div>
      <section className="artist-hero">
        <img
          src={coverImage}
          alt={artist.name}
          className="artist-cover"
          loading="lazy"
          decoding="async"
        />
        <button onClick={handleCoverImageChange} className="change-cover-btn">
          Change Cover
        </button>

        <div className="artist-overlay">
          <div style={{ position: "relative" }}>
            <img
              src={profileImage}
              alt={artist.name}
              className="artist-avatar"
              loading="lazy"
              decoding="async"
            />
            <button
              onClick={handleProfileImageChange}
              className="change-profile-btn"
            >
              Change
            </button>
          </div>

          <div>
            <h1>{artist.name}</h1>
            <p>{artist.profession}</p>
            <span>{artist.experience}</span>
          </div>
        </div>
      </section>

      <section className="artist-about">
        <h2>About Artist</h2>
        <p>{artist.about}</p>
      </section>

      <section className="artist-skills">
        <h2>Skills</h2>
        <div className="skills-grid">
          {artist.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="artist-gallery">
        <div className="section-heading">
          <span className="section-kicker">Original Sketches</span>
          <h2>Available Artwork</h2>
        </div>

        <div className="project-grid">
          {artist.sketches.map((sketch) => (
            <ProjectCard key={sketch.id} project={sketch} />
          ))}
        </div>
      </section>

      <section className="custom-sketch">
        <div className="custom-card">
          <h2>Need A Custom Sketch?</h2>
          <p>
            Upload your photo and get a premium handmade sketch created by this
            artist.
          </p>
          <Link
            to={`/artist/${artist.id}/custom`}
            className="hero-btn"
          >
            Request Custom Sketch
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ArtistProfile;