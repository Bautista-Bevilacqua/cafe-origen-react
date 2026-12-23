import { addDoc, collection, doc, getDocFromServer, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config.js'

// Error con un mensaje pensado para mostrarle al usuario tal cual.
const createUserError = (message) =>
  Object.assign(new Error(message), { code: 'order/invalid-cart' })

// El carrito puede haber quedado guardado hace días: se compara con los datos actuales.
// getDocFromServer falla si no hay conexión; así la orden no queda pendiente en segundo plano.
async function verifyCart(cart) {
  const snapshots = await Promise.all(
    cart.map(({ id }) => getDocFromServer(doc(db, 'products', id))),
  )

  snapshots.forEach((snapshot, index) => {
    const { title, price, quantity } = cart[index]
    const product = snapshot.data()

    if (!product) {
      throw createUserError(`"${title}" ya no está a la venta. Eliminalo del carrito para continuar.`)
    }
    if (product.stock < quantity) {
      throw createUserError(
        `De "${title}" quedan ${product.stock} y tenés ${quantity} en el carrito. Eliminalo y volvé a agregar la cantidad disponible.`,
      )
    }
    if (product.price !== price) {
      throw createUserError(
        `Cambió el precio de "${title}". Eliminalo del carrito y volvé a agregarlo para ver el valor actual.`,
      )
    }
  })
}

export async function createOrder({ user, delivery, cart }) {
  await verifyCart(cart)

  const order = await addDoc(collection(db, 'orders'), {
    uid: user.uid,
    email: user.email,
    delivery,
    items: cart.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
    total: cart.reduce((total, item) => total + item.price * item.quantity, 0),
    createdAt: serverTimestamp(),
  })

  return order.id
}
