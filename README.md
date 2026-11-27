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

## When you have a domain

1. Deploy to Vercel (`vercel.json` is ready) and add the domain.
2. Set the environment variable `PUBLIC_SITE_URL` to `https://yourdomain`.
   Canonical links, the sitemap, robots.txt and llms.txt all follow it.
   Without it they point to localhost, so set it before going live.
3. Add the site to Google Search Console and Bing Webmaster Tools and submit
   `/sitemap.xml`. Bing matters because ChatGPT search uses its results.
4. In the app's `.env` set `EXPO_PUBLIC_PRIVACY_URL=https://yourdomain/privacy`
   and `EXPO_PUBLIC_TERMS_URL=https://yourdomain/terms`.
5. In App Store Connect set the privacy policy URL and support URL
   (`/support`), and put the privacy and terms links in the description.
6. In Google Cloud (OAuth consent screen) add the home page, privacy and terms.

## When Apple approves the app

Set `live: true` in `APP_STORE` in `src/lib/site.js`.

## Keeping facts correct

Immigration rules change. Check the GOV.UK links in `src/lib/site.js`, update
the pages, then change `RULES_CHECKED`.
