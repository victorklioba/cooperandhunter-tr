# Запуск на VPS: коротко

Повна інструкція з поясненнями: [VPS.md](VPS.md).

## Що потрібно

| | Мінімум | Рекомендовано |
|---|---|---|
| ОС | Ubuntu 22.04 / 24.04 або Debian 12 | Ubuntu 24.04 LTS |
| CPU / RAM | 1 vCPU / 1 ГБ (+ swap, скрипт додасть сам) | 1-2 vCPU / 2 ГБ |
| Диск | 5 ГБ вільних | 10 ГБ SSD |
| Доступ | SSH з sudo, відкриті порти 22, 80, 443 | |
| Домен | A-записи `cooperandhunter.ternopil.ua` і `www` на IP сервера | |

Скрипт сам поставить: Node.js 22 (≥ 22.23.4), npm, git, nginx, certbot.

## 4 кроки

> **Той самий VPS, що й львівський сайт:** можна. Папки, користувач, конфіг nginx і таймери мають окремі імена (`cooperandhunter-tr`), збірка о 05:20 UTC, щоб не збігатися зі Львовом.

1. **DNS.** У реєстратора домену: A-запис `@` і `www` на IP VPS. Запис `api` не чіпати (це бекенд).
   **Cloudflare:** SSL/TLS → Overview → **Full (strict)**, інакше буде "забагато переспрямувань". Перший сертифікат отримуй із сірою хмаркою (DNS only), потім вмикай помаранчеву. Деталі в [VPS.md](VPS.md#якщо-домен-у-cloudflare).
2. **Встановлення** (на VPS, одна команда):
   ```bash
   curl -fsSL https://raw.githubusercontent.com/victorklioba/cooperandhunter-tr/main/deploy/setup-vps.sh \
     | sudo DOMAIN=cooperandhunter.ternopil.ua EMAIL=твоя@пошта bash
   ```
3. **Перевірка:** відкрий https://cooperandhunter.ternopil.ua, кошик і форму "Передзвоніть мені".
4. **Готово.** Сайт сам оновлюється: щодня о 05:20 UTC (ціни, наявність) і протягом 10 хвилин після коміту в `main`.

## Щоденні команди

```bash
sudo systemctl start cooperandhunter-tr-build                 # перезібрати зараз
journalctl -u cooperandhunter-tr-build -u cooperandhunter-tr-pull -n 100   # логи
systemctl list-timers 'cooperandhunter-tr-*'                  # коли наступне оновлення
sudo -u cooperandhunter-tr /opt/cooperandhunter-tr/src/deploy/rollback.sh   # відкат на попередню версію
```
