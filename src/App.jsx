import { useState } from 'react';
import {
  FaBars,
  FaBus,
  FaCar,
  FaCheck,
  FaExternalLinkAlt,
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaPlane,
  FaSuitcaseRolling,
  FaTicketAlt,
  FaTimes,
  FaTrain
} from 'react-icons/fa';
import { MailIcon, PhoneIcon, WhatsAppIcon } from './components/ContactIcons';
import CountUp from './components/CountUp';
import EnquiryForm from './components/EnquiryForm';
import HeroCarousel from './components/HeroCarousel';
import PolaroidSpotlightModal from './components/PolaroidSpotlightModal';
import PromoModal from './components/PromoModal';
import ScrollWorldModal from './components/ScrollWorldModal';
import { SITE_CONFIG } from './config';
import { useScrollReveal } from './hooks/useScrollReveal';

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

const FEATURED_PACKAGES = [
  {
    title: 'Ujjain & Omkareshwar Yatra',
    region: 'Madhya Pradesh',
    dates: 'Mid / Late December 2026',
    badgeText: 'Upcoming · Limited Seats',
    badgeClass: 'badge-red',
    image: 'assets/images/hero-ujjain.jpg',
    desc: 'Mahakaleshwar & Omkareshwar Jyotirlinga darshan by luxury AC coach from Maharashtra with guided temple visits.',
    waReason: 'Ujjain & Omkareshwar Yatra (Mid/Late December 2026)'
  },
  {
    title: 'Nepal Yatra Special',
    region: 'Nepal',
    dates: 'February 2027',
    badgeText: 'Upcoming · Limited Seats',
    badgeClass: 'badge-purple',
    image: 'assets/images/hero-nepal.jpg',
    desc: 'Pashupatinath Temple, Pokhara valley, and Lumbini spiritual & scenic group tour with experienced tour managers.',
    waReason: 'Nepal Trip (February 2027)'
  }
];

