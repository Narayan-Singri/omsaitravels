import { useState } from 'react';
import { CallbackIcon, WhatsAppIcon } from './ContactIcons';
import { SITE_CONFIG } from '../config';

export default function EnquiryForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('');
  const [dates, setDates] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');
    const cleanInterest = interest.trim();
    const cleanDates = dates.trim();

    const nextErrors = {};
    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!cleanInterest) {
      nextErrors.interest = 'Please select a service or tour package.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const reason = `${cleanInterest}${cleanDates ? ` (Dates: ${cleanDates})` : ''} — Name: ${cleanName}, Phone: ${cleanPhone}`;
    setSubmitted({
      name: cleanName,
      phone: cleanPhone,
      waUrl: SITE_CONFIG.buildWhatsAppUrl(reason)
    });
    setName('');
    setPhone('');
    setInterest('');
    setDates('');
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid form-grid-2">
        <div className="field">
          <label htmlFor="enq-name">Your Name *</label>
          <input
            type="text"
            id="enq-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
            placeholder="e.g. Rajesh Patil"
          />
          <span className="field-error" aria-live="polite">{errors.name || ''}</span>
        </div>

        <div className="field">
          <label htmlFor="enq-phone">Mobile Number *</label>
          <input
            type="tel"
            id="enq-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            autoComplete="tel"
            placeholder="10-digit mobile number"
          />
          <span className="field-error" aria-live="polite">{errors.phone || ''}</span>
        </div>
      </div>

      <div className="form-grid form-grid-2" style={{ marginTop: 'var(--space-3)' }}>
        <div className="field">
          <label htmlFor="enq-interest">Service / Tour Interest *</label>
          <select
            id="enq-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            required
          >
            <option value="">Select an option</option>
            <option value="Wedding Bus Booking">Bus Rental — Wedding / Function</option>
            <option value="School & College Picnic Bus Booking">Bus Rental — School / College Picnic</option>
            <option value="Ujjain & Omkareshwar Yatra (Mid/Late December 2026)">Ujjain &amp; Omkareshwar (Dec 2026)</option>
            <option value="Nepal Trip (February 2027)">Nepal Yatra (Feb 2027)</option>
            <option value="Bus / Car / Train / Flight Enquiry">Bus / Car / Train / Flight Enquiry</option>
            <option value="Customised Packaged Tours">Customised Tour Package</option>
          </select>
          <span className="field-error" aria-live="polite">{errors.interest || ''}</span>
        </div>

        <div className="field">
          <label htmlFor="enq-dates">Approximate Travel Dates</label>
          <input
            type="text"
            id="enq-dates"
            value={dates}
            onChange={(e) => setDates(e.target.value)}
            placeholder="e.g. 20–24 Dec 2026"
          />
        </div>
      </div>

      <div style={{ marginTop: 'var(--space-4)' }}>
        <button
          type="submit"
          className="callback-icon-btn"
          aria-label="Request a Callback"
          title="Request a Callback"
        >
          <CallbackIcon size={28} />
        </button>
      </div>

      {submitted && (
        <div className="form-status" role="status" aria-live="polite">
          <p style={{ marginBottom: '0.5rem' }}>
            Thank you, {submitted.name}. We have noted your enquiry and will call you back shortly on {submitted.phone}.
          </p>
          <a
            href={submitted.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <WhatsAppIcon size={18} />
            <span>Send This Enquiry on WhatsApp Now</span>
          </a>
        </div>
      )}
    </form>
  );
}

