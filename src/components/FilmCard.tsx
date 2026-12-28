import type { Film } from "../types"

type FilmCardProps = {
    film: Film
    onView: (film: Film) => void
}

export function FilmCard({ film, onView }: FilmCardProps) {
    return (
        <li className="film-card">
            <span className="film-card-title">{film.title}</span>
            <button className="view-btn" onClick={() => onView(film)}>
                View Details
            </button>
        </li>
    )
}