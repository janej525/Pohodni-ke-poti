import { Link } from 'react-router-dom'
import './Gumb.css'

function Gumb({ children, vrsta = 'primarni', to, type = 'button', onClick, disabled = false, polnaSirina = false }) {
  const razredi = `gumb gumb--${vrsta}${polnaSirina ? ' gumb--polno' : ''}`

  if (to) {
    return (
      <Link to={to} className={razredi}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={razredi} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

export default Gumb
