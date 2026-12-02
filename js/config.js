/* ==========================================================================
   Site Configuration — Shree Om Sai Tours & Travels
   Client-editable constants for contact info & time-aware promo popups.
   ========================================================================== */

window.SITE_CONFIG = {
  contact: {
    phonePrimary: '9892540251',
    phoneSecondary: '9167083282',
    whatsappNumber: '919167083282',
    whatsappDisplay: '9167083282',
    email: 'omsaitravels.laxman@gmail.com'
  },

  /* Promo Popups (show one at a time; nearer date prioritized) */
  promoPopups: [
    {
      id: 'ujjain-omkareshwar-dec-2026',
      badge: 'Upcoming · Limited Seats',
      title: 'Ujjain & Omkareshwar Yatra',
      dates: 'Mid / Late December 2026',
      hook: 'Comfortable AC luxury coach from Maharashtra with guided darshan.',
      whatsappMessage: 'Namaste! I would like to enquire about the Ujjain & Omkareshwar Yatra (Mid/Late December 2026).',
      priority: 1
    },
    {
      id: 'nepal-yatra-feb-2027',
      badge: 'Upcoming · Limited Seats',
      title: 'Nepal Yatra Special',
      dates: 'February 2027',
      hook: 'Pashupatinath, Pokhara & Lumbini group tour with experienced tour managers.',
      whatsappMessage: 'Namaste! I would like to enquire about the Nepal Yatra (February 2027).',
      priority: 2
    }
  ]
};
