
import { useState } from 'react'

export default function Sok() {
  const [soktext, setSoktext] = useState('')
  const [resultat, setResultat] = useState([])
  const [meddelande, setMeddelande] = useState('')
  const [fel, setFel] = useState('')
  const [laddar, setLaddar] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    const sokterm = soktext.trim()
    setFel('')

    if (!sokterm) {
      setResultat([])
      setMeddelande('Skriv in en serie att söka efter.')
      return
    }

    setLaddar(true)
    setMeddelande('')

    try {
      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(sokterm)}`
      )

      if (!response.ok) {
        throw new Error(`TVmaze svarade med status ${response.status}.`)
      }

      const data = await response.json()
      setResultat(data)
      setMeddelande(data.length === 0 ? 'Inga resultat hittades.' : '')
    } catch (error) {
      setResultat([])
      setFel(`Det gick inte att hämta sökresultat: ${error.message}`)
    } finally {
      setLaddar(false)
    }
  }

  return (
    <section>
      <h1>Sök TV-serier</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="sokfalt">Sök efter en serie</label>
        <input
          id="sokfalt"
          type="search"
          value={soktext}
          onChange={(event) => setSoktext(event.target.value)}
        />
        <button type="submit" disabled={laddar}>
          {laddar ? 'Söker...' : 'Sök'}
        </button>
      </form>

      {meddelande && <p>{meddelande}</p>}
      {fel && <p role="alert">{fel}</p>}

      {resultat.length > 0 && (
        <ul>
          {resultat.map(({ show }) => (
            <li key={show.id}>{show.name}</li>
          ))}
        </ul>
      )}
    </section>
  )
}