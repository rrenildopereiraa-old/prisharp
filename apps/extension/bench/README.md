# Head-to-head

What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), checked by hand. Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted.

Run on 2026-12-06, Prisharp 1.4.0 against Wappalyzer 6.12.9, on 40 of 40 sites.

| Tool       | Right | Wrong | Missed | Right, with a version |
| ---------- | ----- | ----- | ------ | --------------------- |
| Prisharp   | 600   | 0     | 13     | 102                   |
| Wappalyzer | 500   | 62    | 113    | 95                    |

- **Right:** found, and really on the site.
- **Wrong:** found, but not on the site: a false positive.
- **Missed:** on the site, found by the other tool only.

0 findings are still unchecked and left out of the score.

## By site

### https://vercel.com/

| Technology         | Prisharp        | Wappalyzer | Verdict |
| ------------------ | --------------- | ---------- | ------- |
| Next.js            | 16.6.0-canary.1 | ✓          | right   |
| Next.js App Router | ✓               |            | right   |
| Payload            | ✓               | ✓          | right   |
| React              | ✓               | ✓          | right   |
| Base UI            | ✓               | ✓          | right   |
| Radix UI           | ✓               | ✓          | right   |
| React Aria         | ✓               | ✓          | right   |
| Tailwind CSS       | ✓               | ✓          | right   |
| Vercel             | ✓               | ✓          | right   |
| Vercel Analytics   | ✓               | ✓          | right   |
| Sentry             | ✓               | ✓          | right   |
| Sift               | ✓               | ✓          | right   |
| Open Graph         |                 | ✓          | ignore  |
| Priority Hints     |                 | ✓          | ignore  |
| PWA                |                 | ✓          | ignore  |

### https://stripe.com/

| Technology          | Prisharp | Wappalyzer | Verdict |
| ------------------- | -------- | ---------- | ------- |
| Next.js             | 14.2.32  | 14.2.32    | right   |
| React               | ✓        | ✓          | right   |
| Three.js            | 178      | 178        | right   |
| core-js             | 3.6.5    | 3.6.5      | right   |
| Webpack             | ✓        |            | right   |
| Nginx               | ✓        | ✓          | right   |
| Sentry              | ✓        | ✓          | right   |
| Amazon S3           |          | ✓          | wrong   |
| Amazon Web Services |          | ✓          | wrong   |
| Cart Functionality  |          | ✓          | ignore  |
| Google Analytics    |          | ✓          | right   |
| Open Graph          |          | ✓          | ignore  |
| Priority Hints      |          | ✓          | ignore  |

### https://linear.app/

| Technology        | Prisharp | Wappalyzer | Verdict |
| ----------------- | -------- | ---------- | ------- |
| Next.js           | 1.4.5    | 1.4.5      | right   |
| React             | ✓        | ✓          | right   |
| Motion            | ✓        | ✓          | right   |
| MobX              | ✓        | ✓          | right   |
| Base UI           | ✓        |            | right   |
| styled-components | 6.1.24   | 6.1.24     | right   |
| Cloudflare        | ✓        |            | right   |
| Google Cloud      | ✓        |            | right   |
| PostHog           | ✓        | ✓          | right   |
| Sentry            | ✓        | ✓          | right   |
| Open Graph        |          | ✓          | ignore  |
| Priority Hints    |          | ✓          | ignore  |
| PWA               |          | ✓          | ignore  |

### https://github.com/

| Technology          | Prisharp | Wappalyzer | Verdict |
| ------------------- | -------- | ---------- | ------- |
| React Router        | 8        | 8          | right   |
| Contentful          | ✓        |            | right   |
| React               | ✓        | ✓          | right   |
| Lit                 | 1.3.0    | 1.3.0      | right   |
| Turbo               | ✓        | ✓          | right   |
| Three.js            | 148      | 148        | right   |
| GSAP                | 3.13.0   | ✓          | right   |
| Amazon S3           |          | ✓          | wrong   |
| Amazon Web Services |          | ✓          | wrong   |
| GitHub Pages        |          | ✓          | wrong   |
| Open Graph          |          | ✓          | ignore  |
| Priority Hints      |          | ✓          | ignore  |
| PWA                 |          | ✓          | ignore  |

### https://www.notion.com/

| Technology            | Prisharp | Wappalyzer | Verdict |
| --------------------- | -------- | ---------- | ------- |
| Next.js               | 16.4.6   | 16.4.6     | right   |
| React                 | ✓        | ✓          | right   |
| core-js               | 3.32.2   | 3.32.2     | right   |
| Base UI               | ✓        | ✓          | right   |
| Tailwind CSS          | ✓        | ✓          | right   |
| Turbopack             | ✓        | ✓          | right   |
| Vercel                | ✓        | ✓          | right   |
| Cloudflare            | ✓        | ✓          | right   |
| Google Analytics      | ✓        | GA4        | right   |
| Microsoft Clarity     | ✓        | ✓          | right   |
| Marketo               | ✓        | 165        | right   |
| Naver Analytics       | ✓        | ✓          | right   |
| Statsig               | ✓        | 3.33.3     | right   |
| Sentry                | ✓        | ✓          | right   |
| Vercel Speed Insights | ✓        |            | right   |
| Google Tag Manager    | ✓        | ✓          | right   |
| Facebook Pixel        | 2.9.442  | 2.9.442    | right   |
| LinkedIn Insight Tag  | ✓        | ✓          | right   |
| Microsoft Advertising | ✓        | ✓          | right   |
| Google Ads            | ✓        |            | right   |
| X Pixel               | ✓        | ✓          | right   |
| OpenAI Ads            | ✓        | ✓          | right   |
| Transcend             | ✓        | ✓          | right   |
| Algolia               |          | ✓          | wrong   |
| Amazon Web Services   |          | ✓          | right   |
| Campaign Manager 360  |          | ✓          | wrong   |
| hCaptcha              |          | ✓          | wrong   |
| Open Graph            |          | ✓          | ignore  |
| Priority Hints        |          | ✓          | ignore  |
| PyScript              |          | ✓          | wrong   |
| Python                |          | ✓          | ignore  |

