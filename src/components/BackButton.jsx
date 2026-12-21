import { useNavigate } from "react-router-dom";
import styles from "./BackButton.module.css"
export default function BackButton() {
    const navigate = useNavigate();

    return (
        <button className={styles.button} title="Gå tillbaka till föregående sida" onClick={() => navigate(-1)}>
            Tillbaka
        </button>
    )
}