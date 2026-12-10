import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSurfaces } from '../api/client';
export default function Surfaces() {
  const [surfaces, setSurfaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);
    getSurfaces()
    .then((data) => {
      if (!ignore) setSurfaces(data);
      }).catch((err) => {
      if (!ignore) setError(err.message);
      }).finally(() => {
      if (!ignore) setLoading(false);
      });
    return () => {
    ignore = true;
    };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
    <h1>Track Surfaces</h1>
    <p>Compare track surface types and see how many Top 100 horses compete on each.</p>
    <div className="horse-grid">
    {surfaces.map((s) => (
    <Link
    key={s.id}
    to={`/surfaces/${s.id}`}
    className="horse-card">
    <span className="rank">{s.horse_count} Horses</span>
    <h3>{s.surface}</h3>
      <p className="surfaces">
      {s.description || 'Surface profile and characteristics.'}</p>
      </Link>
))}
      </div>
    </>
  );
}