### https://www.figma.com/

| Technology          | Prisharp | Wappalyzer | Verdict |
| ------------------- | -------- | ---------- | ------- |
| Next.js             | 15.5.24  | 15.5.24    | right   |
| Next.js App Router  | ✓        |            | right   |
| Sanity              | ✓        | ✓          | right   |
| React               | ✓        | ✓          | right   |
| Motion              | ✓        | ✓          | right   |
| Day.js              | ✓        |            | right   |
| RxJS                | ✓        |            | right   |
| Emotion             | ✓        | ✓          | right   |
| Webpack             | ✓        |            | right   |
| Netlify             | ✓        | ✓          | right   |
| Amazon Web Services | ✓        | ✓          | right   |
| Amazon CloudFront   | ✓        | ✓          | right   |
| Sign in with Google | ✓        | ✓          | right   |
| Statsig             | ✓        | 3.29.1     | right   |
| Sentry              | ✓        | ✓          | right   |
| Vimeo               | ✓        |            | right   |
| HTTP/3              |          | ✓          | ignore  |
| Open Graph          |          | ✓          | ignore  |
| Priority Hints      |          | ✓          | ignore  |
| PWA                 |          | ✓          | ignore  |

### https://supabase.com/

| Technology            | Prisharp | Wappalyzer | Verdict |
| --------------------- | -------- | ---------- | ------- |
| Next.js               | 16.4.6   | 16.4.6     | right   |
| Next.js App Router    | ✓        |            | right   |
| React                 | ✓        | ✓          | right   |
| Motion                | ✓        | ✓          | right   |
| cmdk                  | ✓        |            | right   |
| Base UI               | ✓        |            | right   |
| Radix UI              | ✓        | ✓          | right   |
| shadcn/ui             | ✓        | ✓          | right   |
| React Aria            | ✓        |            | right   |
| Tailwind CSS          | 4.2.4    | ✓          | right   |
| Lucide                | ✓        | ✓          | right   |
| Webpack               | ✓        |            | right   |
| Vercel                | ✓        | ✓          | right   |
| Google Analytics      | ✓        | GA4        | right   |
| PostHog               | ✓        | ✓          | right   |
| Sentry                | ✓        | ✓          | right   |
| Google Tag Manager    | ✓        | ✓          | right   |
| Microsoft Advertising | ✓        |            | right   |
| Usercentrics          | ✓        |            | right   |
| hCaptcha              |          | ✓          | wrong   |
| Monaco Editor         |          | ✓          | wrong   |
| Open Graph            |          | ✓          | ignore  |
| PostgreSQL            |          | ✓          | ignore  |
| Priority Hints        |          | ✓          | ignore  |
| PWA                   |          | ✓          | ignore  |
| Supabase              |          | ✓          | wrong   |

### https://posthog.com/

| Technology      | Prisharp | Wappalyzer | Verdict |
| --------------- | -------- | ---------- | ------- |
| Gatsby          | 4.25.9   | 4.25.9     | right   |
| Strapi          | ✓        | ✓          | right   |
| React           | ✓        | ✓          | right   |
| Motion          | ✓        | ✓          | right   |
| core-js         | 3.45.1   | 3.45.1     | right   |
| Prism           | ✓        | ✓          | right   |
| Day.js          | ✓        |            | right   |
| Radix UI        | ✓        | ✓          | right   |
| Tailwind CSS    | 3.4.17   | ✓          | right   |
| Webpack         | ✓        | ✓          | right   |
| Vercel          | ✓        | ✓          | right   |
| Cloudinary      | ✓        | ✓          | right   |
| PostHog         | ✓        | ✓          | right   |
| Bootstrap       |          | ✓          | wrong   |
| Naver Analytics |          | ✓          | wrong   |
| Open Graph      |          | ✓          | ignore  |
| Priority Hints  |          | ✓          | ignore  |
| PWA             |          | ✓          | ignore  |
| RSS             |          | ✓          | ignore  |

### https://clerk.com/

| Technology            | Prisharp | Wappalyzer | Verdict |
| --------------------- | -------- | ---------- | ------- |
| Next.js               | 16.4.6   | 16.4.6     | right   |
| Next.js App Router    | ✓        |            | right   |
| React                 | ✓        | ✓          | right   |
| Motion                | ✓        | ✓          | right   |
| Radix UI              | ✓        | ✓          | right   |
| React Aria            | ✓        | ✓          | right   |
| Tailwind CSS          | ✓        | ✓          | right   |
| Turbopack             | ✓        | ✓          | right   |
| Vercel                | ✓        |            | right   |
| Clerk                 | 6.50.1   | ✓          | right   |
| Google Analytics      | ✓        | ✓          | right   |
| PostHog               | ✓        | ✓          | right   |
| Vercel Speed Insights | ✓        |            | right   |
| Google Tag Manager    | ✓        | ✓          | right   |
| LinkedIn Insight Tag  | ✓        | ✓          | right   |
| Google Ads            | ✓        |            | right   |
| Reddit Pixel          | ✓        | ✓          | right   |
| X Pixel               | ✓        | ✓          | right   |
| Bootstrap             |          | ✓          | wrong   |
| Campaign Manager 360  |          | ✓          | wrong   |
| Monaco Editor         |          | ✓          | right   |
| Open Graph            |          | ✓          | ignore  |
| Priority Hints        |          | ✓          | ignore  |
| RSS                   |          | ✓          | ignore  |

