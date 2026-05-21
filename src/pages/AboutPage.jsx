import { Link } from 'react-router-dom'
import './AboutPage.css'

export default function AboutPage() {
  return (
    <div className="about">
      <header className="about__header">
        <h1>About Flora</h1>
        <p className="about__lead">
          Flora is a plant discovery app built to help you learn about different
          species, their origins, and how to keep them healthy.
        </p>
      </header>

      <section className="about__section">
        <h2>What you can do</h2>
        <ul className="about__list">
          <li>Browse plants organized by category — indoor, outdoor, succulents, and flowering.</li>
          <li>Read detailed care guides including light, water, humidity, and temperature.</li>
          <li>Search the catalog by common or scientific name.</li>
          <li>View each plant on a dedicated detail page with full descriptions.</li>
        </ul>
      </section>

      <section className="about__section">
        <h2>Built with</h2>
        <p>
          React, React Router, and Vite. Plant images are stored locally in the project.
          This project is a starting point — you can add more plants, local
          images, or connect a backend API later.
        </p>
      </section>

      <Link to="/plants" className="btn btn--primary">
        Start exploring plants
      </Link>
    </div>
  )
}
