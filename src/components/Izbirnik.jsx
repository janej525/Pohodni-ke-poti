import './VnosnoPolje.css'

function Izbirnik({ id, oznaka, vrednost, onChange, moznosti, prvaMoznost, napaka = '', obvezno = false }) {
  return (
    <div className="polje">
      <label htmlFor={id} className="polje__oznaka">
        {oznaka}
        {obvezno && <span aria-hidden="true"> *</span>}
      </label>
      <select
        id={id}
        name={id}
        value={vrednost}
        onChange={onChange}
        required={obvezno}
        aria-invalid={napaka ? 'true' : undefined}
        aria-describedby={napaka ? `${id}-napaka` : undefined}
        className={`polje__vnos${napaka ? ' polje__vnos--napaka' : ''}`}
      >
        {prvaMoznost && <option value="">{prvaMoznost}</option>}
        {moznosti.map((moznost) => (
          <option key={moznost} value={moznost}>
            {moznost}
          </option>
        ))}
      </select>
      <p id={`${id}-napaka`} className="polje__napaka" role={napaka ? 'alert' : undefined}>
        {napaka}
      </p>
    </div>
  )
}

export default Izbirnik
