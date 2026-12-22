import useTheme from "./UseTheme.jsx";
import lightModeIcon from "../assets/light-mode.png";
import darkModeIcon from "../assets/dark-mode.png";
import "./ThemeToggle.css";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
        >
            <img src={theme === "dark" ? lightModeIcon : darkModeIcon} alt="" />
        </button>
    );
}