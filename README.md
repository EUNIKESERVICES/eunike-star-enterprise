# EUNIKE STAR ENTERPRISE website

A responsive, multi-page static business website for EUNIKE STAR ENTERPRISE. It uses plain HTML, CSS and JavaScript, so no framework build step or paid runtime is required.

## Pages
- `index.html` — homepage and product overview
- `about.html` — company profile, mission and vision
- `products.html` — product catalogue and WhatsApp enquiries
- `gallery.html` — category filters and image lightbox
- `contact.html` — phone, WhatsApp, email, map and validated enquiry form
- `privacy.html` — privacy information
- `payment.html` — Paystack secure hosted checkout form
- `payment-success.html` — server-verified payment result

## Run locally
You can open `index.html` directly in a browser, or run a local static server from this directory:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Update business details and products
Edit `config.js`. It centralises the business name, location, contact details, opening information and product catalogue. Each product has an image URL, alt text, description and availability message. Update the availability text when you have confirmed current stock. No prices or stock quantities are invented.

## Replace images
The current images are illustrative remote stock-photo placeholders and are not claimed to depict the company's own farm. Replace the `image` URLs in `config.js` and the remaining image URLs in the HTML pages with your own optimised farm photographs. Use descriptive alt text. For best performance, use compressed WebP or AVIF images and consider hosting them locally in `assets/`.

## Contact form integration
The contact form performs browser validation and prepares an email using the visitor's configured email application (`mailto:`). It does **not** send a message to a server and does not store submissions. To enable reliable direct submissions, connect a trusted form/email provider or your own backend, store credentials only in server-side environment variables, validate and rate-limit submissions server-side, and update the form handler in `app.js`. Do not expose private API keys in browser JavaScript. Update the form notice once a working service has been configured and tested.

## Map pin
The Google Maps embed searches the supplied address. The exact premises pin may need correction. Update the iframe `src` in `contact.html` with a verified map place or coordinates once confirmed.

## Social media and domain
No social-media profiles or website domain were supplied, so none are fabricated. Add verified social profile links when available. Replace any deployment-specific canonical URL metadata when a domain is registered.

## Paystack setup (Netlify)

This project now includes a Netlify Functions integration using Paystack's hosted Checkout. The secret key is used only by the server-side functions and is never placed in browser JavaScript.

1. In your Paystack Dashboard, open **Developers → API Keys & Webhooks** and copy your **Live Secret Key** only when you are ready to accept real payments. Start with a test secret key for testing. Never paste a secret key into this chat, a website file, or a public repository.
2. In Netlify, open the site for `www.eunike-star-enterprise.app`, then go to **Site configuration → Environment variables**.
3. Add `PAYSTACK_SECRET_KEY` with the matching Paystack test key while testing. Change it to the live secret key only after successful testing and Paystack account approval for live transactions.
4. Deploy this project through Netlify's Git integration or the Netlify CLI so the `netlify/functions` directory is deployed. A plain static drag-and-drop deploy may publish the HTML without activating the functions.
5. The payment page is available at `/payment.html` (or `/pay`). Customers enter the amount agreed with the business, then complete checkout on Paystack. The return page verifies the transaction with Paystack before displaying confirmation.
6. Test with Paystack test mode first. Do not fulfil an order based only on a customer's screenshot; check the transaction in your Paystack Dashboard as well.

The payment form accepts amounts in GHS and records the payer name, phone (if provided), and payment description in transaction metadata. It is intended for agreed invoices/deposits; it is not connected to a product cart or live inventory. The payment success page verifies status and currency, but does not automatically fulfil orders or issue refunds.

## Deploy

Publish the folder as a Netlify site with the included `netlify.toml` and `netlify/functions` directory. Use Netlify's Git integration or run `npx netlify-cli deploy --prod` from this project directory after linking the existing Netlify site. Keep `PAYSTACK_SECRET_KEY` configured as a Netlify environment variable. Do not use a plain static-only host unless you also provide a secure server endpoint for Paystack initialization and verification.

## Testing checklist
- Open each of the six HTML pages and use the navigation links.
- Test the mobile menu at narrow screen widths.
- Test product WhatsApp links and the floating WhatsApp link.
- Test gallery category filters, image opening and Escape/close controls.
- Submit the contact form with missing/invalid values and confirm browser validation; then test the prepared email hand-off.
- Verify the map pin and replace stock imagery with approved company photos before launch.
- Confirm all external image URLs load from the target hosting environment.

## Notes
The website uses Google Fonts, Google Maps and remote Unsplash image URLs, so those assets require an internet connection. The product catalogue remains enquiry-based; product prices and quantities are not invented. The Paystack payment flow is provided for invoice, deposit or order amounts agreed directly with the business.


## Vercel deployment

This project includes `vercel.json` and Vercel serverless API routes in `api/` for Paystack initialization and verification. Import this project folder/repository into Vercel with the project root set to this directory and no build command (static HTML). Add `PAYSTACK_SECRET_KEY` in Vercel Project Settings → Environment Variables (use a Paystack test key first). The API routes are `/api/paystack-initialize` and `/api/paystack-verify`. After deployment, attach `www.eunike-star-enterprise.app` and configure its DNS at Name.com using the exact records Vercel displays. Submit `https://www.eunike-star-enterprise.app/sitemap.xml` in Google Search Console after verifying domain ownership.
