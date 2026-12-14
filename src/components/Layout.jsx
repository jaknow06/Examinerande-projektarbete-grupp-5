import { Outlet } from "react-router-dom";
import Navbar from "./NavBar";
import { useEffect, useState } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import "./Layout.css";

export default function Layout() {
    const [favorites, setFavorites] = useState(loadFavorites)
   
    function loadFavorites() {
        return JSON.parse(localStorage.getItem("Favorites")) || []; 
    }
  
    useEffect(() => {
        localStorage.setItem("Favorites", JSON.stringify(favorites))

    }, [favorites])

    function updateFavorite(id) {
        setFavorites((oldFave)=> {
            if (oldFave.includes(id)) {
                return oldFave.filter((oldFave) => oldFave !== id)
            } else {
                return [...oldFave, id]
            }
        })
    }
    
    return (
        <FavoritesContext.Provider value={{ favorites, updateFavorite }}>
            <div className="layout">
                <header>
                    <Navbar />
                </header>
                <main>
                    <Outlet />
                </main>
                <footer className="footer">Footer</footer>
            </div>
        </FavoritesContext.Provider>
    );
}