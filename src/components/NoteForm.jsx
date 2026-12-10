import { useState } from "react";

function NoteForm() {
    const [note, setNote] = useState("")

    return (
        <form>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} />
        </form>
    )
}

export default NoteForm