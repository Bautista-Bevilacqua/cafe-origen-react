import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'cafe-origen-cart'

const CartContext = createContext(null)

const isValidItem = (item) =>
  typeof item?.id === 'string' &&
  typeof item.title === 'string' &&
  Number.isFinite(item.price) &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0

function readStoredCart() {
  try {
    const storedCart = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(storedCart) ? storedCart.filter(isValidItem) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readStoredCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // Si el navegador bloquea localStorage, el carrito sigue funcionando en memoria.
    }
  }, [cart])

  const getQuantity = (id) => cart.find((item) => item.id === id)?.quantity ?? 0

  const isInCart = (id) => cart.some((item) => item.id === id)

  const addItem = (product, quantity) => {
    const { id, title, price, image, stock } = product
    if (quantity <= 0 || stock <= 0) return

    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === id)
      const newItem = {
        id,
        title,
        price,
        image,
        quantity: Math.min((existingItem?.quantity ?? 0) + quantity, stock),
      }

      return existingItem
        ? currentCart.map((item) => (item.id === id ? newItem : item))
        : [...currentCart, newItem]
    })
  }

  const removeItem = (id) => setCart((currentCart) => currentCart.filter((item) => item.id !== id))

  const clear = () => setCart([])

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0)
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
    <CartContext
      value={{
        cart,
        addItem,
        removeItem,
        clear,
        isInCart,
        getQuantity,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart debe usarse dentro de CartProvider')
  return context
}
