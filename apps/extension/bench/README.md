# Head-to-head

What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), checked by hand. Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted.

Run on 2026-11-30, Prisharp 1.4.0 against Wappalyzer 6.12.9, on 40 of 40 sites.

| Tool       | Right | Wrong | Missed | Right, with a version |
| ---------- | ----- | ----- | ------ | --------------------- |
| Prisharp   | 479   | 0     | 91     | 93                    |
| Wappalyzer | 471   | 12    | 99     | 93                    |

- **Right:** found, and really on the site.
- **Wrong:** found, but not on the site: a false positive.
- **Missed:** on the site, found by the other tool only.

87 findings are still unchecked and left out of the score.

## By site

### https://vercel.com/

| Technology         | Prisharp         | Wappalyzer | Verdict   |
| ------------------ | ---------------- | ---------- | --------- |
| Next.js            | 16.5.0-canary.67 | ✓          | right     |
| Next.js App Router | ✓                |            | right     |
| React              | ✓                | ✓          | right     |
| Base UI            | ✓                | ✓          | right     |
| React Aria         | ✓                | ✓          | right     |
| Tailwind CSS       | ✓                | ✓          | right     |
| Vercel             | ✓                | ✓          | right     |
| Vercel Analytics   | ✓                | ✓          | right     |
| Sentry             | ✓                | ✓          | right     |
| Open Graph         |                  | ✓          | ignore    |
| Payload CMS        |                  | ✓          | unchecked |
| Priority Hints     |                  | ✓          | ignore    |
| PWA                |                  | ✓          | ignore    |
| Radix UI           |                  | ✓          | unchecked |
| Sift               |                  | ✓          | right     |

### https://stripe.com/

| Technology          | Prisharp | Wappalyzer | Verdict   |
| ------------------- | -------- | ---------- | --------- |
| Next.js             | 14.2.32  | 14.2.32    | right     |
| React               | ✓        | ✓          | right     |
| Three.js            | 178      | 178        | right     |
| core-js             | 3.6.5    | 3.6.5      | right     |
| Webpack             | ✓        |            | right     |
| Nginx               | ✓        | ✓          | right     |
| Sentry              | ✓        | ✓          | right     |
| Amazon S3           |          | ✓          | unchecked |
| Amazon Web Services |          | ✓          | unchecked |
| Cart Functionality  |          | ✓          | ignore    |
| Google Analytics    |          | ✓          | unchecked |
| Open Graph          |          | ✓          | ignore    |
| Priority Hints      |          | ✓          | ignore    |

### https://linear.app/

| Technology        | Prisharp | Wappalyzer | Verdict   |
| ----------------- | -------- | ---------- | --------- |
| Next.js           | 1.4.5    | 1.4.5      | right     |
| React             | ✓        | ✓          | right     |
| MobX              | ✓        | ✓          | right     |
| Base UI           | ✓        |            | right     |
| styled-components | 6.1.24   | 6.1.24     | right     |
| Cloudflare        | ✓        |            | right     |
| Sentry            | ✓        | ✓          | right     |
| Framer Motion     |          | ✓          | unchecked |
| Open Graph        |          | ✓          | ignore    |
| PostHog           |          | ✓          | unchecked |
| Priority Hints    |          | ✓          | ignore    |
| PWA               |          | ✓          | ignore    |

### https://github.com/

| Technology          | Prisharp | Wappalyzer | Verdict   |
| ------------------- | -------- | ---------- | --------- |
| React Router        | 8        | 8          | right     |
| Contentful          | ✓        |            | right     |
| React               | ✓        | ✓          | right     |
| Lit                 | 1.3.0    | 1.3.0      | right     |
| Turbo               | ✓        | ✓          | right     |
| Three.js            | 148      | 148        | right     |
| Amazon S3           |          | ✓          | unchecked |
| Amazon Web Services |          | ✓          | unchecked |
| daisyUI             |          | ✓          | wrong     |
| GitHub Pages        |          | ✓          | wrong     |
| GSAP                |          | ✓          | unchecked |
| Open Graph          |          | ✓          | ignore    |
| Priority Hints      |          | ✓          | ignore    |
| PWA                 |          | ✓          | ignore    |
| Tailwind CSS        |          | ✓          | wrong     |

### https://www.notion.com/

| Technology                   | Prisharp | Wappalyzer | Verdict   |
| ---------------------------- | -------- | ---------- | --------- |
| Next.js                      | 16.4.6   | 16.4.6     | right     |
| Contentful                   | ✓        |            | right     |
| React                        | ✓        | ✓          | right     |
| core-js                      | 3.32.2   | 3.32.2     | right     |
| Turbopack                    | ✓        | ✓          | right     |
| Vercel                       | ✓        |            | right     |
| Cloudflare                   | ✓        |            | right     |
| Google Analytics             | ✓        | GA4        | right     |
| Microsoft Clarity            | ✓        | ✓          | right     |
| Marketo                      | ✓        | 165        | right     |
| Sentry                       | ✓        | ✓          | right     |
| Vercel Speed Insights        | ✓        |            | right     |
| Google Tag Manager           | ✓        | ✓          | right     |
| Facebook Pixel               | 2.9.441  | 2.9.441    | right     |
| LinkedIn Insight Tag         | ✓        | ✓          | right     |
| Microsoft Advertising        | ✓        | ✓          | right     |
| Google Ads                   | ✓        |            | right     |
| X Pixel                      | ✓        | ✓          | right     |
| Amazon Web Services          |          | ✓          | right     |
| Base UI                      |          | ✓          | unchecked |
| DoubleClick Floodlight       |          | ✓          | unchecked |
| Naver Analytics              |          | ✓          | right     |
| Open Graph                   |          | ✓          | ignore    |
| OpenAI Ads Measurement Pixel |          | ✓          | right     |
| Priority Hints               |          | ✓          | ignore    |
| PyScript                     |          | ✓          | wrong     |
| Python                       |          | ✓          | ignore    |
| Statsig                      |          | 3.33.3     | right     |
| Tailwind CSS                 |          | ✓          | unchecked |
| Transcend                    |          | ✓          | right     |

### https://www.figma.com/

| Technology            | Prisharp | Wappalyzer | Verdict   |
| --------------------- | -------- | ---------- | --------- |
| Next.js               | 15.5.24  | 15.5.24    | right     |
| Next.js App Router    | ✓        |            | right     |
| Sanity                | ✓        | ✓          | right     |
| React                 | ✓        | ✓          | right     |
| Emotion               | ✓        | ✓          | right     |
| Webpack               | ✓        |            | right     |
| Netlify               | ✓        | ✓          | right     |
| Amazon Web Services   | ✓        | ✓          | right     |
| Amazon CloudFront     | ✓        | ✓          | right     |
| Sign in with Google   | ✓        | ✓          | right     |
| Sentry                | ✓        | ✓          | right     |
| Vimeo                 | ✓        |            | right     |
| Framer Motion         |          | ✓          | unchecked |
| HTTP/3                |          | ✓          | ignore    |
| Microsoft Advertising |          | ✓          | unchecked |
| Open Graph            |          | ✓          | ignore    |
| Priority Hints        |          | ✓          | ignore    |
| PWA                   |          | ✓          | ignore    |
| Statsig               |          | 3.29.1     | right     |

### https://supabase.com/

| Technology            | Prisharp | Wappalyzer | Verdict   |
| --------------------- | -------- | ---------- | --------- |
| Next.js               | 16.4.6   | 16.4.6     | right     |
| Next.js App Router    | ✓        |            | right     |
| React                 | ✓        | ✓          | right     |
| Base UI               | ✓        |            | right     |
| Radix UI              | ✓        | ✓          | right     |
| React Aria            | ✓        |            | right     |
| Tailwind CSS          | 4.2.4    | ✓          | right     |
| Lucide                | ✓        | ✓          | right     |
| Webpack               | ✓        |            | right     |
| Vercel                | ✓        |            | right     |
| Google Analytics      | ✓        | GA4        | right     |
| Sentry                | ✓        | ✓          | right     |
| Google Tag Manager    | ✓        | ✓          | right     |
| Microsoft Advertising | ✓        |            | right     |
| Usercentrics          | ✓        |            | right     |
| Framer Motion         |          | ✓          | unchecked |
| Monaco Editor         |          | ✓          | unchecked |
| Open Graph            |          | ✓          | ignore    |
| PostgreSQL            |          | ✓          | ignore    |
| PostHog               |          | ✓          | unchecked |
| Priority Hints        |          | ✓          | ignore    |
| PWA                   |          | ✓          | ignore    |
| shadcn/ui             |          | ✓          | unchecked |
| Supabase              |          | ✓          | unchecked |

### https://posthog.com/

| Technology      | Prisharp | Wappalyzer | Verdict   |
| --------------- | -------- | ---------- | --------- |
| Gatsby          | 4.25.9   | 4.25.9     | right     |
| React           | ✓        | ✓          | right     |
| core-js         | 3.45.1   | 3.45.1     | right     |
| Prism           | ✓        | ✓          | right     |
| Radix UI        | ✓        | ✓          | right     |
| Tailwind CSS    | 3.4.17   | ✓          | right     |
| Webpack         | ✓        | ✓          | right     |
| Vercel          | ✓        | ✓          | right     |
| Cloudinary      | ✓        | ✓          | right     |
| PostHog         | ✓        | ✓          | right     |
| Bootstrap       |          | ✓          | wrong     |
| Framer Motion   |          | ✓          | unchecked |
| Naver Analytics |          | ✓          | unchecked |
| Open Graph      |          | ✓          | ignore    |
| Priority Hints  |          | ✓          | ignore    |
| PWA             |          | ✓          | ignore    |
| RSS             |          | ✓          | ignore    |
| Strapi          |          | ✓          | unchecked |

### https://clerk.com/

| Technology             | Prisharp | Wappalyzer | Verdict   |
| ---------------------- | -------- | ---------- | --------- |
| Next.js                | 16.4.6   | 16.4.6     | right     |
| Next.js App Router     | ✓        |            | right     |
| React                  | ✓        | ✓          | right     |
| Radix UI               | ✓        | ✓          | right     |
| React Aria             | ✓        | ✓          | right     |
| Tailwind CSS           | ✓        | ✓          | right     |
| Turbopack              | ✓        | ✓          | right     |
| Vercel                 | ✓        |            | right     |
| Clerk                  | 6.48.1   | ✓          | right     |
| Google Analytics       | ✓        | ✓          | right     |
| PostHog                | ✓        | ✓          | right     |
| Vercel Speed Insights  | ✓        |            | right     |
| Google Tag Manager     | ✓        | ✓          | right     |
| LinkedIn Insight Tag   | ✓        | ✓          | right     |
| Google Ads             | ✓        |            | right     |
| Reddit Pixel           | ✓        | ✓          | right     |
| X Pixel                | ✓        | ✓          | right     |
| Bootstrap              |          | ✓          | wrong     |
| DoubleClick Floodlight |          | ✓          | unchecked |
| Framer Motion          |          | ✓          | unchecked |
| Monaco Editor          |          | ✓          | unchecked |
| Open Graph             |          | ✓          | ignore    |
| Priority Hints         |          | ✓          | ignore    |
| RSS                    |          | ✓          | ignore    |

### https://resend.com/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| Next.js            | 16.4.6   | 16.4.6     | right     |
| Next.js App Router | ✓        |            | right     |
| React              | ✓        | ✓          | right     |
| Three.js           | 149      | 149        | right     |
| core-js            | 3.49.0   | 3.49.0     | right     |
| Prism              | ✓        | ✓          | right     |
| Base UI            | ✓        | ✓          | right     |
| React Aria         | ✓        |            | right     |
| Tailwind CSS       | ✓        | ✓          | right     |
| Turbopack          | ✓        | ✓          | right     |
| Vercel             | ✓        |            | right     |
| Datadog RUM        | 7.5.0    | ✓          | right     |
| Framer Motion      |          | ✓          | unchecked |
| Open Graph         |          | ✓          | ignore    |
| PostHog            |          | ✓          | right     |
| Priority Hints     |          | ✓          | ignore    |
| RSS                |          | ✓          | ignore    |

### https://react.dev/

| Technology         | Prisharp | Wappalyzer | Verdict |
| ------------------ | -------- | ---------- | ------- |
| Next.js            | 15.1.12  | 15.1.12    | right   |
| React              | ✓        | ✓          | right   |
| Tailwind CSS       | 3.4.1    | ✓          | right   |
| Webpack            | ✓        |            | right   |
| Vercel             | ✓        | ✓          | right   |
| Google Analytics   | ✓        | GA4        | right   |
| Google Tag Manager | ✓        | ✓          | right   |
| Algolia            | ✓        | ✓          | right   |
| Algolia DocSearch  | ✓        | ✓          | right   |
| Open Graph         |          | ✓          | ignore  |
| PWA                |          | ✓          | ignore  |
| RSS                |          | ✓          | ignore  |

### https://nextjs.org/docs

| Technology         | Prisharp         | Wappalyzer | Verdict |
| ------------------ | ---------------- | ---------- | ------- |
| Next.js            | 16.5.0-canary.67 | ✓          | right   |
| Next.js App Router | ✓                |            | right   |
| Fumadocs           | ✓                |            | right   |
| React              | ✓                | ✓          | right   |
| Base UI            | ✓                | ✓          | right   |
| Radix UI           | ✓                | ✓          | right   |
| shadcn/ui          | ✓                |            | right   |
| React Aria         | ✓                | ✓          | right   |
| Tailwind CSS       | ✓                | ✓          | right   |
| Turbopack          | ✓                | ✓          | right   |
| Vercel             | ✓                | ✓          | right   |
| Vercel Analytics   | ✓                | ✓          | right   |
| HTTP/3             |                  | ✓          | ignore  |
| Leafly             |                  | ✓          | wrong   |
| Open Graph         |                  | ✓          | ignore  |
| Priority Hints     |                  | ✓          | ignore  |

### https://docs.astro.build/

| Technology        | Prisharp | Wappalyzer | Verdict |
| ----------------- | -------- | ---------- | ------- |
| Astro             | 7.4.2    | 7.4.2      | right   |
| Starlight         | 0.42.7   | 0.42.7     | right   |
| Preact            | ✓        |            | right   |
| Vite              | ✓        |            | right   |
| Rolldown          | ✓        |            | right   |
| Cloudflare        | ✓        | ✓          | right   |
| Fathom            | ✓        | ✓          | right   |
| Algolia           | ✓        |            | right   |
| Algolia DocSearch | ✓        |            | right   |
| Open Graph        |          | ✓          | ignore  |

### https://tailwindcss.com/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| Next.js            | 16.2.6   | 16.2.6     | right     |
| Next.js App Router | ✓        |            | right     |
| React              | ✓        | ✓          | right     |
| Headless UI        | ✓        | ✓          | right     |
| Tailwind CSS       | ✓        | ✓          | right     |
| Turbopack          | ✓        | ✓          | right     |
| Vercel             | ✓        |            | right     |
| Cloudflare         | ✓        |            | right     |
| Google Analytics   | ✓        | GA4        | right     |
| Google Tag Manager | ✓        | ✓          | right     |
| Algolia            |          | ✓          | right     |
| Algolia DocSearch  |          | ✓          | right     |
| Base UI            |          | ✓          | unchecked |
| Framer Motion      |          | ✓          | unchecked |
| Open Graph         |          | ✓          | ignore    |
| Priority Hints     |          | ✓          | ignore    |
| PWA                |          | ✓          | ignore    |
| RSS                |          | ✓          | ignore    |

### https://vite.dev/

| Technology        | Prisharp | Wappalyzer | Verdict |
| ----------------- | -------- | ---------- | ------- |
| VitePress         | 2.0.0    | ✓          | right   |
| Vue               | ✓        | ✓          | right   |
| Tailwind CSS      | ✓        | ✓          | right   |
| Vite              | ✓        | ✓          | right   |
| Netlify           | ✓        | ✓          | right   |
| Algolia           | ✓        |            | right   |
| Algolia DocSearch | ✓        |            | right   |
| Google Fonts      |          | ✓          | wrong   |
| Open Graph        |          | ✓          | ignore  |
| RSS               |          | ✓          | ignore  |

### https://developer.mozilla.org/

| Technology                  | Prisharp | Wappalyzer | Verdict |
| --------------------------- | -------- | ---------- | ------- |
| Lit                         | 4.2.0    | 3.3.3      | right   |
| Fastly                      | ✓        | ✓          | right   |
| Google Cloud                |          | ✓          | right   |
| Google Cloud Load Balancing |          | ✓          | right   |
| Google Cloud Storage        |          | ✓          | right   |
| Google Cloud Trace          |          | ✓          | right   |
| Priority Hints              |          | ✓          | ignore  |
| PWA                         |          | ✓          | ignore  |
| RSS                         |          | ✓          | ignore  |
| Varnish                     |          | 1.1        | right   |

### https://svelte.dev/

| Technology       | Prisharp | Wappalyzer | Verdict |
| ---------------- | -------- | ---------- | ------- |
| SvelteKit        | ✓        | ✓          | right   |
| Svelte           | 5        | ✓          | right   |
| Vite             | ✓        | ✓          | right   |
| Vercel           | ✓        | ✓          | right   |
| Vercel Analytics | ✓        | ✓          | right   |
| Priority Hints   |          | ✓          | ignore  |
| PWA              |          | ✓          | ignore  |

### https://vuejs.org/

| Technology        | Prisharp | Wappalyzer | Verdict |
| ----------------- | -------- | ---------- | ------- |
| VitePress         | 2.0.0    | ✓          | right   |
| Vue               | ✓        | ✓          | right   |
| Google Fonts      | ✓        |            | right   |
| Vite              | ✓        | ✓          | right   |
| Netlify           | ✓        | ✓          | right   |
| Fathom            | ✓        | ✓          | right   |
| Algolia           | ✓        |            | right   |
| Algolia DocSearch | ✓        |            | right   |
| Open Graph        |          | ✓          | ignore  |

### https://www.allbirds.com/

| Technology         | Prisharp    | Wappalyzer | Verdict   |
| ------------------ | ----------- | ---------- | --------- |
| Shopify            | ✓           | ✓          | right     |
| React              | ✓           |            | right     |
| Vue                | 3.5.31      | ✓          | right     |
| core-js            | 2.6.12      | 2.6.12     | right     |
| Swiper             | ✓           | ✓          | right     |
| Tailwind CSS       | ✓           | ✓          | right     |
| Google Fonts       | ✓           | ✓          | right     |
| Webpack            | ✓           |            | right     |
| Cloudflare         | ✓           |            | right     |
| Google Analytics   | ✓           | ✓          | right     |
| Microsoft Clarity  | 0.8.80-beta | ✓          | right     |
| Google Tag Manager | ✓           | ✓          | right     |
| Elevar             | ✓           |            | right     |
| OneTrust           | ✓           | ✓          | right     |
| Attentive          | ✓           | ✓          | right     |
| Apple Pay          |             | ✓          | right     |
| Datadog RUM        |             | ✓          | unchecked |
| Framer Motion      |             | ✓          | unchecked |
| GSAP               |             | ✓          | unchecked |
| Open Graph         |             | ✓          | ignore    |
| PayPal             |             | ✓          | unchecked |
| Priority Hints     |             | ✓          | ignore    |
| Shop Pay           |             | ✓          | unchecked |

### https://www.gymshark.com/

| Technology            | Prisharp | Wappalyzer | Verdict   |
| --------------------- | -------- | ---------- | --------- |
| Next.js               | 15.5.28  | 15.5.28    | right     |
| Contentful            | ✓        |            | right     |
| Shopify               | ✓        | ✓          | right     |
| React                 | ✓        | ✓          | right     |
| core-js               | 3.32.2   | 3.32.2     | right     |
| Webpack               | ✓        |            | right     |
| Amazon Web Services   | ✓        |            | right     |
| Amazon CloudFront     | ✓        |            | right     |
| Google Analytics      | ✓        | ✓          | right     |
| mParticle             | ✓        | 2.3        | right     |
| Dynamic Yield         | ✓        |            | right     |
| Datadog RUM           | 6.7.0    | ✓          | right     |
| Google Tag Manager    | ✓        | ✓          | right     |
| Facebook Pixel        | 2.9.441  | 2.9.441    | right     |
| Microsoft Advertising | ✓        |            | right     |
| Algolia               | ✓        | ✓          | right     |
| OneTrust              | ✓        | ✓          | right     |
| Intercom              | ✓        | ✓          | right     |
| Braze                 | ✓        | ✓          | right     |
| Afterpay              |          | ✓          | unchecked |
| Cart Functionality    |          | ✓          | ignore    |
| Loop Returns          |          | ✓          | unchecked |
| Open Graph            |          | ✓          | ignore    |
| PWA                   |          | ✓          | ignore    |

### https://kyliecosmetics.com/

| Technology                | Prisharp | Wappalyzer | Verdict   |
| ------------------------- | -------- | ---------- | --------- |
| Shopify                   | ✓        | ✓          | right     |
| Nosto                     | ✓        | ✓          | right     |
| Vue                       | 3.5.38   | ✓          | right     |
| Lit                       | 4.2.2    | 3.3.3      | right     |
| core-js                   | 3.37.0   | 3.37.0     | right     |
| Swiper                    | ✓        | ✓          | right     |
| Google Fonts              | ✓        | ✓          | right     |
| Webpack                   | ✓        |            | right     |
| Cloudflare                | ✓        | ✓          | right     |
| jsDelivr                  | ✓        | ✓          | right     |
| Klarna                    | ✓        | ✓          | right     |
| Recharge                  | ✓        | ✓          | right     |
| Google Analytics          | ✓        | GA4        | right     |
| Sentry                    | ✓        | ✓          | right     |
| Google Tag Manager        | ✓        | ✓          | right     |
| Facebook Pixel            | 2.9.441  | 2.9.441    | right     |
| TikTok Pixel              | ✓        | ✓          | right     |
| Microsoft Advertising     | ✓        | ✓          | right     |
| Google Ads                | ✓        |            | right     |
| Pinterest Tag             | ✓        | ✓          | right     |
| Snap Pixel                | ✓        |            | right     |
| Reddit Pixel              | ✓        | ✓          | right     |
| ShopMy                    | ✓        |            | right     |
| OneTrust                  | ✓        | ✓          | right     |
| Yotpo                     | ✓        | ✓          | right     |
| Bazaarvoice               | ✓        | ✓          | right     |
| Klaviyo                   | ✓        | ✓          | right     |
| Attentive                 | ✓        | ✓          | right     |
| AB Tasty                  |          | ✓          | right     |
| Afterpay                  |          | ✓          | unchecked |
| Amazon S3                 |          | ✓          | right     |
| Amazon Web Services       |          | ✓          | right     |
| Apple Pay                 |          | ✓          | right     |
| Cart Functionality        |          | ✓          | ignore    |
| DoubleClick Floodlight    |          | ✓          | right     |
| Firework                  |          | ✓          | right     |
| Font Awesome              |          | ✓          | unchecked |
| Forter                    |          | ✓          | right     |
| Foursixty                 |          | ✓          | right     |
| Global-e                  |          | ✓          | right     |
| HTTP/3                    |          | ✓          | ignore    |
| Instant.Page              |          | ✓          | right     |
| ip-api                    |          | ✓          | right     |
| Klaviyo Reviews           |          | ✓          | right     |
| LazySizes                 |          | ✓          | unchecked |
| Open Graph                |          | ✓          | ignore    |
| PayPal                    |          | ✓          | unchecked |
| Priority Hints            |          | ✓          | ignore    |
| Rakuten                   |          | ✓          | right     |
| Rakuten Advertising       |          | ✓          | right     |
| Shop Pay                  |          | ✓          | unchecked |
| theTradeDesk              |          | ✓          | right     |
| Treasure Data             |          | 4.1.0      | right     |
| Venmo                     |          | ✓          | right     |
| Yotpo Loyalty & Referrals |          | ✓          | right     |

### https://www.nike.com/

