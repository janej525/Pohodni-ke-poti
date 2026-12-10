import { Link, useParams } from 'react-router-dom'
import Gumb from '../components/Gumb'
import PrazenSeznam from '../components/PrazenSeznam'
import Razdelek from '../components/Razdelek'
import Statistika from '../components/Statistika'
import Znacka from '../components/Znacka'
import { poisciPot } from '../data/poti'
import './PodrobnostiPoti.css'

function PodrobnostiPoti() {
  const { id } = useParams()
  const pot = poisciPot(id)

  if (!pot) {
    return (
      <Razdelek>
        <PrazenSeznam naslov="Pot ni bila najdena">
          <p>Poti z oznako {id} ni v zbirki.</p>
          <Gumb to="/poti">Nazaj na seznam</Gumb>
        </PrazenSeznam>
      </Razdelek>
    )
  }

  return (
    <Razdelek>
      <nav aria-label="Drobtinice" className="podrobnosti__drobtinice">
        <Link to="/poti">← Vse poti</Link>
      </nav>

      <article className="podrobnosti">
        <img className="podrobnosti__slika" src={pot.slika} alt={pot.alt} width="800" height="500" />
        <div className="podrobnosti__vsebina">
          <div className="podrobnosti__oznake">
            <Znacka>{pot.kategorija}</Znacka>
            <Znacka ton={pot.tezavnost}>{pot.tezavnost}</Znacka>
          </div>
          <h1>{pot.naziv}</h1>
          <p>{pot.opis}</p>

          <dl className="podrobnosti__statistika">
            <Statistika vrednost={`${pot.dolzinaKm} km`} oznaka="dolžina" />
            <Statistika vrednost={`${pot.vzponM} m`} oznaka="vzpon" />
            <Statistika vrednost={pot.regija} oznaka="regija" />
          </dl>

          <div className="podrobnosti__gumbi">
            <Gumb to={`/poti/${pot.id}/uredi`}>Uredi pot</Gumb>
            <Gumb to="/poti" vrsta="obrobni">
              Nazaj na seznam
            </Gumb>
          </div>
        </div>
      </article>
    </Razdelek>
  )
}

export default PodrobnostiPoti
