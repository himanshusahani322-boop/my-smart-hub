import { useParams, Link } from "react-router-dom";
import artists from "../data/artists";
import ProjectCard from "../components/ProjectCard";

import "./ArtistProfile.css";

function ArtistProfile() {

  const { artistId } = useParams();

  const artist = artists.find(
    (item) => item.id === artistId
  );

  if (!artist) {
    return (
      <div className="artist-not-found">

        <h2>Artist Not Found</h2>

        <Link to="/">
          Back Home
        </Link>

      </div>
    );
  }

  return (
    <main className="artist-profile-page">

      <section className="artist-hero">

        <img
          src={artist.coverImage}
          alt={artist.name}
          className="artist-cover"
        />

        <div className="artist-overlay">

          <img
            src={artist.profileImage}
            alt={artist.name}
            className="artist-avatar"
          />

          <div>

            <h1>{artist.name}</h1>

            <p>{artist.profession}</p>

            <span>
              {artist.experience}
            </span>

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

            <span key={skill}>
              {skill}
            </span>

          ))}

        </div>

      </section>

      <section className="artist-gallery">

        <div className="section-heading">

          <span className="section-kicker">
            Original Sketches
          </span>

          <h2>
            Available Artwork
          </h2>

        </div>

        <div className="project-grid">

          {artist.sketches.map((sketch) => (

  <ProjectCard
    key={sketch.id}
    project={sketch}
  />

))}

        </div>

      </section>

      <section className="custom-sketch">

        <div className="custom-card">

          <h2>
            Need A Custom Sketch?
          </h2>

          <p>

            Upload your photo and get a premium handmade sketch
            created by this artist.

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