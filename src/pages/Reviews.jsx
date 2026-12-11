import { MessageCircle } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { whatsappLink } from '../data/business';

// No testimonials or star ratings are shown until real reviews are supplied.
export default function Reviews() {
  usePageTitle('Reviews | DEEPSHIKHA Bridal & Festive Mehendi');
  const feedback = 'Hello Deepshikha! I would like to share feedback about my mehendi experience.';
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Reviews</p>
          <h1>Client Experiences</h1>
        </div>
      </section>

      <section className="section">
        <div className="container center reviews-empty">
          <p className="reviews-empty__quote">“Your experience matters to us.”</p>
          <h2>Share your feedback and help us grow.</h2>
          <p className="lead">If you have worked with Deepshikha, we would love to hear how it went.</p>
          <a className="btn btn--gold" href={whatsappLink(feedback)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> Send Feedback on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
