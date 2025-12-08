import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import navigationData from '../data/navigationData.json'

export default function Header() {
  const { isAuthenticated, user } = useAuth()

  return (
    <header className="bg-black px-[30px] py-[10px] grid grid-cols-[auto_1fr] items-center z-[1000]">
      <Link>
      <img 
          src={navigationData.logo} 
          alt="Anime Atlas Gojo logo" 
          className="w-[64px] h-[64px] object-cover rounded-full border-2 border-pink-400 shadow-[0_0_15px_rgba(255,105,180,0.55)]"
        />
         <span className="font-semibold text-2xl tracking-[0.2em] uppercase text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.45)]">
          {navigationData.logoText || 'Anime Atlas'}
        </span>
        </Link>
      <nav>
        <ul className="grid grid-flow-col justify-end gap-[30px] list-none m-0 p-0 items-center">
          {navigationData.links.map((link) => (
            <li key={link.id}>
              <Link 
                to={link.path} 
                className="text-white font-light text-xl font-sans no-underline hover:text-red-500"
              >
                {link.text}
              </Link>
            </li>
          ))}
          {isAuthenticated && user?.role === 'admin' && (
            <li>
              <Link 
                to="/admin" 
                className="text-white font-light text-xl font-sans no-underline hover:text-red-500"
              >
                Admin
              </Link>
            </li>
          )}
          <li>
            {isAuthenticated ? (
              <Link 
                to="/dashboard" 
                className="text-white font-light text-xl font-sans no-underline hover:text-red-500"
              >
                Hello, {user?.name}
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="text-white font-light text-xl font-sans no-underline hover:text-red-500"
              >
                Login
              </Link>
            )}
          </li>
        </ul>
      </nav>
    </header>
  )
}

