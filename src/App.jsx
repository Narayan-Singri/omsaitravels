import { useState } from 'react';
import {
  FaBars,
  FaBus,
  FaCar,
  FaCheck,
  FaEnvelope,
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaPlane,
  FaSuitcaseRolling,
  FaTicketAlt,
  FaTimes,
  FaTrain,
  FaWhatsapp
} from 'react-icons/fa';
import { SITE_CONFIG } from './config';
import EnquiryForm from './components/EnquiryForm';
import PromoModal from './components/PromoModal';
import ScrollWorldModal from './components/ScrollWorldModal';

const SERVICES = [
  {
    icon: FaBus,
    title: 'Bus Rental — Weddings & Functions',
    desc: 'Punctual, decorated luxury coaches for baraat, guest shuttles, and family celebrations.',
    waReason: 'Wedding Bus Booking',
    phone: SITE_CONFIG.contact.phonePrimary
  },
  {
    icon: FaBus,
    title: 'Bus Rental — School & College Picnics',
    desc: 'Safe, GPS-tracked, CCTV-equipped buses with experienced drivers for educational & picnic trips.',
    waReason: 'School & College Picnic Bus Booking',
    phone: SITE_CONFIG.contact.phonePrimary
  },
  {
    icon: FaTicketAlt,
    title: 'Bus Ticket Booking',
    desc: 'Route information and confirmed seat reservations via direct Call or WhatsApp assistance.',
    waReason: 'Bus Ticket Booking',
    phone: SITE_CONFIG.contact.phonePrimary
  },
  {
    icon: FaCar,
    title: 'Car Rental',
    desc: 'Clean, well-maintained sedans and SUVs for airport transfers, outstation trips, and corporate travel.',
    waReason: 'Car Rental',
    phone: SITE_CONFIG.contact.phonePrimary
  },
  {
    icon: FaMapMarkedAlt,
    title: 'Itinerary Planning',
    desc: 'Day-by-day route, stay, and darshan schedules tailored to your family or group size.',
    waReason: 'Itinerary Planning',
    phone: SITE_CONFIG.contact.phonePrimary
  },
  {
    icon: FaSuitcaseRolling,
    title: 'Customised Packaged Tours',
    desc: 'All-inclusive group and family tour packages across India with transport and accommodation.',
    waReason: 'Customised Packaged Tours',
    phone: SITE_CONFIG.contact.phonePrimary
  },
  {
    icon: FaTrain,
    title: 'Train Ticket Booking',
    desc: 'Enquiry-only railway ticket assistance for group and family travel plans.',
    waReason: 'Train Ticket Booking',
    phone: SITE_CONFIG.contact.phoneSecondary
  },
  {
    icon: FaPlane,
    title: 'Flight Ticket Booking',
    desc: 'Enquiry-only domestic and international airfare assistance for your tour itinerary.',
    waReason: 'Flight Ticket Booking',
    phone: SITE_CONFIG.contact.phoneSecondary
  }
];

const CORE_PACKAGES = [
  {
    title: 'Ashtavinayak Yatra',
    desc: 'Complete 8-Ganpati pilgrimage across Maharashtra with comfortable AC coach travel.',
    waReason: 'Ashtavinayak Yatra'
  },
  {
    title: 'Kashmir',
    desc: 'Srinagar, Gulmarg, Pahalgam & Sonamarg curated family and group itineraries.',
    waReason: 'Kashmir Tour Package'
  },
  {
    title: 'Rameshwaram',
    desc: 'Sacred South India temple circuit with Ramanathaswamy Temple darshan.',
    waReason: 'Rameshwaram Tour Package'
  },
  {
    title: 'Tirupati',
    desc: 'Tirumala Balaji darshan packages with coordinated travel and stay.',
    waReason: 'Tirupati Tour Package'
  },
  {
    title: 'Kamakhya Temple (Assam)',
    desc: 'Guwahati & Northeast spiritual tour with experienced tour assistance.',
    waReason: 'Kamakhya Temple (Assam) Tour Package'
  },
  {
    title: 'Odisha',
    desc: 'Jagannath Puri, Konark Sun Temple & Bhubaneswar heritage circuit.',
    waReason: 'Odisha Tour Package'
  },
  {
    title: 'Gujarat — Somnath & Dwarka',
    desc: 'Dwarkadhish, Somnath Jyotirlinga, and Saurashtra coastal pilgrimage.',
    waReason: 'Gujarat Somnath & Dwarka Tour Package'
  },
  {
    title: 'Varanasi',
    desc: 'Kashi Vishwanath, Ganga Aarti, and Prayagraj / Ayodhya spiritual circuit.',
    waReason: 'Varanasi Tour Package'
  }
];

