import { Link, useNavigate } from 'react-router-dom';
import { Instagram, MessageCircle, Sparkles, Heart, MapPin, Palette } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import ServiceCard from '../components/ServiceCard';
import PortfolioCard from '../components/PortfolioCard';
import Logo from '../components/Logo';
import { BUSINESS, whatsappLink, DEFAULT_ENQUIRY } from '../data/business';
import { SERVICES } from '../data/services';
import { PORTFOLIO } from '../data/portfolio';

// Optional hero photo. Put a bridal photo at public/images/hero.jpg and set this to '/images/hero.jpg'.
const HERO_IMAGE = null;

const WHY = [
  { icon: Sparkles, title: 'Designs for your story', text: 'Every design is planned around your event, your style and your family traditions.' },
  { icon: Palette, title: 'Traditional and modern', text: 'Bridal, Marwari, Arabic and minimal styles, so you can choose what suits you.' },
  { icon: Heart, title: 'Personal attention', text: 'Simple, direct booking on WhatsApp, with availability and pricing shared on enquiry.' },
];

export default function Home() {
  usePageTitle('DEEPSHIKHA | Bridal & Festive Mehendi Artist in Bettiah');
  const featured = PORTFOLIO.slice(0, 4);
  const navigate = useNavigate();

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <p className="eyebrow">Bridal &amp; Festive Mehendi · {BUSINESS.location}</p>
            <h1>Every Design Tells a Story</h1>
            <p className="hero__lead">Beautiful Mehendi Art for Your Most Special Moments.</p>
            <div className="hero__actions">
              <Link className="btn btn--gold" to="/portfolio">Explore Portfolio</Link>
              <a className="btn btn--outline-light" href={whatsappLink(DEFAULT_ENQUIRY)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp
              </a>
            </div>
          </div>
          <div className="hero__media">
            {HERO_IMAGE ? (
              <img src={HERO_IMAGE} alt="Bridal mehendi design by Deepshikha" fetchPriority="high" />
            ) : (
              <div className="hero__placeholder" role="img" aria-label="Logo emblem. Bridal photo to be added.">
                <Logo />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">Portfolio</p>
            <h2>Featured Designs</h2>
            <span className="divider" aria-hidden="true" />
          </header>
          <div className="grid grid--4">
            {featured.map((item) => (
              <PortfolioCard key={item.id} item={item} onOpen={() => navigate('/portfolio')} />
            ))}
          </div>
          <div className="center mt"><Link className="btn btn--outline" to="/portfolio">See the full portfolio</Link></div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section section--blush">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow">Services</p>
            <h2>What We Create</h2>
            <span className="divider" aria-hidden="true" />
          </header>
          <div className="grid grid--3">
            {SERVICES.slice(0, 3).map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
          <div className="center mt"><Link className="btn btn--outline" to="/services">All services</Link></div>
        </div>
      </section>

      {/* ARTIST INTRO */}
      <section className="section">
        <div className="container split">
          <div className="split__media">
            <img src="/images/artist.jpg" alt="Deepshikha, mehendi artist" width="572" height="587" />
          </div>
          <div>
            <p className="eyebrow">The Artist</p>
            <h2>Meet Deepshikha</h2>
            <p>
              Deepshikha creates mehendi for brides and festive celebrations in Bettiah, Bihar. Her work covers bridal,
              traditional, Arabic and Marwari designs, each made to suit the occasion.
            </p>
            <Link className="btn btn--gold" to="/about">Read more about Deepshikha</Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section section--burgundy">
        <div className="container">
          <header className="section__head">
            <p className="eyebrow eyebrow--light">Why Choose DEEPSHIKHA</p>
            <h2>Art, Care and Tradition</h2>
            <span className="divider" aria-hidden="true" />
          </header>
          <div className="grid grid--3">
            {WHY.map(({ icon: Icon, title, text }) => (
              <div className="why-card" key={title}>
                <Icon size={30} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM PREVIEW (links only; no live feed) */}
      <section className="section">
        <div className="container center">
          <p className="eyebrow">Instagram</p>
          <h2>Follow the Latest Designs</h2>
          <p className="lead">See more work and new designs on Instagram.</p>
          <a className="btn btn--gold" href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">
            <Instagram size={18} aria-hidden="true" /> Follow {BUSINESS.instagramHandle}
          </a>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="cta">
        <div className="container center">
          <h2>Book Your Mehendi</h2>
          <p>Share your event date and style, and get availability and pricing on WhatsApp.</p>
          <div className="hero__actions">
            <a className="btn btn--gold" href={whatsappLink(DEFAULT_ENQUIRY)} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp
            </a>
            <Link className="btn btn--outline-light" to="/contact"><MapPin size={18} aria-hidden="true" /> Contact details</Link>
          </div>
        </div>
      </section>
    </>
  );
}
