import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__row">
        <p>Café, infusiones y todo para prepararlos en casa.</p>
        <Link to="/">Ver el catálogo</Link>
      </div>
      <p className="footer__brand">Café Origen</p>
    </footer>
  )
}

export default Footer
