import { MAIL, RATE, CITY, SITE_NAME, ADDRESS, PHONES, HOURS, GA_ID } from '../data/config.mjs';

const MAP_QUERY = encodeURIComponent(`${CITY.street}, ${CITY.name}`);

export const SITE = {
  name: SITE_NAME,
  brand: 'Cooper&Hunter',
  company: 'Еко-СТ',
  city: CITY,
  tagline: `Кондиціонери Cooper&Hunter з офіційною гарантією ${CITY.in}`,
  address: ADDRESS,
  street: CITY.street,
  // Карта і координати офісу з попереднього тернопільського сайту (мітка «Еко-СТ» у Google Maps)
  geo: { lat: 49.5377712, lng: 25.6282669 },
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2589.1791271677007!2d25.6282669!3d49.537771199999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473035fdfd3edb93%3A0xf06acb86f6cd876c!2z0JXQutC-LdCh0KI!5e0!3m2!1suk!2sua!4v1743761663072!5m2!1suk!2sua',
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
  mail: MAIL,
  rate: RATE,
  // Google Analytics: GA_ID у src/data/config.mjs
  gaId: GA_ID,
};

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Шлях з урахуванням base (BASE_PATH, зазвичай /). */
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

/** Напис про наявність: останні 1-2 штуки показуємо числом, щоб покупець не відкладав і не дивувався відмові. */
export function stockLabel(stock: number, where = ''): string {
  if (stock <= 0) return 'Під замовлення';
  return stock <= 2 ? `✓ Залишилось ${stock} шт.` : `✓ В наявності${where}`;
}

/** Аксесуари (модулі, комплекти) показуються після основних товарів. */
export function isAccessory(name: string): boolean {
  return /модуль|kit\b/i.test(name);
}

/** "1 модель", "3 моделі", "5 моделей" (з числом). */
export function modelsLabel(n: number): string {
  const d = n % 10, h = n % 100;
  const w = d === 1 && h !== 11 ? 'модель' : d >= 2 && d <= 4 && (h < 12 || h > 14) ? 'моделі' : 'моделей';
  return `${n} ${w}`;
}
