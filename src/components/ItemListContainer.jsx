import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { getProducts } from '../services/products.js'
import { getCategoryLabel } from '../utils/categories.js'
import { getErrorMessage } from '../utils/firebaseErrors.js'
import ItemList from './ItemList.jsx'
import Loader from './Loader.jsx'
import Message from './Message.jsx'

function ItemListContainer({ greeting }) {
  const { id: categoryId } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useDocumentTitle(categoryId && getCategoryLabel(categoryId))

  useEffect(() => {
    // Si la categoría cambia antes de que llegue la respuesta, se descarta la anterior.
    let isCurrent = true

    const loadProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const products = await getProducts(categoryId)
        if (isCurrent) setItems(products)
      } catch (loadError) {
        if (isCurrent) setError(getErrorMessage(loadError))
      } finally {
        if (isCurrent) setLoading(false)
      }
    }

    loadProducts()

    return () => {
      isCurrent = false
    }
  }, [categoryId, attempt])

  if (loading) return <Loader text="Cargando productos…" />

  if (error) {
    return (
      <Message
        isError
        title="No pudimos cargar los productos"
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

  if (items.length === 0) {
    return (
      <Message
        title="No hay productos para mostrar"
        actions={
          categoryId && (
            <Link to="/" className="button">
              Ver todo el catálogo
            </Link>
          )
        }
      >
        {categoryId
          ? `No encontramos productos en la categoría "${getCategoryLabel(categoryId)}".`
          : 'El catálogo todavía está vacío. Volvé a visitarnos pronto.'}
      </Message>
    )
  }

  return (
    <section>
      <header className="catalog__header">
        <h1>{categoryId ? getCategoryLabel(categoryId) : greeting}</h1>
        <p>{items.length === 1 ? '1 producto' : `${items.length} productos`}</p>
      </header>
      <ItemList items={items} />
    </section>
  )
}

export default ItemListContainer
