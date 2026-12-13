import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getHorses } from '../api/client';
import HorseCard from '../components/HorseCard';
import SearchBar from '../components/SearchBar';

export default function Horses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const surface = searchParams.get('surface') || '';
  const sort = searchParams.get('sort') || 'rank';

  const [horses, setHorses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    getHorses(`?${searchParams.toString()}`)
      .then((data) => {
        if (!ignore) {
          setHorses(data);
          setError(null);
        }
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
  }, [searchParams]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  }

  return (
    <section className="horses-page">
      <h1>Top 100 Horses</h1>

      <div className="controls">
        <SearchBar value={search} onChange={(v) => updateParam('search', v)} />
        <select
          value={surface}
          onChange={(e) => updateParam('surface', e.target.value)}
        >
          <option value="">All surfaces</option>
          <option value="Turf">Turf</option>
          <option value="Dirt">Dirt</option>
          <option value="Synthetic">Synthetic</option>
        </select>
        <select
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
        >
          <option value="rank">Sort by rank</option>
          <option value="name">Sort by name (A-Z)</option>
          <option value="earnings">Sort by earnings</option>
        </select>
      </div>

      {loading && <p>Loading</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && horses.length === 0 && <p>No horses found.</p>}

      {!error && (
        <div className="horse-grid horse-row-list">
          {horses.map((horse) => (
            <HorseCard key={horse.id} horse={horse} />
          ))}
        </div>
      )}
    </section>
  );
}