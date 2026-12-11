import { MessageCircle } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { BUSINESS, whatsappLink } from '../data/business';

export default function About() {
  usePageTitle('About Deepshikha | DEEPSHIKHA Bridal & Festive Mehendi');
  const message = 'Hello Deepshikha! I would like to enquire about mehendi booking.\n\nPlease share availability and pricing.';
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">{BUSINESS.brand}</p>
          <h1>Meet Deepshikha</h1>
          <p className="lead">{BUSINESS.tagline}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split split--reverse">
          <div className="split__media">
            {/* Replace with the artist's portrait: put it at public/images/artist.jpg and use <img> here. */}
            <img src="/images/artist.jpg" alt="Deepshikha, mehendi artist" width="572" height="587" />
          </div>
          <div>
            <h2>{BUSINESS.artistName}, Mehendi Artist</h2>
            <p>
              Deepshikha is a mehendi artist based in {BUSINESS.location}. She creates designs for brides and festive
              celebrations, with each design planned around the occasion and the person.
            </p>
            <p>
              Her artistic focus includes bridal designs, traditional motifs, Arabic florals, Marwari and Rajasthani
              patterns, and festive designs for celebrations.
            </p>
            <p>
              Her work is shown in the portfolio. Send a message on WhatsApp to discuss your event and ask about
              availability.
            </p>
            <div className="hero__actions">
              <a className="btn btn--gold" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
