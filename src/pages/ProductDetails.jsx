import { useParams, Link } from 'react-router-dom';

function ProductDetails() {
  const { id } = useParams();

  return (
    <main>
      <Link to="/">Back to catalogue</Link>
      <h1>Product Details</h1>
      <p>Product ID: {id}</p>
    </main>
  );
}

export default ProductDetails;