### https://resend.com/

| Technology         | Prisharp | Wappalyzer | Verdict |
| ------------------ | -------- | ---------- | ------- |
| Next.js            | 16.4.6   | 16.4.6     | right   |
| Next.js App Router | ✓        |            | right   |
| React              | ✓        | ✓          | right   |
| Three.js           | 149      | 149        | right   |
| Motion             | ✓        | ✓          | right   |
| core-js            | 3.49.0   | 3.49.0     | right   |
| Prism              | ✓        | ✓          | right   |
| cmdk               | ✓        |            | right   |
| Base UI            | ✓        |            | right   |
| Radix UI           | ✓        |            | right   |
| Tailwind CSS       | ✓        | ✓          | right   |
| Turbopack          | ✓        | ✓          | right   |
| Vercel             | ✓        |            | right   |
| PostHog            | ✓        | ✓          | right   |
| Datadog            | 7.5.0    | ✓          | right   |
| Open Graph         |          | ✓          | ignore  |
| Priority Hints     |          | ✓          | ignore  |
| RSS                |          | ✓          | ignore  |
| Snowplow           |          | ✓          | wrong   |

### https://react.dev/

| Technology         | Prisharp | Wappalyzer | Verdict |
| ------------------ | -------- | ---------- | ------- |
| Next.js            | 15.1.12  | 15.1.12    | right   |
| React              | ✓        | ✓          | right   |
| Radix UI           | ✓        |            | right   |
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

| Technology         | Prisharp        | Wappalyzer | Verdict |
| ------------------ | --------------- | ---------- | ------- |
| Next.js            | 16.6.0-canary.1 | ✓          | right   |
| Next.js App Router | ✓               |            | right   |
| Fumadocs           | ✓               |            | right   |
| React              | ✓               | ✓          | right   |
| Base UI            | ✓               | ✓          | right   |
| Radix UI           | ✓               | ✓          | right   |
| shadcn/ui          | ✓               |            | right   |
| React Aria         | ✓               | ✓          | right   |
| Tailwind CSS       | ✓               | ✓          | right   |
| Turbopack          | ✓               | ✓          | right   |
| Vercel             | ✓               | ✓          | right   |
| Vercel Analytics   | ✓               | ✓          | right   |
| Leafly             |                 | ✓          | wrong   |
| Open Graph         |                 | ✓          | ignore  |
| Priority Hints     |                 | ✓          | ignore  |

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

| Technology         | Prisharp | Wappalyzer | Verdict |
| ------------------ | -------- | ---------- | ------- |
| Next.js            | 16.2.6   | 16.2.6     | right   |
| Next.js App Router | ✓        |            | right   |
| React              | ✓        | ✓          | right   |
| Motion             | ✓        | ✓          | right   |
| Headless UI        | ✓        | ✓          | right   |
| Tailwind CSS       | ✓        | ✓          | right   |
| Turbopack          | ✓        | ✓          | right   |
| Vercel             | ✓        | ✓          | right   |
| Cloudflare         | ✓        | ✓          | right   |
| Google Analytics   | ✓        | GA4        | right   |
| Google Tag Manager | ✓        | ✓          | right   |
| Algolia            | ✓        | ✓          | right   |
| Algolia DocSearch  | ✓        | ✓          | right   |
| Base UI            |          | ✓          | wrong   |
| Open Graph         |          | ✓          | ignore  |
| Priority Hints     |          | ✓          | ignore  |
| PWA                |          | ✓          | ignore  |
| RSS                |          | ✓          | ignore  |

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

| Technology     | Prisharp | Wappalyzer | Verdict |
| -------------- | -------- | ---------- | ------- |
| Fred           | ✓        |            | right   |
| Lit            | 4.2.0    | 3.3.3      | right   |
| Google Cloud   | ✓        | ✓          | right   |
| Fastly         | ✓        | ✓          | right   |
| Priority Hints |          | ✓          | ignore  |
| PWA            |          | ✓          | ignore  |
| RSS            |          | ✓          | ignore  |
| Varnish        |          | 1.1        | right   |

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

| Technology         | Prisharp | Wappalyzer | Verdict |
| ------------------ | -------- | ---------- | ------- |
| Shopify            | ✓        | ✓          | right   |
| React              | ✓        |            | right   |
| Vue                | 3.5.31   | ✓          | right   |
| GSAP               | 3.14.2   | ✓          | right   |
| Motion             | ✓        | ✓          | right   |
| core-js            | 2.6.12   | 2.6.12     | right   |
| Swiper             | ✓        | ✓          | right   |
| Tailwind CSS       | ✓        | ✓          | right   |
| Google Fonts       | ✓        | ✓          | right   |
| Vite               | ✓        |            | right   |
| Webpack            | ✓        |            | right   |
| Cloudflare         | ✓        |            | right   |
| PayPal             | ✓        | ✓          | right   |
| Shop Pay           | ✓        | ✓          | right   |
| Apple Pay          | ✓        | ✓          | right   |
| Google Analytics   | ✓        | ✓          | right   |
| Microsoft Clarity  | ✓        | ✓          | right   |
| Datadog            | 6.22.0   | ✓          | right   |
| Google Tag Manager | ✓        | ✓          | right   |
| Elevar             | ✓        |            | right   |
| OneTrust           | ✓        | ✓          | right   |
| Attentive          | ✓        | ✓          | right   |
| Open Graph         |          | ✓          | ignore  |
| Priority Hints     |          | ✓          | ignore  |

### https://www.gymshark.com/

