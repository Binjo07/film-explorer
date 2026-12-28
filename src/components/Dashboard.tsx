import { useEffect, useState } from "react";
import { type FilterStatus, type Film } from "../types";
import FilmList from "./FilmList";
import { Modal } from "./FilmModal";
import { FilterBar } from "./FilterBar";


export function Dashboard(){
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [films, setFilms] = useState<Film[]>([])
    const [selectedFilm, setSelectedFilm] = useState<Film|null>(null)
    const [search, setSearch] = useState('')
    const [filterStatus, setFilterStatus] = useState<FilterStatus>('All')

    const load = async () => {
    setLoading(true)
    setError('')
    try{
        const response = await fetch ('https://ghibliapi.vercel.app/films')
        if (!response.ok){
            throw new Error('Failed to fetch')
        }
        const data : Film[] = await response.json()
        setFilms(data)
        }
    catch (error){
        if (error instanceof Error){
            setError(error.message)
        }
    } finally {
        setLoading(false)
    }}

    useEffect(()=>{
        load()
    },[])

    const filteredFilms = films.filter((film)=>film.title.toLowerCase().includes(search.toLowerCase())).
                            filter((film)=>filterStatus === 'All' ? true : filterStatus === 1980 ?
                        Number(film.release_date) >= 1980 && Number(film.release_date) < 1990 : filterStatus === 1990 ? Number(film.release_date) >= 1990 && Number(film.release_date) < 2000 : filterStatus === 2000 ? Number(film.release_date) >= 2000 && Number(film.release_date) < 2010 : Number(film.release_date) >= 2010)
    return(
        <div >
            {loading ? <p>Loading...</p> : error !== '' ? 
            <div>
                <p>Error: {error}</p>
                <button onClick={load}>Retry</button>
            </div>
             : 
            <div>
                <FilterBar search={search} onSearchChange={setSearch} filterStatus={filterStatus} onFilterChange={setFilterStatus} />
                <FilmList films={filteredFilms} onView={(film)=>setSelectedFilm(film)} />
                <Modal film={selectedFilm} onClose={()=>setSelectedFilm(null)} /> 
            </div>
            }
        </div>
    )
}