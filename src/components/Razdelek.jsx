import './Razdelek.css'

function Razdelek({ naslov, podnaslov, children, ozadje = false }) {
  return (
    <section className={`razdelek${ozadje ? ' razdelek--ozadje' : ''}`}>
      <div className="vsebina">
        {naslov && <h2 className="razdelek__naslov">{naslov}</h2>}
        {podnaslov && <p className="razdelek__podnaslov">{podnaslov}</p>}
        {children}
      </div>
    </section>
  )
}

export default Razdelek
