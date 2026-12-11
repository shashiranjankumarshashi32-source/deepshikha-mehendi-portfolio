import { MessageCircle } from 'lucide-react';
import { BUSINESS, whatsappLink, DEFAULT_ENQUIRY } from '../data/business';

// Floating WhatsApp button, visible on every page.
export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink(DEFAULT_ENQUIRY)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BUSINESS.artistName} on WhatsApp`}
    >
      <MessageCircle size={26} aria-hidden="true" />
      <span className="sr-only">WhatsApp</span>
    </a>
  );
}
