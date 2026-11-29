import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

const categories = [
  { label: 'Women', value: "women's clothing" },
  { label: 'Jewellery', value: 'jewelery' },
  { label: 'Men', value: "men's clothing" },
  { label: 'Tech', value: 'electronics' },
];

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand-logo">
        muse.
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {categories.map(category => (
          <Link
            key={category.value}
            to={`/?category=${encodeURIComponent(category.value)}`}
          >
            {category.label}
          </Link>
        ))}
      </div>

      <a
        href="#collection"
        className="nav-search"
        aria-label="Browse collection"
      >
        <Search size={20} />
        <span>Explore collection</span>
      </a>
    </nav>
  );
}

export default Navbar;