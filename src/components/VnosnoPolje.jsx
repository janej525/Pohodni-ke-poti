import './VnosnoPolje.css'

function VnosnoPolje({
  id,
  oznaka,
  type = 'text',
  vrednost,
  onChange,
  napaka = '',
  pomoc = '',
  obvezno = false,
  vrstice,
  ...ostalo
}) {
  const opisId = napaka ? `${id}-napaka` : pomoc ? `${id}-pomoc` : undefined
  const skupneLastnosti = {
    id,
    name: id,
    value: vrednost,
    onChange,
    required: obvezno,
    'aria-invalid': napaka ? 'true' : undefined,
    'aria-describedby': opisId,
    className: `polje__vnos${napaka ? ' polje__vnos--napaka' : ''}`,
    ...ostalo,
  }

  return (
    <div className="polje">
      <label htmlFor={id} className="polje__oznaka">
        {oznaka}
        {obvezno && <span aria-hidden="true"> *</span>}
      </label>
      {vrstice ? <textarea rows={vrstice} {...skupneLastnosti} /> : <input type={type} {...skupneLastnosti} />}
      {pomoc && !napaka && (
        <p id={`${id}-pomoc`} className="polje__pomoc">
          {pomoc}
        </p>
      )}
      <p id={`${id}-napaka`} className="polje__napaka" role={napaka ? 'alert' : undefined}>
        {napaka}
      </p>
    </div>
  )
}

export default VnosnoPolje
