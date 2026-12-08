import { Link } from "react-router-dom";
export default function HorseCard({horse}){
    return(
    <Link to={`/horses/${horse.id}`}className="horse-card">
    <span className="rank">#{horse.rank}</span>
    <h3>{horse.horse_name}</h3>
    <p>Born {horse.year_of_birth}</p>
    <p className="earnings">${horse.earnings.toLocaleString('en-US')}</p>
    <p className="surfaces">{horse.surfaces.join(' · ')}</p>     
    </Link>   
    )
}
