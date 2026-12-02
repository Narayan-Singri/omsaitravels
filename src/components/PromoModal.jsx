import { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { PhoneIcon, WhatsAppIcon } from './ContactIcons';
import { SITE_CONFIG } from '../config';

export default function PromoModal() {
  const [activePopup, setActivePopup] = useState(null);

  useEffect(() => {
    const sorted = [...SITE_CONFIG.promoPopups].sort((a, b) => a.priority - b.priority);

    const getNextEligible = () => {
      for (const item of sorted) {
        try {
          if (!sessionStorage.getItem(`sostt_popup_dismissed_${item.id}`)) {
            return item;
          }
        } catch {
          return item;
        }
      }
      return null;
    };

    let shown = false;
    const trigger = () => {
      if (shown) return;
      const next = getNextEligible();
      if (next) {
        shown = true;
        setActivePopup(next);
      }
    };

    const timer = window.setTimeout(trigger, 3500);
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH > 0 && window.scrollY / docH >= 0.35) {
        window.clearTimeout(timer);
        trigger();
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!activePopup) return;
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activePopup]);

  const handleClose = () => {
    if (activePopup) {
      try {
        sessionStorage.setItem(`sostt_popup_dismissed_${activePopup.id}`, '1');
      } catch {
        // ignore storage errors
      }
    }
    setActivePopup(null);
  };

  if (!activePopup) return null;

  return (
    <div
      className="promo-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="promo-dialog">
        <button
          type="button"
          className="promo-close"
          onClick={handleClose}
          aria-label="Close announcement"
        >
          <FaTimes aria-hidden="true" />
        </button>
        <span className="badge badge-red" style={{ marginBottom: 'var(--space-2)' }}>
          {activePopup.badge}
        </span>
        <h2 id="promo-title" style={{ fontSize: 'var(--text-2xl)', marginBottom: '0.25rem' }}>
          {activePopup.title}
        </h2>
        <p style={{ fontWeight: 700, color: 'var(--color-purple)', marginBottom: 'var(--space-2)' }}>
          {activePopup.dates}
        </p>
        <p style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)', marginBottom: 0 }}>
          {activePopup.hook}
        </p>
        <div className="icon-btn-group" style={{ marginTop: 'var(--space-4)' }}>
          <a
            href={`tel:${SITE_CONFIG.contact.phonePrimary}`}
            className="icon-glass-btn"
            aria-label="Call Now"
            title="Call Now"
          >
            <PhoneIcon size={24} />
          </a>
          <a
            href={SITE_CONFIG.buildWhatsAppUrl(activePopup.waReason)}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-glass-btn"
            aria-label="WhatsApp Now"
            title="WhatsApp Now"
          >
            <WhatsAppIcon size={24} />
          </a>
        </div>
      </div>
    </div>
  );
}

