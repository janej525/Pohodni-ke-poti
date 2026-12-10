import { Link } from 'react-router-dom'
import ObrazecPrijave from '../components/ObrazecPrijave'
import OkvirObrazca from '../components/OkvirObrazca'

function Registracija() {
  return (
    <div className="vsebina">
      <OkvirObrazca naslov="Registracija" uvod="Ustvari račun in postani del skupnosti pohodnikov.">
        <ObrazecPrijave registracija />
        <p style={{ marginTop: 'var(--razmik-m)' }}>
          Že imaš račun? <Link to="/prijava">Prijavi se</Link>.
        </p>
      </OkvirObrazca>
    </div>
  )
}

export default Registracija
