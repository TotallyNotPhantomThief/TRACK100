import { useEffect,useState } from "react"
import{Link,useParams} from 'react-router-dom'
import { getJockey } from "../api/client"
export default function JockeyProfile(){
const { id } = useParams()
const [jockey, setJockey] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)
useEffect(()=>{
let ignore = false
setLoading(true)
setError(null)
getJockey(id).then((data)=>{
    if(!ignore) setJockey(data)
}).catch((err)=>{
    if(!ignore) setError(err.message)
}).finally(()=>{
    if(!ignore) setLoading(false)
})
return ()=>{
    ignore = true

}
},[id])
if(loading) return <p>Loading...</p>
if(error){
    return(
        <>
        <p>Error:{error}</p>
        <Link to="/jockeys">Back to Jockeys</Link>
        </>
    )
}
if(!jockey) return null
return(
    <article className="horse-profile">
<Link to="/jockeys" className="back-link">Back to Jockeys</Link>
<h1>{jockey.name}</h1>
{jockey.year_of_birth && <p>Born: {jockey.year_of_birth}</p>}
<div className="horse-detail-card">
    <h2>Biography</h2>
<p>{jockey.biography || 'Biography will be added soon.'}</p>
</div>
<div className="horse-detail-card">
<h2>Associated Top 100 Horses</h2>
{!jockey.horses|| jockey.horses.length === 0 ?(
    <p>No horse record linked yet</p>
) : (
    <ul>
        {jockey.horses.map((h)=>(
            <li key={h.id}>
                <Link to={`/horses/${h.id}`}>
                #{h.rank} - {h.horse_name}
                </Link>
            </li>
        ))}
    </ul>
)}
    </div>
    </article>
)

}