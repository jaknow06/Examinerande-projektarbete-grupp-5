import { useState } from "react"
import styles from "./NoteForm.module.css"

function NoteForm({ favorites = [], onSave }) {
    const [favoriteId, setFavoriteId] = useState("")
    const [note, setNote] = useState("")
    const [rating, setRating] = useState("")
    const [errors, setErrors] = useState({})

    function handleSubmit(e) {
        e.preventDefault()

        const error = {}
        if (favoriteId === "") error.favoriteId = 'Välj en serie'
        if (note.trim() === "") error.note = 'Skriv en anteckning'
        if (rating === "") error.rating = 'Välj ett betyg'

        setErrors(error)

        if (Object.keys(errors).length > 0) return
        onSave({ favoriteId, note, rating })

        setFavoriteId("")
        setNote("")
        setRating("")
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <h2 className={styles.title}>Skriv en anteckning</h2>

            <label className={styles.label} htmlFor='favorite'>Serie</label>
            <select
                className={styles.field}
                id="favorite"
                value={favoriteId}
                onChange={(e) => setFavoriteId(e.target.value)}
            >
                <option value="">Välj serie</option>
                {favorites.map((favorite) => (
                    <option key={favorite.id} value={favorite.id}>
                        {favorite.name}
                    </option>
                ))}
            </select>
            {errors.favoriteId && <p className={styles.error}>{errors.favoriteId}</p>}

            <label className={styles.label} htmlFor="note">Anteckning</label>
            <textarea
                className={styles.field}
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />
            {errors.note && <p className={styles.error}>{errors.note}</p>}

            <label className={styles.label} htmlFor="rating">Betyg</label>
            <select
                className={styles.field}
                id="rating"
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
            {errors.rating && <p className={styles.error}>{errors.rating}</p>}

            <button className={styles.button} type="submit">Spara</button>
        </form>
    )
}

export default NoteForm