| Technology            | Prisharp | Wappalyzer | Verdict |
| --------------------- | -------- | ---------- | ------- |
| Next.js               | 15.5.28  | 15.5.28    | right   |
| Contentful            | ✓        |            | right   |
| Shopify               | ✓        | ✓          | right   |
| Loop Returns          | ✓        | ✓          | right   |
| React                 | ✓        | ✓          | right   |
| core-js               | 3.32.2   | 3.32.2     | right   |
| Webpack               | ✓        |            | right   |
| Amazon Web Services   | ✓        | ✓          | right   |
| Amazon CloudFront     | ✓        | ✓          | right   |
| Afterpay              | ✓        | ✓          | right   |
| Google Analytics      | ✓        | ✓          | right   |
| mParticle             | ✓        | 2.3        | right   |
| Dynamic Yield         | ✓        | ✓          | right   |
| Datadog               | 6.7.0    | ✓          | right   |
| Google Tag Manager    | ✓        | ✓          | right   |
| Facebook Pixel        | 2.9.442  | 2.9.442    | right   |
| Microsoft Advertising | ✓        |            | right   |
| Algolia               | ✓        | ✓          | right   |
| OneTrust              | ✓        | ✓          | right   |
| Intercom              | ✓        | ✓          | right   |
| Braze                 | ✓        | ✓          | right   |
| Cart Functionality    |          | ✓          | ignore  |
| Linkedin Insight Tag  |          | ✓          | wrong   |
| Open Graph            |          | ✓          | ignore  |
| PWA                   |          | ✓          | ignore  |

### https://kyliecosmetics.com/

| Technology            | Prisharp | Wappalyzer | Verdict |
| --------------------- | -------- | ---------- | ------- |
| Shopify               | ✓        | ✓          | right   |
| Nosto                 | ✓        | ✓          | right   |
| Global-e              | ✓        | ✓          | right   |
| Yotpo Loyalty         | ✓        | ✓          | right   |
| Vue                   | 3.5.38   | ✓          | right   |
| Lit                   | 4.2.2    |            | right   |
| core-js               | 2.6.12   | 2.6.12     | right   |
| Instant.page          | 5.2.0    | ✓          | right   |
| Swiper                | ✓        | ✓          | right   |
| Google Fonts          | ✓        |            | right   |
| Webpack               | ✓        |            | right   |
| Cloudflare            | ✓        | ✓          | right   |
| jsDelivr              | ✓        | ✓          | right   |
| ip-api                | ✓        | ✓          | right   |
| PayPal                | ✓        | ✓          | right   |
| Venmo                 | ✓        | ✓          | right   |
| Klarna                | ✓        |            | right   |
| Recharge              | ✓        | ✓          | right   |
| Shop Pay              | ✓        | ✓          | right   |
| Apple Pay             | ✓        | ✓          | right   |
| Google Analytics      | ✓        | GA4        | right   |
| Treasure Data         | ✓        | 4.1.0      | right   |
| AB Tasty              | ✓        | ✓          | right   |
| Sentry                | ✓        | ✓          | right   |
| Google Tag Manager    | ✓        | ✓          | right   |
| Facebook Pixel        | 2.9.442  | 2.9.442    | right   |
| TikTok Pixel          | ✓        | ✓          | right   |
| Microsoft Advertising | ✓        | ✓          | right   |
| Google Ads            | ✓        |            | right   |
| Pinterest Tag         | ✓        | ✓          | right   |
| Snap Pixel            | ✓        |            | right   |
| Reddit Pixel          | ✓        | ✓          | right   |
| ShopMy                | ✓        |            | right   |
| The Trade Desk        | ✓        | ✓          | right   |
| Campaign Manager 360  | ✓        | ✓          | right   |
| Rakuten Advertising   | ✓        | ✓          | right   |
| Firework              | ✓        | ✓          | right   |
| Forter                | ✓        | ✓          | right   |
| OneTrust              | ✓        | ✓          | right   |
| Yotpo                 | ✓        | ✓          | right   |
| Klaviyo Reviews       | ✓        | ✓          | right   |
| Bazaarvoice           | ✓        | ✓          | right   |
| Foursixty             | ✓        | ✓          | right   |
| Klaviyo               | ✓        | ✓          | right   |
| Attentive             | ✓        | ✓          | right   |
| Afterpay              |          | ✓          | right   |
| Amazon S3             |          | ✓          | right   |
| Amazon Web Services   |          | ✓          | right   |
| Cart Functionality    |          | ✓          | ignore  |
| Font Awesome          |          | ✓          | wrong   |
| HTTP/3                |          | ✓          | ignore  |
| LazySizes             |          | ✓          | wrong   |
| Open Graph            |          | ✓          | ignore  |
| Priority Hints        |          | ✓          | ignore  |

### https://www.nike.com/

