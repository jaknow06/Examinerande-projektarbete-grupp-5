import { FavoritesContext } from "../context/FavoritesContext"
import { useContext } from "react";
import styles from "./FavoriteCounter.module.css"
import { Link } from "react-router-dom";

export default function FavoriteCounter() {

const { favorites } = useContext(FavoritesContext)    

    return(
        <section className={styles.container}>
            {favorites.length ? 
            (<Link to="/min-samling" >
                <p title="Klicka här för att gå till dina favoriter" className={styles.text}>Du har sparat <span className={styles.data}>{favorites.length}</span>st favoriter</p>
            </Link>) 
            : 
            (<p title="Gå in på en show för att kunna spara den som favorit" className={styles.text}> Du har inte sparat några favoriter än</p>)}
        </section>
    )
}