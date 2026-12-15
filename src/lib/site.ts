import { RATE, CITY, SITE_NAME, ADDRESS, PHONES, HOURS } from '../data/config.mjs';

const MAP_QUERY = encodeURIComponent(`${CITY.street}, ${CITY.name}`);

export const SITE = {
  name: SITE_NAME,
  brand: 'Cooper&Hunter',
  company: 'Еко-СТ',
  city: CITY,
  tagline: `Кондиціонери Cooper&Hunter з офіційною гарантією ${CITY.in}`,
  address: ADDRESS,
  street: CITY.street,
  // Карта за адресою (без ключа API); точні координати додамо в schema.org, коли будуть
  mapEmbed: `https://www.google.com/maps?q=${MAP_QUERY}&hl=uk&z=16&output=embed`,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`,
  phones: PHONES,
  service: [
    { label: '(097) 310-15-65', tel: '+380973101565', note: 'Замовлення сервісу: чистка, дренаж, заправка фреоном' },
    { label: '(096) 310-15-65', tel: '+380963101565', note: 'Гарантія, ремонт і запчастини' },
  ],
  hours: HOURS,
  openingHours: 'Mo-Fr 09:00-17:00',
  facebook: 'https://www.facebook.com/ecost.lv',
  globalNews: 'https://cooperandhunter.com/en/news/',
  api: 'https://api.cooperandhunter.lviv.ua/api/v1',
  rate: RATE,
  // Google Analytics: окремий потік для Тернополя. Порожньо = аналітика вимкнена.
  gaId: '',
};

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Шлях з урахуванням base (GitHub Pages під /cooperandhunter-tr/). */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${p}`;
}

export function priceUah(usd: number): number {
  return Math.round(usd * SITE.rate);
}

export function formatUah(n: number): string {
  return new Intl.NumberFormat('uk-UA').format(n) + ' грн';
}

/** JSON для <script type="application/ld+json">: "<" екранується, щоб дані з API не могли закрити тег. */
export function jsonLdSafe(o: unknown): string {
  return JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

/** Ціна для показу: товари без ціни в API (0) показуються як «Ціну уточнюйте». */
export const NO_PRICE = 'Ціну уточнюйте';
export function priceLabel(n: number): string {
  return n > 0 ? formatUah(n) : NO_PRICE;
}

/** Аксесуари (модулі, комплекти) показуються після основних товарів. */
export function isAccessory(name: string): boolean {
  return /модуль|kit\b/i.test(name);
}
