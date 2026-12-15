import { Link } from "react-router-dom";
import "./Card.css";

export default function Card({ id, name, image, rating, status, genres = [] }) {
    let statusText = "Okänd status";
    if (status === "Running") statusText = "Sänds fortfarande";
    if (status === "Ended") statusText = "Avslutad";

    return (
        <article className="card">
            <Link to={`/item/${id}`} className="card-link">
                {image ? (
                    <img src={image} alt={name} className="card-image" />
                ) : (
                    <div className="card-image card-no-image">Ingen bild</div>
                )}

                <div className="card-content">
                    <h2>{name}</h2>
                    <p>Betyg: {rating ?? "Saknas"}</p>
                    <p>{statusText}</p>
                    <p>{genres.length > 0 ? genres.join(", ") : "Ingen genre"}</p>
                </div>
            </Link>
        </article>
    );
}