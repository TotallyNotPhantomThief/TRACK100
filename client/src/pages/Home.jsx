import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

   async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      navigate(`/horses`);
      return
    } 
    const q = trimmed.toLocaleLowerCase()
    const encoded = encodeURIComponent(trimmed)
    const surfaces = ['turf', 'dirt', 'synthetic']
    if(surfaces.some((s)=> s.includes(q))){
      navigate(`/surfaces?search=${encoded}`)
      return
    }
    try{
      const res = await fetch('/api/jockeys')
      const jockeys = await res.json()
      if(jockeys.some((j)=> j.name.toLowerCase().includes(q))){
        navigate(`/jockeys?search=${encoded}`)
        return
      }
    } catch(err){
      console.error(err)
    }
  
     navigate(`/horses?search=${encoded}`)
  }

  return (
    <section className="home-page">
      <div className="hero-banner">
   <div className="hero-content">
   <span className="hero-badge">TRACK100 ARCHIVE</span>
    <h1>Top 100 Racehorses &amp; Racing Archive</h1>
    <p> Search legendary racehorses, jockeys, track surfaces, and racing rules in one place.</p>
    <form onSubmit={handleSubmit} className="hero-search-form">
    <input type="search" className="hero-search-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by horse, jockey, or surface..."
    aria-label="Search horses"/>
    <button type="submit" className="hero-search-btn">Search </button>
    </form>
  </div>
  </div>
   <div className="horse-grid">
        <Link to="/horses" className="horse-card"> <span className="rank">01</span> <h3>Top 100 Horses</h3>
          <p className="surfaces">Browse rankings, filter by surface, and sort by earnings.</p> </Link>
        <Link to="/jockeys" className="horse-card"><span className="rank">02</span> <h3>Jockeys</h3>
        <p className="surfaces">Search jockeys and explore their Top 100 mounts.</p></Link>
        <Link to="/surfaces" className="horse-card"><span className="rank">03</span> <h3>Track Surfaces</h3>
          <p className="surfaces">Compare Turf, Dirt, and Synthetic track profiles.</p> </Link>
        <Link to="/rules" className="horse-card"> <span className="rank">04</span><h3>Rules & Regulations</h3>
        <p className="surfaces">Read key rule excerpts and open official rulebooks.</p></Link>
      </div>
    </section>
  );
}