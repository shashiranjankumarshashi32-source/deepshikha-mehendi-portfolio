import logo from '../assets/logo/deepshikha-logo-web.png';
import { BUSINESS } from '../data/business';

// Shows the supplied logo at its original proportions (no stretching).
export default function Logo({ className = '' }) {
  return (
    <img
      src={logo}
      alt={`${BUSINESS.brand} logo`}
      className={`logo ${className}`}
      width="1536"
      height="1024"
      decoding="async"
    />
  );
}
