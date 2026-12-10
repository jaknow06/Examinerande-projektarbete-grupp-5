import { useState } from "react";

function NoteForm({ favorites = [] }) {
    const [favoriteId, setFavoriteId] = useState('')
    const [note, setNote] = useState("")
    const [rating, setRating] = useState("")

    return (
        <form>
            <select value={favoriteId} onChange={(e) => setFavoriteId(e.target.value)}>
                <option value=''>Välj serie</option>
                {favorites.map((favorite) => (
                    <option key={favorite.id} value={favorite.id}>
                        {favorite.name}
                    </option>
                ))}
            </select>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} />
            <input
                type="number"
                min="1" 
                max="5"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
            />
        </form>
    )
}

export default NoteForm