export default function Jockeys() {
  return <h1>Jockeys</h1>
}import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getJockeys } from '../api/client';
import SearchBar from '../components/SearchBar';

export default function Jockeys() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const [jockeys, setJockeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    getJockeys(search)
      .then((data) => {
        if (!ignore) setJockeys(data);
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
  }, [search]);

  function handleSearch(val) {
    const next = new URLSearchParams(searchParams);
    if (val) next.set('search', val);
    else next.delete('search');
    setSearchParams(next, { replace: true });
  }

  return (
    <>
    <h1>Jockeys</h1>
    <div className="controls">
    <SearchBar value={search}
    onChange={handleSearch}
    placeholder="Search jockey by name..."/>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && jockeys.length === 0 && <p>No jockeys found.</p>}

      {!error && (
        <div className="horse-grid">
          {jockeys.map((jockey) => (
            <Link
              key={jockey.id}
              to={`/jockeys/${jockey.id}`}
              className="horse-card"
            >
              <h3>{jockey.name}</h3>
              {jockey.year_of_birth && <p>Born {jockey.year_of_birth}</p>}
              <p className="surfaces">
                Top 100 Horses: {jockey.horse_count}
              </p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}