const AMENITIES = [
  'Push-Back Captain Seats',
  'Ambient LED Cabin',
  'Individual Reading Lights',
  'Seat-Back & Overhead TVs',
  'Onboard Wi-Fi',
  'CCTV Security Cameras',
  'Per-Seat USB Charging',
  'Curtained Panoramic Glass'
];

export default function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [busModalOpen, setBusModalOpen] = useState(false);

  const { phonePrimary, phoneSecondary, email } = SITE_CONFIG.contact;

  return (
    <>
      {/* Top Utility Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <span>25+ Years of Trusted Service · Maharashtra &amp; Pan-India</span>
          <div className="icon-btn-group" aria-label="Quick Contact">
            <a href={`tel:${phonePrimary}`} className="icon-btn icon-btn-dark" aria-label="Call Us" title="Call Us">
              <FaPhoneAlt aria-hidden="true" />
            </a>
            <a href={`mailto:${email}`} className="icon-btn icon-btn-dark" aria-label="Email Us" title="Email Us">
              <FaEnvelope aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn icon-btn-dark"
              aria-label="WhatsApp Enquiry"
              title="WhatsApp Us"
            >
              <FaWhatsapp aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-logo" aria-label="Shree Om Sai Tours and Travels Home">
            <span className="brand-name">
              Shree <span className="brand-om-sai">OM SAI</span> Tours &amp; Travels
            </span>
            <span className="brand-tag">LUXURY BUS RENTALS &amp; PAN-INDIA TOURS</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            <ul className="nav-links">
              <li><a href="#services">Services</a></li>
              <li><a href="#packages">Tour Packages</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
            <div className="icon-btn-group">
              <a href={`tel:${phonePrimary}`} className="icon-btn icon-btn-call" aria-label="Call Us" title="Call Us">
                <FaPhoneAlt aria-hidden="true" />
              </a>
              <a href={`mailto:${email}`} className="icon-btn" aria-label="Email Us" title="Email Us">
                <FaEnvelope aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn icon-btn-wa"
                aria-label="WhatsApp Enquiry"
                title="WhatsApp Us"
              >
                <FaWhatsapp aria-hidden="true" />
              </a>
            </div>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={mobileNavOpen}
            aria-controls="nav-mobile"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileNavOpen((prev) => !prev)}
          >
            {mobileNavOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>

        {mobileNavOpen && (
          <nav id="nav-mobile" className="nav-mobile" aria-label="Mobile Navigation">
            <ul>
              <li><a href="#services" onClick={() => setMobileNavOpen(false)}>Services</a></li>
              <li><a href="#packages" onClick={() => setMobileNavOpen(false)}>Tour Packages</a></li>
              <li><a href="#contact" onClick={() => setMobileNavOpen(false)}>Contact &amp; Enquiry</a></li>
            </ul>
            <div className="icon-btn-group">
              <a href={`tel:${phonePrimary}`} className="icon-btn icon-btn-call" aria-label="Call Us" title="Call Us">
                <FaPhoneAlt aria-hidden="true" />
              </a>
              <a href={`mailto:${email}`} className="icon-btn" aria-label="Email Us" title="Email Us">
                <FaEnvelope aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn icon-btn-wa"
                aria-label="WhatsApp Enquiry"
                title="WhatsApp Us"
              >
                <FaWhatsapp aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="badge badge-yellow">25+ Years in Business · 1,000,000+ Happy Customers</span>
              <h1 className="hero-title">Modern Luxury Bus Fleet for Every Journey Across India</h1>
              <p className="hero-subtitle">
                From grand weddings and school/college picnics to Pan-India pilgrimage &amp; leisure tours — travel in comfort with our signature push-back captain-seat coaches.
              </p>
              <div className="hero-actions">
                <a href={`tel:${phonePrimary}`} className="btn btn-yellow">
                  <FaPhoneAlt aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <FaWhatsapp aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a href={`mailto:${email}`} className="btn btn-outline">
                  <FaEnvelope aria-hidden="true" />
                  <span>Email Desk</span>
                </a>
              </div>
            </div>

            <div className="hero-highlights">
              <span className="eyebrow" style={{ marginBottom: 0 }}>Our Luxury Coach Amenities</span>
              <h2 className="hero-highlights-title">Built for Long-Distance Comfort &amp; Safety</h2>
              <ul className="hero-feature-list">
                {AMENITIES.map((item) => (
                  <li key={item}>
                    <FaCheck aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', marginBottom: 0 }}>
                Tap <strong>View Travel Partner / Bus</strong> at the bottom-left anytime for an interactive full-screen bus tour.
              </p>
            </div>
          </div>
        </section>

        {/* Trust / Stats Strip */}
        <section className="trust-strip" aria-label="Company Highlights">
          <div className="container trust-grid">
            <div className="trust-item">
              <div className="trust-value">25+ Years</div>
              <div className="trust-label">Trusted Maharashtra &amp; Pan-India operator</div>
            </div>
            <div className="trust-item">
              <div className="trust-value">1,000,000+</div>
              <div className="trust-label">Happy customers carried safely</div>
            </div>
            <div className="trust-item">
              <div className="trust-value">Modern Fleet</div>
              <div className="trust-label">Captain seats, LED cabin, TVs, Wi-Fi &amp; USB</div>
            </div>
            <div className="trust-item">
              <div className="trust-value">Pan-India</div>
              <div className="trust-label">Custom yatras, weddings &amp; group tours</div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Our Services</span>
              <h2 className="section-title">Bus Rentals, Ticketing &amp; Complete Travel Planning</h2>
              <p className="section-desc">
                Every booking is handled personally by our experienced desk — call or WhatsApp for instant availability and transparent quotes.
              </p>
            </div>

            <div className="cards-grid">
              {SERVICES.map((svc) => {
                const Icon = svc.icon;
                return (
                  <article className="card" key={svc.title}>
                    <div>
                      <div className="card-icon" aria-hidden="true">
                        <Icon />
                      </div>
                      <h3 className="card-title">{svc.title}</h3>
                      <p className="card-text">{svc.desc}</p>
                    </div>
                    <div className="card-actions">
                      <a href={`tel:${svc.phone}`} className="btn btn-outline btn-sm">
                        <FaPhoneAlt aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      <a
                        href={SITE_CONFIG.buildWhatsAppUrl(svc.waReason)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <FaWhatsapp aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tour Packages Section */}
        <section id="packages" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Tour Packages</span>
              <h2 className="section-title">Upcoming Group Tours &amp; Popular Yatras</h2>
              <p className="section-desc">
                Reserve your seats early on our upcoming scheduled departures, or enquire for custom group dates.
              </p>
            </div>

            <div className="cards-grid" style={{ marginBottom: 'var(--space-6)' }}>
              <article className="card card-featured">
                <div>
                  <span className="badge badge-red" style={{ marginBottom: 'var(--space-2)' }}>
                    Upcoming · Limited Seats
                  </span>
                  <h3 className="card-title">Ujjain &amp; Omkareshwar Yatra</h3>
                  <p className="card-text">
                    <strong>Mid / Late December 2026</strong> · Mahakaleshwar &amp; Omkareshwar Jyotirlinga darshan by luxury AC coach.
                  </p>
                </div>
                <div className="card-actions">
                  <a href={`tel:${phonePrimary}`} className="btn btn-yellow btn-sm">
                    <FaPhoneAlt aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={SITE_CONFIG.buildWhatsAppUrl('Ujjain & Omkareshwar Yatra (Mid/Late December 2026)')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>

              <article className="card card-featured">
                <div>
                  <span className="badge badge-purple" style={{ marginBottom: 'var(--space-2)' }}>
                    Upcoming · Limited Seats
                  </span>
                  <h3 className="card-title">Nepal Yatra Special</h3>
                  <p className="card-text">
                    <strong>February 2027</strong> · Pashupatinath, Pokhara &amp; Lumbini spiritual and scenic group tour.
                  </p>
                </div>
                <div className="card-actions">
                  <a href={`tel:${phonePrimary}`} className="btn btn-yellow btn-sm">
                    <FaPhoneAlt aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={SITE_CONFIG.buildWhatsAppUrl('Nepal Trip (February 2027)')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            </div>

            <div className="cards-grid">
              {CORE_PACKAGES.map((pkg) => (
                <article className="card" key={pkg.title}>
                  <div>
                    <h3 className="card-title">{pkg.title}</h3>
                    <p className="card-text">{pkg.desc}</p>
                  </div>
                  <div className="card-actions">
                    <a
                      href={SITE_CONFIG.buildWhatsAppUrl(pkg.waReason)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <FaWhatsapp aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Enquiry Section */}
        <section id="contact" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Contact &amp; Enquiry</span>
              <h2 className="section-title">Connect With Our Travel Desk</h2>
              <p className="section-desc">
                Tap an icon below to call, email, or WhatsApp us directly — or share your trip details for a callback.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-card">
                <h3 className="card-title">Direct Contact Channels</h3>
                <p className="card-text" style={{ marginBottom: 'var(--space-3)' }}>
                  Instant phone, email, and WhatsApp support for bookings &amp; custom quotes.
                </p>
                <div className="icon-btn-group">
                  <a href={`tel:${phonePrimary}`} className="icon-btn icon-btn-call" aria-label="Call Primary Desk" title="Call Primary Desk">
                    <FaPhoneAlt aria-hidden="true" />
                  </a>
                  <a href={`tel:${phoneSecondary}`} className="icon-btn icon-btn-call" aria-label="Call Alternate Desk" title="Call Alternate Desk">
                    <FaPhoneAlt aria-hidden="true" />
                  </a>
                  <a href={`mailto:${email}`} className="icon-btn" aria-label="Email Travel Desk" title="Send Email">
                    <FaEnvelope aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn icon-btn-wa"
                    aria-label="Chat on WhatsApp"
                    title="Chat on WhatsApp"
                  >
                    <FaWhatsapp aria-hidden="true" />
                  </a>
                </div>
              </div>

              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3 style={{ color: 'var(--color-surface)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>
                Shree Om Sai Tours &amp; Travels
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 'var(--text-sm)' }}>
                25+ years of trusted bus rentals, ticketing, and Pan-India tour packages. 1,000,000+ happy customers.
              </p>
            </div>
            <div>
              <h4 style={{ color: 'var(--color-surface)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>
                Quick Links
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <li><a href="#services">Services</a></li>
                <li><a href="#packages">Tour Packages</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--color-surface)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>
                Connect With Us
              </h4>
              <div className="icon-btn-group">
                <a href={`tel:${phonePrimary}`} className="icon-btn icon-btn-dark" aria-label="Call Us" title="Call Us">
                  <FaPhoneAlt aria-hidden="true" />
                </a>
                <a href={`mailto:${email}`} className="icon-btn icon-btn-dark" aria-label="Email Us" title="Email Us">
                  <FaEnvelope aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn icon-btn-dark"
                  aria-label="WhatsApp Us"
                  title="WhatsApp Us"
                >
                  <FaWhatsapp aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 Shree Om Sai Tours &amp; Travels. All rights reserved.</span>
            <span>Maharashtra, India</span>
          </div>
        </div>
      </footer>

      {/* Persistent Upcoming Tours Ribbon */}
      <div className="promo-ribbon" role="region" aria-label="Upcoming Tours Announcement">
        <span>
          <strong>Upcoming Tours (Limited Seats):</strong> Ujjain &amp; Omkareshwar (Dec 2026) · Nepal Yatra (Feb 2027)
        </span>
        <a href="#packages">View Details &rarr;</a>
      </div>

      {/* Floating Message-Type Button: View Travel Partner / Bus */}
      <button
        type="button"
        className="bus-tour-fab"
        onClick={() => setBusModalOpen(true)}
        aria-haspopup="dialog"
      >
        <FaBus aria-hidden="true" />
        <span>View Travel Partner / Bus</span>
      </button>

      {/* Site-Wide Floating WhatsApp Button */}
      <a
        href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <ScrollWorldModal isOpen={busModalOpen} onClose={() => setBusModalOpen(false)} />
      <PromoModal />
    </>
  );
}
