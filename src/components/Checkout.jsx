import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { createOrder } from '../services/orders.js'
import { getErrorMessage } from '../utils/firebaseErrors.js'
import { formatPrice } from '../utils/formatPrice.js'
import { validateDelivery } from '../utils/validators.js'
import CheckoutForm from './CheckoutForm.jsx'
import Loader from './Loader.jsx'
import Message from './Message.jsx'

const trimValues = (values) =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]))

function Checkout() {
  const { user, authLoading } = useAuth()
  const { cart, clear, totalPrice } = useCart()
  const [orderId, setOrderId] = useState(null)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  // El ref cambia al instante: frena un segundo clic antes de que React deshabilite el botón.
  const isProcessing = useRef(false)

  useDocumentTitle(orderId ? 'Compra confirmada' : 'Finalizar compra')

  const handleConfirm = async (values) => {
    if (isProcessing.current) return

    const delivery = trimValues(values)
    const isValid =
      user && cart.length > 0 && Object.keys(validateDelivery(delivery)).length === 0
    if (!isValid) {
      setError('Revisá tu sesión, el carrito y los datos de entrega antes de confirmar.')
      return
    }

    isProcessing.current = true
    setSubmitting(true)
    setError('')
    try {
      const newOrderId = await createOrder({ user, delivery, cart })
      setOrderId(newOrderId)
      clear()
      window.scrollTo(0, 0)
    } catch (orderError) {
      setError(getErrorMessage(orderError))
    } finally {
      isProcessing.current = false
      setSubmitting(false)
    }
  }

  // Va primero: después de comprar el carrito está vacío y no debe tapar la confirmación.
  if (orderId) {
    return (
      <section className="message" role="status">
        <h1>¡Gracias por tu compra!</h1>
        <p>Registramos tu orden. Guardá este número para cualquier consulta:</p>
        <p className="order-id">{orderId}</p>
        <Link to="/" className="button">
          Volver al catálogo
        </Link>
      </section>
    )
  }

  if (authLoading) return <Loader text="Verificando tu sesión…" />

  if (!user) {
    const state = { from: '/checkout' }
    return (
      <Message
        title="Ingresá para finalizar la compra"
        actions={
          <>
            <Link to="/login" state={state} className="button">
              Iniciar sesión
            </Link>
            <Link to="/register" state={state} className="button button--secondary">
              Crear cuenta
            </Link>
          </>
        }
      >
        Necesitamos saber a nombre de quién va la orden. Tu carrito queda guardado y después volvés
        a esta página.
      </Message>
    )
  }

  if (cart.length === 0) {
    return (
      <Message
        title="No hay productos para comprar"
        actions={
          <Link to="/" className="button">
            Ver el catálogo
          </Link>
        }
      >
        Tu carrito está vacío. Agregá al menos un producto para generar una orden.
      </Message>
    )
  }

  return (
    <section className="checkout">
      <h1>Finalizar compra</h1>
      <div className="checkout__grid">
        <div className="form">
          <CheckoutForm onConfirm={handleConfirm} submitting={submitting} />
          {error && (
            <p className="notice notice--error" role="alert">
              {error}
            </p>
          )}
        </div>
        <aside className="order-summary">
          <h2>Resumen</h2>
          <ul>
            {cart.map(({ id, title, price, quantity }) => (
              <li key={id}>
                <span>
                  {quantity} × {title}
                </span>
                <span>{formatPrice(price * quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="cart__total">
            Total <span className="price">{formatPrice(totalPrice)}</span>
          </p>
          <Link to="/cart">Modificar el carrito</Link>
        </aside>
      </div>
    </section>
  )
}

export default Checkout
