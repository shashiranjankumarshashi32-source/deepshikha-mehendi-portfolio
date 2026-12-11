import usePageTitle from '../hooks/usePageTitle';
import ServiceCard from '../components/ServiceCard';
import { SERVICES, HAND_STYLES } from '../data/services';
import { whatsappLink } from '../data/business';

export default function Services() {
  usePageTitle('Services | DEEPSHIKHA Bridal & Festive Mehendi');
  const enquiry = 'Hello Deepshikha! I would like to enquire about mehendi pricing.\n\nPlease share availability and pricing.';
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Services</p>
          <h1>Our Mehendi Services</h1>
          <p className="lead">Choose a style for your occasion, or ask us to suggest one.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid--3">
          {SERVICES.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>
      </section>

      <section className="section section--blush">
        <div className="container center">
          <h2>Hand &amp; Foot Designs</h2>
          <p className="lead">Available in {HAND_STYLES.join(', ')} and Feet Mehendi.</p>
        </div>
      </section>

      <section className="cta">
        <div className="container center">
          <h2>Pricing on Enquiry</h2>
          <p>Prices depend on the design, the time needed and the date. Send your details on WhatsApp for pricing.</p>
          <a className="btn btn--gold" href={whatsappLink(enquiry)} target="_blank" rel="noopener noreferrer">Enquire About Pricing</a>
        </div>
      </section>
    </>
  );
}
