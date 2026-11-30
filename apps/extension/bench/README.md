# Head-to-head

What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), checked by hand. Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted.

Run on 2026-11-30, Prisharp 1.4.0 against Wappalyzer 6.12.9, on 40 of 40 sites (the rest couldn't be opened).

| Tool       | Right | Wrong | Missed | Right, with a version |
| ---------- | ----- | ----- | ------ | --------------------- |
| Prisharp   | 323   | 0     | 0      | 81                    |
| Wappalyzer | 323   | 0     | 0      | 73                    |

- **Right:** found, and really on the site.
- **Wrong:** found, but not on the site: a false positive.
- **Missed:** on the site, found by the other tool only.

508 findings are still unchecked and left out of the score.

## By site

### https://vercel.com/

| Technology         | Prisharp         | Wappalyzer | Verdict   |
| ------------------ | ---------------- | ---------- | --------- |
| Next.js            | 16.5.0-canary.67 | ✓          | right     |
| Next.js App Router | ✓                |            | unchecked |
| React              | ✓                | ✓          | right     |
| Base UI            | ✓                |            | unchecked |
| React Aria         | ✓                | ✓          | right     |
| Tailwind CSS       | ✓                | ✓          | right     |
| Vercel             | ✓                | ✓          | right     |
| Sentry             | ✓                | ✓          | right     |
| Open Graph         |                  | ✓          | unchecked |
| Payload CMS        |                  | ✓          | unchecked |
| Priority Hints     |                  | ✓          | unchecked |
| PWA                |                  | ✓          | unchecked |
| Radix UI           |                  | ✓          | unchecked |
| Sift               |                  | ✓          | unchecked |
| Vercel Analytics   |                  | ✓          | unchecked |

### https://stripe.com/

| Technology          | Prisharp | Wappalyzer | Verdict   |
| ------------------- | -------- | ---------- | --------- |
| Next.js             | 14.2.32  | 14.2.32    | right     |
| React               | ✓        | ✓          | right     |
| Three.js            | 178      | 178        | right     |
| core-js             | 3.6.5    | 3.6.5      | right     |
| Webpack             | ✓        |            | unchecked |
| Nginx               | ✓        | ✓          | right     |
| Sentry              | ✓        | ✓          | right     |
| Amazon S3           |          | ✓          | unchecked |
| Amazon Web Services |          | ✓          | unchecked |
| Cart Functionality  |          | ✓          | unchecked |
| Google Analytics    |          | ✓          | unchecked |
| Open Graph          |          | ✓          | unchecked |
| Priority Hints      |          | ✓          | unchecked |

### https://linear.app/

| Technology        | Prisharp | Wappalyzer | Verdict   |
| ----------------- | -------- | ---------- | --------- |
| Next.js           | 1.4.5    | 1.4.5      | right     |
| React             | ✓        | ✓          | right     |
| MobX              | ✓        | ✓          | right     |
| Base UI           | ✓        |            | unchecked |
| styled-components | 6.1.24   | 6.1.24     | right     |
| Cloudflare        | ✓        |            | unchecked |
| Sentry            | ✓        | ✓          | right     |
| Framer Motion     |          | ✓          | unchecked |
| Open Graph        |          | ✓          | unchecked |
| PostHog           |          | ✓          | unchecked |
| Priority Hints    |          | ✓          | unchecked |
| PWA               |          | ✓          | unchecked |

### https://github.com/

| Technology          | Prisharp | Wappalyzer | Verdict   |
| ------------------- | -------- | ---------- | --------- |
| React Router        | 8        | 8          | right     |
| Contentful          | ✓        |            | unchecked |
| React               | ✓        | ✓          | right     |
| Lit                 | 1.3.0    |            | unchecked |
| Turbo               | ✓        | ✓          | right     |
| Three.js            | 148      | 148        | right     |
| Amazon S3           |          | ✓          | unchecked |
| Amazon Web Services |          | ✓          | unchecked |
| daisyUI             |          | ✓          | unchecked |
| GitHub Pages        |          | ✓          | unchecked |
| GSAP                |          | ✓          | unchecked |
| lit-html            |          | 1.3.0      | unchecked |
| Open Graph          |          | ✓          | unchecked |
| Priority Hints      |          | ✓          | unchecked |
| PWA                 |          | ✓          | unchecked |
| Tailwind CSS        |          | ✓          | unchecked |

### https://www.notion.com/

| Technology                   | Prisharp | Wappalyzer | Verdict   |
| ---------------------------- | -------- | ---------- | --------- |
| Next.js                      | 16.4.6   | 16.4.6     | right     |
| Contentful                   | ✓        |            | unchecked |
| React                        | ✓        | ✓          | right     |
| core-js                      | 3.32.2   | 3.32.2     | right     |
| Turbopack                    | ✓        | ✓          | right     |
| Vercel                       | ✓        |            | unchecked |
| Cloudflare                   | ✓        |            | unchecked |
| Google Analytics             | ✓        | GA4        | right     |
| Microsoft Clarity            | ✓        | ✓          | right     |
| Marketo                      | ✓        | 165        | right     |
| Sentry                       | ✓        | ✓          | right     |
| Vercel Speed Insights        | ✓        |            | unchecked |
| Google Tag Manager           | ✓        | ✓          | right     |
| Facebook Pixel               | 2.9.441  | 2.9.441    | right     |
| LinkedIn Insight Tag         | ✓        | ✓          | right     |
| Microsoft Advertising        | ✓        | ✓          | right     |
| Google Ads                   | ✓        |            | unchecked |
| X Pixel                      | ✓        |            | unchecked |
| DoubleClick Floodlight       |          | ✓          | unchecked |
| Naver Analytics              |          | ✓          | unchecked |
| Open Graph                   |          | ✓          | unchecked |
| OpenAI Ads Measurement Pixel |          | ✓          | unchecked |
| Priority Hints               |          | ✓          | unchecked |
| PyScript                     |          | ✓          | unchecked |
| Python                       |          | ✓          | unchecked |
| Statsig                      |          | 3.33.3     | unchecked |
| Tailwind CSS                 |          | ✓          | unchecked |
| Transcend                    |          | ✓          | unchecked |
| Twitter Ads                  |          | ✓          | unchecked |

### https://www.figma.com/

| Technology            | Prisharp | Wappalyzer | Verdict   |
| --------------------- | -------- | ---------- | --------- |
| Next.js               | 15.5.24  | 15.5.24    | right     |
| Next.js App Router    | ✓        |            | unchecked |
| Sanity                | ✓        | ✓          | right     |
| React                 | ✓        | ✓          | right     |
| Emotion               | ✓        | ✓          | right     |
| Webpack               | ✓        |            | unchecked |
| Netlify               | ✓        |            | unchecked |
| Amazon Web Services   | ✓        |            | unchecked |
| Amazon CloudFront     | ✓        |            | unchecked |
| Sign in with Google   | ✓        |            | unchecked |
| Sentry                | ✓        | ✓          | right     |
| Vimeo                 | ✓        |            | unchecked |
| Framer Motion         |          | ✓          | unchecked |
| Google Sign-in        |          | ✓          | unchecked |
| Microsoft Advertising |          | ✓          | unchecked |
| Open Graph            |          | ✓          | unchecked |
| Priority Hints        |          | ✓          | unchecked |
| PWA                   |          | ✓          | unchecked |
| Statsig               |          | 3.29.1     | unchecked |

### https://supabase.com/

| Technology            | Prisharp | Wappalyzer | Verdict   |
| --------------------- | -------- | ---------- | --------- |
| Next.js               | 16.4.6   | 16.4.6     | right     |
| Next.js App Router    | ✓        |            | unchecked |
| React                 | ✓        | ✓          | right     |
| Base UI               | ✓        |            | unchecked |
| Radix UI              | ✓        | ✓          | right     |
| React Aria            | ✓        |            | unchecked |
| Tailwind CSS          | 4.2.4    | ✓          | right     |
| Lucide                | ✓        | ✓          | right     |
| Webpack               | ✓        |            | unchecked |
| Vercel                | ✓        |            | unchecked |
| Sentry                | ✓        | ✓          | right     |
| Google Tag Manager    | ✓        | ✓          | right     |
| Microsoft Advertising | ✓        |            | unchecked |
| Usercentrics          | ✓        |            | unchecked |
| Framer Motion         |          | ✓          | unchecked |
| Google Analytics      |          | GA4        | unchecked |
| Monaco Editor         |          | ✓          | unchecked |
| Open Graph            |          | ✓          | unchecked |
| PostgreSQL            |          | ✓          | unchecked |
| PostHog               |          | ✓          | unchecked |
| Priority Hints        |          | ✓          | unchecked |
| PWA                   |          | ✓          | unchecked |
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
| Bootstrap       |          | ✓          | unchecked |
| Framer Motion   |          | ✓          | unchecked |
| Naver Analytics |          | ✓          | unchecked |
| Open Graph      |          | ✓          | unchecked |
| Priority Hints  |          | ✓          | unchecked |
| PWA             |          | ✓          | unchecked |
| RSS             |          | ✓          | unchecked |
| Strapi          |          | ✓          | unchecked |

### https://clerk.com/

| Technology             | Prisharp | Wappalyzer | Verdict   |
| ---------------------- | -------- | ---------- | --------- |
| Next.js                | 16.4.6   | 16.4.6     | right     |
| Next.js App Router     | ✓        |            | unchecked |
| React                  | ✓        | ✓          | right     |
| Radix UI               | ✓        | ✓          | right     |
| React Aria             | ✓        | ✓          | right     |
| Tailwind CSS           | ✓        | ✓          | right     |
| Turbopack              | ✓        | ✓          | right     |
| Vercel                 | ✓        |            | unchecked |
| Clerk                  | 6.48.1   | ✓          | right     |
| Google Analytics       | ✓        | ✓          | right     |
| PostHog                | ✓        | ✓          | right     |
| Vercel Speed Insights  | ✓        |            | unchecked |
| Google Tag Manager     | ✓        | ✓          | right     |
| LinkedIn Insight Tag   | ✓        | ✓          | right     |
| Google Ads             | ✓        |            | unchecked |
| Reddit Pixel           | ✓        |            | unchecked |
| X Pixel                | ✓        |            | unchecked |
| Bootstrap              |          | ✓          | unchecked |
| DoubleClick Floodlight |          | ✓          | unchecked |
| Framer Motion          |          | ✓          | unchecked |
| Monaco Editor          |          | ✓          | unchecked |
| Open Graph             |          | ✓          | unchecked |
| Priority Hints         |          | ✓          | unchecked |
| Reddit Ads             |          | ✓          | unchecked |
| RSS                    |          | ✓          | unchecked |
| Twitter Ads            |          | ✓          | unchecked |

### https://resend.com/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| Next.js            | 16.4.6   | 16.4.6     | right     |
| Next.js App Router | ✓        |            | unchecked |
| React              | ✓        | ✓          | right     |
| Three.js           | 149      | 149        | right     |
| core-js            | 3.49.0   | 3.49.0     | right     |
| Prism              | ✓        | ✓          | right     |
| Base UI            | ✓        |            | unchecked |
| React Aria         | ✓        |            | unchecked |
| Tailwind CSS       | ✓        | ✓          | right     |
| Turbopack          | ✓        | ✓          | right     |
| Vercel             | ✓        |            | unchecked |
| PostHog            | ✓        | ✓          | right     |
| Datadog RUM        | 7.5.0    |            | unchecked |
| Datadog            |          | ✓          | unchecked |
| Framer Motion      |          | ✓          | unchecked |
| Open Graph         |          | ✓          | unchecked |
| Priority Hints     |          | ✓          | unchecked |
| RSS                |          | ✓          | unchecked |

### https://react.dev/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| Next.js            | 15.1.12  | 15.1.12    | right     |
| React              | ✓        | ✓          | right     |
| Tailwind CSS       | 3.4.1    | ✓          | right     |
| Webpack            | ✓        |            | unchecked |
| Vercel             | ✓        | ✓          | right     |
| Google Analytics   | ✓        | GA4        | right     |
| Google Tag Manager | ✓        | ✓          | right     |
| Algolia            | ✓        | ✓          | right     |
| Algolia DocSearch  | ✓        | ✓          | right     |
| Open Graph         |          | ✓          | unchecked |
| PWA                |          | ✓          | unchecked |
| RSS                |          | ✓          | unchecked |

### https://nextjs.org/docs

| Technology         | Prisharp         | Wappalyzer | Verdict   |
| ------------------ | ---------------- | ---------- | --------- |
| Next.js            | 16.5.0-canary.67 | ✓          | right     |
| Next.js App Router | ✓                |            | unchecked |
| Fumadocs           | ✓                |            | unchecked |
| React              | ✓                | ✓          | right     |
| Base UI            | ✓                | ✓          | right     |
| Radix UI           | ✓                | ✓          | right     |
| shadcn/ui          | ✓                |            | unchecked |
| React Aria         | ✓                | ✓          | right     |
| Tailwind CSS       | ✓                | ✓          | right     |
| Turbopack          | ✓                | ✓          | right     |
| Vercel             | ✓                | ✓          | right     |
| HTTP/3             |                  | ✓          | unchecked |
| Leafly             |                  | ✓          | unchecked |
| Open Graph         |                  | ✓          | unchecked |
| Priority Hints     |                  | ✓          | unchecked |
| Vercel Analytics   |                  | ✓          | unchecked |

### https://docs.astro.build/

| Technology        | Prisharp | Wappalyzer | Verdict   |
| ----------------- | -------- | ---------- | --------- |
| Astro             | 7.4.2    | 7.4.2      | right     |
| Preact            | ✓        |            | unchecked |
| Vite              | ✓        |            | unchecked |
| Rolldown          | ✓        |            | unchecked |
| Cloudflare        | ✓        | ✓          | right     |
| Fathom            | ✓        | ✓          | right     |
| Algolia           | ✓        |            | unchecked |
| Algolia DocSearch | ✓        |            | unchecked |
| Open Graph        |          | ✓          | unchecked |
| Starlight         |          | 0.42.7     | unchecked |

### https://tailwindcss.com/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| Next.js            | 16.2.6   | 16.2.6     | right     |
| Next.js App Router | ✓        |            | unchecked |
| React              | ✓        | ✓          | right     |
| Headless UI        | ✓        | ✓          | right     |
| Tailwind CSS       | ✓        | ✓          | right     |
| Turbopack          | ✓        | ✓          | right     |
| Vercel             | ✓        | ✓          | right     |
| Cloudflare         | ✓        | ✓          | right     |
| Google Analytics   | ✓        | GA4        | right     |
| Google Tag Manager | ✓        | ✓          | right     |
| Algolia            | ✓        | ✓          | right     |
| Algolia DocSearch  |          | ✓          | unchecked |
| Framer Motion      |          | ✓          | unchecked |
| Open Graph         |          | ✓          | unchecked |
| Priority Hints     |          | ✓          | unchecked |
| PWA                |          | ✓          | unchecked |
| RSS                |          | ✓          | unchecked |

### https://vite.dev/

| Technology        | Prisharp | Wappalyzer | Verdict   |
| ----------------- | -------- | ---------- | --------- |
| VitePress         | 2.0.0    | ✓          | right     |
| Vue               | ✓        |            | unchecked |
| Tailwind CSS      | ✓        | ✓          | right     |
| Google Fonts      | ✓        |            | unchecked |
| Vite              | ✓        | ✓          | right     |
| Netlify           | ✓        | ✓          | right     |
| Algolia           | ✓        |            | unchecked |
| Algolia DocSearch | ✓        |            | unchecked |
| Google Font API   |          | ✓          | unchecked |
| Open Graph        |          | ✓          | unchecked |
| RSS               |          | ✓          | unchecked |
| Vue.js            |          | ✓          | unchecked |

### https://developer.mozilla.org/

| Technology                  | Prisharp | Wappalyzer | Verdict   |
| --------------------------- | -------- | ---------- | --------- |
| Lit                         | 4.2.0    |            | unchecked |
| Fastly                      |          | ✓          | unchecked |
| Google Cloud                |          | ✓          | unchecked |
| Google Cloud Load Balancing |          | ✓          | unchecked |
| Google Cloud Storage        |          | ✓          | unchecked |
| Google Cloud Trace          |          | ✓          | unchecked |
| lit-element                 |          | 4.2.0      | unchecked |
| lit-html                    |          | 3.3.3      | unchecked |
| Priority Hints              |          | ✓          | unchecked |
| PWA                         |          | ✓          | unchecked |
| RSS                         |          | ✓          | unchecked |
| Varnish                     |          | 1.1        | unchecked |

### https://svelte.dev/

| Technology       | Prisharp | Wappalyzer | Verdict   |
| ---------------- | -------- | ---------- | --------- |
| SvelteKit        | ✓        | ✓          | right     |
| Svelte           | 5        | ✓          | right     |
| Vite             | ✓        | ✓          | right     |
| Vercel           | ✓        | ✓          | right     |
| Vercel Analytics | ✓        | ✓          | right     |
| Priority Hints   |          | ✓          | unchecked |
| PWA              |          | ✓          | unchecked |

### https://vuejs.org/

| Technology        | Prisharp | Wappalyzer | Verdict   |
| ----------------- | -------- | ---------- | --------- |
| VitePress         | 2.0.0    | ✓          | right     |
| Vue               | ✓        |            | unchecked |
| Google Fonts      | ✓        |            | unchecked |
| Vite              | ✓        | ✓          | right     |
| Netlify           | ✓        | ✓          | right     |
| Fathom            | ✓        | ✓          | right     |
| Algolia           | ✓        |            | unchecked |
| Algolia DocSearch | ✓        |            | unchecked |
| Open Graph        |          | ✓          | unchecked |
| Vue.js            |          | ✓          | unchecked |

### https://www.allbirds.com/

| Technology         | Prisharp    | Wappalyzer | Verdict   |
| ------------------ | ----------- | ---------- | --------- |
| Shopify            | ✓           | ✓          | right     |
| React              | ✓           |            | unchecked |
| Vue                | 3.5.31      |            | unchecked |
| core-js            | 2.6.12      | 2.6.12     | right     |
| Swiper             | ✓           | ✓          | right     |
| Tailwind CSS       | ✓           | ✓          | right     |
| Google Fonts       | ✓           |            | unchecked |
| Webpack            | ✓           |            | unchecked |
| Cloudflare         | ✓           |            | unchecked |
| Google Analytics   | ✓           | ✓          | right     |
| Microsoft Clarity  | 0.8.80-beta | ✓          | right     |
| Google Tag Manager | ✓           | ✓          | right     |
| Elevar             | ✓           |            | unchecked |
| OneTrust           | ✓           | ✓          | right     |
| Attentive          | ✓           | ✓          | right     |
| Apple Pay          |             | ✓          | unchecked |
| Datadog            |             | ✓          | unchecked |
| Google Font API    |             | ✓          | unchecked |
| GSAP               |             | ✓          | unchecked |
| Open Graph         |             | ✓          | unchecked |
| PayPal             |             | ✓          | unchecked |
| Priority Hints     |             | ✓          | unchecked |
| Shop Pay           |             | ✓          | unchecked |
| Vue.js             |             | ✓          | unchecked |

### https://www.gymshark.com/

| Technology            | Prisharp | Wappalyzer | Verdict   |
| --------------------- | -------- | ---------- | --------- |
| Next.js               | 15.5.28  | 15.5.28    | right     |
| Contentful            | ✓        |            | unchecked |
| Shopify               | ✓        | ✓          | right     |
| React                 | ✓        | ✓          | right     |
| jQuery                | ✓        |            | unchecked |
| core-js               | 3.32.2   | 3.32.2     | right     |
| Slick                 | ✓        |            | unchecked |
| Webpack               | ✓        |            | unchecked |
| Amazon Web Services   | ✓        |            | unchecked |
| Amazon CloudFront     | ✓        |            | unchecked |
| mParticle             | ✓        | 2.3        | right     |
| Dynamic Yield         | ✓        |            | unchecked |
| Datadog RUM           | 6.7.0    |            | unchecked |
| Google Tag Manager    | ✓        | ✓          | right     |
| Facebook Pixel        | 2.9.441  | 2.9.441    | right     |
| Microsoft Advertising | ✓        |            | unchecked |
| Algolia               | ✓        | ✓          | right     |
| OneTrust              | ✓        | ✓          | right     |
| Intercom              | ✓        | ✓          | right     |
| Braze                 | ✓        | ✓          | right     |
| Afterpay              |          | ✓          | unchecked |
| Cart Functionality    |          | ✓          | unchecked |
| Datadog               |          | ✓          | unchecked |
| Google Analytics      |          | ✓          | unchecked |
| Loop Returns          |          | ✓          | unchecked |
| Open Graph            |          | ✓          | unchecked |
| PWA                   |          | ✓          | unchecked |

### https://kyliecosmetics.com/

| Technology                | Prisharp | Wappalyzer | Verdict   |
| ------------------------- | -------- | ---------- | --------- |
| Shopify                   | ✓        | ✓          | right     |
| Nosto                     | ✓        | ✓          | right     |
| Vue                       | 3.5.38   |            | unchecked |
| Lit                       | 4.2.2    |            | unchecked |
| core-js                   | 3.37.0   | 3.37.0     | right     |
| Swiper                    | ✓        | ✓          | right     |
| Google Fonts              | ✓        |            | unchecked |
| Webpack                   | ✓        |            | unchecked |
| Cloudflare                | ✓        | ✓          | right     |
| jsDelivr                  | ✓        | ✓          | right     |
| Klarna                    | ✓        |            | unchecked |
| Recharge                  | ✓        | ✓          | right     |
| Google Analytics          | ✓        | GA4        | right     |
| Sentry                    | ✓        | ✓          | right     |
| Google Tag Manager        | ✓        | ✓          | right     |
| Facebook Pixel            | 2.9.441  | ✓          | right     |
| TikTok Pixel              | ✓        | ✓          | right     |
| Microsoft Advertising     | ✓        | ✓          | right     |
| Google Ads                | ✓        |            | unchecked |
| Pinterest Tag             | ✓        |            | unchecked |
| Snap Pixel                | ✓        |            | unchecked |
| Reddit Pixel              | ✓        |            | unchecked |
| ShopMy                    | ✓        |            | unchecked |
| OneTrust                  | ✓        | ✓          | right     |
| Yotpo                     | ✓        |            | unchecked |
| Bazaarvoice               | ✓        |            | unchecked |
| Klaviyo                   | ✓        | ✓          | right     |
| Attentive                 | ✓        | ✓          | right     |
| AB Tasty                  |          | ✓          | unchecked |
| Afterpay                  |          | ✓          | unchecked |
| Amazon Web Services       |          | ✓          | unchecked |
| Apple Pay                 |          | ✓          | unchecked |
| Bazaarvoice Reviews       |          | ✓          | unchecked |
| Cart Functionality        |          | ✓          | unchecked |
| Firework                  |          | ✓          | unchecked |
| Font Awesome              |          | ✓          | unchecked |
| Forter                    |          | ✓          | unchecked |
| Foursixty                 |          | ✓          | unchecked |
| Global-e                  |          | ✓          | unchecked |
| Google Font API           |          | ✓          | unchecked |
| HTTP/3                    |          | ✓          | unchecked |
| Instant.Page              |          | ✓          | unchecked |
| ip-api                    |          | ✓          | unchecked |
| Klarna Checkout           |          | ✓          | unchecked |
| Klaviyo Reviews           |          | ✓          | unchecked |
| LazySizes                 |          | ✓          | unchecked |
| lit-element               |          | 4.2.2      | unchecked |
| lit-html                  |          | 3.3.3      | unchecked |
| Open Graph                |          | ✓          | unchecked |
| PayPal                    |          | ✓          | unchecked |
| Pinterest Ads             |          | ✓          | unchecked |
| Pinterest Conversion Tag  |          | ✓          | unchecked |
| Priority Hints            |          | ✓          | unchecked |
| Reddit Ads                |          | ✓          | unchecked |
| Shop Pay                  |          | ✓          | unchecked |
| theTradeDesk              |          | ✓          | unchecked |
| Treasure Data             |          | 4.1.0      | unchecked |
| Venmo                     |          | ✓          | unchecked |
| Vue.js                    |          | ✓          | unchecked |
| Yotpo Loyalty & Referrals |          | ✓          | unchecked |
| Yotpo Reviews             |          | ✓          | unchecked |

### https://www.nike.com/

| Technology                   | Prisharp | Wappalyzer | Verdict   |
| ---------------------------- | -------- | ---------- | --------- |
| Next.js                      | 15.5.11  | 15.5.11    | right     |
| React                        | 18.3.1   | 18.3.1     | right     |
| core-js                      | 3.47.0   | 3.47.0     | right     |
| Lodash                       | 4.17.21  | 4.17.21    | right     |
| Emotion                      | ✓        | ✓          | right     |
| Webpack                      | ✓        |            | unchecked |
| Akamai                       | ✓        | ✓          | right     |
| New Relic                    | 1.324.1  | ✓          | right     |
| Akamai mPulse                | ✓        | ✓          | right     |
| Google Tag Manager           | ✓        | ✓          | right     |
| Amazon Ads                   | ✓        |            | unchecked |
| Facebook Pixel               | 2.9.441  | 2.9.441    | right     |
| TikTok Pixel                 | ✓        | ✓          | right     |
| Microsoft Advertising        | ✓        | ✓          | right     |
| Google Ads                   | ✓        |            | unchecked |
| Pinterest Tag                | ✓        |            | unchecked |
| Snap Pixel                   | ✓        |            | unchecked |
| Reddit Pixel                 | ✓        |            | unchecked |
| Video.js                     | ✓        | ✓          | right     |
| Akamai Bot Manager           |          | ✓          | unchecked |
| Amazon Advertising           |          | ✓          | unchecked |
| Amazon Webstore              |          | ✓          | unchecked |
| Boomerang                    |          | ✓          | unchecked |
| Bootstrap                    |          | ✓          | unchecked |
| Cart Functionality           |          | ✓          | unchecked |
| cdnjs                        |          | ✓          | unchecked |
| Cloudflare                   |          | ✓          | unchecked |
| Google Analytics             |          | GA4        | unchecked |
| Kasada                       |          | ✓          | unchecked |
| Open Graph                   |          | ✓          | unchecked |
| OpenAI Ads Measurement Pixel |          | ✓          | unchecked |
| Pinterest Ads                |          | ✓          | unchecked |
| Pinterest Conversion Tag     |          | ✓          | unchecked |
| Radix UI                     |          | ✓          | unchecked |
| Reddit Ads                   |          | ✓          | unchecked |
| theTradeDesk                 |          | ✓          | unchecked |

### https://www.ikea.com/

| Technology | Prisharp | Wappalyzer | Verdict   |
| ---------- | -------- | ---------- | --------- |
| Astro      | ✓        | ✓          | right     |
| Svelte     | 5        | ✓          | right     |
| Vite       | ✓        |            | unchecked |
| Rolldown   | ✓        |            | unchecked |
| Cloudflare | ✓        | ✓          | right     |
| Sentry     | ✓        | 9.12.0     | right     |
| OneTrust   | ✓        | ✓          | right     |
| HTTP/3     |          | ✓          | unchecked |
| Open Graph |          | ✓          | unchecked |

### https://www.etsy.com/

| Technology | Prisharp | Wappalyzer | Verdict   |
| ---------- | -------- | ---------- | --------- |
| Fastly     | ✓        | ✓          | right     |
| DataDome   | ✓        | ✓          | right     |
| HTTP/3     |          | ✓          | unchecked |
| Varnish    |          | 1.1        | unchecked |

### https://www.theverge.com/

| Technology                       | Prisharp | Wappalyzer | Verdict   |
| -------------------------------- | -------- | ---------- | --------- |
| Next.js                          | 16.3.0   | 16.3.0     | right     |
| WordPress                        | ✓        | ✓          | right     |
| React                            | ✓        | ✓          | right     |
| MobX                             | ✓        | ✓          | right     |
| core-js                          | 3.36.1   | 3.36.1     | right     |
| Headless UI                      | ✓        | ✓          | right     |
| Turbopack                        | ✓        | ✓          | right     |
| Webpack                          | ✓        |            | unchecked |
| cdnjs                            | ✓        | ✓          | right     |
| Parse.ly                         | 2.3.0    | ✓          | right     |
| Comscore                         | ✓        | ✓          | right     |
| Sentry                           | ✓        | ✓          | right     |
| Google Tag Manager               | ✓        | ✓          | right     |
| Google Publisher Tag             | ✓        | ✓          | right     |
| Prebid.js                        | 11.37.0  |            | unchecked |
| Amazon Ads                       | ✓        |            | unchecked |
| Facebook Pixel                   | 2.9.441  | 2.9.441    | right     |
| Google Ads                       | ✓        |            | unchecked |
| Permutive                        | ✓        | ✓          | right     |
| X Pixel                          | ✓        |            | unchecked |
| DoubleVerify                     | ✓        |            | unchecked |
| LiveRamp                         | ✓        |            | unchecked |
| Magnite                          | ✓        |            | unchecked |
| Blockthrough                     | ✓        |            | unchecked |
| Zephr                            | 1.9.1    |            | unchecked |
| reCAPTCHA                        | ✓        | ✓          | right     |
| OneTrust                         | ✓        | ✓          | right     |
| Coral                            | ✓        |            | unchecked |
| 33Across                         |          | ✓          | unchecked |
| Admiral                          |          | ✓          | unchecked |
| Amazon Advertising               |          | ✓          | unchecked |
| Amazon ALB                       |          | ✓          | unchecked |
| Amazon Web Services              |          | ✓          | unchecked |
| AppNexus                         |          | ✓          | unchecked |
| Cloudflare                       |          | ✓          | unchecked |
| Concert                          |          | ✓          | unchecked |
| Criteo                           |          | ✓          | unchecked |
| DoubleClick Floodlight           |          | ✓          | unchecked |
| DoubleClick for Publishers (DFP) |          | ✓          | unchecked |
| Google Analytics                 |          | GA4        | unchecked |
| Index Exchange                   |          | ✓          | unchecked |
| MySQL                            |          | ✓          | unchecked |
| Open Graph                       |          | ✓          | unchecked |
| OpenX                            |          | ✓          | unchecked |
| PHP                              |          | ✓          | unchecked |
| Prebid                           |          | 11.37.0    | unchecked |
| Priority Hints                   |          | ✓          | unchecked |
| PubMatic                         |          | ✓          | unchecked |
| RSS                              |          | ✓          | unchecked |
| Rubicon Project                  |          | ✓          | unchecked |
| Sailthru                         |          | ✓          | unchecked |
| SHE Media                        |          | ✓          | unchecked |
| Shopify                          |          | ✓          | unchecked |
| Tailwind CSS                     |          | ✓          | unchecked |
| Tapad                            |          | ✓          | unchecked |
| TripleLift                       |          | ✓          | unchecked |
| Twitter Ads                      |          | ✓          | unchecked |
| Vox Media                        |          | ✓          | unchecked |
| WordPress Multisite              |          | ✓          | unchecked |

### https://www.nytimes.com/

| Technology | Prisharp | Wappalyzer | Verdict   |
| ---------- | -------- | ---------- | --------- |
| DataDome   | ✓        | ✓          | right     |
| Fastly     |          | ✓          | unchecked |

### https://www.bbc.com/

| Technology             | Prisharp | Wappalyzer | Verdict   |
| ---------------------- | -------- | ---------- | --------- |
| Next.js                | 16.2.6   | 16.2.6     | right     |
| React                  | ✓        | ✓          | right     |
| core-js                | 3.10.2   | 3.10.2     | right     |
| styled-components      | 6.1.19   | 6.1.19     | right     |
| Turbopack              | ✓        | ✓          | right     |
| Fastly                 | ✓        |            | unchecked |
| Google Analytics       | ✓        | ✓          | right     |
| Chartbeat              | ✓        | ✓          | right     |
| Comscore               | ✓        | ✓          | right     |
| Cxense                 | ✓        | ✓          | right     |
| mParticle              | ✓        | ✓          | right     |
| Optimizely             | ✓        | ✓          | right     |
| SpeedCurve             | ✓        | 4.5.3      | right     |
| Google Tag Manager     | ✓        | ✓          | right     |
| Google Publisher Tag   | ✓        | ✓          | right     |
| Google Ads             | ✓        |            | unchecked |
| Permutive              | ✓        | ✓          | right     |
| DoubleVerify           | ✓        |            | unchecked |
| Piano                  | ✓        | ✓          | right     |
| reCAPTCHA              | ✓        | ✓          | right     |
| Sourcepoint            | ✓        |            | unchecked |
| Bootstrap              |          | ✓          | unchecked |
| CUE                    |          | ✓          | unchecked |
| DoubleClick Floodlight |          | ✓          | unchecked |
| Font Awesome           |          | ✓          | unchecked |
| Fourthwall             |          | ✓          | unchecked |
| Integral Ad Science    |          | ✓          | unchecked |
| Kaltura                |          | ✓          | unchecked |
| Open Graph             |          | ✓          | unchecked |
| Priority Hints         |          | ✓          | unchecked |
| PWA                    |          | ✓          | unchecked |
| RequireJS              |          | 2.0.5      | unchecked |
| RxJS                   |          | ✓          | unchecked |
| Taboola                |          | ✓          | unchecked |

### https://www.theguardian.com/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| Preact             | ✓        | ✓          | right     |
| core-js            | 3.10.2   | 3.10.2     | right     |
| Emotion            | ✓        | ✓          | right     |
| Webpack            | ✓        |            | unchecked |
| Sourcepoint        | ✓        |            | unchecked |
| Adjust             |          | ✓          | unchecked |
| Cart Functionality |          | ✓          | unchecked |
| HTTP/3             |          | ✓          | unchecked |
| Polyfill           |          | 3          | unchecked |
| PWA                |          | ✓          | unchecked |
| RSS                |          | ✓          | unchecked |

### https://techcrunch.com/

| Technology                       | Prisharp    | Wappalyzer | Verdict   |
| -------------------------------- | ----------- | ---------- | --------- |
| WordPress                        | 6.9.12      | 6.9.12     | right     |
| Yoast SEO                        | ✓           | ✓          | right     |
| Preact                           | ✓           | ✓          | right     |
| jQuery                           | 3.7.1       | 3.7.1      | right     |
| jQuery Migrate                   | 3.4.1       | 3.4.1      | right     |
| core-js                          | 3.38.0      | 3.38.0     | right     |
| Webpack                          | ✓           |            | unchecked |
| Cloudflare                       | ✓           | ✓          | right     |
| unpkg                            | ✓           | ✓          | right     |
| Google Analytics                 | ✓           | GA4        | right     |
| Microsoft Clarity                | 0.8.80-beta | ✓          | right     |
| HubSpot Analytics                | ✓           |            | unchecked |
| Parse.ly                         | 2.3.0       | ✓          | right     |
| Comscore                         | ✓           | ✓          | right     |
| Google Tag Manager               | ✓           | ✓          | right     |
| Google Publisher Tag             | ✓           | ✓          | right     |
| Facebook Pixel                   | 2.9.441     | 2.9.441    | right     |
| LinkedIn Insight Tag             | ✓           | ✓          | right     |
| Google Ads                       | ✓           |            | unchecked |
| Cloudflare Turnstile             | ✓           | ✓          | right     |
| reCAPTCHA                        | ✓           | ✓          | right     |
| Funding Choices                  | ✓           | ✓          | right     |
| HubSpot Forms                    | ✓           |            | unchecked |
| Admiral                          |             | ✓          | unchecked |
| Amazon Advertising               |             | ✓          | unchecked |
| Bidmatic                         |             | 1.3.4      | unchecked |
| DoubleClick Floodlight           |             | ✓          | unchecked |
| DoubleClick for Publishers (DFP) |             | ✓          | unchecked |
| HTTP/3                           |             | ✓          | unchecked |
| HubSpot                          |             | ✓          | unchecked |
| Index Exchange                   |             | ✓          | unchecked |
| LiveIntent                       |             | ✓          | unchecked |
| MySQL                            |             | ✓          | unchecked |
| Open Graph                       |             | ✓          | unchecked |
| PerimeterX                       |             | ✓          | unchecked |
| PHP                              |             | ✓          | unchecked |
| Priority Hints                   |             | ✓          | unchecked |
| PubMatic                         |             | ✓          | unchecked |
| RSS                              |             | ✓          | unchecked |
| Sailthru                         |             | ✓          | unchecked |
| Shopify                          |             | ✓          | unchecked |
| Twitter Emoji (Twemoji)          |             | ✓          | unchecked |
| web-vitals                       |             | 4          | unchecked |
| WordPress VIP                    |             | ✓          | unchecked |

### https://www.wired.com/

| Technology             | Prisharp | Wappalyzer | Verdict   |
| ---------------------- | -------- | ---------- | --------- |
| React                  | ✓        |            | unchecked |
| Preact                 | ✓        | ✓          | right     |
| Lit                    | 4.0.6    |            | unchecked |
| core-js                | 3.35.1   | 3.35.1     | right     |
| styled-components      | 6.3.8    | 6.3.8      | right     |
| Webpack                | ✓        |            | unchecked |
| Parcel                 | ✓        | ✓          | right     |
| Cloudflare             | ✓        | ✓          | right     |
| Amazon Web Services    | ✓        | ✓          | right     |
| Amazon CloudFront      | ✓        | ✓          | right     |
| cdnjs                  | ✓        | ✓          | right     |
| Google Analytics       | ✓        | GA4        | right     |
| Snowplow               | ✓        |            | unchecked |
| Parse.ly               | 2.3.0    | ✓          | right     |
| Comscore               | ✓        | ✓          | right     |
| Google Tag Manager     | ✓        | ✓          | right     |
| Google Publisher Tag   | ✓        | ✓          | right     |
| Prebid.js              | 11.51.0  |            | unchecked |
| Amazon Ads             | ✓        |            | unchecked |
| Facebook Pixel         | 2.9.441  | 2.9.441    | right     |
| TikTok Pixel           | ✓        | ✓          | right     |
| LinkedIn Insight Tag   | ✓        | ✓          | right     |
| Microsoft Advertising  | ✓        | ✓          | right     |
| Google Ads             | ✓        |            | unchecked |
| Snap Pixel             | ✓        |            | unchecked |
| Reddit Pixel           | ✓        |            | unchecked |
| Permutive              | ✓        | ✓          | right     |
| X Pixel                | ✓        |            | unchecked |
| Integral Ad Science    | ✓        | ✓          | right     |
| Gladly                 | ✓        | ✓          | right     |
| Wunderkind             | ✓        | ✓          | right     |
| Amazon Advertising     |          | ✓          | unchecked |
| Boomerang              |          | ✓          | unchecked |
| DoubleClick Floodlight |          | ✓          | unchecked |
| FingerprintJS          |          | ✓          | unchecked |
| Firework               |          | ✓          | unchecked |
| Google Sign-in         |          | ✓          | unchecked |
| HTTP/3                 |          | ✓          | unchecked |
| Index Exchange         |          | ✓          | unchecked |
| lit-element            |          | 4.0.6      | unchecked |
| lit-html               |          | 3.1.4      | unchecked |
| Open Graph             |          | ✓          | unchecked |
| Prebid                 |          | 11.51.0    | unchecked |
| Priority Hints         |          | ✓          | unchecked |
| PubMatic               |          | ✓          | unchecked |
| reCAPTCHA              |          | ✓          | unchecked |
| Reddit Ads             |          | ✓          | unchecked |
| Rokt                   |          | ✓          | unchecked |
| RSS                    |          | ✓          | unchecked |
| Rubicon Project        |          | ✓          | unchecked |
| Sailthru               |          | ✓          | unchecked |
| Skimlinks              |          | ✓          | unchecked |
| Snowplow Analytics     |          | ✓          | unchecked |
| SWC                    |          | ✓          | unchecked |
| theTradeDesk           |          | ✓          | unchecked |
| Treasure Data          |          | 2.2.0      | unchecked |
| TripleLift             |          | ✓          | unchecked |
| Twitter Ads            |          | ✓          | unchecked |
| web-vitals             |          | ✓          | unchecked |

### https://wordpress.org/news/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| WordPress          | 7.3      | 7.3        | right     |
| Jetpack            | ✓        | ✓          | right     |
| Preact             | ✓        | ✓          | right     |
| core-js            | 3.39.0   | 3.39.0     | right     |
| Nginx              | ✓        | ✓          | right     |
| Google Analytics   | ✓        | GA4        | right     |
| Google Tag Manager | ✓        | ✓          | right     |
| MySQL              |          | ✓          | unchecked |
| Open Graph         |          | ✓          | unchecked |
| PHP                |          | ✓          | unchecked |
| Priority Hints     |          | ✓          | unchecked |
| RSS                |          | ✓          | unchecked |

### https://ghost.org/

| Technology    | Prisharp | Wappalyzer | Verdict   |
| ------------- | -------- | ---------- | --------- |
| Hugo          | 0.119.0  | 0.119.0    | right     |
| Alpine.js     | 3.10.0   | 3.10.0     | right     |
| Tailwind CSS  | 4.3.5    | ✓          | right     |
| Netlify       | ✓        | ✓          | right     |
| FirstPromoter |          | ✓          | unchecked |
| Open Graph    |          | ✓          | unchecked |
| Plausible     |          | ✓          | unchecked |

### https://blog.cloudflare.com/

| Technology                  | Prisharp | Wappalyzer | Verdict   |
| --------------------------- | -------- | ---------- | --------- |
| Astro                       | ✓        | ✓          | right     |
| React                       | ✓        | ✓          | right     |
| Radix UI                    | ✓        | ✓          | right     |
| Tailwind CSS                | 4.3.3    | ✓          | right     |
| Vite                        | ✓        |            | unchecked |
| Cloudflare                  | ✓        | ✓          | right     |
| Cloudflare Web Analytics    | ✓        |            | unchecked |
| OneTrust                    | ✓        | ✓          | right     |
| Cloudflare Browser Insights |          | ✓          | unchecked |
| Cloudflare Zaraz            |          | ✓          | unchecked |
| EmDash                      |          | ✓          | unchecked |
| HTTP/3                      |          | ✓          | unchecked |
| Linkedin Ads                |          | ✓          | unchecked |
| Linkedin Insight Tag        |          | ✓          | unchecked |
| Open Graph                  |          | ✓          | unchecked |
| Priority Hints              |          | ✓          | unchecked |
| RSS                         |          | ✓          | unchecked |

### https://overreacted.io/

| Technology         | Prisharp         | Wappalyzer | Verdict   |
| ------------------ | ---------------- | ---------- | --------- |
| Next.js            | 15.4.0-canary.23 | ✓          | right     |
| Next.js App Router | ✓                |            | unchecked |
| React              | ✓                | ✓          | right     |
| Tailwind CSS       | 3.3.5            | ✓          | right     |
| Webpack            | ✓                |            | unchecked |
| Cloudflare         | ✓                | ✓          | right     |
| Plausible          | ✓                | ✓          | right     |
| HTTP/3             |                  | ✓          | unchecked |
| Open Graph         |                  | ✓          | unchecked |
| Priority Hints     |                  | ✓          | unchecked |
| RSS                |                  | ✓          | unchecked |

### https://www.smashingmagazine.com/

| Technology         | Prisharp | Wappalyzer | Verdict   |
| ------------------ | -------- | ---------- | --------- |
| React              | ✓        |            | unchecked |
| Webpack            | ✓        |            | unchecked |
| Netlify            | ✓        | ✓          | right     |
| Google Analytics   | ✓        | ✓          | right     |
| Google Tag Manager | ✓        | ✓          | right     |
| Open Graph         |          | ✓          | unchecked |
| Priority Hints     |          | ✓          | unchecked |
| PWA                |          | ✓          | unchecked |
| RSS                |          | ✓          | unchecked |

### https://lovable.dev/

| Technology           | Prisharp | Wappalyzer | Verdict   |
| -------------------- | -------- | ---------- | --------- |
| Cloudflare           | ✓        | ✓          | right     |
| Cloudflare Turnstile | ✓        | ✓          | right     |
| AngularJS            |          | ✓          | unchecked |
| HTTP/3               |          | ✓          | unchecked |

### https://bolt.new/

| Technology             | Prisharp | Wappalyzer | Verdict   |
| ---------------------- | -------- | ---------- | --------- |
| React Router           | 7.18.2   | 7.18.2     | right     |
| React                  | ✓        | ✓          | right     |
| core-js                | 3.32.2   | 3.32.2     | right     |
| Radix UI               | ✓        | ✓          | right     |
| UnoCSS                 | ✓        | ✓          | right     |
| Google Fonts           | ✓        |            | unchecked |
| Webpack                | ✓        |            | unchecked |
| Cloudflare             | ✓        |            | unchecked |
| Sign in with Google    | ✓        |            | unchecked |
| Google Analytics       | ✓        | GA4        | right     |
| HubSpot Analytics      | ✓        | ✓          | right     |
| Mixpanel               | ✓        | ✓          | right     |
| Sentry                 | ✓        | ✓          | right     |
| Google Tag Manager     | ✓        | ✓          | right     |
| Facebook Pixel         | 2.9.441  | 2.9.441    | right     |
| TikTok Pixel           | ✓        | ✓          | right     |
| LinkedIn Insight Tag   | ✓        | ✓          | right     |
| Microsoft Advertising  | ✓        | ✓          | right     |
| Google Ads             | ✓        |            | unchecked |
| Reddit Pixel           | ✓        |            | unchecked |
| X Pixel                | ✓        |            | unchecked |
| DoubleClick Floodlight |          | ✓          | unchecked |
| Framer Motion          |          | ✓          | unchecked |
| Goober                 |          | ✓          | unchecked |
| Google Font API        |          | ✓          | unchecked |
| Google Sign-in         |          | ✓          | unchecked |
| HubSpot                |          | ✓          | unchecked |
| LaunchDarkly           |          | ✓          | unchecked |
| Open Graph             |          | ✓          | unchecked |
| PostgreSQL             |          | ✓          | unchecked |
| Priority Hints         |          | ✓          | unchecked |
| PWA                    |          | ✓          | unchecked |
| Reddit Ads             |          | ✓          | unchecked |
| Segment                |          | ✓          | unchecked |
| Supabase               |          | ✓          | unchecked |
| Twitter Ads            |          | ✓          | unchecked |

### https://v0.app/

| Technology            | Prisharp         | Wappalyzer | Verdict   |
| --------------------- | ---------------- | ---------- | --------- |
| Next.js               | 16.5.0-canary.67 | ✓          | right     |
| Next.js App Router    | ✓                |            | unchecked |
| React                 | ✓                | ✓          | right     |
| Prism                 | ✓                | ✓          | right     |
| KaTeX                 | ✓                |            | unchecked |
| Base UI               | ✓                |            | unchecked |
| Radix UI              | ✓                | ✓          | right     |
| shadcn/ui             | ✓                | ✓          | right     |
| Tailwind CSS          | ✓                | ✓          | right     |
| Turbopack             | ✓                | ✓          | right     |
| Vercel                | ✓                | ✓          | right     |
| Vercel Analytics      | ✓                | ✓          | right     |
| Vercel Speed Insights | ✓                |            | unchecked |
| Ahrefs                |                  | ✓          | unchecked |
| Amazon S3             |                  | ✓          | unchecked |
| Amazon Web Services   |                  | ✓          | unchecked |
| Framer Motion         |                  | ✓          | unchecked |
| Open Graph            |                  | ✓          | unchecked |
| Priority Hints        |                  | ✓          | unchecked |
| Pusher                |                  | ✓          | unchecked |
| PWA                   |                  | ✓          | unchecked |

### https://www.framer.com/

| Technology                   | Prisharp | Wappalyzer | Verdict   |
| ---------------------------- | -------- | ---------- | --------- |
| Framer                       | ✓        |            | unchecked |
| React                        | ✓        | ✓          | right     |
| Google Fonts                 | ✓        |            | unchecked |
| Sign in with Google          | ✓        |            | unchecked |
| Google Analytics             | ✓        | ✓          | right     |
| HubSpot Analytics            | ✓        |            | unchecked |
| Google Tag Manager           | ✓        | ✓          | right     |
| LinkedIn Insight Tag         | ✓        | ✓          | right     |
| Framer Motion                |          | ✓          | unchecked |
| Framer Sites                 |          | ✓          | unchecked |
| Google Font API              |          | ✓          | unchecked |
| Google Sign-in               |          | ✓          | unchecked |
| HubSpot                      |          | ✓          | unchecked |
| Open Graph                   |          | ✓          | unchecked |
| OpenAI Ads Measurement Pixel |          | ✓          | unchecked |
| Priority Hints               |          | ✓          | unchecked |
| Shopify                      |          | ✓          | unchecked |

### https://webflow.com/

| Technology              | Prisharp | Wappalyzer | Verdict   |
| ----------------------- | -------- | ---------- | --------- |
| Webflow                 | ✓        | 1.6.0      | right     |
| jQuery                  | 3.5.1    | 3.5.1      | right     |
| Three.js                | 128      | 128        | right     |
| GSAP                    | 3.15.0   | 3.15.0     | right     |
| core-js                 | 3.32.2   | 3.32.2     | right     |
| Swiper                  | 11.2.10  | ✓          | right     |
| Google Fonts            | ✓        |            | unchecked |
| Webpack                 | ✓        | ✓          | right     |
| Cloudflare              | ✓        | ✓          | right     |
| cdnjs                   | ✓        | ✓          | right     |
| jsDelivr                | ✓        | ✓          | right     |
| Google Hosted Libraries | ✓        | ✓          | right     |
| Sign in with Google     | ✓        |            | unchecked |
| Google Analytics        | ✓        | GA4        | right     |
| Marketo                 | ✓        | 165        | right     |
| Clearbit                | ✓        |            | unchecked |
| Google Tag Manager      | ✓        | ✓          | right     |
| Facebook Pixel          | 2.9.441  | 2.9.441    | right     |
| LinkedIn Insight Tag    | ✓        | ✓          | right     |
| Microsoft Advertising   | ✓        | ✓          | right     |
| Google Ads              | ✓        |            | unchecked |
| Reddit Pixel            | ✓        |            | unchecked |
| reCAPTCHA               | ✓        | ✓          | right     |
| Qualified               | ✓        | ✓          | right     |
| Marketo Forms           | ✓        |            | unchecked |
| Amazon S3               |          | ✓          | unchecked |
| Amazon Web Services     |          | ✓          | unchecked |
| DoubleClick Floodlight  |          | ✓          | unchecked |
| Google Font API         |          | ✓          | unchecked |
| Google Sign-in          |          | ✓          | unchecked |
| HTTP/3                  |          | ✓          | unchecked |
| Intellimize             |          | ✓          | unchecked |
| Jetboost                |          | ✓          | unchecked |
| Open Graph              |          | ✓          | unchecked |
| PartnerStack            |          | ✓          | unchecked |
| Priority Hints          |          | ✓          | unchecked |
| PyScript                |          | ✓          | unchecked |
| Python                  |          | ✓          | unchecked |
| Reddit Ads              |          | ✓          | unchecked |
| StackAdapt              |          | ✓          | unchecked |
| Transcend               |          | ✓          | unchecked |
