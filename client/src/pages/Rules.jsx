import { useEffect, useState } from 'react';
import { getRules } from '../api/client';

function getPreviewText(text, maxLength = 160) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}...`;
}

export default function Rules() {
  const [rules, setRules] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError(null)
    getRules().then((data) => {
        if (!ignore) setRules(data);
      }).catch((err) => {
        if (!ignore) setError(err.message);
      }).finally(() => {
        if (!ignore) setLoading(false);
      })
    return () => {
      ignore = true;
    }
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <>
      <h1>Rules &amp; Regulations</h1>
      <p>
        Summary excerpts from racing rules. Full details and official rulebooks open in the linked source.
      </p>

      <div className="horse-grid">
        {rules.map((rule) => (
        <article key={rule.id} className="horse-card">
          <h3>{rule.title}</h3>
          <p className="surfaces">{getPreviewText(rule.content)}</p>
          {rule.source_url && (
      <p>
      <a href={rule.source_url} target="_blank" rel="noreferrer" className="back-link">
      Read full source &rarr;
     </a>
       </p>
      )}
      </article>
    ))}
    </div>
  </>
  );
}