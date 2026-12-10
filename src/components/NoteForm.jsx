import { useState } from "react";

function NoteForm() {
    const [note, setNote] = useState("")
    const [rating, setRating] = useState("")

    return (
        <form>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} />
            <input
                type="number"
                min="1" max="5"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
            />
        </form>
    )
}

export default NoteForm