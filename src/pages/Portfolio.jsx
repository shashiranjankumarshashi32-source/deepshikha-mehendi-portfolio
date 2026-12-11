import { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import PortfolioCard from '../components/PortfolioCard';
import { CATEGORIES, PORTFOLIO } from '../data/portfolio';
import { whatsappLink } from '../data/business';

export default function Portfolio() {
  usePageTitle('Portfolio | DEEPSHIKHA Bridal & Festive Mehendi');
  const [active, setActive] = useState('All');
  const [openIndex, setOpenIndex] = useState(null);

  const items = useMemo(
    () => (active === 'All' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === active)),
    [active]
  );
  const current = openIndex !== null ? items[openIndex] : null;

  // Keyboard controls for the lightbox.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setOpenIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, items.length]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Portfolio</p>
          <h1>Mehendi Designs</h1>
          <p className="lead">Browse designs by category. Select any design to view it larger.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`filter ${active === c ? 'is-active' : ''}`}
                aria-pressed={active === c}
                onClick={() => { setActive(c); setOpenIndex(null); }}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="portfolio-note">
            Every design shown is by Deepshikha.
          </p>

          <div className="portfolio-grid">
            {items.map((item, i) => (
              <PortfolioCard key={item.id} item={item} onOpen={() => setOpenIndex(i)} />
            ))}
          </div>
          {items.length === 0 && <p className="center">No designs in this category yet.</p>}
        </div>
      </section>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setOpenIndex(null)}>
          <button className="lightbox__close" aria-label="Close" onClick={() => setOpenIndex(null)}><X size={28} /></button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous design"
            onClick={(e) => { e.stopPropagation(); setOpenIndex((i) => (i - 1 + items.length) % items.length); }}
          ><ChevronLeft size={34} /></button>
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            {current.src ? (
              <img src={current.src} alt={`${current.title} – ${current.category}`} />
            ) : (
              <div className="lightbox__placeholder">Photo coming soon</div>
            )}
            <figcaption>
              <strong>{current.title}</strong> · {current.category}
              {current.sample && <em> (Sample inspiration)</em>}
              <div className="lightbox__cta">
                <a className="btn btn--gold" href={whatsappLink(`Hello Deepshikha! I like the "${current.title}" design (${current.category}). Please share availability and pricing.`)} target="_blank" rel="noopener noreferrer">
                  Enquire on WhatsApp
                </a>
              </div>
            </figcaption>
          </figure>
          <button
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next design"
            onClick={(e) => { e.stopPropagation(); setOpenIndex((i) => (i + 1) % items.length); }}
          ><ChevronRight size={34} /></button>
        </div>
      )}
    </>
  );
}
