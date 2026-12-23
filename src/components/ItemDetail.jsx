import { Link } from 'react-router-dom'
import { getCategoryLabel } from '../utils/categories.js'
import { formatPrice } from '../utils/formatPrice.js'

function ItemDetail({ product }) {
  const { title, image, category, price, description, stock } = product

  return (
    <article className="item-detail">
      <img src={image} alt={title} width="800" height="600" />
      <div className="item-detail__info">
        <Link to={`/category/${category}`}>{getCategoryLabel(category)}</Link>
        <h1>{title}</h1>
        <p className="price">{formatPrice(price)}</p>
        <p className="item-detail__description">{description}</p>
        <p className="item-detail__stock">
          {stock > 0 ? `Stock disponible: ${stock}` : 'Sin stock por el momento'}
        </p>
      </div>
    </article>
  )
}

export default ItemDetail