const CORE_PACKAGES = [
  {
    title: 'Ashtavinayak Yatra',
    region: 'Maharashtra',
    image: 'assets/images/pkg-ashtavinayak.jpg',
    desc: 'Complete 8-Ganpati pilgrimage across Maharashtra with comfortable AC coach travel.',
    waReason: 'Ashtavinayak Yatra'
  },
  {
    title: 'Kashmir',
    region: 'North India',
    image: 'assets/images/pkg-kashmir.jpg',
    desc: 'Srinagar, Gulmarg, Pahalgam & Sonamarg curated family and group itineraries.',
    waReason: 'Kashmir Tour Package'
  },
  {
    title: 'Rameshwaram',
    region: 'South India',
    image: 'assets/images/pkg-rameshwaram.jpg',
    desc: 'Sacred South India temple circuit with Ramanathaswamy Temple darshan.',
    waReason: 'Rameshwaram Tour Package'
  },
  {
    title: 'Tirupati',
    region: 'Andhra Pradesh',
    image: 'assets/images/pkg-tirupati.jpg',
    desc: 'Tirumala Balaji darshan packages with coordinated travel and stay.',
    waReason: 'Tirupati Tour Package'
  },
  {
    title: 'Kamakhya Temple (Assam)',
    region: 'Northeast India',
    image: 'assets/images/pkg-kamakhya.jpg',
    desc: 'Guwahati & Northeast spiritual tour with experienced tour assistance.',
    waReason: 'Kamakhya Temple (Assam) Tour Package'
  },
  {
    title: 'Odisha',
    region: 'East India',
    image: 'assets/images/pkg-odisha.jpg',
    desc: 'Jagannath Puri, Konark Sun Temple & Bhubaneswar heritage circuit.',
    waReason: 'Odisha Tour Package'
  },
  {
    title: 'Gujarat — Somnath & Dwarka',
    region: 'West India',
    image: 'assets/images/pkg-gujarat.jpg',
    desc: 'Dwarkadhish, Somnath Jyotirlinga, and Saurashtra coastal pilgrimage.',
    waReason: 'Gujarat Somnath & Dwarka Tour Package'
  },
  {
    title: 'Varanasi',
    region: 'Uttar Pradesh',
    image: 'assets/images/pkg-varanasi.jpg',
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
  const [selectedTour, setSelectedTour] = useState(null);

  useScrollReveal();

  const { phonePrimary, phoneSecondary, email } = SITE_CONFIG.contact;

  return (
    <>
      {/* Single Liquid-Glass Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-logo" aria-label="Shree Om Sai Tours and Travels Home">
            <img
              src="assets/images/logo.png"
              alt="Shree Om Sai Tours & Travels"
              className="brand-logo-img"
              width="210"
              height="52"
            />
          </a>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            <button
              type="button"
              className="header-bus-btn"
              onClick={() => setBusModalOpen(true)}
              aria-label="View Travel Partner / Bus"
              title="View Travel Partner / Bus"
            >
              <FaBus aria-hidden="true" />
            </button>
            <ul className="nav-links">
              <li><a href="#services">Services</a></li>
              <li><a href="#packages">Tour Packages</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#locate-us">Locate Us</a></li>
            </ul>
            <div className="icon-btn-group">
              <a href={`tel:${phonePrimary}`} className="icon-btn" aria-label="Call Us" title="Call Us">
                <PhoneIcon size={22} />
              </a>
              <a href={`mailto:${email}`} className="icon-btn" aria-label="Email Us" title="Email Us">
                <MailIcon size={22} />
              </a>
              <a
                href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="WhatsApp Enquiry"
                title="WhatsApp Us"
              >
                <WhatsAppIcon size={22} />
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
              <li><a href="#locate-us" onClick={() => setMobileNavOpen(false)}>Locate Us</a></li>
            </ul>
            <div className="icon-btn-group">
              <button
                type="button"
                className="header-bus-btn"
                onClick={() => {
                  setMobileNavOpen(false);
                  setBusModalOpen(true);
                }}
                aria-label="View Travel Partner / Bus"
                title="View Travel Partner / Bus"
              >
                <FaBus aria-hidden="true" />
              </button>
              <a href={`tel:${phonePrimary}`} className="icon-btn" aria-label="Call Us" title="Call Us">
                <PhoneIcon size={22} />
              </a>
              <a href={`mailto:${email}`} className="icon-btn" aria-label="Email Us" title="Email Us">
                <MailIcon size={22} />
              </a>
              <a
                href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="WhatsApp Enquiry"
                title="WhatsApp Us"
              >
                <WhatsAppIcon size={22} />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Rotating Hero Banner Carousel */}
        <HeroCarousel onOpenBusTour={() => setBusModalOpen(true)} />

        {/* Trust / Stats Strip with Count-Up */}
        <section className="trust-strip" aria-label="Company Highlights">
          <div className="container trust-grid">
            <div className="trust-item" data-reveal>
              <div className="trust-value">
                <CountUp end={30} suffix="+ Years" />
              </div>
              <div className="trust-label">Trusted Maharashtra &amp; Pan-India operator</div>
            </div>
            <div className="trust-item" data-reveal style={{ transitionDelay: '80ms' }}>
              <div className="trust-value">
                <CountUp end={1000000} suffix="+" duration={2000} />
              </div>
              <div className="trust-label">Happy customers carried safely</div>
            </div>
            <div className="trust-item" data-reveal style={{ transitionDelay: '160ms' }}>
              <div className="trust-value">Modern Fleet</div>
              <div className="trust-label">Captain seats, LED cabin, TVs, Wi-Fi &amp; USB</div>
            </div>
            <div className="trust-item" data-reveal style={{ transitionDelay: '240ms' }}>
              <div className="trust-value">Pan-India</div>
              <div className="trust-label">Custom yatras, weddings &amp; group tours</div>
            </div>
          </div>
        </section>

        {/* Luxury Coach Amenities Strip */}
        <section className="amenities-band" aria-label="Luxury Coach Features">
          <div className="container amenities-inner" data-reveal>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.25rem' }}>Signature Fleet Comfort</span>
              <h2 className="amenities-heading">Built for Long-Distance Comfort &amp; Safety</h2>
            </div>
            <ul className="hero-feature-list">
              {AMENITIES.map((item) => (
                <li key={item}>
                  <FaCheck aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section section-alt">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="eyebrow">Our Services</span>
              <h2 className="section-title">Bus Rentals, Ticketing &amp; Complete Travel Planning</h2>
              <p className="section-desc">
                Every booking is handled personally by our experienced desk — tap an icon below to call or WhatsApp directly.
              </p>
            </div>

            <div className="cards-grid">
              {SERVICES.map((svc, idx) => {
                const Icon = svc.icon;
                return (
                  <article
                    className="card card-service"
                    key={svc.title}
                    data-reveal
                    style={{ transitionDelay: `${(idx % 4) * 60}ms` }}
                  >
                    <div>
                      <div className="card-icon" aria-hidden="true">
                        <Icon />
                      </div>
                      <h3 className="card-title">{svc.title}</h3>
                      <p className="card-text">{svc.desc}</p>
                    </div>
                    <div className="card-actions">
                      <a
                        href={`tel:${svc.phone}`}
                        className="action-pill action-pill-phone"
                        aria-label={`Call about ${svc.title}`}
                        title="Call Us"
                      >
                        <span className="action-pill-icon"><PhoneIcon size={20} /></span>
                        <span className="action-pill-label">Phone</span>
                      </a>
                      <a
                        href={SITE_CONFIG.buildWhatsAppUrl(svc.waReason)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-pill action-pill-wa"
                        aria-label={`WhatsApp about ${svc.title}`}
                        title="WhatsApp Enquiry"
                      >
                        <span className="action-pill-icon"><WhatsAppIcon size={20} /></span>
                        <span className="action-pill-label">WhatsApp</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tour Packages Section (Pinned Polaroid Gallery) */}
        <section id="packages" className="section">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="eyebrow">Build Your Own Travel Board · Collect Your Travel Cards</span>
              <h2 className="section-title">Upcoming Group Tours &amp; Popular Yatras</h2>
              <p className="section-desc">
                Pin your favourite destinations to your travel plan — click any Polaroid photo to inspect the yatra details, or tap Phone / WhatsApp directly to enquire.
              </p>
            </div>

            <div className="polaroid-grid" style={{ marginBottom: 'var(--space-8)' }}>
              {FEATURED_PACKAGES.map((pkg, idx) => (
                <article
                  className="polaroid-card"
                  key={pkg.title}
                  data-reveal
                  style={{ transitionDelay: `${[40, 180][idx % 2]}ms` }}
                >
                  <span className="polaroid-pin" aria-hidden="true" />
                  <div className="polaroid-top">
                    <div className="polaroid-title-group">
                      <h3 className="polaroid-title">{pkg.title}</h3>
                      <span className="polaroid-sublabel">{pkg.dates}</span>
                    </div>
                    <span className={`badge ${pkg.badgeClass}`}>Upcoming</span>
                  </div>
                  <button
                    type="button"
                    className="polaroid-media"
                    onClick={() => setSelectedTour(pkg)}
                    aria-label={`View ${pkg.title} details`}
                  >
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      width="800"
                      height="600"
                      loading="lazy"
                    />
                  </button>
                  <div className="polaroid-bottom">
                    <div className="card-actions" style={{ marginTop: 0 }}>
                      <a
                        href={`tel:${phonePrimary}`}
                        className="action-pill action-pill-phone"
                        aria-label={`Call about ${pkg.title}`}
                        title="Call Now"
                      >
                        <span className="action-pill-icon"><PhoneIcon size={18} /></span>
                        <span className="action-pill-label">Phone</span>
                      </a>
                      <a
                        href={SITE_CONFIG.buildWhatsAppUrl(pkg.waReason)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-pill action-pill-wa"
                        aria-label={`WhatsApp about ${pkg.title}`}
                        title="WhatsApp Enquiry"
                      >
                        <span className="action-pill-icon"><WhatsAppIcon size={18} /></span>
                        <span className="action-pill-label">WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="polaroid-grid">
              {CORE_PACKAGES.map((pkg, idx) => (
                <article
                  className="polaroid-card"
                  key={pkg.title}
                  data-reveal
                  style={{ transitionDelay: `${[0, 160, 70, 230, 120, 260, 50, 190][idx % 8]}ms` }}
                >
                  <span className="polaroid-pin" aria-hidden="true" />
                  <div className="polaroid-top">
                    <div className="polaroid-title-group">
                      <h3 className="polaroid-title">{pkg.title}</h3>
                      <span className="polaroid-sublabel">{pkg.region}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="polaroid-media"
                    onClick={() => setSelectedTour(pkg)}
                    aria-label={`View ${pkg.title} details`}
                  >
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      width="800"
                      height="600"
                      loading="lazy"
                    />
                  </button>
                  <div className="polaroid-bottom">
                    <div className="card-actions" style={{ marginTop: 0 }}>
                      <a
                        href={`tel:${phonePrimary}`}
                        className="action-pill action-pill-phone"
                        aria-label={`Call about ${pkg.title}`}
                        title="Call Us"
                      >
                        <span className="action-pill-icon"><PhoneIcon size={18} /></span>
                        <span className="action-pill-label">Phone</span>
                      </a>
                      <a
                        href={SITE_CONFIG.buildWhatsAppUrl(pkg.waReason)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-pill action-pill-wa"
                        aria-label={`WhatsApp about ${pkg.title}`}
                        title="WhatsApp Enquiry"
                      >
                        <span className="action-pill-icon"><WhatsAppIcon size={18} /></span>
                        <span className="action-pill-label">WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Enquiry Section */}
        <section id="contact" className="section section-alt">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="eyebrow">Contact &amp; Enquiry</span>
              <h2 className="section-title">Connect With Our Travel Desk</h2>
              <p className="section-desc">
                Tap an icon below to call, email, or WhatsApp us directly — or share your trip details for a callback.
              </p>
            </div>

            <div className="contact-grid" data-reveal>
              <div className="contact-card">
                <h3 className="card-title">Direct Contact Channels</h3>
                <p className="card-text" style={{ marginBottom: 'var(--space-3)' }}>
                  Instant phone, email, and WhatsApp support for bookings &amp; custom quotes.
                </p>
                <div className="icon-btn-group">
                  <a href={`tel:${phonePrimary}`} className="contact-icon-plain" aria-label="Call Primary Desk (1)" title="Call Primary Desk (1)">
                    <PhoneIcon size={28} />
                    <sub className="phone-sub">1</sub>
                  </a>
                  <a href={`tel:${phoneSecondary}`} className="contact-icon-plain" aria-label="Call Alternate Desk (2)" title="Call Alternate Desk (2)">
                    <PhoneIcon size={28} />
                    <sub className="phone-sub">2</sub>
                  </a>
                  <a href={`mailto:${email}`} className="contact-icon-plain" aria-label="Email Travel Desk" title="Send Email">
                    <MailIcon size={28} />
                  </a>
                  <a
                    href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-icon-plain"
                    aria-label="Chat on WhatsApp"
                    title="Chat on WhatsApp"
                  >
                    <WhatsAppIcon size={28} />
                  </a>
                </div>
              </div>

              <EnquiryForm />
            </div>
          </div>
        </section>

        {/* Locate Us Section (Address & Google Maps Preview) */}
        <section id="locate-us" className="section">
          <div className="container">
            <div className="section-header" data-reveal>
              <span className="eyebrow">Locate Us</span>
              <h2 className="section-title">Visit Our Mumbai Office</h2>
              <p className="section-desc">
                Drop by our Jogeshwari (E) travel desk for custom tour planning, wedding coach bookings, and group enquiries.
              </p>
            </div>

            <div className="locate-grid" data-reveal>
              <div className="card locate-info-card">
                <div>
                  <div className="card-icon" aria-hidden="true">
                    <FaMapMarkerAlt />
                  </div>
                  <h3 className="card-title">Shree Om Sai Tours &amp; Travels</h3>
                  <address className="locate-address">
                    Shop No. 206, Sanjay Gandhi Nagar,<br />
                    Opp. Dhobi Ghat, Caves Road,<br />
                    Jogeshwari (E), Mumbai - 400060
                  </address>
                </div>

                <div className="locate-actions">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80+%E0%A4%93%E0%A4%AE+%E0%A4%B8%E0%A4%BE%E0%A4%88+%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%85%E0%A4%B5%E0%A5%8D%E0%A4%B9%E0%A4%B2%E0%A5%8D%E0%A4%B8,+Jogeshwari+East,+Mumbai+400060"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <FaExternalLinkAlt aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>
                  <a
                    href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=19.1365921,72.8562738&heading=151.96&pitch=8.14&fov=75"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <FaMapMarkerAlt aria-hidden="true" />
                    <span>Street View</span>
                  </a>
                  <a
                    href={`tel:${phonePrimary}`}
                    className="action-pill action-pill-phone"
                    aria-label="Call Office"
                    title="Call Office"
                  >
                    <span className="action-pill-icon"><PhoneIcon size={20} /></span>
                    <span className="action-pill-label">Phone</span>
                  </a>
                  <a
                    href={SITE_CONFIG.buildWhatsAppUrl('visiting your Jogeshwari office / travel enquiry')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-pill action-pill-wa"
                    aria-label="WhatsApp Office"
                    title="WhatsApp Office"
                  >
                    <span className="action-pill-icon"><WhatsAppIcon size={20} /></span>
                    <span className="action-pill-label">WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="card locate-map-card">
                <iframe
                  title="Shree Om Sai Tours and Travels — Jogeshwari East, Mumbai Map"
                  src="https://maps.google.com/maps?q=%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80+%E0%A4%93%E0%A4%AE+%E0%A4%B8%E0%A4%BE%E0%A4%88+%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%85%E0%A4%B5%E0%A5%8D%E0%A4%B9%E0%A4%B2%E0%A5%8D%E0%A4%B8,+Jogeshwari+East,+Mumbai+400060&ll=19.1365921,72.8562738&z=18&output=embed"
                  className="locate-map-frame"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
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
                30+ years of trusted bus rentals, ticketing, and Pan-India tour packages. 1,000,000+ happy customers.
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
                <li><a href="#locate-us">Locate Us</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--color-surface)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>
                Connect With Us
              </h4>
              <div className="icon-btn-group">
                <a href={`tel:${phonePrimary}`} className="footer-icon-btn footer-icon-phone" aria-label="Call Us" title="Call Us">
                  <PhoneIcon size={20} />
                </a>
                <a href={`mailto:${email}`} className="footer-icon-btn footer-icon-mail" aria-label="Email Us" title="Email Us">
                  <MailIcon size={20} />
                </a>
                <a
                  href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-icon-btn footer-icon-wa"
                  aria-label="WhatsApp Us"
                  title="WhatsApp Us"
                >
                  <WhatsAppIcon size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 Shree Om Sai Tours &amp; Travels. All rights reserved.</span>
            <span>
              For Digital Solutions call <a href="tel:+919967097251">+91 9967097251</a>
            </span>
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

      {/* Floating Message-Bubble Bus Icon Button (Icon Only) */}
      <button
        type="button"
        className="bus-bubble-btn bus-tour-fab"
        onClick={() => setBusModalOpen(true)}
        aria-haspopup="dialog"
        aria-label="View Travel Partner / Bus"
        title="View Travel Partner / Bus"
      >
        <FaBus aria-hidden="true" />
      </button>

      {/* Site-Wide Floating WhatsApp Message-Bubble Icon Button */}
      <a
        href={SITE_CONFIG.buildWhatsAppUrl('bus rental and tour packages')}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>

      <PolaroidSpotlightModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      <ScrollWorldModal isOpen={busModalOpen} onClose={() => setBusModalOpen(false)} />
      <PromoModal />
    </>
  );
}
