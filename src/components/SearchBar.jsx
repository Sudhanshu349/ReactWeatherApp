export default function SearchBar({ value, onChange, onSearch }) {
    return (
      <div className="search">
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Search city"
        />
        <button onClick={onSearch}>🔍</button>
      </div>
    );
  }
  