| Technology                   | Prisharp | Wappalyzer | Verdict   |
| ---------------------------- | -------- | ---------- | --------- |
| Next.js                      | 15.5.11  | 15.5.11    | right     |
| React                        | 18.3.1   | 18.3.1     | right     |
| core-js                      | 3.47.0   | 3.47.0     | right     |
| Lodash                       | 4.17.21  | 4.17.21    | right     |
| Bootstrap                    | ✓        | ✓          | right     |
| Emotion                      | ✓        | ✓          | right     |
| Webpack                      | ✓        |            | right     |
| Akamai                       | ✓        | ✓          | right     |
| Google Analytics             | ✓        | GA4        | right     |
| New Relic                    | 1.324.1  | ✓          | right     |
| Akamai mPulse                | ✓        | ✓          | right     |
| Google Tag Manager           | ✓        | ✓          | right     |
| Amazon Ads                   | ✓        | ✓          | right     |
| Facebook Pixel               | 2.9.441  | 2.9.441    | right     |
| TikTok Pixel                 | ✓        | ✓          | right     |
| Microsoft Advertising        | ✓        | ✓          | right     |
| Pinterest Tag                | ✓        | ✓          | right     |
| Snap Pixel                   | ✓        |            | right     |
| Reddit Pixel                 | ✓        | ✓          | right     |
| Video.js                     | ✓        | ✓          | right     |
| Akamai Bot Manager           |          | ✓          | unchecked |
| Amazon Web Services          |          | ✓          | unchecked |
| Amazon Webstore              |          | ✓          | wrong     |
| Boomerang                    |          | ✓          | right     |
| Cart Functionality           |          | ✓          | ignore    |
| cdnjs                        |          | ✓          | unchecked |
| Cloudflare                   |          | ✓          | unchecked |
| Kasada                       |          | ✓          | right     |
| Open Graph                   |          | ✓          | ignore    |
| OpenAI Ads Measurement Pixel |          | ✓          | right     |
| Radix UI                     |          | ✓          | right     |
| theTradeDesk                 |          | ✓          | right     |
| Zipkin                       |          | ✓          | right     |

### https://www.ikea.com/

| Technology | Prisharp | Wappalyzer | Verdict |
| ---------- | -------- | ---------- | ------- |
| Astro      | ✓        | ✓          | right   |
| Svelte     | 5        | ✓          | right   |
| Vite       | ✓        |            | right   |
| Rolldown   | ✓        |            | right   |
| Cloudflare | ✓        | ✓          | right   |
| Sentry     | ✓        | 9.12.0     | right   |
| OneTrust   | ✓        | ✓          | right   |
| HTTP/3     |          | ✓          | ignore  |
| Open Graph |          | ✓          | ignore  |

### https://www.etsy.com/

| Technology | Prisharp | Wappalyzer | Verdict |
| ---------- | -------- | ---------- | ------- |
| Fastly     | ✓        | ✓          | right   |
| DataDome   | ✓        | ✓          | right   |
| HTTP/3     |          | ✓          | ignore  |
| Varnish    |          | 1.1        | right   |

### https://www.theverge.com/

| Technology                       | Prisharp | Wappalyzer | Verdict   |
| -------------------------------- | -------- | ---------- | --------- |
| Next.js                          | 16.3.0   | 16.3.0     | right     |
| WordPress                        | ✓        | ✓          | right     |
| React                            | ✓        | ✓          | right     |
| MobX                             | ✓        | ✓          | right     |
| core-js                          | 3.36.1   | 3.36.1     | right     |
| PhotoSwipe                       | ✓        |            | right     |
| Headless UI                      | ✓        | ✓          | right     |
| Turbopack                        | ✓        | ✓          | right     |
| Webpack                          | ✓        |            | right     |
| Fastly                           | ✓        |            | right     |
| cdnjs                            | ✓        | ✓          | right     |
| Google Analytics                 | ✓        | GA4        | right     |
| Parse.ly                         | 2.3.0    | ✓          | right     |
| Comscore                         | ✓        | ✓          | right     |
| Sentry                           | ✓        | ✓          | right     |
| Google Tag Manager               | ✓        | ✓          | right     |
| Google Publisher Tag             | ✓        | ✓          | right     |
| Prebid.js                        | 11.37.0  | 11.37.0    | right     |
| Amazon Ads                       | ✓        | ✓          | right     |
| Facebook Pixel                   | 2.9.441  | 2.9.441    | right     |
| Google Ads                       | ✓        |            | right     |
| Permutive                        | ✓        | ✓          | right     |
| X Pixel                          | ✓        | ✓          | right     |
| DoubleVerify                     | ✓        |            | right     |
| LiveRamp                         | ✓        |            | right     |
| Magnite                          | ✓        | ✓          | right     |
| Blockthrough                     | ✓        |            | right     |
| Zephr                            | 1.9.1    |            | right     |
| reCAPTCHA                        | ✓        | ✓          | right     |
| OneTrust                         | ✓        | ✓          | right     |
| Coral                            | ✓        |            | right     |
| 33Across                         |          | ✓          | right     |
| Admiral                          |          | ✓          | right     |
| Amazon ALB                       |          | ✓          | unchecked |
| Amazon Web Services              |          | ✓          | unchecked |
| AppNexus                         |          | ✓          | right     |
| Cloudflare                       |          | ✓          | unchecked |
| Concert                          |          | ✓          | right     |
| Criteo                           |          | ✓          | right     |
| DoubleClick Floodlight           |          | ✓          | unchecked |
| DoubleClick for Publishers (DFP) |          | ✓          | right     |
| Index Exchange                   |          | ✓          | right     |
| MySQL                            |          | ✓          | ignore    |
| Open Graph                       |          | ✓          | ignore    |
| OpenX                            |          | ✓          | right     |
| PHP                              |          | ✓          | ignore    |
| Priority Hints                   |          | ✓          | ignore    |
| PubMatic                         |          | ✓          | right     |
| RSS                              |          | ✓          | ignore    |
| Sailthru                         |          | ✓          | right     |
| SHE Media                        |          | ✓          | unchecked |
| Shopify                          |          | ✓          | unchecked |
| Tailwind CSS                     |          | ✓          | unchecked |
| Tapad                            |          | ✓          | right     |
| TripleLift                       |          | ✓          | right     |
| Vox Media                        |          | ✓          | ignore    |
| WordPress Multisite              |          | ✓          | right     |

### https://www.nytimes.com/

| Technology | Prisharp | Wappalyzer | Verdict |
| ---------- | -------- | ---------- | ------- |
| Fastly     | ✓        | ✓          | right   |
| DataDome   | ✓        | ✓          | right   |

### https://www.bbc.com/

