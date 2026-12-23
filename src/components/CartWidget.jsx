import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function CartWidget() {
  const { totalQuantity } = useCart()

  return (
    <Link
      to="/cart"
      className="cart-widget"
      aria-label={`Carrito: ${totalQuantity} ${totalQuantity === 1 ? 'unidad' : 'unidades'}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </svg>
      <span className="cart-widget__label">Carrito</span>
      <span className="cart-widget__count">{totalQuantity}</span>
    </Link>
  )
}

export default CartWidget
