import { useEffect, useState } from 'react';
import { FaBus, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { MailIcon, PhoneIcon, WhatsAppIcon } from './ContactIcons';
import { SITE_CONFIG } from '../config';

const SLIDES = [
  {
    id: 'travel-motto',
    type: 'image',
    image: 'assets/images/hero-india-abstract.jpg',
    alt: 'Abstract Indian travel landmarks featuring Taj Mahal, Qutub Minar, beaches, mountains, luxury bus and car',
    badge: '25+ Years in Business · 1,000,000+ Happy Customers',
    badgeClass: 'badge-yellow',
    title: 'Your Trusted Travel Partner Across India',
    subtitle:
      'From grand weddings and school/college picnics to Pan-India pilgrimage & leisure tours — travel in comfort with our signature push-back captain-seat coaches.',
    waReason: 'bus rental and tour packages',
    showEmail: true
  },
  {
    id: 'nepal-trip',
    type: 'image',
    image: 'assets/images/hero-nepal.jpg',
    alt: 'Scenic Himalayan peaks, Pokhara lake and temple rooftops in Nepal at golden hour',
    badge: 'Upcoming · Limited Seats · February 2027',
    badgeClass: 'badge-purple',
    title: 'Nepal Yatra Special',
    subtitle:
      'Pashupatinath Temple, Pokhara valley, and Lumbini group tour with comfortable transport and experienced tour managers.',
    waReason: 'Nepal Trip (February 2027)',
    showEmail: false
  },
  {
    id: 'ujjain-trip',
    type: 'image',
    image: 'assets/images/hero-ujjain.jpg',
    alt: 'Sacred riverside temple spires and glowing ghats in Ujjain and Omkareshwar at twilight',
    badge: 'Upcoming · Limited Seats · Mid / Late Dec 2026',
    badgeClass: 'badge-red',
    title: 'Ujjain & Omkareshwar Yatra',
    subtitle:
      'Sacred Mahakaleshwar & Omkareshwar Jyotirlinga darshan by luxury AC coach from Maharashtra.',
    waReason: 'Ujjain & Omkareshwar Yatra (Mid/Late December 2026)',
    showEmail: false
  },
  {
    id: 'school-picnics',
    type: 'picnic-polaroids',
    badge: 'School & College Picnics · Safe & Fun',
    badgeClass: 'badge-yellow',
    title: 'Enjoyable School Picnics & Tours',
    subtitle:
      'Comfortable, GPS-tracked, CCTV-equipped rides with experienced drivers for memorable school & college excursions.',
    waReason: 'School & College Picnic Bus Booking',
    showEmail: false,
    polaroids: [
      { src: 'assets/images/picnic-1.jpg', alt: 'Happy students enjoying bus ride on school picnic', label: 'Fun Journeys' },
      { src: 'assets/images/picnic-2.jpg', alt: 'Students smiling inside school picnic coach', label: 'Safe & Guided' },
      { src: 'assets/images/picnic-3.jpg', alt: 'Excited students cheering on school tour bus', label: 'Comfortable Rides' }
    ]
  },
  {
    id: 'luxury-buses',
    type: 'image',
    cropped: true,
    image: 'assets/images/bus-collage.jpg',
    alt: 'Shree Om Sai luxury bus fleet exterior and interior views',
    badge: 'Modern Luxury Fleet · AC Push-Back Coaches',
    badgeClass: 'badge-purple',
    title: 'Experience Comfort With Our Luxury Range of Buses',
    subtitle:
      'Push-back captain seats, ambient LED cabin lighting, onboard Wi-Fi, TVs, CCTV security, and per-seat USB charging.',
    waReason: 'Luxury Bus Booking',
    showEmail: false,
    showBusTour: true
  }
];

export default function HeroCarousel({ onOpenBusTour }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [picnicFront, setPicnicFront] = useState(1);

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (isPaused || reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [isPaused, reduceMotion]);

  const goPrev = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  const { phonePrimary, email } = SITE_CONFIG.contact;

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Featured Travel & Upcoming Tours"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="hero-slides">
        {SLIDES.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.id}
              className={`hero-slide${active ? ' is-active' : ''}${slide.type === 'picnic-polaroids' ? ' hero-slide-picnic' : ''}`}
              aria-hidden={!active}
            >
              {slide.type === 'image' && (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className={`hero-slide-bg${slide.cropped ? ' hero-slide-bg-cropped' : ''}`}
                  width="1600"
                  height="900"
                />
              )}
              <div className="hero-slide-scrim" aria-hidden="true" />

              <div className={`container hero-slide-content${slide.type === 'picnic-polaroids' ? ' hero-picnic-grid' : ''}`}>
                <div className="hero-slide-box">
                  <span className={`badge ${slide.badgeClass}`}>{slide.badge}</span>
                  <h1 className="hero-slide-title">{slide.title}</h1>
                  <p className="hero-slide-subtitle">{slide.subtitle}</p>
                  <div className="hero-actions">
                    <a
                      href={`tel:${phonePrimary}`}
                      className="action-pill action-pill-phone"
                      aria-label="Call Now"
                      title="Call Now"
                      tabIndex={active ? 0 : -1}
                    >
                      <span className="action-pill-icon"><PhoneIcon size={22} /></span>
                      <span className="action-pill-label">Phone</span>
                    </a>
                    <a
                      href={SITE_CONFIG.buildWhatsAppUrl(slide.waReason)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-pill action-pill-wa"
                      aria-label="WhatsApp Enquiry"
                      title="WhatsApp Enquiry"
                      tabIndex={active ? 0 : -1}
                    >
                      <span className="action-pill-icon"><WhatsAppIcon size={22} /></span>
                      <span className="action-pill-label">WhatsApp</span>
                    </a>
                    {slide.showEmail && (
                      <a
                        href={`mailto:${email}`}
                        className="action-pill action-pill-mail"
                        aria-label="Email Desk"
                        title="Email Desk"
                        tabIndex={active ? 0 : -1}
                      >
                        <span className="action-pill-icon"><MailIcon size={22} /></span>
                        <span className="action-pill-label">Email</span>
                      </a>
                    )}
                    {slide.showBusTour && onOpenBusTour && (
                      <button
                        type="button"
                        onClick={onOpenBusTour}
                        className="action-pill action-pill-bus"
                        aria-label="Interactive Bus Tour"
                        title="View Travel Partner / Bus"
                        tabIndex={active ? 0 : -1}
                      >
                        <span className="action-pill-icon"><FaBus size={20} aria-hidden="true" /></span>
                        <span className="action-pill-label">Bus Tour</span>
                      </button>
                    )}
                  </div>
                </div>

                {slide.type === 'picnic-polaroids' && (
                  <div className="hero-picnic-collage" aria-label="School picnic Polaroid deck">
                    {slide.polaroids.map((p, idx) => {
                      const pos = (idx - picnicFront + 3) % 3;
                      const posClass =
                        pos === 0 ? 'is-front' : pos === 1 ? 'is-back-right' : 'is-back-left';
                      return (
                        <button
                          type="button"
                          key={p.src}
                          className={`hero-picnic-polaroid ${posClass}`}
                          onClick={() => setPicnicFront(idx)}
                          aria-label={`Bring ${p.label} photo to front`}
                          tabIndex={active ? 0 : -1}
                        >
                          <span className="polaroid-pin" aria-hidden="true" />
                          <img src={p.src} alt={p.alt} />
                          <span>{p.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Side Prev / Next Arrows */}
      <button
        type="button"
        className="hero-arrow hero-arrow-prev"
        onClick={goPrev}
        aria-label="Previous banner"
      >
        <FaChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className="hero-arrow hero-arrow-next"
        onClick={goNext}
        aria-label="Next banner"
      >
        <FaChevronRight aria-hidden="true" />
      </button>

      {/* Slide Indicator Dots */}
      <div className="hero-dots" role="tablist" aria-label="Choose banner slide">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}: ${slide.title}`}
            className={`hero-dot${i === index ? ' is-active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
