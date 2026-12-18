import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getHorse } from "../api/client";
import VideoPlayer from "../components/VideoPlayer";

export default function HorseProfile() {
  const { id } = useParams();
  const [horse, setHorse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    getHorse(id)
      .then((data) => {
        if (!ignore) setHorse(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (error) {
    return (
      <>
        <p>Error: {error}</p>
        <Link to="/horses">Back to Top 100</Link>
      </>
    );
  }

  if (!horse) return null;

  return (
    <article className="horse-profile">
      <Link to="/horses" className="back-link">← Back to Top 100</Link>

      <div className="horse-hero-grid">
        {horse.image_url && (
          <div className="horse-photo-box">
            <img src={horse.image_url} alt={horse.horse_name} />
          </div>
        )}

        <div className="horse-summary-box">
          <span className="rank-label">Rank #{horse.rank}</span>
          <h1>{horse.horse_name}</h1>

          <div className="horse-meta">
            <p><strong>Born:</strong> {horse.year_of_birth}</p>
            <p><strong>Owner:</strong> {horse.name_of_owner}</p>
            <p><strong>Career earnings:</strong> ${Number(horse.earnings).toLocaleString()}</p>
          </div>

          <h3>Track Surfaces</h3>
          <div className="surface-tags">
            {horse.surfaces?.map((s) => (
              <span key={s.id || s} className="surface-tag">
                {s.surface || s}
              </span>
            ))}
          </div>

          <h3>Jockeys</h3>
          {!horse.jockeys || horse.jockeys.length === 0 ? (
            <p>No jockey info available.</p>
          ) : (
            <ul>
              {horse.jockeys.map((j) => (
                <li key={j.id}>{j.name}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    
      <section className="horse-details-grid">
        <div className="horse-detail-card">
          <h2>Pedigree</h2>
          <p><strong>Sire:</strong> {horse.sire || "Unknown"}</p>
          <p><strong>Dam:</strong> {horse.dam || "Unknown"}</p>
        </div>

        {horse.history && (
          <div className="horse-detail-card">
            <h2>History</h2>
            <p>{horse.history}</p>
          </div>
        )}
      </section>
     {horse.video_url && (<VideoPlayer key={horse.id} video_url={horse.video_url} 
     title="Footage :" />)}

      
      <section className="family-tree-section">
        <h2>Family Tree</h2>
        <img
          src={`/family-trees/${horse.id}.svg`}
          alt={`${horse.horse_name} family tree`}
          className="family-tree-img"
        />
      </section>
    </article>
  );
}