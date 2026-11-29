import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  PackageOpen,
  SearchX,
} from 'lucide-react';

import ProductGrid from '../components/ProductGrid';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';

const categoryOrder = {
  jewelery: 0,
  "women's clothing": 1,
  "men's clothing": 2,
  electronics: 3,
};

function Catalogue({ products, loading, error, onRetry }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';

  // Update URL parameters
  function updateParam(key, value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params, {
      replace: key === 'search',
    });
  }

  // Filter and order products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesCategory =
        !category || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort(
      (a, b) =>
        (categoryOrder[a.category] ?? 99) -
        (categoryOrder[b.category] ?? 99)
    );

  function clearFilters() {
    setSearchParams({});
  }

  return (
    <main className="catalogue-page">

      <header className="catalogue-heading">
        <span className="eyebrow">
          THE MUSE COLLECTION
        </span>

        <h1>Find your muse.</h1>

        <p>
          Timeless pieces for your everyday elegance.
        </p>
      </header>

      <section id="collection">

        <div className="catalogue-toolbar">
          <h2>Curated for you</h2>

          {!loading && !error && (
            <span>
              {filteredProducts.length} products
            </span>
          )}
        </div>

        <div className="collection-controls">

          <CategoryFilter
            selectedCategory={category}
            onChange={value =>
              updateParam('category', value)
            }
          />

          <SearchBar
            value={search}
            onChange={value =>
              updateParam('search', value)
            }
          />

        </div>

        {loading ? (
          <div className="state-container" role="status">
            <div className="spinner"></div>

            <p>
              Discovering your next favourites...
            </p>
          </div>

        ) : error ? (
          <div className="state-container" role="alert">
            <AlertCircle size={40} />

            <h2>Something went wrong</h2>

            <p>{error}</p>

            <button
              className="primary-button"
              onClick={onRetry}
            >
              Try again
            </button>
          </div>

        ) : products.length === 0 ? (
          <div className="state-container">
            <PackageOpen size={40} />

            <h2>No products available</h2>

            <p>Our collection is currently empty.</p>
          </div>

        ) : filteredProducts.length === 0 ? (
          <div className="state-container">
            <SearchX size={44} />

            <h2>No matches found</h2>

            <p>
              Try another search or explore a
              different collection.
            </p>

            <button
              className="primary-button"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </div>

        ) : (
          <ProductGrid products={filteredProducts} />
        )}

      </section>
    </main>
  );
}

export default Catalogue;