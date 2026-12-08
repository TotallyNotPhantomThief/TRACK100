import {NavLink} from 'react-router-dom'
export default function Navbar(){
    return(
        <nav className='navbar'>
         <NavLink to= "/" className="brand">TRACK100</NavLink>  
         <div className='links'>
         <NavLink to="/horses">Top 100 Horses</NavLink>
         <NavLink to= "/jockeys">Jockeys</NavLink>
         <NavLink to="/surfaces">Surfaces</NavLink>
         <NavLink to="/rules">Rules</NavLink>   
            </div> 
        </nav>
    )
}