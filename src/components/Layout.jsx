import { Outlet } from "react-router-dom";
import Navbar from "./NavBar";
import { FavoritesContext, FavoritesProvider } from "../context/FavoritesContext";
import "./Layout.css";
import FavoriteCounter from "./FavoriteCounter";
import ThemeToggle from "./ThemeToggle";
import { ThemeProvider } from "../context/ThemeContext";


export default function Layout() {
    return (
        <ThemeProvider>
            <FavoritesProvider>
                <div className="layout">
                    <header className="header">
                        <Navbar />
                        <div className="header-actions">
                            <FavoriteCounter />
                            <ThemeToggle />
                        </div>
                    </header>
                    <main>
                        <Outlet />
                    </main>
                    <footer className="footer">Footer</footer>
                </div>
            </FavoritesProvider>
        </ThemeProvider>
    );
}