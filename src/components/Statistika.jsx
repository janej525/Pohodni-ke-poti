import './Statistika.css'

function Statistika({ vrednost, oznaka }) {
  return (
    <div className="statistika">
      <dt className="statistika__oznaka">{oznaka}</dt>
      <dd className="statistika__vrednost">{vrednost}</dd>
    </div>
  )
}

export default Statistika
