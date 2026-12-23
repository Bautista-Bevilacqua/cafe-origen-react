import { Link } from 'react-router-dom'
import { getCategoryLabel } from '../utils/categories.js'
import { formatPrice } from '../utils/formatPrice.js'

function Item({ id, title, image, category, price }) {
  return (
    <article className="item">
      <div className="item__image" data-category={category}>
        <img src={image} alt={title} width="1000" height="1000" loading="lazy" />
      </div>
      <div className="item__body">
        <p className="item__category">{getCategoryLabel(category)}</p>
        <h3>{title}</h3>
        <p className="price">{formatPrice(price)}</p>
        <Link to={`/item/${id}`} className="item__link" aria-label={`Ver detalle de ${title}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  )
}

export default Item
