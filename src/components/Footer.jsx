import { Link } from 'react-router-dom'
import footerData from '../data/footerData.json'

export default function Footer() {
  return (
    <footer className="bg-black text-white text-center py-5 mt-[200px] font-sans">
      <h2 className="text-2xl mb-2">{footerData.title}</h2>
      <p className="mb-2">
        Developed by <i>{footerData.developers}</i>
      </p>
      <p className="mb-2">
        {footerData.links.map((link, index) => (
          <span key={link.id}>
            <Link 
              to={link.path} 
              className="text-red-500 no-underline mx-[5px] hover:text-white hover:drop-shadow-[0_0_5px_red]"
            >
              {link.text}
            </Link>
            {index < footerData.links.length - 1 && ' | '}
          </span>
        ))}
      </p>
      <p>
        Follow us on:{' '}
        <a 
          href={footerData.social.instagram} 
          className="text-red-500 no-underline mx-[5px] hover:text-white hover:drop-shadow-[0_0_5px_red]"
        >
          Instagram
        </a>
      </p>
    </footer>
  )
}

