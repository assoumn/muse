import { useState, useEffect, useCallback } from 'react';

import {
  Routes,
  Route,
  useNavigate,
  useLocation,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import DeleteModal from './components/DeleteModal';
import Toast from './components/Toast';

import Catalogue from './pages/Catalogue';
import ProductDetails from './pages/ProductDetails';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';

import {
  getProducts,
  deleteProduct,
} from './services/productService';

function App() {
  // Catalogue state
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Deletion state
  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // Notification state
  const [toast, setToast] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve products
  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError(null);

      try {
        const data = await getProducts(
          controller.signal
        );

        if (!controller.signal.aborted) {
          setProducts(data);
        }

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

  // Retry failed catalogue request
  function retry() {
    setRetryCount(previous => previous + 1);
  }

  // Open confirmation modal
  function requestDelete(product) {
    setDeleteError(null);
    setSelectedProduct(product);
  }

  // Close confirmation modal
  function cancelDelete() {
    if (deleting) return;

    setSelectedProduct(null);
    setDeleteError(null);
  }

  // Delete product through the API
  async function confirmDelete() {
    if (!selectedProduct || deleting) return;

    const productId = selectedProduct.id;

    setDeleting(true);
    setDeleteError(null);

    try {
      // Wait for successful API response
      await deleteProduct(productId);

      // Update React state only after success
      setProducts(previousProducts =>
        previousProducts.filter(
          product => product.id !== productId
        )
      );

      setSelectedProduct(null);

      setToast('Your catalogue has been updated.');

      // Return to catalogue if deleting from details
      if (
        location.pathname === `/products/${productId}`
      ) {
        navigate(location.state?.from || '/', {
          replace: true,
        });
      }

    } catch (err) {
      setDeleteError(
        err.message || 'Unable to remove this product.'
      );

    } finally {
      setDeleting(false);
    }
  }

  const closeToast = useCallback(() => {
    setToast('');
  }, []);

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
            onDelete={requestDelete}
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
            onDelete={requestDelete}
          />
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>

    <Footer />

    <DeleteModal
      product={selectedProduct}
      deleting={deleting}
      error={deleteError}
      onCancel={cancelDelete}
      onConfirm={confirmDelete}
    />

    <Toast
      message={toast}
      onClose={closeToast}
    />
  </>
);
}

export default App;