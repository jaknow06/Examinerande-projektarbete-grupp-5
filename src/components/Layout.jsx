import { Outlet } from "react-router-dom";
import Navbar from "./NavBar";
import "./Layout.css";

export default function Layout() {
    return (
        <div className="layout">
            <header>
                <Navbar />
            </header>
            <main>
                <Outlet />
            </main>
            <footer className="footer">Footer</footer>
        </div>
    );
}