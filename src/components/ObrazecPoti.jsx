import { useState } from 'react'
import VnosnoPolje from './VnosnoPolje'
import Izbirnik from './Izbirnik'
import Gumb from './Gumb'
import SporociloObrazca from './SporociloObrazca'
import { kategorije, tezavnosti } from '../data/poti'
import './ObrazecPoti.css'

const prazno = { naziv: '', opis: '', kategorija: '', tezavnost: '', dolzinaKm: '', vzponM: '', regija: '' }

function preveri(vrednosti) {
  const napake = {}
  if (vrednosti.naziv.trim().length < 3) napake.naziv = 'Naziv mora imeti vsaj 3 znake.'
  if (vrednosti.opis.trim().length < 20) napake.opis = 'Opis mora imeti vsaj 20 znakov.'
  if (!vrednosti.kategorija) napake.kategorija = 'Izberi kategorijo.'
  if (!vrednosti.tezavnost) napake.tezavnost = 'Izberi težavnost.'
  if (!(Number(vrednosti.dolzinaKm) > 0)) napake.dolzinaKm = 'Vnesi dolžino večjo od 0 km.'
  if (vrednosti.vzponM === '' || Number(vrednosti.vzponM) < 0) napake.vzponM = 'Vnesi višinsko razliko (0 ali več).'
  if (!vrednosti.regija.trim()) napake.regija = 'Vnesi regijo.'
  return napake
}

function ObrazecPoti({ pot }) {
  const [vrednosti, setVrednosti] = useState(
    pot
      ? { naziv: pot.naziv, opis: pot.opis, kategorija: pot.kategorija, tezavnost: pot.tezavnost, dolzinaKm: String(pot.dolzinaKm), vzponM: String(pot.vzponM), regija: pot.regija }
      : prazno,
  )
  const [napake, setNapake] = useState({})
  const [uspeh, setUspeh] = useState('')

  const spremeni = (e) => {
    setVrednosti((prej) => ({ ...prej, [e.target.name]: e.target.value }))
  }

  const oddaj = (e) => {
    e.preventDefault()
    const najdeneNapake = preveri(vrednosti)
    setNapake(najdeneNapake)
    // Podatki se zaenkrat še ne shranjujejo (povezava z bazo sledi)
    setUspeh(Object.keys(najdeneNapake).length === 0 ? 'Obrazec je pravilno izpolnjen. Podatki se zaenkrat še ne shranjujejo.' : '')
  }

  return (
    <form onSubmit={oddaj} noValidate>
      <SporociloObrazca sporocilo={Object.keys(napake).length > 0 ? 'Obrazec vsebuje napake. Popravi označena polja.' : ''} />
      <SporociloObrazca sporocilo={uspeh} vrsta="uspeh" />
      <VnosnoPolje id="naziv" oznaka="Naziv poti" vrednost={vrednosti.naziv} onChange={spremeni} napaka={napake.naziv} obvezno />
      <VnosnoPolje id="opis" oznaka="Opis" vrstice={4} vrednost={vrednosti.opis} onChange={spremeni} napaka={napake.opis} pomoc="Najmanj 20 znakov." obvezno />
      <div className="obrazec-poti__mreza">
        <Izbirnik id="kategorija" oznaka="Kategorija" vrednost={vrednosti.kategorija} onChange={spremeni} moznosti={kategorije} prvaMoznost="Izberi kategorijo" napaka={napake.kategorija} obvezno />
        <Izbirnik id="tezavnost" oznaka="Težavnost" vrednost={vrednosti.tezavnost} onChange={spremeni} moznosti={tezavnosti} prvaMoznost="Izberi težavnost" napaka={napake.tezavnost} obvezno />
        <VnosnoPolje id="dolzinaKm" oznaka="Dolžina (km)" type="number" min="0" step="0.1" vrednost={vrednosti.dolzinaKm} onChange={spremeni} napaka={napake.dolzinaKm} obvezno />
        <VnosnoPolje id="vzponM" oznaka="Vzpon (m)" type="number" min="0" vrednost={vrednosti.vzponM} onChange={spremeni} napaka={napake.vzponM} obvezno />
      </div>
      <VnosnoPolje id="regija" oznaka="Regija" vrednost={vrednosti.regija} onChange={spremeni} napaka={napake.regija} obvezno />
      <div className="obrazec-poti__gumbi">
        <Gumb type="submit">{pot ? 'Shrani spremembe' : 'Dodaj pot'}</Gumb>
        <Gumb vrsta="obrobni" to={pot ? `/poti/${pot.id}` : '/poti'}>
          Prekliči
        </Gumb>
      </div>
    </form>
  )
}

export default ObrazecPoti
