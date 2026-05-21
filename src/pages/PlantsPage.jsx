import { useMemo, useState } from 'react'
import PlantCard from '../components/PlantCard'
import { categories, getPlantsByCategory, plants } from '../data/plants'
import './PlantsPage.css'

export default function PlantsPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filteredPlants = useMemo(() => {
    const byCategory = getPlantsByCategory(activeCategory)
    const query = search.trim().toLowerCase()
    if (!query) return byCategory
    return byCategory.filter(
      (plant) =>
        plant.name.toLowerCase().includes(query) ||
        plant.scientificName.toLowerCase().includes(query) ||
        plant.shortDescription.toLowerCase().includes(query),
    )
  }, [activeCategory, search])

  return (
    <div className="plants-page">
      <header className="plants-page__header">
        <h1>Plant catalog</h1>
        <p>
          {plants.length} plants to explore — filter by category or search by
          name.
        </p>
      </header>

      <div className="plants-page__controls">
        <input
          type="search"
          className="plants-page__search"
          placeholder="Search plants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search plants"
        />
        <div className="plants-page__filters" role="group" aria-label="Categories">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-btn${activeCategory === cat.id ? ' filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filteredPlants.length === 0 ? (
        <p className="plants-page__empty">No plants match your search.</p>
      ) : (
        <div className="plant-grid">
          {filteredPlants.map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      )}
    </div>
  )
}
