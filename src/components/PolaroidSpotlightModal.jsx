import { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import { SITE_CONFIG } from '../config';
import { PhoneIcon, WhatsAppIcon } from './ContactIcons';

export default function PolaroidSpotlightModal({ tour, onClose }) {
  useEffect(() => {
    if (!tour) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [tour, onClose]);

  if (!tour) return null;

  const { phonePrimary } = SITE_CONFIG.contact;

  return (
    <div
      className="polaroid-spotlight-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spotlight-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="polaroid-spotlight-card">
        <button
          type="button"
          className="polaroid-spotlight-close"
          onClick={onClose}
          aria-label="Close tour preview"
        >
          <FaTimes aria-hidden="true" />
        </button>

        {/* Left Side (~42%): Enlarged Title, Description & Call/WhatsApp Buttons */}
        <div className="polaroid-spotlight-left">
          <span className={`badge ${tour.badgeClass || 'badge-purple'}`}>
            {tour.badgeText || tour.region}
          </span>
          <h2 id="spotlight-title" className="polaroid-spotlight-title">
            {tour.title}
          </h2>
          {tour.dates && (
            <p className="polaroid-spotlight-dates">{tour.dates}</p>
          )}
          <p className="polaroid-spotlight-desc">{tour.desc}</p>

          <div className="polaroid-spotlight-actions">
            <a
              href={`tel:${phonePrimary}`}
              className="action-pill action-pill-phone"
              aria-label={`Call about ${tour.title}`}
              title="Call Now"
            >
              <span className="action-pill-icon"><PhoneIcon size={22} /></span>
              <span className="action-pill-label">Phone</span>
            </a>
            <a
              href={SITE_CONFIG.buildWhatsAppUrl(tour.waReason)}
              target="_blank"
              rel="noopener noreferrer"
              className="action-pill action-pill-wa"
              aria-label={`WhatsApp about ${tour.title}`}
              title="WhatsApp Enquiry"
            >
              <span className="action-pill-icon"><WhatsAppIcon size={22} /></span>
              <span className="action-pill-label">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Side (~58%): Enlarged Polaroid Photo with Pin */}
        <div className="polaroid-spotlight-right">
          <div className="polaroid-enlarged">
            <span className="polaroid-pin" aria-hidden="true" />
            <div className="polaroid-enlarged-top">
              <span>{tour.title}</span>
            </div>
            <div className="polaroid-enlarged-media">
              <img src={tour.image} alt={tour.title} width="960" height="720" />
            </div>
            <div className="polaroid-enlarged-bottom">
              <span>{tour.dates || tour.region}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

