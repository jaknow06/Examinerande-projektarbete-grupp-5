import { Outlet } from "react-router-dom";
import Navbar from "./NavBar";
import { FavoritesProvider } from "../context/FavoritesContext";
import "./Layout.css";

export default function Layout() {
    return (
        <FavoritesProvider>
            <div className="layout">
                <header>
                    <Navbar />
                </header>
                <main>
                    <Outlet />
                </main>
                <footer className="footer">Footer</footer>
            </div>
        </FavoritesProvider>
    );
}