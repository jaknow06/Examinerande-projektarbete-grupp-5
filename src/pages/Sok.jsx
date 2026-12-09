
import { useState } from 'react'

export default function Sok() {
  const [soktext, setSoktext] = useState('')

  return (
    <section>
      <h1>Sök TV-serier</h1>

      <label htmlFor="sokfalt">Sök efter en serie</label>
      <input
        id="sokfalt"
        type="search"
        value={soktext}
        onChange={(event) => setSoktext(event.target.value)}
      />

      <p>Du skriver: {soktext}</p>
    </section>
  )
}