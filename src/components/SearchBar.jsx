import { Link } from "react-router-dom";

export default function SearchBar({ search, setSearch, results }) {
  return (
    <div className="search-wrapper">
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Buscar jogo..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {search && results.length > 0 && (
        <ul className="search-results">
          {results.map(product => (
            <li key={product.id}>
              <Link
                to={`/produto/${product.id}`}
                onClick={() => setSearch("")}
              >
                {product.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
