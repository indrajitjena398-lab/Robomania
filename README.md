# Robomania PMEC Website

Official website for Robomania 2K26 by Robostreaks Club, Parala Maharaja Engineering College, Berhampur.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS

## Local Development

```sh
npm install
npm run dev
```

To enable Google reCAPTCHA v3 protection when entering the website, create a `.env` file:

```sh
VITE_RECAPTCHA_SITE_KEY=your_google_recaptcha_site_key
VITE_RECAPTCHA_ALLOWED_DOMAINS=robostreakspmec.com,robomania.robostreakspmec.com
```

Verification runs automatically in the background (no checkbox and no entry button).

`VITE_RECAPTCHA_ALLOWED_DOMAINS` is optional. If set, reCAPTCHA loads only on those hostnames (and subdomains), which prevents key/domain mismatch errors on other domains like temporary preview URLs.

If this variable is not set, the website opens without reCAPTCHA verification.

## Production Build

```sh
npm run build
```

## Deploy To Vercel

1. Install Vercel CLI (one time):

```sh
npm i -g vercel
```

2. Login:

```sh
vercel login
```

3. Deploy from project root:

```sh
vercel
```

4. Deploy to production after confirming settings:

```sh
vercel --prod
```

Vercel build settings used by this project:

- Build Command: `npm run build`
- Output Directory: `dist`

Set these environment variables in Vercel Project Settings when needed:

- `VITE_RECAPTCHA_SITE_KEY`
- `VITE_RECAPTCHA_ALLOWED_DOMAINS`

For `VITE_RECAPTCHA_ALLOWED_DOMAINS`, include your production domain and Vercel preview domains if you want reCAPTCHA on previews. Example:

```sh
robostreakspmec.com,robomania.robostreakspmec.com,vercel.app
```

## Firebase Hosting

Project ID: `robomaniapmec`

```sh
firebase use robomaniapmec
firebase deploy --only hosting
```

Live URL: https://robomaniapmec.web.app
