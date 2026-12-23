// Single source for site-wide settings. Values that differ per environment
// come from PUBLIC_* environment variables (see docs/YAYIN.md).

export const site = {
  name: 'Kokpit',
  tagline: 'Yiyecek ve içecek işletmeleri için finans ve operasyon platformu.',
  // Contact details: set PUBLIC_CONTACT_EMAIL / PUBLIC_CONTACT_PHONE at build time.
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || '',
  phone: import.meta.env.PUBLIC_CONTACT_PHONE || '',
  // Where the demo form posts (FormData, POST). Empty = form shows a contact fallback.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
  // The hosted demo platform (sample data, login required). Empty = no link is shown. https only.
  demoUrl: /^https:\/\//.test(import.meta.env.PUBLIC_DEMO_URL || '') ? import.meta.env.PUBLIC_DEMO_URL : '',
};

export const nav = [
  { href: '/moduller/', label: 'Modüller' },
  { href: '/nasil-calisir/', label: 'Nasıl çalışır' },
  { href: '/#sss', label: 'SSS' },
];

export const integrations = [
  'Simpra POS',
  'Simpra Envanter',
  'Logo muhasebe',
  'Google İşletme Profili',
  'Veritabanı yedekleri',
  'Excel ve CSV',
];
