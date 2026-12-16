export const siteConfig = {
  name: 'VidyaHelp Enterprises Solutions',
  shortName: 'VidyaHelp',
  tagline: 'Empowering Education. Enabling Businesses.',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'info@vidyahelp.com',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+91 9391485316',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '919391485316').replace(/[^0-9]/g, ''),
  address: 'Sirpur-Kaghaznagar, Komaram Bheem Asifabad district, Telangana, India — PIN 504296 (approx. 19.33°N, 79.48°E)',
  hours: 'Mon–Sat · 9:00 AM – 7:00 PM',
  formsEndpoint: import.meta.env.VITE_FORMS_ENDPOINT || '',
  social: { linkedin: '#', instagram: '#', facebook: '#', youtube: '#' },
};
export const whatsappLink = (msg = 'Hello VidyaHelp, I would like to enquire about your services.') =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
export const serviceCategories = ['Education & Academy', 'Digital & IT Solutions', 'BPO & BPS Services', 'Digital Service Centres', 'Professional Services', 'Other'];
