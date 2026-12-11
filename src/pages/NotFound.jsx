import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found | DEEPSHIKHA');
  return (
    <section className="section center">
      <div className="container">
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for does not exist.</p>
        <Link className="btn btn--gold" to="/">Back to home</Link>
      </div>
    </section>
  );
}