| Technology            | Prisharp | Wappalyzer | Verdict |
| --------------------- | -------- | ---------- | ------- |
| Next.js               | 15.5.11  | 15.5.11    | right   |
| React                 | 18.3.1   | 18.3.1     | right   |
| core-js               | 3.47.0   | 3.47.0     | right   |
| Lodash                | 4.17.21  | 4.17.21    | right   |
| Radix UI              | ✓        | ✓          | right   |
| Bootstrap             | ✓        | ✓          | right   |
| Emotion               | ✓        | ✓          | right   |
| Webpack               | ✓        |            | right   |
| Akamai                | ✓        | ✓          | right   |
| Google Analytics      | ✓        | GA4        | right   |
| New Relic             | 1.324.1  | ✓          | right   |
| Akamai mPulse         | ✓        | ✓          | right   |
| Boomerang             | 1.792.20 | ✓          | right   |
| Zipkin                | ✓        | ✓          | right   |
| Google Tag Manager    | ✓        | ✓          | right   |
| Amazon Ads            | ✓        | ✓          | right   |
| Facebook Pixel        | 2.9.442  | 2.9.442    | right   |
| TikTok Pixel          | ✓        | ✓          | right   |
| Microsoft Advertising | ✓        | ✓          | right   |
| Pinterest Tag         | ✓        | ✓          | right   |
| Snap Pixel            | ✓        |            | right   |
| Reddit Pixel          | ✓        | ✓          | right   |
| OpenAI Ads            | ✓        | ✓          | right   |
| The Trade Desk        | ✓        | ✓          | right   |
| Kasada                | ✓        | ✓          | right   |
| Akamai Bot Manager    |          | ✓          | right   |
| Amazon Web Services   |          | ✓          | wrong   |
| Amazon Webstore       |          | ✓          | wrong   |
| Cart Functionality    |          | ✓          | ignore  |
| cdnjs                 |          | ✓          | wrong   |
| Cloudflare            |          | ✓          | wrong   |
| Open Graph            |          | ✓          | ignore  |
| VideoJS               |          | ✓          | wrong   |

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

| Technology           | Prisharp | Wappalyzer | Verdict |
| -------------------- | -------- | ---------- | ------- |
| Next.js              | 16.3.0   | 16.3.0     | right   |
| WordPress            | ✓        | ✓          | right   |
| WordPress Multisite  | ✓        | ✓          | right   |
| React                | ✓        | ✓          | right   |
| MobX                 | ✓        | ✓          | right   |
| core-js              | 3.9.1    | 3.9.1      | right   |
| PhotoSwipe           | ✓        |            | right   |
| Headless UI          | ✓        | ✓          | right   |
| Tailwind CSS         | ✓        | ✓          | right   |
| Turbopack            | ✓        | ✓          | right   |
| Webpack              | ✓        |            | right   |
| Fastly               | ✓        | ✓          | right   |
| cdnjs                | ✓        | ✓          | right   |
| Google Analytics     | ✓        | GA4        | right   |
| Parse.ly             | 2.3.0    | ✓          | right   |
| Comscore             | ✓        | ✓          | right   |
| Sentry               | ✓        | ✓          | right   |
| Google Tag Manager   | ✓        | ✓          | right   |
| Google Publisher Tag | ✓        | ✓          | right   |
| Prebid.js            | 11.37.0  | 11.37.0    | right   |
| Amazon Ads           | ✓        | ✓          | right   |
| Facebook Pixel       | 2.9.442  | 2.9.442    | right   |
| Criteo               | ✓        | ✓          | right   |
| Google Ads           | ✓        |            | right   |
| Permutive            | ✓        | ✓          | right   |
| X Pixel              | ✓        | ✓          | right   |
| DoubleVerify         | ✓        |            | right   |
| LiveRamp             | ✓        |            | right   |
| Magnite              | ✓        | ✓          | right   |
| Blockthrough         | ✓        |            | right   |
| 33Across             | ✓        | ✓          | right   |
| Concert              | ✓        | ✓          | right   |
| Admiral              | ✓        | ✓          | right   |
| Zephr                | 1.9.1    |            | right   |
| reCAPTCHA            | ✓        | ✓          | right   |
| OneTrust             | ✓        | ✓          | right   |
| Coral                | ✓        |            | right   |
| Sailthru             | ✓        | ✓          | right   |
| Amazon ALB           |          | ✓          | wrong   |
| Amazon Web Services  |          | ✓          | wrong   |
| AppNexus             |          | ✓          | ignore  |
| Cloudflare           |          | ✓          | wrong   |
| Campaign Manager 360 |          | ✓          | wrong   |
| HTTP/3               |          | ✓          | ignore  |
| Index Exchange       |          | ✓          | ignore  |
| MySQL                |          | ✓          | ignore  |
| Open Graph           |          | ✓          | ignore  |
| OpenX                |          | ✓          | ignore  |
| PHP                  |          | ✓          | ignore  |
| Priority Hints       |          | ✓          | ignore  |
| PubMatic             |          | ✓          | ignore  |
| RSS                  |          | ✓          | ignore  |
| SHE Media            |          | ✓          | wrong   |
| Shopify              |          | ✓          | wrong   |
| Tapad                |          | ✓          | ignore  |
| The Trade Desk       |          | ✓          | ignore  |
| TripleLift           |          | ✓          | ignore  |
| Varnish              |          | 1.1        | right   |
| Vox Media            |          | ✓          | ignore  |

### https://www.nytimes.com/

| Technology | Prisharp | Wappalyzer | Verdict |
| ---------- | -------- | ---------- | ------- |
| Fastly     | ✓        | ✓          | right   |
| DataDome   | ✓        | ✓          | right   |

### https://www.bbc.com/

