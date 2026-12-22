
import { useContext, useState } from 'react'
import Card from '../components/Card'
import { FavoritesContext } from '../context/FavoritesContext'
import './Sok.css'

export default function Sok() {
  const { favorites, updateFavorite } = useContext(FavoritesContext)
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
    <section className="sok">
      <h1>Sök TV-serier</h1>

      <form className="sok-form" onSubmit={handleSubmit}>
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

      {meddelande && <p >{meddelande}</p>}
      {fel && <p role="alert">{fel}</p>}

      {resultat.length > 0 && (
        <div className="card-grid">
          {resultat.map(({ show }) => {
            const isFavorite = favorites.some(
              (favorite) => Number(favorite.id) === Number(show.id)
            )

            return (
              <div key={show.id}>
                <Card
                  id={show.id}
                  name={show.name}
                  image={show.image?.medium}
                  rating={show.rating?.average}
                  status={show.status}
                  genres={show.genres}
                />
                <button
                  type="button"
                  onClick={() =>
                    updateFavorite({
                      ...show,
                      image: show.image?.medium ?? null,
                      rating: show.rating?.average ?? null,
                    })
                  }
                >
                  {isFavorite ? 'Ta bort favorit' : 'Lägg till favorit'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}