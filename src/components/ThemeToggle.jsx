import { useTheme } from "../context/ThemeContext";
import lightModeIcon from "../assets/light-mode.png";
import darkModeIcon from "../assets/dark-mode.png";
import "./ThemeToggle.css";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Byt till ljust läge" : "Byt till mörkt läge"}
        >
            <img src={theme === "dark" ? lightModeIcon : darkModeIcon} alt="" />
        </button>
    );
}