import { Link } from 'react-router-dom'
import { getCategoryLabel } from '../utils/categories.js'
import { formatPrice } from '../utils/formatPrice.js'
import ItemCount from './ItemCount.jsx'

function ItemDetail({ product, quantityInCart, onAdd }) {
  const { title, image, category, price, description, stock } = product
  const availableStock = Math.max(stock - quantityInCart, 0)

  return (
    <article className="item-detail">
      <div className="item-detail__image" data-category={category}>
        <img src={image} alt={title} width="1000" height="1000" />
      </div>
      <div className="item-detail__info">
        <Link to={`/category/${category}`} className="tag" data-category={category}>{getCategoryLabel(category)}</Link>
        <h1>{title}</h1>
        <p className="price">{formatPrice(price)}</p>
        <p className="item-detail__description">{description}</p>
        <p className="item-detail__stock">
          {stock > 0 ? `Stock disponible: ${stock}` : 'Sin stock por el momento'}
        </p>

        {/* La key reinicia el contador cuando cambia lo que queda disponible. */}
        {availableStock > 0 && <ItemCount key={availableStock} stock={availableStock} onAdd={onAdd} />}

        {quantityInCart > 0 && (
          <>
            <p className="notice" role="status">
              {availableStock > 0
                ? `Tenés ${quantityInCart} en el carrito. Podés sumar hasta ${availableStock} más.`
                : `Tenés ${quantityInCart} en el carrito: es todo el stock disponible.`}
            </p>
            <Link to="/cart" className="button button--secondary">
              Ir al carrito
            </Link>
          </>
        )}
      </div>
    </article>
  )
}

export default ItemDetail
