// Спільні налаштування для сайту (src/lib/site.ts) і скриптів збірки (scripts/*.mjs).
// Ціни в API зберігаються в USD, як і на попередньому сайті.
export const RATE = 46;

// Бекенд каталогу, кошика і форм. Попередній тернопільський сайт теж працював через
// львівський бекенд. Коли буде окремий тернопільський, задати CH_API під час збірки
// (GitHub Variables або /etc/cooperandhunter-tr.env), код міняти не треба.
export const API = (typeof process !== 'undefined' && process.env.CH_API) || 'https://api.cooperandhunter.lviv.ua/api/v1';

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
// інші збірки (GitHub Pages, локально) шлють заявки на сервіс львівського VPS.
export const MAIL = ((typeof process !== 'undefined' && process.env.MAIL_ENDPOINT) || 'https://cooperandhunter.lviv.ua/api/mail').replace(/\/$/, '');
