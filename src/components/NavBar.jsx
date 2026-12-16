import { NavLink } from "react-router-dom";
import "./NavBar.css";

export default function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" end>Hem</NavLink>
            <NavLink to="/sok">Sök</NavLink>
            <NavLink to="/min-samling">Min samling</NavLink>
        </nav>
    );
}   