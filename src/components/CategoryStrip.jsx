import { Link } from 'react-router-dom'
import { CATEGORY_LABELS } from '../utils/categories.js'

function CategoryStrip() {
  return (
    <nav className="category-strip" aria-label="Comprar por categoría">
      {Object.entries(CATEGORY_LABELS).map(([id, label]) => (
        <Link key={id} to={`/category/${id}`} className="category-tile" data-category={id}>
          <span>{label}</span>
          <img src={`/images/category-${id}.webp`} alt="" width="1000" height="1000" />
        </Link>
      ))}
    </nav>
  )
}

export default CategoryStrip
