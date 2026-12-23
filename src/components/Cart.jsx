import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { formatPrice } from '../utils/formatPrice.js'
import Message from './Message.jsx'

function Cart() {
  const { cart, removeItem, clear, totalPrice } = useCart()

  useDocumentTitle('Carrito')

  if (cart.length === 0) {
    return (
      <Message
        title="Tu carrito está vacío"
        actions={
          <Link to="/" className="button">
            Ver el catálogo
          </Link>
        }
      >
        Cuando agregues productos, los vas a ver acá.
      </Message>
    )
  }

  return (
    <section className="cart">
      <h1>Tu carrito</h1>
      <ul className="cart__list">
        {cart.map(({ id, title, image, price, quantity }) => (
          <li key={id} className="cart__row">
            <img src={image} alt="" width="80" height="80" />
            <div>
              <h2>
                <Link to={`/item/${id}`}>{title}</Link>
              </h2>
              <p>Precio unitario: {formatPrice(price)}</p>
              <p>Cantidad: {quantity}</p>
            </div>
            <div className="cart__subtotal">
              <strong>
                <span className="visually-hidden">Subtotal: </span>
                {formatPrice(price * quantity)}
              </strong>
              <button
                type="button"
                className="link-button"
                onClick={() => removeItem(id)}
                aria-label={`Eliminar ${title} del carrito`}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="cart__footer">
        <p className="cart__total">
          Total <span className="price">{formatPrice(totalPrice)}</span>
        </p>
        <div className="cart__actions">
          <button type="button" className="button button--secondary" onClick={clear}>
            Vaciar carrito
          </button>
          <Link to="/checkout" className="button">
            Finalizar compra
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Cart
