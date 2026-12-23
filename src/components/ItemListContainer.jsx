import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { getCachedProducts, getProducts } from '../services/products.js'
import { getCategoryLabel } from '../utils/categories.js'
import { getErrorMessage } from '../utils/firebaseErrors.js'
import CategoryStrip from './CategoryStrip.jsx'
import Hero from './Hero.jsx'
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
      // Si ya se vio esta lista, se muestra enseguida y se actualiza al llegar la respuesta.
      const cachedProducts = getCachedProducts(categoryId)
      if (cachedProducts) setItems(cachedProducts)
      setLoading(!cachedProducts)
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

  const renderProducts = () => {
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

    return <ItemList items={items} />
  }

  if (categoryId) {
    return (
      <>
        <header className="category-header" data-category={categoryId}>
          <h1>{getCategoryLabel(categoryId)}</h1>
        </header>
        {renderProducts()}
      </>
    )
  }

  return (
    <>
      <Hero greeting={greeting} />
      <CategoryStrip />
      <section id="catalogo" className="catalog">
        <h2>Todos los productos</h2>
        {renderProducts()}
      </section>
    </>
  )
}

export default ItemListContainer
