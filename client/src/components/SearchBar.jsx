export default function SearchBar({
    value,
    onChange,
    placeholder= 'Search by horse, jockey or surface type...',
}) {
    return (
        <input type="search"
        className="search-bar"
        value={value}
        onChange={(e)=> onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search"
        />
    )
}
