import { AlertCircle, PackageOpen } from 'lucide-react';
import ProductGrid from '../components/ProductGrid';

function Catalogue({ products, loading, error, onRetry }) {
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

      {loading ? (
        <div className="state-container" role="status">
          <div className="spinner"></div>
          <p>Discovering your next favourites...</p>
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

      ) : (
        <>
          <div className="catalogue-toolbar">
            <h2>Curated for you</h2>

            <span>
              {products.length} products
            </span>
          </div>

          <ProductGrid products={products} />
        </>
      )}

    </main>
  );
}

export default Catalogue;