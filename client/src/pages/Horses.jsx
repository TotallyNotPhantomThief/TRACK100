import {useEffect, useState} from 'react'
import { getHorses } from '../api/client'
import HorseCard from '../components/HorseCard'
export default function Horses(){
  const [horses,setHorses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error,setError] = useState(null)
  useEffect(()=>{
    getHorses().then(setHorses).catch((err)=> setError(err.message)).finally(()=> setLoading(false))},[])
    
    
  if (loading) return <p>Loading...</p>
  if(error) return <p>Error: {error}</p>
  return (
    <>
    <h1>Top100 Horses</h1>
    <div className="horse-grid">
   {horses.map((horse)=>(
    <HorseCard key={horse.id} horse={horse}/>
   ))}
    </div>
    </>
  )

}