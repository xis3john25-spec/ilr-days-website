# ILR Days website

Static website (Astro) for the ILR Days iPhone app: landing page, free absence
calculator, guides, and the pages Apple needs.

## Run it on this computer

    npm install
    npm run dev        # http://localhost:4321

    npm test           # calculator gives the same numbers as the app
    npm run build      # creates the finished site in dist/
    npm run preview    # view the finished site
    npm run images     # remake icons and the sharing image from the app logo

## Where to change things

| What | File |
|---|---|
| Name, email, phone, prices, App Store status, date rules were checked | `src/lib/site.js` |
| Home page | `src/pages/index.astro` |
| Privacy, terms, support, delete account | `src/pages/` |
| Guides | `src/pages/guides/` and the list in `src/lib/site.js` |
| Colours and layout | `src/styles/global.css` |

## Live address, search engines and links

The site is live at `https://ilrdays.com` (set in `astro.config.mjs`).

1. Add the site to Google Search Console and Bing Webmaster Tools and submit
   `/sitemap.xml`. Bing matters because ChatGPT search uses its results.
2. The app links to `/privacy` and `/terms` (`ILR-Days-App/src/config.js`).
   Its paywall and sign-in screen show Apple's standard licence agreement, so
   leave `EXPO_PUBLIC_TERMS_URL` empty.
3. In App Store Connect set the privacy policy URL and support URL
   (`/support`), and put the privacy policy and Apple licence agreement links
   in the description.
4. In Google Cloud (OAuth consent screen) add the home page, privacy and terms.

The old `ilr-days.vercel.app` address redirects here (see `vercel.json`), so
links in app builds made before the move keep working.

## Admin dashboard

Open `/admin/analytics`. The login and the data come from the backend
(`ILR-Days-Backend`): `ADMIN_USERNAME` and `ADMIN_PASSWORD`. A short test
password only works on your own computer; the live backend needs at least 12
characters.

To try it with made-up data:

    cd ../ILR-Days-Backend && npm run demo      # http://localhost:4000
    cd ../ILR-Days-Website && npm run dev       # http://localhost:4321/admin/analytics

`middleware.js` runs on Vercel and counts AI and search crawlers.

## When Apple approves the app

Set `live: true` in `APP_STORE` in `src/lib/site.js`.

## Keeping facts correct

Immigration rules change. Check the GOV.UK links in `src/lib/site.js`, update
the pages, then change `RULES_CHECKED`.
