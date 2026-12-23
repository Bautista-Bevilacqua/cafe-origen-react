import { useState } from 'react'

function ItemCount({ stock, onAdd }) {
  const [quantity, setQuantity] = useState(stock > 0 ? 1 : 0)

  const decrease = () => setQuantity((current) => Math.max(current - 1, 0))
  const increase = () => setQuantity((current) => Math.min(current + 1, stock))

  return (
    <div className="item-count">
      <div className="item-count__controls" role="group" aria-label="Cantidad">
        <button type="button" onClick={decrease} disabled={quantity === 0} aria-label="Restar una unidad">
          −
        </button>
        <output aria-live="polite">{quantity}</output>
        <button type="button" onClick={increase} disabled={quantity >= stock} aria-label="Sumar una unidad">
          +
        </button>
      </div>
      <button type="button" className="button" onClick={() => onAdd(quantity)} disabled={quantity === 0}>
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount
