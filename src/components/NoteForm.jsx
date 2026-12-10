import { useState } from "react";

function NoteForm({ favorites = [], onSave }) {
    const [favoriteId, setFavoriteId] = useState("")
    const [note, setNote] = useState("")
    const [rating, setRating] = useState("")

    function handleSubmit(e) {
        e.preventDefault()
        onSave({ favoriteId, note, rating })
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor='favorite'>Serie</label>
            <select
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

            <label htmlFor='note'>Anteckning</label>
            <textarea
                id='note'
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />

            <label htmlFor='rating'>Betyg (1-5)</label>
            <input
                id='rating'
                type='number'
                min='1'
                max='5'
                value={rating}
                onChange={(e) => setRating(e.target.value)}
            />

            <button type='submit'>Spara</button>
        </form>
    )
}

export default NoteForm