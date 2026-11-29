import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Catalogue from './pages/Catalogue';
import ProductDetails from './pages/ProductDetails';
import NotFound from './pages/NotFound';

import { getProducts } from './services/productService';

import Navbar from './components/Navbar';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError(null);

      try {
        const data = await getProducts(controller.signal);
        setProducts(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [retryCount]);

  function retry() {
    setRetryCount(previous => previous + 1);
  }

  return (
    <>
    <Navbar />
    <Routes>
      <Route
        path="/"
        element={
          <Catalogue
            products={products}
            loading={loading}
            error={error}
            onRetry={retry}
          />
        }
      />

      <Route
  path="/products/:id"
  element={
    <ProductDetails
      products={products}
      loading={loading}
      error={error}
      onRetry={retry}
    />
  }
/>

      <Route path="*" element={<NotFound />} />
    </Routes>
     </>
  );
}

export default App;