import { Link } from 'react-router-dom'
import Znacka from './Znacka'
import './Kartica.css'

function Kartica({ pot }) {
  return (
    <article className="kartica">
      <img className="kartica__slika" src={pot.slika} alt={pot.alt} loading="lazy" width="800" height="500" />
      <div className="kartica__telo">
        <div className="kartica__oznake">
          <Znacka>{pot.kategorija}</Znacka>
          <Znacka ton={pot.tezavnost}>{pot.tezavnost}</Znacka>
        </div>
        <h3 className="kartica__naslov">
          <Link to={`/poti/${pot.id}`} className="kartica__povezava">
            {pot.naziv}
          </Link>
        </h3>
        <p className="kartica__opis">{pot.opis}</p>
        <p className="kartica__podatki">
          {pot.dolzinaKm} km · +{pot.vzponM} m · {pot.regija}
        </p>
      </div>
    </article>
  )
}

export default Kartica
