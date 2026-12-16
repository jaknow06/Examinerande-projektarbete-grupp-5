import { Link } from "react-router-dom"

export default function NotFound() {

    return (
        <section>
            <h1>Error 404</h1>
            <h2>Page not found</h2>
            <Link to={"/"}>Tillbaka till startsidan</Link>
        </section>
    )
}