import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Fantasy from './pages/Fantasy'
import SliceOfLife from './pages/SliceOfLife'
import Thriller from './pages/Thriller'
import About from './pages/About'
import Contact from './pages/Contact'
import Genres from './pages/Genres'
import Food from './pages/Food'
import Places from './pages/Places'
import Culture from './pages/Culture'
import Favorites from './pages/Favorites'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/fantasy" element={<Fantasy />} />
      <Route path="/slice-of-life" element={<SliceOfLife />} />
      <Route path="/thriller" element={<Thriller />} />
      <Route path="/genres" element={<Genres />} />
      <Route path="/food" element={<Food />} />
      <Route path="/places" element={<Places />} />
      <Route path="/culture" element={<Culture />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/favorites" element={<Favorites />} />
    </Routes>
  )
}

export default App

