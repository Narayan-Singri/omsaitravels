import { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { PhoneIcon, WhatsAppIcon } from './ContactIcons';
import { SITE_CONFIG } from '../config';

export default function PromoModal() {
  const sorted = [...SITE_CONFIG.promoPopups].sort((a, b) => a.priority - b.priority);

  const [isOpen, setIsOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [tearing, setTearing] = useState(false);

  useEffect(() => {
    let triggered = false;
    const openOnce = () => {
      if (triggered || sorted.length === 0) return;
      triggered = true;
      setIsOpen(true);
    };

    const timer = window.setTimeout(openOnce, 2200);
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0 && window.scrollY / docH >= 0.25) {
        window.clearTimeout(timer);
        openOnce();
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [sorted.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  if (!isOpen || idx >= sorted.length) return null;

  const activePopup = sorted[idx];
  const nextPopup = sorted[idx + 1] || null;

  const handleTear = () => {
    if (tearing) return;
    setTearing(true);
    window.setTimeout(() => {
      setTearing(false);
      if (idx + 1 < sorted.length) {
        setIdx((prev) => prev + 1);
      } else {
        setIsOpen(false);
      }
    }, 460);
  };

  return (
    <div
      className="promo-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div className="promo-calendar-stack">
        {/* Next card peeking behind like a tear-off calendar pad */}
        {nextPopup && (
          <div className="promo-polaroid promo-polaroid-under" aria-hidden="true">
            <div className="promo-tear-strip" />
            <div className="promo-polaroid-body">
              <div className="promo-polaroid-img">
                <img src={nextPopup.image} alt="" width="400" height="240" />
              </div>
              <h3 className="polaroid-title">{nextPopup.title}</h3>
            </div>
          </div>
        )}

        {/* Active Tear-Away Polaroid Card */}
        <div className={`promo-polaroid${tearing ? ' is-tearing' : ''}`}>
          <button
            type="button"
            className="promo-tear-strip"
            onClick={handleTear}
            title={nextPopup ? 'Tear off to see next upcoming tour' : 'Tear off & close'}
          >
            <span className="promo-tear-dots" aria-hidden="true" />
            <span>{nextPopup ? 'Tear off for next trip →' : 'Tear off & close ×'}</span>
          </button>

          <button
            type="button"
            className="promo-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close announcement"
          >
            <FaTimes aria-hidden="true" />
          </button>

          <div className="promo-polaroid-body">
            <div className="promo-polaroid-top">
              <span className="badge badge-red">{activePopup.badge}</span>
              <span className="promo-page-num">
                {idx + 1} / {sorted.length}
              </span>
            </div>

            <div className="promo-polaroid-img">
              <img
                src={activePopup.image}
                alt={activePopup.title}
                width="460"
                height="280"
              />
            </div>

            <h2 id="promo-title" className="promo-polaroid-title">
              {activePopup.title}
            </h2>
            <p className="promo-polaroid-dates">{activePopup.dates}</p>
            <p className="promo-polaroid-hook">{activePopup.hook}</p>

            <div className="promo-polaroid-footer">
              <div className="card-actions" style={{ marginTop: 0 }}>
                <a
                  href={`tel:${SITE_CONFIG.contact.phonePrimary}`}
                  className="action-pill action-pill-phone"
                  aria-label="Call Now"
                  title="Call Now"
                >
                  <span className="action-pill-icon"><PhoneIcon size={20} /></span>
                  <span className="action-pill-label">Phone</span>
                </a>
                <a
                  href={SITE_CONFIG.buildWhatsAppUrl(activePopup.waReason)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-pill action-pill-wa"
                  aria-label="WhatsApp Now"
                  title="WhatsApp Now"
                >
                  <span className="action-pill-icon"><WhatsAppIcon size={20} /></span>
                  <span className="action-pill-label">WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                className="promo-tear-btn"
                onClick={handleTear}
              >
                {nextPopup ? 'Tear & Next →' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
