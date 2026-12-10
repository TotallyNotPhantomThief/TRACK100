import {Routes, Route} from 'react-router-dom';
import Navbar from './components/NavBar';
import Horses from './pages/Horses';
import Home from './pages/Home';
import Jockeys from './pages/Jockeys';
import JockeyProfile from './pages/JockeyProfile';
import Surfaces from './pages/Surfaces';
import SurfaceProfile from './pages/SurfaceProfile';
import Rules from './pages/Rules';
import NotFound from './pages/NotFound';
import HorseProfile from './pages/HorseProfile';
export default function App(){
  return(
    <>
    <Navbar />
    <main className='container'>
      <Routes>
     <Route path="/" element= {<Home/>}/>
     <Route path="/horses" element= {<Horses/>}/>
     <Route path="/horses/:id" element={<HorseProfile/>}/>
     <Route path="/jockeys" element= {<Jockeys/>}/>
     <Route path="/jockeys/:id" element ={<JockeyProfile/>}/>
     <Route path="/surfaces" element= {<Surfaces/>}/>
     <Route path = "/surfaces/:id" element= {<SurfaceProfile/>}/>
     <Route path="/rules" element= {<Rules/>}/>
     <Route path="*" element= {<NotFound/>}/>
      </Routes>
    </main>
    </>
  )
}
