# Quiz → Stripe Checkout

Проста сторінка з квізом на 3 питання, яка після завершення перенаправляє користувача на Stripe Checkout.

## Стек
- **Frontend:** чистий HTML / CSS / JS (`public/`)
- **Backend:** Node.js + Express + Stripe SDK (`server.js`)

## Як запустити

1. Встановити залежності:
   ```bash
   npm install
   ```

2. Створити файл `.env` на основі прикладу та вставити свій **тестовий** ключ Stripe:
   ```bash
   cp .env.example .env
   ```
   Ключ `sk_test_...` береться тут: https://dashboard.stripe.com/test/apikeys

3. Запустити сервер:
   ```bash
   npm start
   ```

4. Відкрити http://localhost:3000

## Як це працює
1. Користувач відповідає на 3 питання — підраховується результат.
2. На фінальному екрані кнопка **«Перейти до оплати»** робить `POST /create-checkout-session`.
3. Сервер створює Stripe Checkout Session (через Stripe SDK) і повертає `url`.
4. Браузер редіректить на сторінку оплати Stripe.
5. Після оплати Stripe повертає на `/success.html`, у разі скасування — назад на квіз.

## Тестова картка Stripe
- Номер: `4242 4242 4242 4242`
- Дата: будь-яка майбутня · CVC: будь-які 3 цифри
