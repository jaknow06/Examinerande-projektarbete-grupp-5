import { useState } from "react";
import styles from './NoteForm.module.css'

function NoteForm({ favorites = [], onSave }) {
    const [favoriteId, setFavoriteId] = useState("")
    const [note, setNote] = useState("")
    const [rating, setRating] = useState("")

    function handleSubmit(e) {
        e.preventDefault()
        onSave({ favoriteId, note, rating })
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <h2 className={styles.title}>Skriv en anteckning</h2>

            <label className={styles.label} htmlFor='favorite'>Serie</label>
            <select
                className={styles.field}
                id='favorite'
                value={favoriteId}
                onChange={(e) => setFavoriteId(e.target.value)}
            >
                <option value=''>Välj serie</option>
                {favorites.map((favorite) => (
                    <option key={favorite.id} value={favorite.id}>
                        {favorite.name}
                    </option>
                ))}
            </select>
    
            <label className={styles.label} htmlFor='note'>Anteckning</label>
            <textarea
                className={styles.field}
                id='note'
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />

            <label className={styles.label} htmlFor='rating'>Betyg</label>
            <select
                className={styles.field}
                id='rating'
                value={rating}
                onChange={(e) => setRating(e.target.value)}
            >
                <option value="">Välj betyg</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>

            <button className={styles.button} type='submit'>Spara</button>
        </form>
    )
}

export default NoteForm