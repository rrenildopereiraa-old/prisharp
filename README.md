# Prisharp

See the tech behind any site, in one click. Prisharp is a browser extension for Chromium browsers and Firefox: click it on any page for the technologies the site is built with, and the evidence for each.

## Technologies

Each one is detected only from evidence it alone leaves, and the popup shows that evidence. Missing one? [Request it](https://github.com/rrenildopereiraa/prisharp/issues/new?template=technology.yml), or add it yourself as [`apps/extension`](apps/extension#add-a-technology) explains.

<!-- technologies:start -->

Prisharp detects 487 technologies: App framework 18, Site generator 15, Server framework 7, Website builder 8, CMS 16, E-commerce 10, WordPress plugin 10, AI builder 5, UI framework 17, JS library 17, UI widget 10, Code editor 4, Component library 30, CSS framework 9, CSS-in-JS 4, Icon set 7, Font service 3, Build tool 5, Hosting platform 16, CDN 14, Web server 6, Backend 2, Authentication 11, Payments 15, Analytics 49, A/B testing 8, Monitoring 14, Ads & tags 37, Paywall 3, Search engine 11, Video player 9, Maps 4, Bot protection 4, Cookie consent 13, Customer support 19, Comments 6, Product tours 6, Forms & scheduling 14, Hiring 6, Reviews 9, Email & push 8, Translation 3, Accessibility 5. [See them all](https://prisharp.com/docs/technologies/).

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
