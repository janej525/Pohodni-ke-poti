import { Link } from 'react-router-dom'
import './Noga.css'

function Noga() {
  return (
    <footer className="noga">
      <div className="vsebina noga__vsebina">
        <p className="noga__besedilo">© {new Date().getFullYear()} Pohodniške poti Slovenije. Šolski projekt pri predmetu Spletne aplikacije.</p>
        <nav aria-label="Povezave v nogi">
          <ul className="noga__seznam">
            <li>
              <Link to="/poti">Vse poti</Link>
            </li>
            <li>
              <Link to="/prijava">Prijava</Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}

export default Noga
