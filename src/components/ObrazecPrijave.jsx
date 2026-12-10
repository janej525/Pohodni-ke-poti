import { useState } from 'react'
import VnosnoPolje from './VnosnoPolje'
import Gumb from './Gumb'
import SporociloObrazca from './SporociloObrazca'

const poljeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function preveri(vrednosti, registracija) {
  const napake = {}
  if (registracija && vrednosti.ime.trim().length < 2) napake.ime = 'Vnesi ime (vsaj 2 znaka).'
  if (!poljeEmail.test(vrednosti.email)) napake.email = 'Vnesi veljaven e-naslov.'
  if (vrednosti.geslo.length < 8) napake.geslo = 'Geslo mora imeti vsaj 8 znakov.'
  if (registracija && vrednosti.ponovitev !== vrednosti.geslo) napake.ponovitev = 'Gesli se ne ujemata.'
  return napake
}

function ObrazecPrijave({ registracija = false }) {
  const [vrednosti, setVrednosti] = useState({ ime: '', email: '', geslo: '', ponovitev: '' })
  const [napake, setNapake] = useState({})
  const [uspeh, setUspeh] = useState('')

  const spremeni = (e) => setVrednosti((prej) => ({ ...prej, [e.target.name]: e.target.value }))

  const oddaj = (e) => {
    e.preventDefault()
    const najdeneNapake = preveri(vrednosti, registracija)
    setNapake(najdeneNapake)
    // Prijava in registracija se zaenkrat še ne izvajata (povezava z bazo sledi)
    setUspeh(Object.keys(najdeneNapake).length === 0 ? 'Obrazec je pravilno izpolnjen. Podatki se zaenkrat še ne shranjujejo.' : '')
  }

  return (
    <form onSubmit={oddaj} noValidate>
      <SporociloObrazca sporocilo={Object.keys(napake).length > 0 ? 'Obrazec vsebuje napake. Popravi označena polja.' : ''} />
      <SporociloObrazca sporocilo={uspeh} vrsta="uspeh" />
      {registracija && <VnosnoPolje id="ime" oznaka="Ime" autoComplete="name" vrednost={vrednosti.ime} onChange={spremeni} napaka={napake.ime} obvezno />}
      <VnosnoPolje id="email" oznaka="E-naslov" type="email" autoComplete="email" vrednost={vrednosti.email} onChange={spremeni} napaka={napake.email} obvezno />
      <VnosnoPolje
        id="geslo"
        oznaka="Geslo"
        type="password"
        autoComplete={registracija ? 'new-password' : 'current-password'}
        vrednost={vrednosti.geslo}
        onChange={spremeni}
        napaka={napake.geslo}
        pomoc={registracija ? 'Najmanj 8 znakov.' : ''}
        obvezno
      />
      {registracija && <VnosnoPolje id="ponovitev" oznaka="Ponovi geslo" type="password" autoComplete="new-password" vrednost={vrednosti.ponovitev} onChange={spremeni} napaka={napake.ponovitev} obvezno />}
      <Gumb type="submit" polnaSirina>
        {registracija ? 'Ustvari račun' : 'Prijava'}
      </Gumb>
    </form>
  )
}

export default ObrazecPrijave
