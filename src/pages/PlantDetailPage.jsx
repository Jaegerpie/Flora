import { Link, useParams } from 'react-router-dom'
import { getPlantById } from '../data/plants'
import './PlantDetailPage.css'

export default function PlantDetailPage() {
  const { id } = useParams()
  const plant = getPlantById(id)

  if (!plant) {
    return (
      <div className="plant-detail plant-detail--missing">
        <h1>Plant not found</h1>
        <p>We could not find a plant with that id.</p>
        <Link to="/plants" className="btn btn--primary">
          Back to catalog
        </Link>
      </div>
    )
  }

  const careEntries = Object.entries(plant.care)

  return (
    <article className="plant-detail">
      <Link to="/plants" className="plant-detail__back">
        ← Back to plants
      </Link>

      <div className="plant-detail__hero">
        <img src={plant.image} alt={plant.name} className="plant-detail__image" />
        <div className="plant-detail__intro">
          <span className="plant-detail__category">{plant.category}</span>
          <h1>{plant.name}</h1>
          <p className="plant-detail__scientific">{plant.scientificName}</p>
          <div className="plant-detail__meta">
            <span>
              <strong>Difficulty:</strong> {plant.difficulty}
            </span>
            <span>
              <strong>Origin:</strong> {plant.origin}
            </span>
          </div>
          <p className="plant-detail__description">{plant.description}</p>
        </div>
      </div>

      <section className="plant-detail__care">
        <h2>Care guide</h2>
        <ul className="care-grid">
          {careEntries.map(([key, value]) => (
            <li key={key} className="care-card">
              <span className="care-card__label">{key}</span>
              <span className="care-card__value">{value}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
