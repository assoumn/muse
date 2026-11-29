import { Link, useParams, useLocation } from 'react-router-dom';

import {
    ArrowLeft,
    Star,
    Tag,
    Hash,
    PackageOpen,
    AlertCircle,
    Trash2,
} from 'lucide-react';

const categoryLabels = {
    jewelery: 'Jewellery',
    "women's clothing": 'Women',
    "men's clothing": 'Men',
    electronics: 'Tech',
};

function ProductDetails({ products, loading, error, onRetry, onDelete }) {
    const { id } = useParams();
    const location = useLocation();

    const backUrl = location.state?.from || '/';

    const product = products.find(
        item => item.id === Number(id)
    );

    if (loading) {
        return (
            <main className="details-page">
                <div className="state-container" role="status">
                    <div className="spinner"></div>
                    <p>Discovering this piece...</p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="details-page">
                <div className="state-container" role="alert">
                    <AlertCircle size={44} />

                    <h2>Something went wrong</h2>

                    <p>{error}</p>

                    <button
                        className="primary-button"
                        onClick={onRetry}
                    >
                        Try again
                    </button>

                    <Link to={backUrl} className="back-link">
                        <ArrowLeft size={18} />
                        Back to collection
                    </Link>
                </div>
            </main>
        );
    }

    if (!product) {
        return (
            <main className="details-page">
                <div className="state-container">
                    <PackageOpen size={48} />

                    <h2>Product unavailable</h2>

                    <p>
                        This product may have been removed or
                        is no longer available in our collection.
                    </p>

                    <Link to={backUrl} className="primary-button">
                        Explore collection
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="details-page">

            <Link to={backUrl} className="back-link">
                <ArrowLeft size={18} />
                Back to collection
            </Link>

            <div className="details-layout">

                {/* Product Image */}

                <div className="details-image-card">

                    <span className="eyebrow">
                        THE MUSE COLLECTION
                    </span>

                    <img
                        src={product.image}
                        alt={product.title}
                        className="details-image"
                    />

                </div>

                {/* Product Information */}

                <div className="details-content">

                    <div>
                        <span className="category-badge">
                            {categoryLabels[product.category] ||
                                product.category}
                        </span>
                    </div>

                    <h1 className="details-title">
                        {product.title}
                    </h1>

                    <div className="details-rating">

                        <div className="rating-stars">

                            {[1, 2, 3, 4, 5].map(star => (
                                <Star
                                    key={star}
                                    size={19}
                                    fill={
                                        star <= Math.round(
                                            product.rating?.rate || 0
                                        )
                                            ? 'currentColor'
                                            : 'none'
                                    }
                                />
                            ))}

                        </div>

                        <span>
                            {product.rating?.rate ?? 'N/A'} / 5
                        </span>

                        <span className="rating-count">
                            ({product.rating?.count ?? 0} reviews)
                        </span>

                    </div>

                    <div className="details-price">
                        ${product.price.toFixed(2)}
                    </div>

                    <div className="details-divider"></div>

                    <section className="details-description">

                        <h2>About this piece</h2>

                        <p>{product.description}</p>

                    </section>

                    <div className="details-meta">
                        <button
                            className="details-delete-button"
                            onClick={() => onDelete(product)}
                        >
                            <Trash2 size={19} />
                            Remove from catalogue
                        </button>

                        <div className="meta-card">

                            <div className="meta-icon">
                                <Tag size={20} />
                            </div>

                            <div>
                                <span>Collection</span>

                                <strong>
                                    {categoryLabels[product.category] ||
                                        product.category}
                                </strong>
                            </div>

                        </div>

                        <div className="meta-card">

                            <div className="meta-icon">
                                <Hash size={20} />
                            </div>

                            <div>
                                <span>Product reference</span>
                                <strong>MS-{product.id}</strong>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </main>
    );
}

export default ProductDetails;  