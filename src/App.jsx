import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Fantasy from './pages/Fantasy'
import SliceOfLife from './pages/SliceOfLife'
import Thriller from './pages/Thriller'
import Comedy from './pages/Comedy'
import About from './pages/About'
import Contact from './pages/Contact'
import Genres from './pages/Genres'
import Food from './pages/Food'
import Places from './pages/Places'
import Culture from './pages/Culture'
import Favorites from './pages/Favorites'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminAnime from './pages/admin/AdminAnime'
import AdminGenres from './pages/admin/AdminGenres'
import AdminFood from './pages/admin/AdminFood'
import AdminCulture from './pages/admin/AdminCulture'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/fantasy" element={<Fantasy />} />
      <Route path="/slice-of-life" element={<SliceOfLife />} />
      <Route path="/thriller" element={<Thriller />} />
      <Route path="/comedy" element={<Comedy />} />
      <Route path="/genres" element={<Genres />} />
      <Route path="/food" element={<Food />} />
      <Route path="/places" element={<Places />} />
      <Route path="/culture" element={<Culture />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/favorites" element={<Favorites />} />
      
      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />

      {/* Admin Routes */}
      <Route 
        path="/admin" 
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/anime" 
        element={
          <AdminRoute>
            <AdminAnime />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/genres" 
        element={
          <AdminRoute>
            <AdminGenres />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/food" 
        element={
          <AdminRoute>
            <AdminFood />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/culture" 
        element={
          <AdminRoute>
            <AdminCulture />
          </AdminRoute>
        } 
      />
    </Routes>
  )
}

export default App

