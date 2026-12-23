// Firestore Lite consulta por HTTP, sin abrir la conexión en tiempo real del SDK completo.
// La tienda no usa onSnapshot, así que carga más rápido y pesa menos.
import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore/lite'
import { db } from '../firebase/config.js'

// Lo último que respondió Firestore. Permite mostrar algo al instante mientras se
// vuelve a consultar; se pierde al recargar la página.
const listCache = new Map()
const productCache = new Map()

export const getCachedProducts = (categoryId) => listCache.get(categoryId)
export const getCachedProduct = (id) => productCache.get(id)

const toProduct = (snapshot) => ({ ...snapshot.data(), id: snapshot.id })

export async function getProducts(categoryId) {
  const productsRef = collection(db, 'products')
  const productsQuery = categoryId
    ? query(productsRef, where('category', '==', categoryId))
    : productsRef
  const snapshot = await getDocs(productsQuery)
  const products = snapshot.docs.map(toProduct)

  listCache.set(categoryId, products)
  products.forEach((product) => productCache.set(product.id, product))
  return products
}

export async function getProductById(id) {
  const snapshot = await getDoc(doc(db, 'products', id))
  if (!snapshot.exists()) {
    productCache.delete(id)
    return null
  }

  const product = toProduct(snapshot)
  productCache.set(id, product)
  return product
}
