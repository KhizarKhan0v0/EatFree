SUPER EAT — MULTI-PAGE RESTAURANT WEBSITE
==========================================

Pages:
- index.html     Home
- menu.html      Menu, categories, search and add-to-cart
- cart.html      Cart with quantity controls and remove
- checkout.html  Customer details and WhatsApp order handoff
- about.html     Our story
- contact.html   Contact information
- style.css      Responsive design
- script.js      Menu, cart and WhatsApp order functionality

RUN:
Extract the ZIP and open index.html in a browser. Internet is needed for online food photos and Google Fonts.

IMPORTANT — SET YOUR WHATSAPP NUMBER:
Open script.js and find:
const WHATSAPP_NUMBER = "923001234567";
Replace it with your restaurant WhatsApp number in international format, digits only:
Pakistan example: 923001234567 (do not add +, spaces or leading 0).
Also update the sample phone number and wa.me link in contact.html, and update the placeholder address and opening hours.

HOW ORDERS WORK:
Customer adds products to cart -> opens cart -> checkout -> fills customer name, phone, address, order type, payment preference and notes -> clicks Place order on WhatsApp -> WhatsApp opens with the full order pre-filled -> customer presses Send -> restaurant receives it in WhatsApp.

WHATSAPP API NOTE:
This version uses WhatsApp Click-to-Chat (wa.me), which does not require an API key and works with WhatsApp / WhatsApp Business.
It is not the official WhatsApp Business Cloud API. For automatic server-side order delivery, message templates, webhooks, order database, or no customer-side Send step, you need Meta WhatsApp Cloud API credentials and a secure backend. Never put a permanent access token in browser JavaScript.

The cart uses browser localStorage. There is no backend, live inventory, payment gateway or automatic restaurant-side order database. Prices and delivery charges should be confirmed by the restaurant.
