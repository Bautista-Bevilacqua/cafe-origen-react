import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { getCachedProduct, getProductById } from '../services/products.js'
import { getErrorMessage } from '../utils/firebaseErrors.js'
import ItemDetail from './ItemDetail.jsx'
import Loader from './Loader.jsx'
import Message from './Message.jsx'

function ItemDetailContainer() {
  const { id } = useParams()
  const { addItem, getQuantity } = useCart()
  const [product, setProduct] = useState(() => getCachedProduct(id) ?? null)
  const [loading, setLoading] = useState(!product)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useDocumentTitle(product?.title)

  useEffect(() => {
    let isCurrent = true

    const loadProduct = async () => {
      // Si el producto vino con el catálogo, se muestra enseguida y se actualiza su stock.
      const cachedProduct = getCachedProduct(id)
      if (cachedProduct) setProduct(cachedProduct)
      setLoading(!cachedProduct)
      setError(null)
      try {
        const foundProduct = await getProductById(id)
        if (isCurrent) setProduct(foundProduct)
      } catch (loadError) {
        if (isCurrent) setError(getErrorMessage(loadError))
      } finally {
        if (isCurrent) setLoading(false)
      }
    }

    loadProduct()

    return () => {
      isCurrent = false
    }
  }, [id, attempt])

  if (loading) return <Loader text="Cargando producto…" />

  if (error) {
    return (
      <Message
        isError
        title="No pudimos cargar el producto"
        actions={
          <button type="button" className="button" onClick={() => setAttempt(attempt + 1)}>
            Reintentar
          </button>
        }
      >
        {error}
      </Message>
    )
  }

  if (!product) {
    return (
      <Message
        title="Este producto no existe"
        actions={
          <Link to="/" className="button">
            Ver el catálogo
          </Link>
        }
      >
        Puede que lo hayamos dejado de vender o que el enlace sea incorrecto.
      </Message>
    )
  }

  return (
    <ItemDetail
      product={product}
      quantityInCart={getQuantity(product.id)}
      onAdd={(quantity) => addItem(product, quantity)}
    />
  )
}

export default ItemDetailContainer
