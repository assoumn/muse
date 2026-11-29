import { Routes, Route } from 'react-router-dom';
import Catalogue from './pages/Catalogue';
import ProductDetails from './pages/ProductDetails';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Catalogue />} />

      <Route
        path="/products/:id"
        element={<ProductDetails />}
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;