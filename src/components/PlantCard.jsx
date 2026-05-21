import { Link } from 'react-router-dom'
import './PlantCard.css'

export default function PlantCard({ plant }) {
  return (
    <article className="plant-card">
      <Link to={`/plants/${plant.id}`} className="plant-card__link">
        <div className="plant-card__image-wrap">
          <img
            src={plant.image}
            alt={plant.name}
            className="plant-card__image"
            loading="lazy"
          />
          <span className="plant-card__badge">{plant.difficulty}</span>
        </div>
        <div className="plant-card__body">
          <h3 className="plant-card__name">{plant.name}</h3>
          <p className="plant-card__scientific">{plant.scientificName}</p>
          <p className="plant-card__desc">{plant.shortDescription}</p>
          <span className="plant-card__cta">View details →</span>
        </div>
      </Link>
    </article>
  )
}
