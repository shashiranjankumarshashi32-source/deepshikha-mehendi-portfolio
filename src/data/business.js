// Central business information. Edit here only; every page reads from this file.
export const BUSINESS = {
  brand: 'DEEPSHIKHA',
  businessName: 'DEEPSHIKHA Bridal & Festive Mehendi',
  artistName: 'Deepshikha',
  tagline: 'Every Design Tells a Story',
  location: 'Bettiah, Bihar, India',
  phoneDisplay: '6207920532',
  whatsappNumber: '916207920532', // country code + number, no +
  whatsappLink: 'https://wa.me/916207920532',
  instagramHandle: '@mehandii_by_deep',
  instagramUrl: 'https://www.instagram.com/mehandii_by_deep/',
};

// Builds a WhatsApp click-to-chat link with a correctly encoded pre-filled message.
export function whatsappLink(message = '') {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const DEFAULT_ENQUIRY =
  'Hello Deepshikha! I would like to enquire about mehendi booking.\n\nPlease share availability and pricing.';
