import { useNavigate } from "react-router-dom";

export default function BackButton() {
    const navigate = useNavigate();

    return (
        <button title="Gå tillbaka till föregående sida" onClick={() => navigate(-1)}>
            Tillbaka
        </button>
    )
}