import { useEffect,useState } from "react"
import {Link, useParams} from 'react-router-dom'
import {getHorse} from '../api/client'

export default function HorseProfile(){
const {id} = useParams()
const [horse,setHorse] = useState(null)
const [loading,setLoading] = useState(true)
const [error,setError]= useState(null)

useEffect(()=>{
let ignore = false
setLoading(true)
setError(null)
getHorse(id).then((data)=>{
    if(!ignore) setHorse(data)
}).catch((err)=>{
if(!ignore) setError(err.message)
}).finally(()=>{
    if(!ignore) setLoading(false)
})
return()=>{
    ignore = true
}
},[id])
if(loading) return<p>Loading...</p>
if(error){
    return(
        <>
        <p>Error: {error}</p>
        <Link to="/horses">Back to Top 100</Link>
        </>
    )
}
return(
    <article className="horse-profile">
    <Link to="/horses" className="back-link">Back to Top 100</Link>
    <div className="profileHeader">
     {horse.image_url ? (
        <img src={horse.image_url} alt ={horse.horse_name}/>
     ):(
        <div className="imagePlaceHolder">No photo yet</div>
     )}
    <div>
   <span className="rank">Rank #{horse.rank}</span>
   <h1>{horse.horse_name}</h1>
<span className="rank">Rank #{horse.rank}</span>
    <h1>{horse.horse_name}</h1>
    <p>Born {horse.year_of_birth}</p>
    <p>Owner: {horse.name_of_owner}</p>
    <p className="earnings">
    Career earnings: ${horse.earnings.toLocaleString('en-US')}
    </p>

</div>


</div>
<h2>Track Surfaces</h2>
<div className="chips">
    {horse.surfaces.map((s)=>(
        <span key={s} className="chip">{s}</span>
    ))}
</div>
<h2>Jocekys</h2>
{horse.jockeys.length === 0 ?(
    <p>No jockey info available.</p>
) : (
    <ul>
    {horse.jockeys.map((j) => (
    <li key={j.id}>{j.name}</li>
    ))} 
    </ul>
)}
<h2>Pedigree</h2>
<p>Sire: {horse.sire || 'Unknown'}</p>
<p>Dam: {horse.dam || 'Unknown'}</p>
    {horse.history && (
    <>
    <h2>History</h2>
    <p>{horse.history}</p>
    </>
)}
<section className="family-tree-section" style={{ marginTop: '2rem' }}>
  <h2>Family Tree</h2>
  <img
    src={`/family-trees/${horse.id}.svg`}
    alt={`${horse.horse_name} family tree`}
    style={{
      width: '100%',
      maxWidth: '760px',
      height: 'auto',
      borderRadius: '12px',
      display: 'block',
    }}
  />
</section>


</article>
)

}