| Technology             | Prisharp | Wappalyzer | Verdict   |
| ---------------------- | -------- | ---------- | --------- |
| Next.js                | 16.2.6   | 16.2.6     | right     |
| React                  | ✓        | ✓          | right     |
| core-js                | 3.10.2   | 3.10.2     | right     |
| styled-components      | 6.1.19   | 6.1.19     | right     |
| Turbopack              | ✓        | ✓          | right     |
| Fastly                 | ✓        |            | right     |
| Google Analytics       | ✓        | ✓          | right     |
| Chartbeat              | ✓        | ✓          | right     |
| Comscore               | ✓        | ✓          | right     |
| Cxense                 | ✓        | ✓          | right     |
| mParticle              | ✓        | ✓          | right     |
| Optimizely             | ✓        | ✓          | right     |
| SpeedCurve             | ✓        | 4.5.3      | right     |
| Google Tag Manager     | ✓        | ✓          | right     |
| Google Publisher Tag   | ✓        | ✓          | right     |
| Google Ads             | ✓        |            | right     |
| Permutive              | ✓        | ✓          | right     |
| DoubleVerify           | ✓        |            | right     |
| Piano                  | ✓        | ✓          | right     |
| reCAPTCHA              | ✓        | ✓          | right     |
| Sourcepoint            | ✓        |            | right     |
| AdRoll                 |          | ✓          | unchecked |
| Amazon Web Services    |          | ✓          | unchecked |
| Bootstrap              |          | ✓          | wrong     |
| CUE                    |          | ✓          | unchecked |
| DoubleClick Floodlight |          | ✓          | unchecked |
| Font Awesome           |          | ✓          | unchecked |
| Fourthwall             |          | ✓          | wrong     |
| Integral Ad Science    |          | ✓          | unchecked |
| Kaltura                |          | ✓          | unchecked |
| Open Graph             |          | ✓          | ignore    |
| Priority Hints         |          | ✓          | ignore    |
| PWA                    |          | ✓          | ignore    |
| RequireJS              |          | 2.0.5      | right     |
| RxJS                   |          | ✓          | unchecked |
| Shopify                |          | ✓          | unchecked |
| Taboola                |          | ✓          | unchecked |

### https://www.theguardian.com/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| Preact             | ✓        | ✓          | right     |
| core-js            | 3.10.2   | 3.10.2     | right     |
| Emotion            | ✓        | ✓          | right     |
| Webpack            | ✓        |            | right     |
| Sourcepoint        | ✓        |            | right     |
| Adjust             |          | ✓          | unchecked |
| Cart Functionality |          | ✓          | ignore    |
| HTTP/3             |          | ✓          | ignore    |
| Polyfill           |          | 3          | right     |
| PWA                |          | ✓          | ignore    |
| RSS                |          | ✓          | ignore    |

### https://techcrunch.com/

| Technology                       | Prisharp | Wappalyzer | Verdict   |
| -------------------------------- | -------- | ---------- | --------- |
| WordPress                        | 6.9.12   | 6.9.12     | right     |
| Yoast SEO                        | ✓        | ✓          | right     |
| Preact                           | ✓        | ✓          | right     |
| jQuery                           | 3.7.1    | 3.7.1      | right     |
| jQuery Migrate                   | 3.4.1    | 3.4.1      | right     |
| core-js                          | 3.38.0   | 3.38.0     | right     |
| Webpack                          | ✓        |            | right     |
| Cloudflare                       | ✓        | ✓          | right     |
| unpkg                            | ✓        | ✓          | right     |
| Google Analytics                 | ✓        | GA4        | right     |
| Microsoft Clarity                | 0.8.77   | 0.8.77     | right     |
| HubSpot Analytics                | ✓        | ✓          | right     |
| Parse.ly                         | 2.3.0    | ✓          | right     |
| Comscore                         | ✓        | ✓          | right     |
| Google Tag Manager               | ✓        | ✓          | right     |
| Google Publisher Tag             | ✓        | ✓          | right     |
| Facebook Pixel                   | 2.9.441  | 2.9.441    | right     |
| LinkedIn Insight Tag             | ✓        | ✓          | right     |
| Google Ads                       | ✓        |            | right     |
| Cloudflare Turnstile             | ✓        | ✓          | right     |
| reCAPTCHA                        | ✓        | ✓          | right     |
| Funding Choices                  | ✓        | ✓          | right     |
| HubSpot Forms                    | ✓        |            | right     |
| Admiral                          |          | ✓          | right     |
| Amazon Ads                       |          | ✓          | right     |
| Bidmatic                         |          | 1.3.4      | unchecked |
| DoubleClick Floodlight           |          | ✓          | unchecked |
| DoubleClick for Publishers (DFP) |          | ✓          | right     |
| HTTP/3                           |          | ✓          | ignore    |
| Index Exchange                   |          | ✓          | right     |
| LiveIntent                       |          | ✓          | right     |
| MySQL                            |          | ✓          | ignore    |
| Open Graph                       |          | ✓          | ignore    |
| HUMAN                            |          | ✓          | right     |
| PHP                              |          | ✓          | ignore    |
| Priority Hints                   |          | ✓          | ignore    |
| PubMatic                         |          | ✓          | right     |
| RSS                              |          | ✓          | ignore    |
| Sailthru                         |          | ✓          | right     |
| Twitter Emoji (Twemoji)          |          | ✓          | right     |
| web-vitals                       |          | 4          | unchecked |
| WordPress VIP                    |          | ✓          | right     |

### https://www.wired.com/

