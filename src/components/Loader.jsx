function Loader({ text = 'Cargando…' }) {
  return (
    <div className="loader" role="status">
      <span className="loader__spinner" aria-hidden="true" />
      <p>{text}</p>
    </div>
  )
}

export default Loader
