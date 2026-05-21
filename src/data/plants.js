export const categories = [
  { id: 'all', label: 'All plants' },
  { id: 'indoor', label: 'Indoor' },
  { id: 'outdoor', label: 'Outdoor' },
  { id: 'succulent', label: 'Succulents' },
  { id: 'flowering', label: 'Flowering' },
]

export const plants = [
  {
    id: 'monstera',
    name: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    category: 'indoor',
    image: '/plants/plant-1.jpg',
    shortDescription:
      'Iconic tropical vine with dramatic split leaves, perfect for bright living rooms.',
    description:
      'Monstera deliciosa is a striking tropical plant native to Central America. Its large, perforated leaves develop more fenestrations as the plant matures, giving it a sculptural presence indoors.',
    care: {
      light: 'Bright, indirect light',
      water: 'Water when top 2 inches of soil are dry',
      humidity: 'Moderate to high (50%+)',
      temperature: '18–27°C',
    },
    difficulty: 'Easy',
    origin: 'Central America',
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    category: 'indoor',
    image: '/plants/plant-2.jpg',
    shortDescription:
      'Tall statement plant with broad, violin-shaped leaves and architectural form.',
    description:
      'The fiddle leaf fig has become a design-world favorite for its bold, upright silhouette. It prefers stable conditions and rewards consistent care with lush, glossy foliage.',
    care: {
      light: 'Bright, filtered light near a window',
      water: 'Weekly in summer, less in winter',
      humidity: 'Moderate',
      temperature: '16–24°C',
    },
    difficulty: 'Moderate',
    origin: 'West Africa',
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    scientificName: 'Dracaena trifasciata',
    category: 'indoor',
    image: '/plants/plant-3.jpg',
    shortDescription:
      'Nearly indestructible succulent with upright, sword-like variegated leaves.',
    description:
      'Also known as mother-in-law\'s tongue, the snake plant tolerates low light and irregular watering. It is one of the best air-purifying houseplants and ideal for beginners.',
    care: {
      light: 'Low to bright indirect light',
      water: 'Every 2–3 weeks; allow soil to dry completely',
      humidity: 'Low; adapts to dry air',
      temperature: '15–29°C',
    },
    difficulty: 'Easy',
    origin: 'West Africa',
  },
  {
    id: 'peace-lily',
    name: 'Peace Lily',
    scientificName: 'Spathiphyllum wallisii',
    category: 'flowering',
    image: '/plants/plant-4.jpg',
    shortDescription:
      'Elegant white blooms and deep green leaves that thrive in shaded corners.',
    description:
      'Peace lilies are beloved for their graceful white spathes and ability to flourish in lower light. They droop when thirsty, making them easy to read and care for.',
    care: {
      light: 'Low to medium indirect light',
      water: 'Keep soil lightly moist; water when leaves droop',
      humidity: 'High; mist regularly',
      temperature: '18–24°C',
    },
    difficulty: 'Easy',
    origin: 'Tropical Americas',
  },
  {
    id: 'pothos',
    name: 'Golden Pothos',
    scientificName: 'Epipremnum aureum',
    category: 'indoor',
    image: '/plants/plant-5.jpg',
    shortDescription:
      'Trailing vine with heart-shaped golden-green leaves; grows in water or soil.',
    description:
      'Pothos is one of the most forgiving houseplants. Its cascading stems look beautiful on shelves and in hanging baskets, and cuttings root easily in water.',
    care: {
      light: 'Low to bright indirect light',
      water: 'Every 1–2 weeks; drought tolerant',
      humidity: 'Average household humidity',
      temperature: '17–30°C',
    },
    difficulty: 'Easy',
    origin: 'French Polynesia',
  },
  {
    id: 'lavender',
    name: 'English Lavender',
    scientificName: 'Lavandula angustifolia',
    category: 'outdoor',
    image: '/plants/plant-6.jpg',
    shortDescription:
      'Fragrant purple spikes loved by pollinators; thrives in sunny, dry gardens.',
    description:
      'Lavender brings calming scent and silvery foliage to borders and pots. It needs full sun and well-draining soil, and blooms heavily in midsummer.',
    care: {
      light: 'Full sun (6+ hours daily)',
      water: 'Sparse; drought tolerant once established',
      humidity: 'Low; avoid humid climates',
      temperature: '15–30°C',
    },
    difficulty: 'Moderate',
    origin: 'Mediterranean',
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    scientificName: 'Aloe barbadensis',
    category: 'succulent',
    image: '/plants/plant-7.jpg',
    shortDescription:
      'Medicinal succulent with thick, gel-filled leaves; low maintenance and sun-loving.',
    description:
      'Aloe vera stores water in its fleshy leaves and has been used for skin care for centuries. It prefers bright light and infrequent watering, making it ideal for windowsills.',
    care: {
      light: 'Bright direct to indirect light',
      water: 'Every 2–3 weeks in summer, monthly in winter',
      humidity: 'Low',
      temperature: '13–27°C',
    },
    difficulty: 'Easy',
    origin: 'Arabian Peninsula',
  },
  {
    id: 'bird-of-paradise',
    name: 'Bird of Paradise',
    scientificName: 'Strelitzia reginae',
    category: 'flowering',
    image: '/plants/plant-8.jpg',
    shortDescription:
      'Bold tropical foliage with orange and blue crane-like flowers in warm climates.',
    description:
      'Bird of paradise adds dramatic height and paddle-shaped leaves indoors. Outdoors in frost-free zones, it produces spectacular flowers resembling a bird in flight.',
    care: {
      light: 'Bright direct light indoors; full sun outdoors',
      water: 'Keep soil moist in growing season',
      humidity: 'Moderate to high',
      temperature: '18–32°C',
    },
    difficulty: 'Moderate',
    origin: 'South Africa',
  },
  {
    id: 'echeveria',
    name: 'Echeveria',
    scientificName: 'Echeveria elegans',
    category: 'succulent',
    image: '/plants/plant-9.jpg',
    shortDescription:
      'Rosette-forming succulent in pastel blues and pinks; perfect for sunny windows.',
    description:
      'Echeverias form tight rosettes of fleshy leaves and come in many colors. They need excellent drainage and rarely require repotting, making them popular desk plants.',
    care: {
      light: 'Full sun to bright indirect',
      water: 'Soak and dry; every 2 weeks in summer',
      humidity: 'Low',
      temperature: '15–27°C',
    },
    difficulty: 'Easy',
    origin: 'Mexico',
  },
  {
    id: 'rose',
    name: 'Garden Rose',
    scientificName: 'Rosa spp.',
    category: 'outdoor',
    image: '/plants/plant-10.jpg',
    shortDescription:
      'Classic flowering shrub with fragrant blooms in countless colors and forms.',
    description:
      'Roses are among the world\'s most cultivated ornamentals. Modern varieties offer repeat blooming, disease resistance, and sizes from patio containers to climbing arches.',
    care: {
      light: 'Full sun',
      water: 'Deep watering 2–3 times per week in summer',
      humidity: 'Moderate; good air circulation prevents mildew',
      temperature: '10–30°C',
    },
    difficulty: 'Moderate',
    origin: 'Asia, Europe, North America',
  },
]

export function getPlantById(id) {
  return plants.find((plant) => plant.id === id)
}

export function getPlantsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return plants
  return plants.filter((plant) => plant.category === categoryId)
}
