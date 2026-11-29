import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <p>This page could not be found.</p>
      <Link to="/">Back to catalogue</Link>
    </main>
  );
}

export default NotFound;