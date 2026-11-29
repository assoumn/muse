import { Search, X } from 'lucide-react';

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <Search size={20} />

      <input
        type="search"
        aria-label="Search products"
        placeholder="Find something you love..."
        value={value}
        onChange={event => onChange(event.target.value)}
      />

      {value && (
        <button
          type="button"
          className="clear-search"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;