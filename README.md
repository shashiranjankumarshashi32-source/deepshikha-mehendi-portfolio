# DEEPSHIKHA – Bridal & Festive Mehendi Website

A responsive, multi-page portfolio website for **DEEPSHIKHA Bridal & Festive Mehendi**, Bettiah, Bihar.
Built with React, Vite and React Router.

## 1. What you need
- Node.js 18 or newer (download from https://nodejs.org)

## 2. Install and run on your computer

Open a terminal in this project folder, then run:

```bash
npm install      # install the project (one time)
npm run dev      # start the site at http://localhost:5173
```

## 3. Build for production

```bash
npm run build    # creates the final site in the dist/ folder
npm run preview  # preview the production build locally
```

## 4. Add your real photos (no code needed)

Put your photos in `public/images/portfolio/` (see `public/images/portfolio/README.txt`), then open
`src/data/portfolio.js` and, for each design:

1. Change `src: null` to the file path, for example `src: '/images/portfolio/bridal-01.jpg'`.
2. Set `sample: false` for real work by Deepshikha.

Until you add photos, each gallery tile shows a labelled "Photo coming soon" placeholder.
Reference photos that are not Deepshikha's work must be marked `sample: true`. The site then labels them
"Sample inspiration".

**Artist portrait:** save it as `public/images/artist.jpg` and replace the portrait placeholder on the
About and Home pages with an `<img src="/images/artist.jpg" alt="Deepshikha, mehendi artist" />`.

**Hero photo:** save a bridal photo as `public/images/hero.jpg`, then in `src/pages/Home.jsx` set
`const HERO_IMAGE = '/images/hero.jpg';`.

## 5. Change business details

All contact details and the WhatsApp number are in one file: `src/data/business.js`.
Services are in `src/data/services.js`.

## 6. Logo files

- `src/assets/logo/deepshikha-logo-original.png` – the logo as supplied
- `src/assets/logo/deepshikha-logo-transparent.png` – transparent background (for print and overlays)
- `src/assets/logo/deepshikha-logo-web.png` – smaller web copy used on the site
- `public/favicon.png` – browser tab icon made from the central D emblem
- `public/images/og-image.png` – social-share preview image

## 7. Visiting card and QR code

- `print/visiting-card-front.pdf` and `print/visiting-card-back.pdf` – print-ready, 3.5 × 2 inch landscape
- `print/visiting-card-front.png` and `print/visiting-card-back.png` – previews
- `public/images/whatsapp-qr.png` and `.svg` – QR code encoding `https://wa.me/916207920532`
  (tested: it decodes to the correct link)

Print at 100% scale on standard card stock. Check the print shop's bleed requirements before sending the file.

## 8. Deploy free on Vercel

1. Push this folder to a GitHub repository, or drag the folder into Vercel.
2. Go to https://vercel.com, sign in, click **Add New → Project**, and import the repository.
3. Vercel detects Vite automatically. Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**.

`vercel.json` already contains the routing rule so that direct links like `/portfolio` work after refresh.

## 9. Booking notes

- The enquiry form does not store customer data. It opens WhatsApp with the details filled in, and the
  customer presses Send.
- Prices are not listed. Every booking button asks for availability and pricing.
- The Instagram section links to the profile. It does not show a live feed.
- The Reviews page contains no testimonials. Add real reviews only when they are supplied.
