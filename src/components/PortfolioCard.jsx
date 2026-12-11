// One gallery tile. Shows the photo if one exists, otherwise a clearly labelled placeholder.
export default function PortfolioCard({ item, onOpen }) {
  const label = item.src ? item.title : `${item.category}: photo coming soon`;
  return (
    <button className="portfolio-card" onClick={() => onOpen(item)} aria-label={`View ${item.title}`}>
      {item.src ? (
        <img src={item.src} alt={`${item.title} – ${item.category} by Deepshikha`} loading="lazy" decoding="async" />
      ) : (
        <div className="portfolio-card__placeholder" role="img" aria-label={label}>
          <span className="portfolio-card__cat">{item.category}</span>
          <span className="portfolio-card__note">Photo coming soon</span>
        </div>
      )}
      <span className="portfolio-card__caption">
        <strong>{item.title}</strong>
        <span>{item.category}</span>
        {item.sample && <em className="portfolio-card__sample">Sample inspiration</em>}
      </span>
    </button>
  );
}
