# Prisharp

See the tech behind any site, in one click. Prisharp is a browser extension for Chromium browsers and Firefox: click it on any page for the technologies the site is built with, and the evidence for each.

## Technologies

Each one is detected only from evidence it alone leaves, and the popup shows that evidence. Missing one? [Request it](https://github.com/rrenildopereiraa/prisharp/issues/new?template=technology.yml), or add it yourself as [`apps/extension`](apps/extension#add-a-technology) explains.

<!-- technologies:start -->

Prisharp detects 543 technologies in 43 categories. Open one to see them all on [prisharp.com](https://prisharp.com/docs/technologies/).

| Category                                                                       | Technologies |
| ------------------------------------------------------------------------------ | ------------ |
| [App framework](https://prisharp.com/docs/technologies/#app-framework)         | 18           |
| [Site generator](https://prisharp.com/docs/technologies/#site-generator)       | 15           |
| [Server framework](https://prisharp.com/docs/technologies/#server-framework)   | 7            |
| [Website builder](https://prisharp.com/docs/technologies/#website-builder)     | 8            |
| [CMS](https://prisharp.com/docs/technologies/#cms)                             | 17           |
| [E-commerce](https://prisharp.com/docs/technologies/#e-commerce)               | 11           |
| [WordPress plugin](https://prisharp.com/docs/technologies/#wordpress-plugin)   | 10           |
| [AI builder](https://prisharp.com/docs/technologies/#ai-builder)               | 5            |
| [UI framework](https://prisharp.com/docs/technologies/#ui-framework)           | 17           |
| [JS library](https://prisharp.com/docs/technologies/#js-library)               | 32           |
| [UI widget](https://prisharp.com/docs/technologies/#ui-widget)                 | 13           |
| [Code editor](https://prisharp.com/docs/technologies/#code-editor)             | 4            |
| [Component library](https://prisharp.com/docs/technologies/#component-library) | 30           |
| [CSS framework](https://prisharp.com/docs/technologies/#css-framework)         | 9            |
| [CSS-in-JS](https://prisharp.com/docs/technologies/#css-in-js)                 | 5            |
| [Icon set](https://prisharp.com/docs/technologies/#icon-set)                   | 7            |
| [Font service](https://prisharp.com/docs/technologies/#font-service)           | 4            |
| [Build tool](https://prisharp.com/docs/technologies/#build-tool)               | 5            |
| [Hosting platform](https://prisharp.com/docs/technologies/#hosting-platform)   | 18           |
| [CDN](https://prisharp.com/docs/technologies/#cdn)                             | 14           |
| [Web server](https://prisharp.com/docs/technologies/#web-server)               | 6            |
| [Backend](https://prisharp.com/docs/technologies/#backend)                     | 3            |
| [Authentication](https://prisharp.com/docs/technologies/#authentication)       | 11           |
| [Payments](https://prisharp.com/docs/technologies/#payments)                   | 16           |
| [Analytics](https://prisharp.com/docs/technologies/#analytics)                 | 52           |
| [A/B testing](https://prisharp.com/docs/technologies/#a-b-testing)             | 12           |
| [Monitoring](https://prisharp.com/docs/technologies/#monitoring)               | 16           |
| [Ads & tags](https://prisharp.com/docs/technologies/#ads-tags)                 | 50           |
| [Paywall](https://prisharp.com/docs/technologies/#paywall)                     | 3            |
| [Search engine](https://prisharp.com/docs/technologies/#search-engine)         | 11           |
| [Video player](https://prisharp.com/docs/technologies/#video-player)           | 10           |
| [Maps](https://prisharp.com/docs/technologies/#maps)                           | 4            |
| [Bot protection](https://prisharp.com/docs/technologies/#bot-protection)       | 9            |
| [Cookie consent](https://prisharp.com/docs/technologies/#cookie-consent)       | 14           |
| [Customer support](https://prisharp.com/docs/technologies/#customer-support)   | 19           |
| [Comments](https://prisharp.com/docs/technologies/#comments)                   | 6            |
| [Product tours](https://prisharp.com/docs/technologies/#product-tours)         | 6            |
| [Forms & scheduling](https://prisharp.com/docs/technologies/#forms-scheduling) | 14           |
| [Hiring](https://prisharp.com/docs/technologies/#hiring)                       | 6            |
| [Reviews](https://prisharp.com/docs/technologies/#reviews)                     | 9            |
| [Email & push](https://prisharp.com/docs/technologies/#email-push)             | 9            |
| [Translation](https://prisharp.com/docs/technologies/#translation)             | 3            |
| [Accessibility](https://prisharp.com/docs/technologies/#accessibility)         | 5            |

<!-- technologies:end -->

## Load the dev version

The dev version is the extension as it is on `main`, ahead of the store and not yet released. It may have bugs, so use the store version for everyday browsing.

1. On [prisharp.com](https://prisharp.com), open the menu beside "Add to Chrome" and choose "Download the dev version (.zip)", or press Shift+A.
2. Unzip it.
3. Open `chrome://extensions` and turn on Developer mode.
4. Click "Load unpacked" and choose the folder.

## Develop

A [Vite+](https://viteplus.dev) monorepo:

| App                                | What it is                                        |
| ---------------------------------- | ------------------------------------------------- |
| [`apps/extension`](apps/extension) | The extension                                     |
| [`apps/web`](apps/web)             | [prisharp.com](https://prisharp.com) and its docs |

```bash
pnpm install
pnpm dev        # the site
pnpm ready      # check, test and build everything
```

## License

MIT
