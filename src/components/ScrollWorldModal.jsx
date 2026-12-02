import { useEffect, useRef, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { WhatsAppIcon } from './ContactIcons';
import { SITE_CONFIG } from '../config';

const CHAPTERS = [
  {
    at: 0.0,
    eyebrow: '01 / 04 · Exterior Livery',
    title: 'Signature Shree Om Sai Coach',
    desc: 'Aerodynamic front fascia, panoramic windshield, and bold fleet livery built for highway comfort.',
    tags: ['AC Luxury Coach', 'Panoramic Glass']
  },
  {
    at: 0.28,
    eyebrow: '02 / 04 · Storage & Safety',
    title: 'Spacious Luggage Bays & CCTV',
    desc: 'Full-length luggage compartments, rear access, and 24/7 onboard CCTV security monitoring.',
    tags: ['Luggage Racks', 'CCTV Security', 'Curtained Windows']
  },
  {
    at: 0.55,
    eyebrow: '03 / 04 · Cabin Interior',
    title: 'Push-Back Captain Seats',
    desc: 'Ergonomic reclining captain seats with generous legroom and ambient LED cabin lighting.',
    tags: ['Push-Back Captain Seats', 'Ambient LED', 'Reading Lights']
  },
  {
    at: 0.8,
    eyebrow: '04 / 04 · Onboard Amenities',
    title: 'Connected & Entertained',
    desc: 'Overhead & seat-back TVs, onboard Wi-Fi, and per-seat USB charging ports for every passenger.',
    tags: ['Overhead TVs', 'Onboard Wi-Fi', 'Per-Seat USB Charging']
  }
];

export default function ScrollWorldModal({ isOpen, onClose }) {
  const scrollerRef = useRef(null);
  const videoRef = useRef(null);
  const targetTimeRef = useRef(0);
  const blobUrlRef = useRef(null);

  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [chapterIdx, setChapterIdx] = useState(0);

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const video = videoRef.current;
    if (!video) return;

    setIsReady(false);
    setProgress(0);
    setChapterIdx(0);
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;

    let cancelled = false;

    const markReady = () => {
      if (cancelled) return;
      setIsReady(true);
      if (reduceMotion) {
        video.controls = true;
      } else {
        try {
          video.muted = true;
          const p = video.play();
          if (p && typeof p.then === 'function') {
            p.then(() => video.pause()).catch(() => {});
          }
        } catch {
          // ignore autoplay restriction
        }
      }
    };

    const onSeeked = () => {
      if (Math.abs(video.currentTime - targetTimeRef.current) > 0.04) {
        video.currentTime = targetTimeRef.current;
      }
    };

    video.addEventListener('loadeddata', markReady, { once: true });
    video.addEventListener('canplay', markReady, { once: true });
    video.addEventListener('seeked', onSeeked);

    const videoUrl = 'assets/bus_tour.mp4';
    fetch(videoUrl)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      })
      .then((blob) => {
        if (cancelled) return;
        const objUrl = URL.createObjectURL(blob);
        blobUrlRef.current = objUrl;
        video.src = objUrl;
      })
      .catch(() => {
        if (!cancelled) video.src = videoUrl;
      });

    return () => {
      cancelled = true;
      video.removeEventListener('loadeddata', markReady);
      video.removeEventListener('canplay', markReady);
      video.removeEventListener('seeked', onSeeked);
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [isOpen, reduceMotion]);

  if (!isOpen) return null;

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    const video = videoRef.current;
    if (!scroller) return;

    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll <= 0) return;

    const p = Math.max(0, Math.min(1, scroller.scrollTop / maxScroll));
    setProgress(p);

    let nextIdx = 0;
    for (let i = 0; i < CHAPTERS.length; i++) {
      if (p >= CHAPTERS[i].at) nextIdx = i;
    }
    setChapterIdx(nextIdx);

    if (!reduceMotion && video && isReady && video.duration && !Number.isNaN(video.duration)) {
      targetTimeRef.current = p * video.duration;
      if (!video.seeking && Math.abs(video.currentTime - targetTimeRef.current) > 0.03) {
        try {
          video.currentTime = targetTimeRef.current;
        } catch {
          // ignore seek error
        }
      }
    }
  };

  const chapter = CHAPTERS[chapterIdx];

  return (
    <div className="sw-modal" role="dialog" aria-modal="true" aria-label="Scroll-World Bus Tour">
      <div className="sw-modal-topbar">
        <span className="badge badge-yellow">Shree Om Sai · Travel Partner Bus Tour</span>
        <button
          type="button"
          className="sw-modal-close"
          onClick={onClose}
          aria-label="Close full-screen bus tour"
        >
          <FaTimes aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      {progress <= 0.06 && !reduceMotion && (
        <div className="sw-modal-hint">Scroll to explore bus ↓</div>
      )}

      {!isReady && (
        <div className="sw-modal-loading-pill">Loading bus tour…</div>
      )}

      <div ref={scrollerRef} className="sw-modal-scroller" onScroll={handleScroll}>
        <div className="sw-modal-track">
          <div className="sw-modal-stage">
            <video
              ref={videoRef}
              className="sw-modal-video"
              muted
              playsInline
              preload="auto"
            />
          </div>
        </div>
      </div>

      <div className="sw-modal-hud">
        <div className="sw-modal-hud-inner">
          <div>
            <span className="sw-modal-eyebrow">{chapter.eyebrow}</span>
            <h2 className="sw-modal-title">{chapter.title}</h2>
            <p className="sw-modal-desc">{chapter.desc}</p>
            <ul className="sw-modal-tags">
              {chapter.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <a
            href={SITE_CONFIG.buildWhatsAppUrl('Luxury Bus Booking')}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-glass-btn"
            aria-label="Enquire on WhatsApp"
            title="Enquire on WhatsApp"
          >
            <WhatsAppIcon size={24} />
          </a>
        </div>
        <div className="sw-modal-progress-wrap" aria-hidden="true">
          <div className="sw-modal-progress" style={{ width: `${(progress * 100).toFixed(1)}%` }} />
        </div>
      </div>
    </div>
  );
}

