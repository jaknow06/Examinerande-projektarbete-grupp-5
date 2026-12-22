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
                    <footer className="footer">
                        <p>
                            Data från{" "}
                            <a href="https://www.tvmaze.com" target="_blank" rel="noreferrer">TVMaze</a>
                        </p>
                        <p>
                            © {new Date().getFullYear()} Grupp 5 · Skapad av Elliot, Mikael, Jakub, Adrian
                        </p>
                        <p>
                            <a
                                href="https://github.com/jaknow06/Examinerande-projektarbete-grupp-5"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Projektet på GitHub
                            </a>
                        </p>
                    </footer>
                </div>
            </FavoritesProvider>
        </ThemeProvider>
    );
}