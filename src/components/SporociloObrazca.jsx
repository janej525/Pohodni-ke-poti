import './SporociloObrazca.css'

function SporociloObrazca({ sporocilo, vrsta = 'napaka' }) {
  return (
    <div className={`sporocilo sporocilo--${vrsta}`} role={vrsta === 'napaka' ? 'alert' : 'status'} hidden={!sporocilo}>
      {sporocilo}
    </div>
  )
}

export default SporociloObrazca