| Technology             | Prisharp | Wappalyzer | Verdict   |
| ---------------------- | -------- | ---------- | --------- |
| React                  | ✓        |            | right     |
| Preact                 | ✓        | ✓          | right     |
| Lit                    | 4.0.6    | 3.1.4      | right     |
| core-js                | 3.35.1   | 3.35.1     | right     |
| styled-components      | 6.3.8    | 6.3.8      | right     |
| Webpack                | ✓        |            | right     |
| Parcel                 | ✓        | ✓          | right     |
| Cloudflare             | ✓        | ✓          | right     |
| Amazon Web Services    | ✓        | ✓          | right     |
| Amazon CloudFront      | ✓        | ✓          | right     |
| cdnjs                  | ✓        | ✓          | right     |
| Google Analytics       | ✓        | GA4        | right     |
| Snowplow               | ✓        | ✓          | right     |
| Parse.ly               | 2.3.0    | ✓          | right     |
| Comscore               | ✓        | ✓          | right     |
| Google Tag Manager     | ✓        | ✓          | right     |
| Google Publisher Tag   | ✓        | ✓          | right     |
| Prebid.js              | 11.51.0  | 11.51.0    | right     |
| Amazon Ads             | ✓        | ✓          | right     |
| Facebook Pixel         | 2.9.441  | 2.9.441    | right     |
| TikTok Pixel           | ✓        | ✓          | right     |
| LinkedIn Insight Tag   | ✓        | ✓          | right     |
| Microsoft Advertising  | ✓        | ✓          | right     |
| Google Ads             | ✓        |            | right     |
| Snap Pixel             | ✓        |            | right     |
| Reddit Pixel           | ✓        | ✓          | right     |
| Permutive              | ✓        | ✓          | right     |
| X Pixel                | ✓        | ✓          | right     |
| Integral Ad Science    | ✓        | ✓          | right     |
| Gladly                 | ✓        | ✓          | right     |
| Wunderkind             | ✓        | ✓          | right     |
| Boomerang              |          | ✓          | right     |
| DoubleClick Floodlight |          | ✓          | right     |
| FingerprintJS          |          | ✓          | unchecked |
| Firework               |          | ✓          | unchecked |
| Sign in with Google    |          | ✓          | unchecked |
| HTTP/3                 |          | ✓          | ignore    |
| Index Exchange         |          | ✓          | right     |
| Open Graph             |          | ✓          | ignore    |
| OpenX                  |          | ✓          | right     |
| Priority Hints         |          | ✓          | ignore    |
| PubMatic               |          | ✓          | right     |
| reCAPTCHA              |          | ✓          | unchecked |
| Rokt                   |          | ✓          | right     |
| RSS                    |          | ✓          | ignore    |
| Magnite                |          | ✓          | right     |
| Sailthru               |          | ✓          | right     |
| Skimlinks              |          | ✓          | right     |
| SWC                    |          | ✓          | unchecked |
| theTradeDesk           |          | ✓          | right     |
| Treasure Data          |          | 2.2.0      | right     |
| TripleLift             |          | ✓          | right     |
| web-vitals             |          | ✓          | unchecked |

### https://wordpress.org/news/

| Technology         | Prisharp | Wappalyzer | Verdict |
| ------------------ | -------- | ---------- | ------- |
| WordPress          | 7.3      | 7.3        | right   |
| Jetpack            | ✓        | ✓          | right   |
| Preact             | ✓        | ✓          | right   |
| core-js            | 3.39.0   | 3.39.0     | right   |
| Nginx              | ✓        | ✓          | right   |
| Google Analytics   | ✓        | GA4        | right   |
| Google Tag Manager | ✓        | ✓          | right   |
| MySQL              |          | ✓          | ignore  |
| Open Graph         |          | ✓          | ignore  |
| PHP                |          | ✓          | ignore  |
| Priority Hints     |          | ✓          | ignore  |
| RSS                |          | ✓          | ignore  |

### https://ghost.org/

| Technology    | Prisharp | Wappalyzer | Verdict   |
| ------------- | -------- | ---------- | --------- |
| Hugo          | 0.119.0  | 0.119.0    | right     |
| Alpine.js     | 3.10.0   | 3.10.0     | right     |
| Tailwind CSS  | 4.3.5    | ✓          | right     |
| Netlify       | ✓        | ✓          | right     |
| FirstPromoter |          | ✓          | right     |
| Open Graph    |          | ✓          | ignore    |
| Plausible     |          | ✓          | unchecked |

### https://blog.cloudflare.com/

| Technology               | Prisharp | Wappalyzer | Verdict   |
| ------------------------ | -------- | ---------- | --------- |
| Astro                    | ✓        | ✓          | right     |
| React                    | ✓        | ✓          | right     |
| Radix UI                 | ✓        | ✓          | right     |
| Tailwind CSS             | 4.3.3    | ✓          | right     |
| Vite                     | ✓        |            | right     |
| Cloudflare               | ✓        | ✓          | right     |
| Cloudflare Web Analytics | ✓        | ✓          | right     |
| OneTrust                 | ✓        | ✓          | right     |
| Cloudflare Zaraz         |          | ✓          | right     |
| EmDash                   |          | ✓          | unchecked |
| HTTP/3                   |          | ✓          | ignore    |
| Linkedin Ads             |          | ✓          | unchecked |
| Linkedin Insight Tag     |          | ✓          | unchecked |
| Open Graph               |          | ✓          | ignore    |
| Priority Hints           |          | ✓          | ignore    |
| RSS                      |          | ✓          | ignore    |

### https://overreacted.io/

| Technology         | Prisharp         | Wappalyzer | Verdict |
| ------------------ | ---------------- | ---------- | ------- |
| Next.js            | 15.4.0-canary.23 | ✓          | right   |
| Next.js App Router | ✓                |            | right   |
| React              | ✓                | ✓          | right   |
| Tailwind CSS       | 3.3.5            | ✓          | right   |
| Webpack            | ✓                |            | right   |
| Cloudflare         | ✓                | ✓          | right   |
| Plausible          | ✓                | ✓          | right   |
| HTTP/3             |                  | ✓          | ignore  |
| Open Graph         |                  | ✓          | ignore  |
| Priority Hints     |                  | ✓          | ignore  |
| RSS                |                  | ✓          | ignore  |

### https://www.smashingmagazine.com/

| Technology         | Prisharp | Wappalyzer | Verdict |
| ------------------ | -------- | ---------- | ------- |
| React              | ✓        |            | right   |
| Webpack            | ✓        |            | right   |
| Netlify            | ✓        | ✓          | right   |
| Google Analytics   | ✓        | ✓          | right   |
| Google Tag Manager | ✓        | ✓          | right   |
| Open Graph         |          | ✓          | ignore  |
| Priority Hints     |          | ✓          | ignore  |
| PWA                |          | ✓          | ignore  |
| RSS                |          | ✓          | ignore  |

### https://lovable.dev/

| Technology           | Prisharp | Wappalyzer | Verdict   |
| -------------------- | -------- | ---------- | --------- |
| Cloudflare           | ✓        | ✓          | right     |
| Cloudflare Turnstile | ✓        | ✓          | right     |
| AngularJS            |          | ✓          | unchecked |
| HTTP/3               |          | ✓          | ignore    |

### https://bolt.new/

