import { useParams } from 'react-router-dom'
import Gumb from '../components/Gumb'
import ObrazecPoti from '../components/ObrazecPoti'
import OkvirObrazca from '../components/OkvirObrazca'
import PrazenSeznam from '../components/PrazenSeznam'
import { poisciPot } from '../data/poti'

function UrediPot() {
  const { id } = useParams()
  const pot = id ? poisciPot(id) : undefined

  if (id && !pot) {
    return (
      <div className="vsebina">
        <OkvirObrazca naslov="Urejanje poti">
          <PrazenSeznam naslov="Pot ni bila najdena">
            <Gumb to="/poti">Nazaj na seznam</Gumb>
          </PrazenSeznam>
        </OkvirObrazca>
      </div>
    )
  }

  return (
    <div className="vsebina">
      <OkvirObrazca naslov={pot ? `Uredi: ${pot.naziv}` : 'Dodaj novo pot'} uvod="Polja, označena z *, so obvezna.">
        <ObrazecPoti key={id ?? 'nova'} pot={pot} />
      </OkvirObrazca>
    </div>
  )
}

export default UrediPot
