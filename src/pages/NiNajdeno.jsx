import Gumb from '../components/Gumb'
import PrazenSeznam from '../components/PrazenSeznam'
import Razdelek from '../components/Razdelek'

function NiNajdeno() {
  return (
    <Razdelek>
      <PrazenSeznam naslov="404 – Strani ni mogoče najti">
        <p>Naslov, ki si ga vnesel, ne obstaja. Morda si zašel s poti.</p>
        <Gumb to="/">Nazaj na domov</Gumb>
      </PrazenSeznam>
    </Razdelek>
  )
}

export default NiNajdeno
