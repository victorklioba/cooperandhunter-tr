// Спільні налаштування для сайту (src/lib/site.ts) і скриптів збірки (scripts/*.mjs).
// Курс USD і ціна монтажу зберігаються в settings.json: їх змінює адмінка (admin/), а не код.
// Ціни кондиціонерів у catalog.json в USD (як на попередньому сайті), у грн рахуються за цим курсом.
import settings from './settings.json' with { type: 'json' };
export const RATE = Number(settings.rate) || 46;

// Місто і контакти тернопільського сайту. Усі згадки міста в текстах, SEO,
// schema.org, llms.txt і маніфесті беруться звідси.
export const CITY = {
  name: 'Тернопіль',
  in: 'у Тернополі', // де: «магазин у Тернополі»
  gen: 'Тернополя', // «за межі Тернополя»
  around: 'по Тернополю та області', // доставка
  region: 'Тернопільська область',
  regionIn: 'у Тернопільській області',
  street: 'вул. Довженка, 18',
  short: 'C&H Тернопіль',
};
export const SITE_NAME = `Cooper&Hunter ${CITY.name}`;
export const ADDRESS = `м. ${CITY.name}, ${CITY.street}`;
export const PHONES = [
  { label: '+38 (067) 474-46-93', tel: '+380674744693', note: 'Продаж і консультації' },
  { label: '+38 (098) 109-49-39', tel: '+380981094939', note: 'Продаж і консультації' },
];
export const HOURS = 'пн-пт 9:00-17:00, сб-нд вихідний';

// Поштовий сервіс для форм (mailer/, лист через SMTP). На VPS deploy.sh задає /api/mail (той самий домен),
// інші збірки (локально) шлють заявки на сервіс львівського VPS.
export const MAIL = ((typeof process !== 'undefined' && process.env.MAIL_ENDPOINT) || 'https://cooperandhunter.lviv.ua/api/mail').replace(/\/$/, '');

// Статті однакові на обох сайтах. Порожньо: canonical на себе. На другому сайті тут адреса першого,
// щоб пошуковики не вважали копії дублями (src/pages/articles/[slug].astro).
/** @type {string} */
export const ARTICLES_CANONICAL = 'https://cooperandhunter.lviv.ua';

// Який це сайт для акційних банерів (src/data/banners.json, поле sites): 'lviv' або 'ternopil'.
export const SITE_KEY = 'ternopil';

// Каталог виробника (PDF у public/docs): меню, головна, сторінка товару, llms.txt. Новий рік: поклади файл і зміни тут.
export const CATALOG_PDF = { href: '/docs/cooper-hunter-catalog-2025.pdf', year: 2025 };

// Google Analytics 4 (Measurement ID, G-...) окремого потоку для Тернополя. Порожньо: аналітики на сайті немає.
export const GA_ID = '';
