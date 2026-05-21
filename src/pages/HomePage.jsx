import { Link } from 'react-router-dom'
import PlantCard from '../components/PlantCard'
import { plants } from '../data/plants'
import './HomePage.css'

const featured = plants.slice(0, 3)

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">Your plant companion</p>
          <h1 className="hero__title">
            Explore the world of <span>Flora</span>
          </h1>
          <p className="hero__text">
            Browse beautiful plants, learn how to care for them, and find the
            perfect green companion for your home or garden.
          </p>
          <div className="hero__actions">
            <Link to="/plants" className="btn btn--primary">
              Browse all plants
            </Link>
            <Link to="/about" className="btn btn--secondary">
              About Flora
            </Link>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__leaf hero__leaf--1">🌱</div>
          <div className="hero__leaf hero__leaf--2">🪴</div>
          <div className="hero__leaf hero__leaf--3">🌿</div>
        </div>
      </section>

      <section className="home__stats">
        <div className="stat">
          <span className="stat__value">{plants.length}+</span>
          <span className="stat__label">Plants catalogued</span>
        </div>
        <div className="stat">
          <span className="stat__value">4</span>
          <span className="stat__label">Categories</span>
        </div>
        <div className="stat">
          <span className="stat__value">100%</span>
          <span className="stat__label">Plant love</span>
        </div>
      </section>

      <section className="home__featured">
        <div className="section-header">
          <h2>Featured plants</h2>
          <Link to="/plants" className="section-header__link">
            See all →
          </Link>
        </div>
        <div className="plant-grid">
          {featured.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      </section>
    </div>
  )
}
