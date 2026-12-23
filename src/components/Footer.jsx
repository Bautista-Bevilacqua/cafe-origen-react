import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>Café Origen</strong>
        <br />
        Café, infusiones y todo para prepararlos en casa.
      </p>
      <Link to="/">Ver el catálogo</Link>
    </footer>
  )
}

export default Footer
