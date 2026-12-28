import type { Film } from "../types"
import { FilmCard } from "./FilmCard"

type FilmListProps = {
    films : Film[]
    onView: (film: Film) => void
}
export default function ({films, onView}: FilmListProps){
    return(
        <ul className="film-list">
            {films.map((film)=>(
                <FilmCard key={film.id} film={film} onView={onView}/>
            ))}
        </ul>
    )

}