import { useState } from 'react';
import { MapPin, Phone, Instagram, MessageCircle, Info } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import { BUSINESS, whatsappLink } from '../data/business';

const EVENT_TYPES = ['Bridal Mehendi', 'Engagement Mehendi', 'Festival Mehendi', 'Party Mehendi', 'Other'];

export default function Contact() {
  usePageTitle('Contact & Booking | DEEPSHIKHA Bridal & Festive Mehendi');
  const [form, setForm] = useState({ name: '', phone: '', eventType: '', eventDate: '', venue: '', message: '' });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // The form does not store data. It builds a WhatsApp message and opens WhatsApp with it.
  const submit = (e) => {
    e.preventDefault();
    const text =
      `Hello Deepshikha! I would like to enquire about mehendi booking.\n\n` +
      `Name: ${form.name}\n` +
      `Event Type: ${form.eventType}\n` +
      `Event Date: ${form.eventDate}\n` +
      `Location: ${form.venue}\n` +
      `Message: ${form.message}\n\n` +
      `Please share availability and pricing.`;
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Contact &amp; Booking</p>
          <h1>Book Your Mehendi</h1>
          <p className="lead">{BUSINESS.businessName}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <aside className="contact-info">
            <h2>{BUSINESS.artistName}</h2>
            <ul className="contact-list">
              <li><MapPin size={20} aria-hidden="true" /> <span>{BUSINESS.location}</span></li>
              <li><Phone size={20} aria-hidden="true" /> <a href={`tel:+${BUSINESS.whatsappNumber}`}>+91 {BUSINESS.phoneDisplay}</a></li>
              <li><Instagram size={20} aria-hidden="true" /> <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">{BUSINESS.instagramHandle}</a></li>
            </ul>
            <a className="btn btn--gold btn--block" href={whatsappLink('Hello Deepshikha! I would like to enquire about mehendi booking.')} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp Booking
            </a>
          </aside>

          <form className="booking-form" onSubmit={submit}>
            <h2>Enquiry Form</h2>
            <p className="form-note">
              <Info size={16} aria-hidden="true" /> This form opens WhatsApp with your details filled in. It does not save
              your information to a database.
            </p>

            <label>Customer Name
              <input name="name" value={form.name} onChange={update} required autoComplete="name" />
            </label>
            <label>Phone Number
              <input name="phone" type="tel" value={form.phone} onChange={update} required autoComplete="tel" inputMode="tel" />
            </label>
            <label>Event Type
              <select name="eventType" value={form.eventType} onChange={update} required>
                <option value="">Select an event</option>
                {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label>Event Date
              <input name="eventDate" type="date" value={form.eventDate} onChange={update} required />
            </label>
            <label>Venue / Location
              <input name="venue" value={form.venue} onChange={update} required />
            </label>
            <label>Message
              <textarea name="message" rows="4" value={form.message} onChange={update} />
            </label>

            <button type="submit" className="btn btn--gold btn--block">Send via WhatsApp</button>
          </form>
        </div>
      </section>
    </>
  );
}
