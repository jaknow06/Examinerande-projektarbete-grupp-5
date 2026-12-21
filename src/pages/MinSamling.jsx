import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import NoteForm from '../components/NoteForm'
import { FavoritesContext } from '../context/FavoritesContext'
import styles from './MinSamling.module.css'

function MinSamling() {
  const { favorites, updateFavorite } = useContext(FavoritesContext)
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem('Notes')) || {})

  useEffect(() => {
    localStorage.setItem('Notes', JSON.stringify(notes))
  }, [notes])

  function handleSave({ favoriteId, note, rating }) {
    setNotes((prev) => ({ ...prev, [favoriteId]: { note, rating } }))
  }

  function deleteNote(id) {
    const copy = { ...notes }
    delete copy[id]
    setNotes(copy)
  }

  return (
    <section>
      <h1 className={styles.title}>Min samling</h1>
      {favorites.length === 0 && (
        <p className={styles.empty}>
          Du har inga favoriter än. <Link to='/'>Gå till översikten</Link>
        </p>
      )}

      <div className='card-grid'>
        {favorites.map((favorite) => (
          <div key={favorite.id} className={styles.item}>
            <Card
              id={favorite.id}
              name={favorite.name}
              image={favorite.image}
              rating={favorite.rating}
              status={favorite.status}
              genres={favorite.genres}
            />
            {notes[favorite.id] && (
              <>
                <p>
                  Mitt betyg: {notes[favorite.id].rating}/5 - {notes[favorite.id].note}
                </p>
                <button className={styles.button} onClick={() => deleteNote(favorite.id)}>
                  Ta bort anteckning
                </button>
              </>
            )}
            <button className={styles.button} onClick={() => updateFavorite(favorite)}>
              Ta bort favorit
            </button>
          </div>
        ))}
      </div>

      <div className={styles.formSection}>
        <NoteForm favorites={favorites} onSave={handleSave} />
      </div>
    </section>
  )
}

export default MinSamling