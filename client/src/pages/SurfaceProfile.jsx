import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getSurface } from '../api/client';
export default function SurfaceProfile(){
    const {id} = useParams()
    const [surface,setSurface] = useState(null)
    const[loading,setLoading] = useState(true)
    const [error,setError] = useState(null)
useEffect(()=>{
    let ignore = false
    setLoading(true)
    setError(null)
    getSurface(id).then((data)=>{
        if(!ignore) setSurface(data)
    }).catch((err)=>{
    if(!ignore) setError(err.message)
    }).finally(()=>{
    if(!ignore) setLoading(false)
    })
return ()=>{
    ignore = true
}
}, [id])
if(loading) return <p>Loading...</p>
if(error){
    return(
        <>
        <p>Error: {error}</p>
        <Link to="/surfaces">Back to Surfaces</Link>
        </>
    )
}
if(!surface) return null
return (
    <article className='horse-profile'>
        <Link to ="/surfaces" className="back-link">Back to Surfaces</Link>
        <h1>{surface.surface} Track</h1>

        <div className="horse-detail-card">
        <p>{surface.description || 'Desctiprion will be added soon.'}</p>
        </div>

        <div className="horse-detail-card">
        <h2>Horses on {surface.surface}({surface.horses?.length || 0})</h2>
        {!surface.horses || surface.horses.length===0 ? (
         <p>No horses listed on this surface</p>
        ) : (
            <ul>
            {surface.horses.map((h)=>(
                <li key = {h.id}>
                <Link to={`/horses/${h.id}`}>
                #{h.rank}- {h.horse_name}
                </Link>
                </li>
))}
              </ul> 
            )}

     </div>       
    </article>
)

}