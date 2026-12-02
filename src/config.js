export const SITE_CONFIG = {
  contact: {
    phonePrimary: '9892540251',
    phoneSecondary: '9167083282',
    whatsappNumber: '919167083282',
    email: 'omsaitravels.laxman@gmail.com'
  },

  buildWhatsAppUrl(reason = 'bus rental and tour packages') {
    const num = this.contact.whatsappNumber || '919167083282';
    const text = `Hii Omsai Travels, Laxman I want to inquiry about ${reason}`;
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  },

  promoPopups: [
    {
      id: 'ujjain-omkareshwar-dec-2026',
      badge: 'Upcoming · Limited Seats',
      title: 'Ujjain & Omkareshwar Yatra',
      dates: 'Mid / Late December 2026',
      image: 'assets/images/hero-ujjain.jpg',
      hook: 'Comfortable AC luxury coach from Maharashtra with guided darshan.',
      waReason: 'Ujjain & Omkareshwar Yatra (Mid/Late December 2026)',
      priority: 1
    },
    {
      id: 'nepal-yatra-feb-2027',
      badge: 'Upcoming · Limited Seats',
      title: 'Nepal Yatra Special',
      dates: 'February 2027',
      image: 'assets/images/hero-nepal.jpg',
      hook: 'Pashupatinath, Pokhara & Lumbini group tour with experienced tour managers.',
      waReason: 'Nepal Trip (February 2027)',
      priority: 2
    }
  ]
};

