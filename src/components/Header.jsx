import { Link } from 'react-router-dom'
import navigationData from '../data/navigationData.json'

export default function Header() {
  return (
    <header className="bg-black px-[30px] py-[10px] grid grid-cols-[auto_1fr] items-center z-[1000]">
      <Link 
        to="/" 
        className="flex items-center gap-4 text-white no-underline"
        aria-label="Anime Atlas home"
      >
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
        <ul className="grid grid-flow-col justify-end gap-[30px] list-none m-0 p-0">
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
        </ul>
      </nav>
    </header>
  )
}

