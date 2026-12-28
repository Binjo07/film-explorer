import type { Film } from "../types"

type ModalProps = {
    film: Film | null
    onClose: () => void
}

export function Modal({ film, onClose }: ModalProps) {
    if (film === null) {
        return null
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ×
                </button>
                <img src={film.image} alt={film.title} />
                <p>Title: {film.title}</p>
                <p>Description: {film.description}</p>
                <p>Director: {film.director}</p>
                <p>Release Date: {film.release_date}</p>
                <p>Run time: {film.running_time} minutes</p>
                <p>RT Score: {film.rt_score}</p>
            </div>
        </div>
    )
}