import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">

          <Link to="/" className="brand-logo">
            muse.
          </Link>

          <p>
            Everyday elegance, effortlessly yours.
          </p>

        </div>

        <div className="footer-links">

          <Link to="/">
            All products
          </Link>

          <Link to="/?category=women%27s%20clothing">
            Women
          </Link>

          <Link to="/?category=jewelery">
            Jewellery
          </Link>

          <Link to="/?category=men%27s%20clothing">
            Men
          </Link>

          <Link to="/?category=electronics">
            Tech
          </Link>

        </div>

      </div>

      <div className="footer-bottom">

        <span>
          © {new Date().getFullYear()} MUSE.
        </span>

        <span>
          Designed for everyday elegance.
        </span>

        <span>
          Powered by Fake Store API
        </span>

      </div>

    </footer>
  );
}

export default Footer;