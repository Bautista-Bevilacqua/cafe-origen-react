import { Link, NavLink } from 'react-router-dom'
import { CATEGORY_LABELS } from '../utils/categories.js'
import CartWidget from './CartWidget.jsx'
import SessionMenu from './SessionMenu.jsx'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__top">
        <Link to="/" className="brand">
          <img src="/favicon.svg" alt="" width="32" height="32" />
          Café Origen
        </Link>
        <div className="navbar__actions">
          <SessionMenu />
          <CartWidget />
        </div>
      </div>
      <nav className="navbar__categories" aria-label="Categorías">
        <NavLink to="/" end>
          Todo
        </NavLink>
        {Object.entries(CATEGORY_LABELS).map(([id, label]) => (
          <NavLink key={id} to={`/category/${id}`}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
