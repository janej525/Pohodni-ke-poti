import { useState } from 'react'
import Gumb from '../components/Gumb'
import IskalnaVrstica from '../components/IskalnaVrstica'
import Kartica from '../components/Kartica'
import PrazenSeznam from '../components/PrazenSeznam'
import Razdelek from '../components/Razdelek'
import { kategorije, poti, tezavnosti } from '../data/poti'
import './Poti.css'

function Poti() {
  const [iskanje, setIskanje] = useState('')
  const [kategorija, setKategorija] = useState('')
  const [tezavnost, setTezavnost] = useState('')

  // Filtriranje zaenkrat poteka nad testnimi podatki; kasneje ga prevzame baza.
  const izraz = iskanje.trim().toLowerCase()
  const prikazane = poti.filter(
    (pot) =>
      pot.naziv.toLowerCase().includes(izraz) && (!kategorija || pot.kategorija === kategorija) && (!tezavnost || pot.tezavnost === tezavnost),
  )

  const pocisti = () => {
    setIskanje('')
    setKategorija('')
    setTezavnost('')
  }

  return (
    <Razdelek>
      <div className="poti__glava">
        <h1>Pohodniške poti</h1>
        <Gumb to="/poti/nova" vrsta="poudarek">
          Dodaj pot
        </Gumb>
      </div>

      <IskalnaVrstica
        iskanje={iskanje}
        onIskanje={setIskanje}
        kategorija={kategorija}
        onKategorija={setKategorija}
        kategorije={kategorije}
        tezavnost={tezavnost}
        onTezavnost={setTezavnost}
        tezavnosti={tezavnosti}
        onPocisti={pocisti}
      />

      <p className="poti__stevilo" aria-live="polite">
        Število najdenih poti: {prikazane.length}
      </p>

      {prikazane.length > 0 ? (
        <div className="poti__mreza">
          {prikazane.map((pot) => (
            <Kartica key={pot.id} pot={pot} />
          ))}
        </div>
      ) : (
        <PrazenSeznam naslov="Ni najdenih poti">
          <p>Poskusi z drugim iskalnim nizom ali odstrani filtre.</p>
          <Gumb vrsta="obrobni" onClick={pocisti}>
            Počisti filtre
          </Gumb>
        </PrazenSeznam>
      )}
    </Razdelek>
  )
}

export default Poti
