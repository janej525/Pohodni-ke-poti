import { Link } from 'react-router-dom'
import ObrazecPrijave from '../components/ObrazecPrijave'
import OkvirObrazca from '../components/OkvirObrazca'

function Prijava() {
  return (
    <div className="vsebina">
      <OkvirObrazca naslov="Prijava" uvod="Prijavi se in dodajaj svoje pohodniške poti.">
        <ObrazecPrijave />
        <p style={{ marginTop: 'var(--razmik-m)' }}>
          Še nimaš računa? <Link to="/registracija">Registriraj se</Link>.
        </p>
      </OkvirObrazca>
    </div>
  )
}

export default Prijava