| Technology           | Prisharp | Wappalyzer | Verdict |
| -------------------- | -------- | ---------- | ------- |
| Next.js              | 16.2.6   | 16.2.6     | right   |
| React                | ✓        | ✓          | right   |
| core-js              | 3.10.2   | 3.10.2     | right   |
| RequireJS            | 2.0.5    | 2.0.5      | right   |
| styled-components    | 6.1.19   | 6.1.19     | right   |
| Turbopack            | ✓        | ✓          | right   |
| Fastly               | ✓        | ✓          | right   |
| Google Analytics     | ✓        | ✓          | right   |
| Chartbeat            | ✓        | ✓          | right   |
| Comscore             | ✓        | ✓          | right   |
| Cxense               | ✓        | ✓          | right   |
| mParticle            | ✓        | ✓          | right   |
| Optimizely           | ✓        | ✓          | right   |
| SpeedCurve           | ✓        | 4.5.3      | right   |
| Google Tag Manager   | ✓        | ✓          | right   |
| Google Publisher Tag | ✓        | ✓          | right   |
| Google Ads           | ✓        |            | right   |
| Permutive            | ✓        | ✓          | right   |
| DoubleVerify         | ✓        |            | right   |
| Google AdSense       | ✓        |            | right   |
| Piano                | ✓        | ✓          | right   |
| Sourcepoint          | ✓        |            | right   |
| AdRoll               |          | ✓          | wrong   |
| Amazon Web Services  |          | ✓          | wrong   |
| Bootstrap            |          | ✓          | wrong   |
| CUE                  |          | ✓          | wrong   |
| Campaign Manager 360 |          | ✓          | wrong   |
| Font Awesome         |          | ✓          | wrong   |
| Fourthwall           |          | ✓          | wrong   |
| HTTP/3               |          | ✓          | ignore  |
| Integral Ad Science  |          | ✓          | wrong   |
| Kaltura              |          | ✓          | wrong   |
| Open Graph           |          | ✓          | ignore  |
| Priority Hints       |          | ✓          | ignore  |
| PWA                  |          | ✓          | ignore  |
| reCAPTCHA            |          | ✓          | wrong   |
| Shopify              |          | ✓          | wrong   |
| Taboola              |          | ✓          | wrong   |
| Varnish              |          | 1.1        | right   |

### https://www.theguardian.com/

| Technology         | Prisharp | Wappalyzer | Verdict |
| ------------------ | -------- | ---------- | ------- |
| Svelte             | 5        | ✓          | right   |
| Preact             | ✓        | ✓          | right   |
| core-js            | 3.10.2   | 3.10.2     | right   |
| Day.js             | ✓        |            | right   |
| Polyfill.io        | 3.111.0  | 3          | right   |
| Emotion            | ✓        | ✓          | right   |
| Webpack            | ✓        |            | right   |
| Adjust             | ✓        | ✓          | right   |
| Sourcepoint        | ✓        |            | right   |
| Cart Functionality |          | ✓          | ignore  |
| HTTP/3             |          | ✓          | ignore  |
| Priority Hints     |          | ✓          | ignore  |
| PWA                |          | ✓          | ignore  |
| RSS                |          | ✓          | ignore  |

### https://techcrunch.com/

| Technology           | Prisharp | Wappalyzer | Verdict |
| -------------------- | -------- | ---------- | ------- |
| WordPress            | 6.9.12   | 6.9.12     | right   |
| Yoast SEO            | ✓        | ✓          | right   |
| Preact               | ✓        | ✓          | right   |
| jQuery               | 3.7.1    | 3.7.1      | right   |
| jQuery Migrate       | 3.4.1    | 3.4.1      | right   |
| core-js              | 3.38.0   | 3.38.0     | right   |
| web-vitals           | 4        | 4          | right   |
| Twemoji              | ✓        | ✓          | right   |
| Webpack              | ✓        |            | right   |
| Cloudflare           | ✓        | ✓          | right   |
| WordPress VIP        | ✓        | ✓          | right   |
| unpkg                | ✓        | ✓          | right   |
| Google Analytics     | ✓        | GA4        | right   |
| Microsoft Clarity    | 0.8.78   | 0.8.78     | right   |
| HubSpot Analytics    | ✓        | ✓          | right   |
| Parse.ly             | 2.3.0    | ✓          | right   |
| Comscore             | ✓        | ✓          | right   |
| Google Tag Manager   | ✓        | ✓          | right   |
| Google Publisher Tag | ✓        | ✓          | right   |
| Facebook Pixel       | 2.9.442  | 2.9.442    | right   |
| LinkedIn Insight Tag | ✓        | ✓          | right   |
| Google Ads           | ✓        |            | right   |
| Google AdSense       | ✓        | ✓          | right   |
| Admiral              | ✓        | ✓          | right   |
| Brandmetrics         | ✓        |            | right   |
| Cloudflare Turnstile | ✓        | ✓          | right   |
| reCAPTCHA            | ✓        | ✓          | right   |
| HUMAN                | ✓        | ✓          | right   |
| Funding Choices      | ✓        | ✓          | right   |
| HubSpot Forms        | ✓        |            | right   |
| Sailthru             | ✓        | ✓          | right   |
| Amazon Ads           |          | ✓          | ignore  |
| Bidmatic             |          | 1.3.4      | wrong   |
| Campaign Manager 360 |          | ✓          | wrong   |
| HTTP/3               |          | ✓          | ignore  |
| Index Exchange       |          | ✓          | ignore  |
| LiveIntent           |          | ✓          | ignore  |
| MySQL                |          | ✓          | ignore  |
| Open Graph           |          | ✓          | ignore  |
| PHP                  |          | ✓          | ignore  |
| Priority Hints       |          | ✓          | ignore  |
| PubMatic             |          | ✓          | ignore  |
| RSS                  |          | ✓          | ignore  |
| Shopify              |          | ✓          | wrong   |

### https://www.wired.com/

