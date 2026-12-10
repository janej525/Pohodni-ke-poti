import './OkvirObrazca.css'

function OkvirObrazca({ naslov, uvod, children }) {
  return (
    <div className="okvir-obrazca">
      <h1 className="okvir-obrazca__naslov">{naslov}</h1>
      {uvod && <p className="okvir-obrazca__uvod">{uvod}</p>}
      {children}
    </div>
  )
}

export default OkvirObrazca
