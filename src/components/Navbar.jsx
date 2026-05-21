import { NavLink } from 'react-router-dom'
import './Navbar.css'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/plants', label: 'Plants' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand">
        <span className="navbar__logo" aria-hidden="true">
          🌿
        </span>
        Flora
      </NavLink>
      <nav className="navbar__nav" aria-label="Main navigation">
        {navItems.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `navbar__link${isActive ? ' navbar__link--active' : ''}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
