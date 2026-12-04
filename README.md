# Anand Creations: trade catalogue website

A one-page Next.js site for importers and retailers: collections, a filterable
catalogue where buyers tick designs to add them to a quote, your capabilities,
your heritage, and an inquiry form.

## 1. Put in your contact details (do this first)

Open `app/site.config.js` and change:

- `email`: a business address (ideally on your own domain, e.g. export@anandcreationsexports.com)
- `whatsapp`: the full number, digits only (e.g. 919811122233)
- `phoneDisplay`, `address`, `city`
- `url`: your live domain

Use a number and email that are **not** the ones on your Etsy shop, so the two
businesses stay separate.

## 2. Run it on your Mac

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## 3. Add or change designs

1. Put the photo in `public/images/` (square or portrait, about 1600px).
2. Add one line in `app/catalogue.js` with a code, name, category and the photo's path.

Categories are: `rugs`, `runners`, `cushions`, `contemporary`.

## 4. Put it online (GitHub + Vercel)

1. Create a new GitHub repository (e.g. `anand-creations`) and push this folder to it.
2. In Vercel: **Add New → Project**, import the repository, and press **Deploy**.
3. In Vercel's project **Settings → Domains**, add your domain (e.g. anandcreationsexports.com)
   and follow the DNS steps it shows.

## About the inquiry form

The form opens the buyer's email app with their details and the designs they picked
already filled in, addressed to your `email`. It needs no server. If you later want
inquiries to arrive without the buyer's email app, you can connect a form service
(such as Formspree) to the `submit` function in `app/CatalogueAndInquiry.js`.

## Photos

Some photos also appear on your Etsy shop. Replace them over time with new shots
(different angle, background or styling) so buyers can't match them by reverse
image search. Only use photos you own.
