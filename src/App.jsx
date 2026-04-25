
import '../src/css/App.css'
import Home from './pages/Home'
import Favorite from './pages/Favorite'
import {Routes, Route} from 'react-router-dom'
import {MovieProvider} from '../src/contexts/MovieContext'
import NavBar from './components/NavBar'

function App() {


  return (
    <MovieProvider>
      <NavBar />
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorite" element={<Favorite />} />
      </Routes>
    </main>
    </MovieProvider>
  )
}


export default App
