import { Link } from 'react-router-dom';
import { whatsappLink } from '../data/business';

// Service card with a placeholder image area until a real photo is added.
export default function ServiceCard({ service }) {
  const message = `Hello Deepshikha! I would like to enquire about ${service.title}.\n\nPlease share availability and pricing.`;
  return (
    <article className="service-card">
      <div className="service-card__media" role="img" aria-label={`${service.title} photo placeholder`}>
        <span>{service.title}</span>
      </div>
      <div className="service-card__body">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <div className="service-card__actions">
          <Link className="btn btn--outline" to="/portfolio">View Portfolio</Link>
          <a className="btn btn--gold" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">Book Now</a>
        </div>
      </div>
    </article>
  );
}
