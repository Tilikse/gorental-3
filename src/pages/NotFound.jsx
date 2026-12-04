import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="empty-state">
      <h1>404</h1>
      <h2>Page not found</h2>
      <Link className="button button-primary" to="/">Go Home</Link>
    </section>
  );
}
