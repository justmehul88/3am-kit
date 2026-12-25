# 3AM Kit

Free dark interface components, pages and a dashboard for Framer and React. MIT licensed.

[Website](https://3amkit.framer.website) · [All components](https://3amkit.framer.website/components) · [Pages and dashboards](https://3amkit.framer.website/pages) · [Pro](https://3amkit.framer.website/pricing)

This repo has the 85 free pieces. There is also a paid set, **3AM Kit Pro**, with 237 more pieces that are not in this repo: components, sections, charts, dashboards and full pages. See [what is in Pro](#3am-kit-pro).

## New: free full pages and a dashboard

| | Open it live | Name in the URL |
| --- | --- | --- |
| <img src="previews/project-dashboard.webp" width="260" alt="Project Dashboard"> | [Project Dashboard](https://3amkit.framer.website/live/project-dashboard) | `project-dashboard` |
| <img src="previews/coming-soon.webp" width="260" alt="Coming Soon Page"> | [Coming Soon Page](https://3amkit.framer.website/live/coming-soon) | `coming-soon` |
| <img src="previews/not-found.webp" width="260" alt="404 Page"> | [404 Page](https://3amkit.framer.website/live/404) | `not-found` |

Ten parts are new too: Eclipse Hero, Simple Navbar, Slim Footer, Countdown, Lost Page, Float Field, Product Card, Bar Chart, Target Bars and Radar Chart. To add one to a React project:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/justmehul88/3am-kit/main/r/project-dashboard.json
```

For Framer, copy `Kit.tsx`, `Base.tsx`, `Starter.tsx` and, for the two pages, `StarterPages.tsx` into code files with the same names.

76 of the free pieces are Framer code components. Their source is in [`components/`](components). Copy a file into a Framer code file and it works.

## Use a component

1. In Framer, open **Assets**, click **+** next to **Code**, and create a new code file with the same name (for example `Flows.tsx`).
2. Paste the file's code into it.
3. Do the same for **`Kit.tsx`** first. Every file except `Terminal`, `TickMeter` and `CommandMenu` imports it for colors, type and the hover, press and focus styles.
4. Drag the component from **Assets** onto your page and change its settings in the right-hand panel.

The colors come from Framer color styles named `Page`, `Surface`, `Raised`, `Control`, `Line`, `Line Strong`, `Text`, `Text Soft`, `Text Dim`, `Arc`, `Wash`, `Good`, `Bad` and `Ink`. Without them, each component falls back to the hex value written in `Kit.tsx`.

## What is in each file

| File | Components |
| --- | --- |
| `Kit.tsx` | Shared colors, type, icons, buttons and interaction styles (not a component) |
| `Flows.tsx` | Branch Story, Image Maker, Reveal Card, Slide to Confirm |
| `Talk.tsx` | Voice Note, Assistant Thread, Change Review |
| `Terminal.tsx` | Terminal |
| `CommandMenu.tsx` | Command Menu |
| `Markets.tsx` | Convert Card, Price Chart, Bid Ladder, Watchlist, Sector Map, Balance Card |
| `Forecasts.tsx` | Topic Tabs, Question Market, Price Tape, Depth Chart, Rising Topics, Quick Poll, Fixture Card, Order Ticket |
| `Data.tsx` | Side Navigation, Rank List, Asset Summary, Rate History, Rate Curve, Fact Table, Backing Mix |
| `Account.tsx` | Work List, Workspace Switcher, Action Dock, Sign In Form, Settings Menu, Account Form, Cookie Notice |
| `TickMeter.tsx` | Tick Meter |
| `Commerce.tsx` | Plan Table, Icon Buttons, Split Button, Status Button, Note Card, Agreement Scale |
| `Progress.tsx` | Progress Ring, Progress Line, Progress Dial, Dot Grid |
| `Loader.tsx` | Loader |
| `Fx.tsx` | Scramble Label, Typed Line |
| `Timeline.tsx` | Split Headline, Filter Grid, Route Line, Morph Icon, Magnet Button, Dial Knob |
| `Space.tsx` | Night Globe, Shape Shift, Hour City, Solid Mark, Dither Sky, Flip Clock |
| `Starter.tsx` | Eclipse Hero, Simple Navbar, Slim Footer, Countdown, Lost Page, Float Field, Product Card, Bar Chart, Target Bars, Radar Chart, Project Dashboard. Needs `Base.tsx` |
| `StarterPages.tsx` | Coming Soon Page, 404 Page. Needs `Base.tsx` and `Starter.tsx` |
| `Base.tsx` | Buttons, icons, text sizes and pictures drawn in code, for the two files above (not a component) |
| `DetailsBlock.tsx`, `KitSearch.tsx`, `LiveBar.tsx`, `ProGallery.tsx`, `ProLock.tsx`, `SiteFx.tsx` | Parts of the demo website (not components) |

Nine components are normal Framer layers, not code, so they are not in this repo: Button, Toggle Row, Segmented Control, Question, Approval Card, Prompt Field, Upload Queue, Day Strip and Price Card. They exist only in the 3AM Kit website file, which is not for sale yet (a template is planned). Their React versions are in this repo.

## React and shadcn

All 85 free pieces also come as React, installable with the shadcn CLI. They have no Framer dependency. Run this in a project that already uses shadcn (it needs a `components.json` file):

```bash
npx shadcn@latest add https://raw.githubusercontent.com/justmehul88/3am-kit/main/r/terminal.json
```

Replace `terminal` with any name in the table. Each command copies one file into `components/ui`. Most also add one shared file, `lib/kit.tsx`, and `framer-motion` where it is used. The new pages, dashboard and site parts add `lib/base.tsx` too, and the parts they are made of.

| Component | Name in the URL |
| --- | --- |
| 404 Page | `not-found` |
| Account Form | `account-form` |
| Action Dock | `action-dock` |
| Agreement Scale | `agreement-scale` |
| Approval Card | `approval-card` |
| Asset Summary | `asset-summary` |
| Assistant Thread | `assistant-thread` |
| Backing Mix | `backing-mix` |
| Balance Card | `balance-card` |
| Bar Chart | `bar-chart` |
| Bid Ladder | `bid-ladder` |
| Branch Story | `branch-story` |
| Button | `kit-button` |
| Change Review | `change-review` |
| Coming Soon Page | `coming-soon` |
| Command Menu | `command-menu` |
| Convert Card | `convert-card` |
| Cookie Notice | `cookie-notice` |
| Countdown | `countdown` |
| Day Strip | `day-strip` |
| Depth Chart | `depth-chart` |
| Dial Knob | `dial-knob` |
| Dither Sky | `dither-sky` |
| Dot Grid | `dot-grid` |
| Eclipse Hero | `eclipse-hero` |
| Fact Table | `fact-table` |
| Filter Grid | `filter-grid` |
| Fixture Card | `fixture-card` |
| Flip Clock | `flip-clock` |
| Float Field | `float-field` |
| Hour City | `hour-city` |
| Icon Buttons | `icon-buttons` |
| Image Maker | `image-maker` |
| Loader | `loader` |
| Lost Page | `lost-page` |
| Magnet Button | `magnet-button` |
| Morph Icon | `morph-icon` |
| Night Globe | `night-globe` |
| Note Card | `note-card` |
| Order Ticket | `order-ticket` |
| Plan Table | `plan-table` |
| Price Card | `price-card` |
| Price Chart | `price-chart` |
| Price Tape | `price-tape` |
| Product Card | `product-card` |
| Progress Dial | `progress-dial` |
| Progress Line | `progress-line` |
| Progress Ring | `progress-ring` |
| Project Dashboard | `project-dashboard` |
| Prompt Field | `prompt-field` |
| Question | `question` |
| Question Market | `question-market` |
| Quick Poll | `quick-poll` |
| Radar Chart | `radar-chart` |
| Rank List | `rank-list` |
| Rate Curve | `rate-curve` |
| Rate History | `rate-history` |
| Reveal Card | `reveal-card` |
| Rising Topics | `rising-topics` |
| Route Line | `route-line` |
| Scramble Label | `scramble-label` |
| Sector Map | `sector-map` |
| Segmented Control | `segmented-control` |
| Settings Menu | `settings-menu` |
| Shape Shift | `shape-shift` |
| Side Navigation | `side-navigation` |
| Sign In Form | `sign-in-form` |
| Simple Navbar | `simple-navbar` |
| Slide to Confirm | `slide-to-confirm` |
| Slim Footer | `slim-footer` |
| Solid Mark | `solid-mark` |
| Split Button | `split-button` |
| Split Headline | `split-headline` |
| Status Button | `status-button` |
| Target Bars | `target-bars` |
| Terminal | `terminal` |
| Tick Meter | `tick-meter` |
| Toggle Row | `toggle-row` |
| Topic Tabs | `topic-tabs` |
| Typed Line | `typed-line` |
| Upload Queue | `upload-queue` |
| Voice Note | `voice-note` |
| Watchlist | `watchlist` |
| Work List | `work-list` |
| Workspace Switcher | `workspace-switcher` |

**Note:** the shadcn button file is already named `button.tsx` in most projects, so the 3AM Kit button is called `kit-button` and exports `KitButton`.

### Styling

The colors read CSS variables and fall back to the 3AM Kit colors if you do not set them. To restyle every component, set these in your CSS:

```css
:root {
  --kit-page: #141412;
  --kit-surface: #1c1b19;
  --kit-raised: #22211e;
  --kit-control: #262521;
  --kit-line: #2c2a25;
  --kit-strong: #736d61;
  --kit-text: #f5f3ee;
  --kit-soft: #c4c0b6;
  --kit-dim: #a19c90;
  --kit-accent: #ffd400;
  --kit-wash: #3a3107;
  --kit-good: #8cc79a;
  --kit-bad: #ff6b57;
  --kit-ink: #141412;
}
```

Six components (Scramble Label, Typed Line, Tick Meter, Terminal, Command Menu and Loader) use Tailwind classes. The other 79 use inline styles, so they work with or without Tailwind. The source is in [`registry/3am/ui`](registry/3am/ui). To rebuild the JSON after changing a file, run `npx shadcn@latest build -o r`.

## Details

[`details.json`](details.json) lists every setting of every component: what it does, which values it takes and what it starts as. It also has a usage example, keyboard and screen reader notes, and when not to use the part. The same text is in the code, so your editor shows it while you type, and Framer shows it in the properties panel.

## 3D and GSAP parts

`Space.tsx` holds the 3D parts and `Timeline.tsx` holds the GSAP parts.

- **Three.js** (Night Globe, Shape Shift, Hour City, Solid Mark, Dither Sky) is loaded only when one of them scrolls near the screen, and drawing stops when it scrolls away. Flip Clock is plain CSS 3D.
- **GSAP** (Split Headline, Filter Grid, Route Line, Morph Icon, Magnet Button, Dial Knob) is loaded the same way. If it cannot load, the part still shows its content.
- Three.js is MIT licensed. GSAP is free, also for commercial sites, but it has [its own license](https://gsap.com/community/standard-license/) and is not covered by the MIT license of this repository. It does not allow GSAP inside visual, no-code animation builders that compete with Webflow. Read it before you use these parts in a product you sell.
- The land shape on the globe comes from [Natural Earth](https://www.naturalearthdata.com/), which is public domain.

In Framer these libraries load from jsDelivr with a fixed version, because Framer cannot bundle libraries that load on demand. The React versions use the normal npm packages.

## Motion

Buttons lighten under the pointer in 240 ms and shrink to 97% while pressed (80 ms). Menus and panels fade in over 160 to 280 ms. Cards brighten their border on hover, checkboxes pop when ticked, and lists and tables fade in row by row as they scroll into view. Bars, charts and meters grow from zero the first time you see them. Number changes count up or down, and tab markers slide. Everything stops, and shows its final state at once, when the visitor asks for reduced motion.

`SiteFx.tsx` is the site-wide layer used on the demo website: a scroll progress line, reveal on scroll, hover lifts, link underlines and a soft fade between pages. It is optional and only touches layers by name, so it is meant for the template and not for your own pages.

## 3AM Kit Pro

Pro is for building a whole website, not only single parts. It has everything in this repo plus 237 more pieces in the same style.

![Four landing and shop pages, a magazine page and three dashboards from 3AM Kit Pro](brand/pro-pages.jpg)

| In Pro only | How many |
| --- | --- |
| Components with motion, 3D and AI looks | 38 |
| Forms and app basics | 46 |
| Cards | 23 |
| Website sections: heroes, navbars, footers, pricing, reviews and more | 47 |
| Page blocks: checkout, cart, article, job list and more | 12 |
| Layouts | 7 |
| Tables | 12 |
| Charts | 15 |
| Dashboards | 9 |
| Full pages | 28 |

![Twelve parts from 3AM Kit Pro: a hero, charts, cards, a table and a color picker](brand/pro-parts.jpg)

You get a private GitHub repo with the Framer and React files for all 322 pieces, and every part added later. It costs $99, paid once. Previews and the buy button are on the [Pro page](https://3amkit.framer.website/pricing). The names, prices and numbers in the previews are samples.

## License

MIT for everything in this repo. See [LICENSE](LICENSE). The Pro components have their own license and are not part of it.