| Technology            | Prisharp | Wappalyzer | Verdict |
| --------------------- | -------- | ---------- | ------- |
| React                 | ✓        |            | right   |
| Preact                | ✓        | ✓          | right   |
| Lit                   | 4.0.6    | 3.1.4      | right   |
| core-js               | 3.35.1   | 3.35.1     | right   |
| web-vitals            | ✓        | ✓          | right   |
| styled-components     | 6.3.8    | 6.3.8      | right   |
| Google Fonts          | ✓        |            | right   |
| Webpack               | ✓        |            | right   |
| Parcel                | ✓        | ✓          | right   |
| Cloudflare            | ✓        | ✓          | right   |
| Amazon Web Services   | ✓        | ✓          | right   |
| Amazon CloudFront     | ✓        | ✓          | right   |
| cdnjs                 | ✓        | ✓          | right   |
| Google Analytics      | ✓        | GA4        | right   |
| Snowplow              | ✓        | ✓          | right   |
| Parse.ly              | 2.3.0    | ✓          | right   |
| Comscore              | ✓        | ✓          | right   |
| Treasure Data         | ✓        | 2.2.0      | right   |
| DotMetrics            | ✓        |            | right   |
| Boomerang             | ✓        | ✓          | right   |
| Google Tag Manager    | ✓        | ✓          | right   |
| Google Publisher Tag  | ✓        | ✓          | right   |
| Prebid.js             | 11.55.0  | 11.55.0    | right   |
| Amazon Ads            | ✓        | ✓          | right   |
| Facebook Pixel        | 2.9.442  | 2.9.442    | right   |
| TikTok Pixel          | ✓        | ✓          | right   |
| LinkedIn Insight Tag  | ✓        | ✓          | right   |
| Microsoft Advertising | ✓        | ✓          | right   |
| Google Ads            | ✓        |            | right   |
| Snap Pixel            | ✓        |            | right   |
| Reddit Pixel          | ✓        | ✓          | right   |
| Permutive             | ✓        | ✓          | right   |
| X Pixel               | ✓        | ✓          | right   |
| Integral Ad Science   | ✓        | ✓          | right   |
| The Trade Desk        | ✓        | ✓          | right   |
| Campaign Manager 360  | ✓        | ✓          | right   |
| Rokt                  | ✓        | ✓          | right   |
| Skimlinks             | ✓        | ✓          | right   |
| Yahoo Ads             | ✓        |            | right   |
| Trackonomics          | ✓        |            | right   |
| Sophi                 | ✓        |            | right   |
| Firework              | ✓        | ✓          | right   |
| FingerprintJS         | ✓        | ✓          | right   |
| Gladly                | ✓        | ✓          | right   |
| Wunderkind            | ✓        | ✓          | right   |
| Sailthru              | ✓        | ✓          | right   |
| Sign in with Google   |          | ✓          | wrong   |
| HTTP/3                |          | ✓          | ignore  |
| Index Exchange        |          | ✓          | ignore  |
| Open Graph            |          | ✓          | ignore  |
| Priority Hints        |          | ✓          | ignore  |
| PubMatic              |          | ✓          | ignore  |
| reCAPTCHA             |          | ✓          | wrong   |
| RSS                   |          | ✓          | ignore  |
| Magnite               |          | ✓          | ignore  |
| SWC                   |          | ✓          | wrong   |
| TripleLift            |          | ✓          | ignore  |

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

| Technology           | Prisharp | Wappalyzer | Verdict |
| -------------------- | -------- | ---------- | ------- |
| Hugo                 | 0.119.0  | 0.119.0    | right   |
| Alpine.js            | 3.10.0   | 3.10.0     | right   |
| Tailwind CSS         | 4.3.5    | ✓          | right   |
| Netlify              | ✓        | ✓          | right   |
| Plausible            | ✓        | ✓          | right   |
| Ahrefs Web Analytics | ✓        |            | right   |
| FirstPromoter        | ✓        | ✓          | right   |
| Open Graph           |          | ✓          | ignore  |

### https://blog.cloudflare.com/

| Technology               | Prisharp | Wappalyzer | Verdict |
| ------------------------ | -------- | ---------- | ------- |
| Astro                    | ✓        | ✓          | right   |
| EmDash                   | ✓        | ✓          | right   |
| React                    | ✓        | ✓          | right   |
| Radix UI                 | ✓        | ✓          | right   |
| Tailwind CSS             | 4.3.3    | ✓          | right   |
| Vite                     | ✓        |            | right   |
| Cloudflare               | ✓        | ✓          | right   |
| Cloudflare Web Analytics | ✓        | ✓          | right   |
| Cloudflare Zaraz         | ✓        | ✓          | right   |
| OneTrust                 | ✓        | ✓          | right   |
| HTTP/3                   |          | ✓          | ignore  |
| Linkedin Insight Tag     |          | ✓          | wrong   |
| Open Graph               |          | ✓          | ignore  |
| Priority Hints           |          | ✓          | ignore  |
| RSS                      |          | ✓          | ignore  |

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

| Technology           | Prisharp | Wappalyzer | Verdict |
| -------------------- | -------- | ---------- | ------- |
| Cloudflare           | ✓        | ✓          | right   |
| Cloudflare Turnstile | ✓        | ✓          | right   |
| AngularJS            |          | ✓          | wrong   |
| HTTP/3               |          | ✓          | ignore  |

### https://bolt.new/

| Technology            | Prisharp | Wappalyzer | Verdict |
| --------------------- | -------- | ---------- | ------- |
| React Router          | 7.18.7   | 7.18.7     | right   |
| React                 | ✓        | ✓          | right   |
| Motion                | ✓        | ✓          | right   |
| core-js               | 3.32.2   | 3.32.2     | right   |
| Base UI               | ✓        |            | right   |
| Radix UI              | ✓        | ✓          | right   |
| UnoCSS                | ✓        | ✓          | right   |
| Goober                | ✓        | ✓          | right   |
| Google Fonts          | ✓        | ✓          | right   |
| Webpack               | ✓        |            | right   |
| Cloudflare            | ✓        | ✓          | right   |
| Sign in with Google   | ✓        | ✓          | right   |
| Google Analytics      | ✓        | GA4        | right   |
| HubSpot Analytics     | ✓        | ✓          | right   |
| Mixpanel              | ✓        | ✓          | right   |
| LaunchDarkly          | ✓        | ✓          | right   |
| Sentry                | ✓        | ✓          | right   |
| Google Tag Manager    | ✓        | ✓          | right   |
| Facebook Pixel        | 2.9.442  | 2.9.442    | right   |
| TikTok Pixel          | ✓        | ✓          | right   |
| LinkedIn Insight Tag  | ✓        | ✓          | right   |
| Microsoft Advertising | ✓        | ✓          | right   |
| Google Ads            | ✓        |            | right   |
| Reddit Pixel          | ✓        | ✓          | right   |
| X Pixel               | ✓        | ✓          | right   |
| Campaign Manager 360  |          | ✓          | wrong   |
| Open Graph            |          | ✓          | ignore  |
| PostgreSQL            |          | ✓          | ignore  |
| Priority Hints        |          | ✓          | ignore  |
| PWA                   |          | ✓          | ignore  |
| Segment               |          | ✓          | wrong   |
| Supabase              |          | ✓          | wrong   |

