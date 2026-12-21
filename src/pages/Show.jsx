import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom"
import styles from "./Show.module.css";
import { FavoritesContext } from "../context/FavoritesContext"
import BackButton from "../components/BackButton";
import placeholderImg from "../assets/placeholder.jpg"
import { Link } from "react-router-dom";
import favoriteIcon from "../assets/favorite.png"
import notFavoriteIcon from "../assets/not-favorite.png"

export default function Show() {
    const { id } = useParams();
    const [showData, setShowData] = useState()
    const { favorites, updateFavorite } = useContext(FavoritesContext)    

    useEffect(() => {
        fetch(`https://api.tvmaze.com/shows/${id}`)
            .then(res => {
                if(!res.ok) throw new Error ("Failed to fetch show data");
                return res.json();
            }) 
            .then(data => setShowData(data))
            .catch(() => setShowData(null))
    }, [id]);
   
    if (id == null) {
        return (
            <>
                <p>no id given</p>
            </>
        )
    }

    if (showData == undefined) {
        return (
            <section className={styles.errorContainer}>
                <h1>Error</h1>
                <p>Ingen serie hittades med id-numret "{id}"</p>
                <Link to="/">Klicka här för att gå tillbaka till startsidan</Link>
            </section>
        )
    }else {
        const isFavorite = favorites.some((item) => Number(item.id) === Number(showData.id))

        return(
            <section className={styles.container}>
                    <section className={styles.buttonContainer}>
                        <BackButton className={styles.backButton}/>
                        <button
                            className={styles.favorite}
                            onClick={() =>
                                updateFavorite({
                                    id: showData.id,
                                    name: showData.name,
                                    image: showData.image?.medium ?? null,
                                    rating: showData.rating?.average ?? null,
                                    status: showData.status ?? null,
                                    genres: showData.genres ?? [],
                                })
                            }
                        >
                            <img title={isFavorite ? "Remove from favorites" : "Add to favorites"} className={styles.favoriteIcon} src={isFavorite ? favoriteIcon : notFavoriteIcon } alt={isFavorite ? "Remove favorite" : "Add favorite"} />
                            {/* {isFavorite ? "Remove favorite" : "Add Favorite"} */}
                        </button>
                    </section>
                
                <h1 className={styles.title}>{showData.name ?? "No name found"}</h1>
                <img className={styles.img} src={showData.image?.medium ?? placeholderImg} alt={`${showData.name ?? "unknown"}s image`} />
                <section className={styles.summary} dangerouslySetInnerHTML={{ __html: showData.summary ?? "No description available" }} />
                <section className={styles.info}>
                    <p className={styles.status}><b>Status:</b> {showData.status ?? "N/A"}</p>
                    <p className={styles.rating}><b>Rating:</b> {showData.rating?.average ?? "N/A"} / 10</p>    
                    <p className={styles.aired}><b>Aired:</b> {showData.premiered ?? "N/A"} - {showData.ended ?? "Still Airing"}</p>
                    <p className={styles.length}><b>Episode length:</b> {showData.runtime ?? "N/A"} minutes</p>
                    <p className={styles.language}><b>Language:</b> {showData.language ?? "N/A"}</p>
                    <p className={styles.network}><b>Aired on:</b> {showData.network?.name ?? showData.webChannel?.name ?? "Unknown"}</p>
                
                </section>
                <div className={styles.genreContainer}>
                    <h3 className={styles.genreHeader}>Genres</h3>
                    <ul className={styles.genreList}>
                        {(showData.genres ?? []).map((genre, i ) => (
                            <li className={styles.Showgenres} key={i}>{genre}</li>
                        ))}
                    </ul>
                </div>
                <p className={styles.official}><b>Link to official site:</b> {showData.officialSite ? (
                        <a href={showData.officialSite} target="_blank" rel="noreferrer">
                            {showData.officialSite}
                        </a>
                    ) : (
                        "No link was found"
                    )}
                </p>
            </section>
        )   
    }
        
}