| Technology             | Prisharp | Wappalyzer | Verdict   |
| ---------------------- | -------- | ---------- | --------- |
| React Router           | 7.18.2   | 7.18.2     | right     |
| React                  | ✓        | ✓          | right     |
| core-js                | 3.32.2   | 3.32.2     | right     |
| Radix UI               | ✓        | ✓          | right     |
| UnoCSS                 | ✓        | ✓          | right     |
| Google Fonts           | ✓        | ✓          | right     |
| Webpack                | ✓        |            | right     |
| Cloudflare             | ✓        |            | right     |
| Sign in with Google    | ✓        | ✓          | right     |
| Google Analytics       | ✓        | GA4        | right     |
| HubSpot Analytics      | ✓        | ✓          | right     |
| Mixpanel               | ✓        | ✓          | right     |
| Sentry                 | ✓        | ✓          | right     |
| Google Tag Manager     | ✓        | ✓          | right     |
| Facebook Pixel         | 2.9.441  | 2.9.441    | right     |
| TikTok Pixel           | ✓        | ✓          | right     |
| LinkedIn Insight Tag   | ✓        | ✓          | right     |
| Microsoft Advertising  | ✓        | ✓          | right     |
| Google Ads             | ✓        |            | right     |
| Reddit Pixel           | ✓        | ✓          | right     |
| X Pixel                | ✓        | ✓          | right     |
| DoubleClick Floodlight |          | ✓          | unchecked |
| Framer Motion          |          | ✓          | unchecked |
| Goober                 |          | ✓          | right     |
| LaunchDarkly           |          | ✓          | unchecked |
| Open Graph             |          | ✓          | ignore    |
| Priority Hints         |          | ✓          | ignore    |
| PWA                    |          | ✓          | ignore    |
| Segment                |          | ✓          | unchecked |

### https://v0.app/

| Technology            | Prisharp         | Wappalyzer | Verdict   |
| --------------------- | ---------------- | ---------- | --------- |
| Next.js               | 16.5.0-canary.67 | ✓          | right     |
| Next.js App Router    | ✓                |            | right     |
| React                 | ✓                | ✓          | right     |
| Prism                 | ✓                | ✓          | right     |
| KaTeX                 | ✓                |            | right     |
| Base UI               | ✓                |            | right     |
| Radix UI              | ✓                | ✓          | right     |
| shadcn/ui             | ✓                | ✓          | right     |
| Tailwind CSS          | ✓                | ✓          | right     |
| Turbopack             | ✓                | ✓          | right     |
| Vercel                | ✓                | ✓          | right     |
| Vercel Analytics      | ✓                | ✓          | right     |
| Vercel Speed Insights | ✓                |            | right     |
| Ahrefs                |                  | ✓          | unchecked |
| Amazon S3             |                  | ✓          | unchecked |
| Amazon Web Services   |                  | ✓          | unchecked |
| Framer Motion         |                  | ✓          | unchecked |
| Open Graph            |                  | ✓          | ignore    |
| Priority Hints        |                  | ✓          | ignore    |
| Pusher                |                  | ✓          | right     |
| PWA                   |                  | ✓          | ignore    |

### https://www.framer.com/

| Technology                   | Prisharp | Wappalyzer | Verdict   |
| ---------------------------- | -------- | ---------- | --------- |
| Framer                       | ✓        | ✓          | right     |
| Shopify                      | ✓        | ✓          | right     |
| React                        | ✓        | ✓          | right     |
| Sign in with Google          | ✓        | ✓          | right     |
| Google Analytics             | ✓        | ✓          | right     |
| HubSpot Analytics            | ✓        | ✓          | right     |
| Google Tag Manager           | ✓        | ✓          | right     |
| LinkedIn Insight Tag         | ✓        | ✓          | right     |
| Framer Motion                |          | ✓          | unchecked |
| Google Fonts                 |          | ✓          | right     |
| HTTP/3                       |          | ✓          | ignore    |
| Open Graph                   |          | ✓          | ignore    |
| OpenAI Ads Measurement Pixel |          | ✓          | right     |
| Priority Hints               |          | ✓          | ignore    |

### https://webflow.com/

| Technology              | Prisharp | Wappalyzer | Verdict   |
| ----------------------- | -------- | ---------- | --------- |
| Webflow                 | ✓        | 1.6.0      | right     |
| jQuery                  | 3.5.1    | 3.5.1      | right     |
| Three.js                | 128      | 128        | right     |
| GSAP                    | 3.15.0   | 3.15.0     | right     |
| core-js                 | 3.32.2   | 3.32.2     | right     |
| Swiper                  | 11.2.10  | ✓          | right     |
| Google Fonts            | ✓        | ✓          | right     |
| Webpack                 | ✓        | ✓          | right     |
| Cloudflare              | ✓        | ✓          | right     |
| cdnjs                   | ✓        | ✓          | right     |
| jsDelivr                | ✓        | ✓          | right     |
| Google Hosted Libraries | ✓        | ✓          | right     |
| Sign in with Google     | ✓        | ✓          | right     |
| Google Analytics        | ✓        | GA4        | right     |
| Marketo                 | ✓        | 165        | right     |
| Clearbit                | ✓        |            | right     |
| Google Tag Manager      | ✓        | ✓          | right     |
| Facebook Pixel          | 2.9.441  | 2.9.441    | right     |
| LinkedIn Insight Tag    | ✓        | ✓          | right     |
| Microsoft Advertising   | ✓        | ✓          | right     |
| Google Ads              | ✓        |            | right     |
| Reddit Pixel            | ✓        | ✓          | right     |
| reCAPTCHA               | ✓        | ✓          | right     |
| Qualified               | ✓        | ✓          | right     |
| Marketo Forms           | ✓        |            | right     |
| Amazon S3               |          | ✓          | right     |
| Amazon Web Services     |          | ✓          | right     |
| DoubleClick Floodlight  |          | ✓          | unchecked |
| HTTP/3                  |          | ✓          | ignore    |
| Intellimize             |          | ✓          | right     |
| Jetboost                |          | ✓          | right     |
| Open Graph              |          | ✓          | ignore    |
| PartnerStack            |          | ✓          | right     |
| Priority Hints          |          | ✓          | ignore    |
| PyScript                |          | ✓          | wrong     |
| Python                  |          | ✓          | ignore    |
| StackAdapt              |          | ✓          | right     |
| Transcend               |          | ✓          | right     |
