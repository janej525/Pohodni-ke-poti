import VnosnoPolje from './VnosnoPolje'
import Izbirnik from './Izbirnik'
import Gumb from './Gumb'
import './IskalnaVrstica.css'

function IskalnaVrstica({ iskanje, onIskanje, kategorija, onKategorija, kategorije, tezavnost, onTezavnost, tezavnosti, onPocisti }) {
  return (
    <form className="iskalna-vrstica" role="search" aria-label="Iskanje in filtriranje poti" onSubmit={(e) => e.preventDefault()}>
      <VnosnoPolje id="iskanje" oznaka="Iskanje po nazivu" type="search" vrednost={iskanje} onChange={(e) => onIskanje(e.target.value)} placeholder="npr. Triglav" />
      <Izbirnik id="kategorija" oznaka="Kategorija" vrednost={kategorija} onChange={(e) => onKategorija(e.target.value)} moznosti={kategorije} prvaMoznost="Vse kategorije" />
      <Izbirnik id="tezavnost" oznaka="Težavnost" vrednost={tezavnost} onChange={(e) => onTezavnost(e.target.value)} moznosti={tezavnosti} prvaMoznost="Vse težavnosti" />
      <div className="iskalna-vrstica__gumb">
        <Gumb vrsta="obrobni" onClick={onPocisti}>
          Počisti filtre
        </Gumb>
      </div>
    </form>
  )
}

export default IskalnaVrstica
