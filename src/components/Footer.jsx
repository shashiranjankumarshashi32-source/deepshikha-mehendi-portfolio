import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS, whatsappLink, DEFAULT_ENQUIRY } from '../data/business';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo className="footer__logo" />
          <p className="footer__tagline">{BUSINESS.tagline}</p>
        </div>

        <div>
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__list">
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Deepshikha</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer__heading">Contact</h3>
          <ul className="footer__list footer__list--icons">
            <li><MapPin size={16} aria-hidden="true" /> {BUSINESS.location}</li>
            <li><Phone size={16} aria-hidden="true" /> <a href={`tel:+${BUSINESS.whatsappNumber}`}>+91 {BUSINESS.phoneDisplay}</a></li>
            <li><MessageCircle size={16} aria-hidden="true" /> <a href={whatsappLink(DEFAULT_ENQUIRY)} target="_blank" rel="noopener noreferrer">WhatsApp booking</a></li>
            <li><Instagram size={16} aria-hidden="true" /> <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">{BUSINESS.instagramHandle}</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          © {new Date().getFullYear()} {BUSINESS.businessName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
