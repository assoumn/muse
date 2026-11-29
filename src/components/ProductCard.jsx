import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Star } from 'lucide-react';

const categoryLabels = {
    jewelery: 'Jewellery',
    "women's clothing": 'Women',
    "men's clothing": 'Men',
    electronics: 'Tech',
};

function ProductCard({ product }) {
    const location = useLocation();
    const from = location.pathname + location.search;

    return (
        <article className="product-card">

            <div className="product-card-top">
                <span className="category-badge">
                    {categoryLabels[product.category] || product.category}
                </span>
            </div>

            <Link
                to={`/products/${product.id}`}
                state={{ from }}
                className="product-image"
            >
                <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                />
            </Link>

            <div className="product-info">

                <h3 className="product-title">
                    {product.title}
                </h3>

                <div className="product-rating">
                    <Star size={14} fill="currentColor" />
                    <span>{product.rating?.rate ?? 'N/A'}</span>
                    <span className="rating-count">
                        ({product.rating?.count ?? 0})
                    </span>
                </div>

                <div className="product-bottom">

                    <span className="product-price">
                        ${product.price.toFixed(2)}
                    </span>

                    <Link
                        to={`/products/${product.id}`}
                        state={{ from }}
                        className="details-button"
                        aria-label={`View ${product.title}`}
                    >
                    </Link>

                </div>
            </div>

        </article>
    );
}

export default ProductCard;