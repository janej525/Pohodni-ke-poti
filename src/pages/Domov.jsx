import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import Razdelek from '../components/Razdelek'
import Statistika from '../components/Statistika'
import { poti } from '../data/poti'
import './Domov.css'

function Domov() {
  const izpostavljene = poti.filter((pot) => [1, 2, 7].includes(pot.id))
  const skupniKm = poti.reduce((vsota, pot) => vsota + pot.dolzinaKm, 0)

  return (
    <>
      <section className="hero">
        <div className="vsebina hero__vsebina">
          <h1 className="hero__naslov">Odkrij najlepše pohodniške poti Slovenije</h1>
          <p className="hero__opis">Od mirnih sprehodov ob jezeru do vzponov na najvišje vrhove. Poišči pot, ki ti ustreza, in jo deli z drugimi.</p>
          <div className="hero__gumbi">
            <Gumb to="/poti" vrsta="poudarek">
              Poglej vse poti
            </Gumb>
            <Gumb to="/registracija" vrsta="obrobni">
              Ustvari račun
            </Gumb>
          </div>
        </div>
      </section>

      <Razdelek naslov="Aplikacija v številkah">
        <dl className="domov__statistika">
          <Statistika vrednost={poti.length} oznaka="poti v zbirki" />
          <Statistika vrednost={`${skupniKm} km`} oznaka="skupna dolžina" />
          <Statistika vrednost="4" oznaka="kategorije" />
        </dl>
      </Razdelek>

      <Razdelek naslov="Izpostavljene poti" podnaslov="Tri poti, s katerimi lahko začneš." ozadje>
        <div className="domov__mreza">
          {izpostavljene.map((pot) => (
            <Kartica key={pot.id} pot={pot} />
          ))}
        </div>
      </Razdelek>

      <Razdelek naslov="Kako deluje?">
        <ol className="domov__koraki">
          <li>
            <strong>Poišči.</strong> Išči po nazivu in filtriraj po kategoriji ali težavnosti.
          </li>
          <li>
            <strong>Preberi.</strong> Oglej si dolžino, vzpon in opis poti.
          </li>
          <li>
            <strong>Dodaj.</strong> Prijavljeni uporabniki lahko dodajo in urejajo svoje poti.
          </li>
        </ol>
      </Razdelek>
    </>
  )
}

export default Domov
