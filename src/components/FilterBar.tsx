import type { FilterStatus } from "../types"

type FilterProps = {
    search: string
    filterStatus: FilterStatus
    onSearchChange: (value: string) => void
    onFilterChange: (status: FilterStatus) => void
}

const OPTIONS: { value: FilterStatus; label: string }[] = [
    { value: "All",  label: "All" },
    { value: 1980,   label: "1980s" },
    { value: 1990,   label: "1990s" },
    { value: 2000,   label: "2000s" },
    { value: 2010,   label: "2010s" },
]

export function FilterBar({ search, filterStatus, onSearchChange, onFilterChange }: FilterProps) {
    return (
        <div className="filter-bar">
            <input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by title"
            />
            {OPTIONS.map((opt) => (
                <button
                    key={opt.value}
                    className={`filter-btn${filterStatus === opt.value ? " active" : ""}`}
                    onClick={() => onFilterChange(opt.value)}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    )
}