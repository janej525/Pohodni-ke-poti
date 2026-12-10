import './PrazenSeznam.css'

function PrazenSeznam({ naslov, children }) {
  return (
    <div className="prazen-seznam">
      <h2 className="prazen-seznam__naslov">{naslov}</h2>
      {children}
    </div>
  )
}

export default PrazenSeznam
