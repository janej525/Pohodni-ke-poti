import './Znacka.css'

function Znacka({ children, ton = 'nevtralen' }) {
  return <span className={`znacka znacka--${ton}`}>{children}</span>
}

export default Znacka
