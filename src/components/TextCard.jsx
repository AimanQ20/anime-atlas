import { Link } from 'react-router-dom'

export default function TextCard({ image, title, text, path }) {
  return (
    <Link to={path || '#'} className="text-card no-underline">
      <img src={image} alt={title} className="text-card-img" />
      <h5 className="text-card-title">{title}</h5>
      <p className="text-card-text">{text}</p>
    </Link>
  )
}