### https://v0.app/

| Technology            | Prisharp        | Wappalyzer | Verdict |
| --------------------- | --------------- | ---------- | ------- |
| Next.js               | 16.6.0-canary.1 | ✓          | right   |
| Next.js App Router    | ✓               |            | right   |
| React                 | ✓               | ✓          | right   |
| Motion                | ✓               | ✓          | right   |
| Prism                 | ✓               | ✓          | right   |
| KaTeX                 | ✓               |            | right   |
| cmdk                  | ✓               |            | right   |
| Base UI               | ✓               |            | right   |
| Radix UI              | ✓               | ✓          | right   |
| shadcn/ui             | ✓               | ✓          | right   |
| Tailwind CSS          | ✓               | ✓          | right   |
| Turbopack             | ✓               | ✓          | right   |
| Vercel                | ✓               | ✓          | right   |
| Pusher                | 7.0.3           | ✓          | right   |
| Vercel Analytics      | ✓               | ✓          | right   |
| Vercel Speed Insights | ✓               |            | right   |
| Ahrefs Web Analytics  |                 | ✓          | wrong   |
| Amazon S3             |                 | ✓          | wrong   |
| Amazon Web Services   |                 | ✓          | wrong   |
| Open Graph            |                 | ✓          | ignore  |
| Priority Hints        |                 | ✓          | ignore  |
| PWA                   |                 | ✓          | ignore  |

### https://www.framer.com/

| Technology           | Prisharp | Wappalyzer | Verdict |
| -------------------- | -------- | ---------- | ------- |
| Framer               | ✓        | ✓          | right   |
| Shopify              | ✓        | ✓          | right   |
| React                | ✓        | ✓          | right   |
| Motion               | ✓        | ✓          | right   |
| Google Fonts         | ✓        | ✓          | right   |
| Sign in with Google  | ✓        | ✓          | right   |
| Google Analytics     | ✓        | ✓          | right   |
| HubSpot Analytics    | ✓        | ✓          | right   |
| Google Tag Manager   | ✓        | ✓          | right   |
| LinkedIn Insight Tag | ✓        | ✓          | right   |
| OpenAI Ads           | ✓        | ✓          | right   |
| HTTP/3               |          | ✓          | ignore  |
| Open Graph           |          | ✓          | ignore  |
| Priority Hints       |          | ✓          | ignore  |

### https://webflow.com/

| Technology              | Prisharp | Wappalyzer | Verdict |
| ----------------------- | -------- | ---------- | ------- |
| Webflow                 | ✓        | 1.6.0      | right   |
| jQuery                  | 3.5.1    | 3.5.1      | right   |
| Three.js                | 128      | 128        | right   |
| GSAP                    | 3.15.0   | 3.15.0     | right   |
| core-js                 | 3.32.2   | 3.32.2     | right   |
| Swiper                  | 11.2.10  | ✓          | right   |
| Jetboost                | ✓        | ✓          | right   |
| Google Fonts            | ✓        | ✓          | right   |
| Webpack                 | ✓        | ✓          | right   |
| Cloudflare              | ✓        | ✓          | right   |
| cdnjs                   | ✓        | ✓          | right   |
| jsDelivr                | ✓        | ✓          | right   |
| Google Hosted Libraries | ✓        | ✓          | right   |
| Sign in with Google     | ✓        | ✓          | right   |
| Google Analytics        | ✓        | GA4        | right   |
| Marketo                 | ✓        | 165        | right   |
| Clearbit                | ✓        |            | right   |
| Clay                    | ✓        |            | right   |
| Common Room             | ✓        |            | right   |
| Intellimize             | ✓        | ✓          | right   |
| Google Tag Manager      | ✓        | ✓          | right   |
| Facebook Pixel          | 2.9.442  | 2.9.442    | right   |
| LinkedIn Insight Tag    | ✓        | ✓          | right   |
| Microsoft Advertising   | ✓        | ✓          | right   |
| Google Ads              | ✓        |            | right   |
| Reddit Pixel            | ✓        | ✓          | right   |
| PartnerStack            | ✓        | ✓          | right   |
| StackAdapt              | ✓        | ✓          | right   |
| reCAPTCHA               | ✓        | ✓          | right   |
| Transcend               | ✓        | ✓          | right   |
| Qualified               | ✓        | ✓          | right   |
| Marketo Forms           | ✓        |            | right   |
| Amazon S3               |          | ✓          | right   |
| Amazon Web Services     |          | ✓          | right   |
| Campaign Manager 360    |          | ✓          | wrong   |
| HTTP/3                  |          | ✓          | ignore  |
| Open Graph              |          | ✓          | ignore  |
| Priority Hints          |          | ✓          | ignore  |
| PyScript                |          | ✓          | wrong   |
| Python                  |          | ✓          | ignore  |
