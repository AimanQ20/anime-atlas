import { Link } from 'react-router-dom'
import navigationData from '../data/navigationData.json'

export default function Header() {
  return (
    <header className="bg-black px-[30px] py-[10px] grid grid-cols-[auto_1fr] items-center z-[1000]">
      <img 
        src={navigationData.logo} 
        alt="Anime Atlas Eye" 
        className="max-w-full h-auto"
      />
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

