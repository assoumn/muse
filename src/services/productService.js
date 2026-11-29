const BASE_URL = 'https://fakestoreapi.com';

// Retrieve all products
export async function getProducts(signal) {
  const response = await fetch(`${BASE_URL}/products`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to retrieve products.');
  }

  return await response.json();
}

// Retrieve a product by its ID
export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error('Failed to retrieve product.');
  }

  return await response.json();
}

// Delete a product
export async function deleteProduct(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete product.');
  }
}