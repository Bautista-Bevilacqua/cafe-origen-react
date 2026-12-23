function Hero({ greeting }) {
  const scrollToCatalog = () => {
    document.getElementById('catalogo').scrollIntoView()
  }

  return (
    <section className="hero">
      <div className="hero__text">
        <h1>{greeting}</h1>
        <p>
          Granos de Etiopía, Colombia y Brasil, cápsulas, infusiones y todo para prepararlos en
          casa.
        </p>
        <button type="button" className="button button--dark" onClick={scrollToCatalog}>
          Ver productos
        </button>
      </div>
      <img
        className="hero__image"
        src="/images/hero.webp"
        alt="Bolsas de café Origen, una taza y granos de café"
        width="1500"
        height="1300"
        fetchPriority="high"
      />
    </section>
  )
}

export default Hero
