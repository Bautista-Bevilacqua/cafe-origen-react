import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/config.js'

const toProduct = (snapshot) => ({ ...snapshot.data(), id: snapshot.id })

export async function getProducts(categoryId) {
  const productsRef = collection(db, 'products')
  const productsQuery = categoryId
    ? query(productsRef, where('category', '==', categoryId))
    : productsRef
  const snapshot = await getDocs(productsQuery)

  // Sin conexión, getDocs no falla: devuelve la caché, que puede estar vacía.
  // Lo tratamos como error para no mostrar "no hay productos" cuando no es cierto.
  if (snapshot.empty && snapshot.metadata.fromCache) {
    throw Object.assign(new Error('Sin conexión con Firestore'), { code: 'unavailable' })
  }

  return snapshot.docs.map(toProduct)
}

export async function getProductById(id) {
  const snapshot = await getDoc(doc(db, 'products', id))
  return snapshot.exists() ? toProduct(snapshot) : null
}
