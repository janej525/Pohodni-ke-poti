import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Glava.css'

const povezave = [
  { to: '/', oznaka: 'Domov', konec: true },
  { to: '/poti', oznaka: 'Poti', konec: false },
  { to: '/poti/nova', oznaka: 'Dodaj pot', konec: true },
  { to: '/prijava', oznaka: 'Prijava', konec: false },
  { to: '/registracija', oznaka: 'Registracija', konec: false },
]

function Glava() {
  const [odprt, setOdprt] = useState(false)

  const zapri = () => setOdprt(false)

  return (
    <header className="glava">
      <div className="vsebina glava__vrstica">
        <Link to="/" className="glava__logo" onClick={zapri}>
          <span aria-hidden="true">⛰</span> Pohodniške poti
        </Link>

        <button
          type="button"
          className="glava__meni-gumb"
          aria-expanded={odprt}
          aria-controls="glavna-navigacija"
          onClick={() => setOdprt((trenutno) => !trenutno)}
        >
          <span className="skrito-vizualno">{odprt ? 'Zapri meni' : 'Odpri meni'}</span>
          <span className={`glava__hamburger${odprt ? ' glava__hamburger--odprt' : ''}`} aria-hidden="true" />
        </button>

        <nav id="glavna-navigacija" className={`glava__nav${odprt ? ' glava__nav--odprt' : ''}`} aria-label="Glavna navigacija">
          <ul className="glava__seznam">
            {povezave.map((povezava) => (
              <li key={povezava.to}>
                <NavLink to={povezava.to} end={povezava.konec} className="glava__povezava" onClick={zapri}>
                  {povezava.oznaka}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Glava
