import { Link } from 'react-router-dom'
import { getCategoryLabel } from '../utils/categories.js'
import { formatPrice } from '../utils/formatPrice.js'

function Item({ id, title, image, category, price }) {
  return (
    <article className="item">
      <img src={image} alt={title} width="800" height="600" loading="lazy" />
      <div className="item__body">
        <p className="item__category">{getCategoryLabel(category)}</p>
        <h2>{title}</h2>
        <p className="price">{formatPrice(price)}</p>
        <Link to={`/item/${id}`} className="button button--secondary" aria-label={`Ver detalle de ${title}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  )
}

export default Item
