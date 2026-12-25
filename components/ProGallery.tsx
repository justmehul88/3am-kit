import * as React from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, useIsStaticRenderer } from "framer"
import { useStill } from "./Kit.tsx"

// Pictures and short clips of the kit. Free pieces link to their own page. Locked ones open a large picture with the buy button.
// It never loads the locked pieces themselves.
// One line per piece: name in the address, name, short line, group.
const ROWS = `landing-saas|Landing page for software|A finished page made of 11 blocks.|Pages
finance-dashboard|Finance Dashboard|Money in, money out, the runway ahead and bills to chase.|Dashboards
shop-product|Shop product|A finished page made of 6 blocks.|Pages
eclipse-hero|Eclipse Hero|A centered headline in front of an eclipse that follows the pointer.|Sections
foil-card|Foil Card|A card with rainbow foil that shifts as it tilts.|Motion
landing-event|Landing page for an event|A finished page made of 8 blocks.|Pages
bento-product|Bento Product|Five tiles that each do something: a chart, a map, a chat, a dial and a list.|Sections
analytics-dashboard|Analytics Dashboard|Visitors, sources and pages, with a range that changes every number.|Dashboards
line-chart|Line Chart|Up to four lines with a crosshair. Tap a name to hide or show it.|Charts
product-card|Product Card|The bag button slides up on hover and ticks when added.|Cards
blog-magazine|Magazine home|A finished page made of 6 blocks.|Pages
take-apart|Take Apart|A 3D clock that comes apart as you scroll.|Motion
night-swarm|Night Swarm|Up to 200,000 points flying together.|Motion
agent-run|Agent Run|An AI job, step by step, that asks first.|Motion
landing-app|Landing page for a phone app|A finished page made of 7 blocks.|Pages
sales-dashboard|Sales Dashboard|Income, best sellers and a live order table.|Dashboards
product-hero|Product Hero|Words on the left, a working piece of the product on the right.|Sections
torch-hero|Torch Hero|Dark letters that light up yellow wherever the pointer goes.|Sections
stream-answer|Stream Answer|An AI answer that writes itself.|Motion
swatch-card|Swatch Card|Pick a finish and the picture wipes to it.|Cards
area-chart|Area Chart|A filled line that reshapes itself when you change the range.|Charts
float-field|Float Field|A text field whose label glides up when you type, with a calm error line.|Forms
password-field|Password Field|Show or hide the password while four rules tick themselves off.|Forms
data-table|Data Table|Sort, search and select. Rows glide to their new order and a bar appears for bulk actions.|Tables
app-frame|App Frame|A sidebar that folds to icons, a top bar and room for your screens.|Layouts
page-title|Page Title|A quiet opening for inner pages, with a scene that fades in on the right.|Blocks
landing-developer|Landing page for developers|A finished page made of 8 blocks.|Pages
crm-dashboard|CRM Dashboard|Deals on a board. Drag one, or use its arrow, and the totals follow.|Dashboards
skyline-hero|Skyline Hero|An email box above a wide city where the windows blink.|Sections
gallery-hero|Gallery Hero|Five pictures wipe in at different heights around one line.|Sections
falling-tags|Falling Tags|Tags that drop, pile up and can be thrown.|Motion
night-smoke|Night Smoke|Smoke that curls around the pointer.|Motion
bundle-card|Bundle Card|Tick the pieces you want. The total rolls as you choose.|Cards
forecast-chart|Forecast Chart|What happened as a solid line, what may come as a widening band.|Charts
search-field|Search Field|Results filter as you type, the match lights up, arrows pick a row.|Forms
tag-field|Tag Field|Typed words snap into tags that slide into place. Backspace removes the last one.|Forms
people-table|People Table|Faces, roles you can change in place, and a dot for who is online.|Tables
split-view|Split View|Two panes with a divider you drag. Double-click to center it.|Layouts
article|Article|A long read with a progress line, a pull quote and an author.|Blocks
landing-shop|Landing page for a shop|A finished page made of 8 blocks.|Pages
project-dashboard|Project Dashboard|A timeline of work with a line for today, and who has too much.|Dashboards
command-hero|Command Hero|For developer tools: a copyable command and a terminal that runs it.|Sections
rolling-hero|Rolling Hero|One word in the headline keeps rolling to the next audience.|Sections
ripple-pool|Ripple Pool|Water that moves where you touch it.|Motion
task-board|Task Board|Tasks you drag from later to done.|Motion
post-card|Post Card|Cover, title and author. The title underlines itself on hover.|Cards
bar-chart|Bar Chart|Bars that rise in turn. The one you point at speaks up.|Charts
number-stepper|Number Stepper|Plus and minus with digits that roll. Hold a button to go faster.|Forms
range-slider|Range Slider|Two handles over a small bar chart. Bars inside the range light up.|Forms
invoice-table|Invoice Table|Each row opens to show its lines, tax and a download button.|Tables
picture-wall|Picture Wall|Uneven columns of pictures. Tap one and it grows from its own place.|Layouts
shop-grid|Shop Grid|A full shop shelf with kinds to filter and a bag that counts.|Blocks
landing-studio|Landing page for a studio|A finished page made of 6 blocks.|Pages
ai-dashboard|AI Usage Dashboard|Tokens, cost by model and slow requests, with a budget that fills.|Dashboards
growing-hero|Growing Hero|The picture grows to the full width of the page as you scroll.|Sections
hotspot-hero|Hotspot Hero|One object with points you can open to learn about each part.|Sections
card-stack|Card Stack|Cards that pile up as you scroll.|Motion
live-screen|Live Screen|A 3D monitor with a terminal you can type into.|Motion
cover-post|Cover Post|A full picture with the words over it. The summary rises on hover.|Cards
stacked-bars|Stacked Bars|Parts on top of each other or side by side. Switch and they move.|Charts
amount-field|Amount Field|A big money field that resizes to fit, with quick amounts below.|Forms
text-box|Text Box|A note field that grows with the text and counts down with a ring.|Forms
shipping-table|Shipping Table|Orders with a track that shows how far each one has come.|Tables
stacking-panels|Stacking Panels|Full panels that pin and stack while the ones behind shrink back.|Layouts
product-page|Product Page|Big pictures, a finish to choose, a count and the small print.|Blocks
pricing-plans|Pricing with three plans|A finished page made of 6 blocks.|Pages
store-dashboard|Store Dashboard|Stock that runs low, parcels on the way and what sells together.|Dashboards
simple-navbar|Simple Navbar|Logo, links and a button. Folds into a full menu on small screens.|Sections
mega-navbar|Mega Navbar|One panel that resizes and slides between menus instead of blinking.|Sections
pixel-dissolve|Pixel Dissolve|One picture falls apart and becomes the next.|Motion
post-row|Post Row|A compact line for lists, with a picture that opens on hover.|Cards
bar-race|Bar Race|Ranked bars that trade places as the years go by.|Charts
drop-zone|Drop Zone|Drop files or pick them. Each one fills its own row while it loads.|Forms
choice-cards|Choice Cards|Pick one of a few big options. The frame slides to your choice.|Forms
leaderboard|Leaderboard|Switch the period and watch people overtake each other.|Tables
side-scroller|Side Scroller|A row you drag sideways, with a bar that shows how far you are.|Layouts
cart-block|Cart|Lines you can change or remove, with a total that keeps up.|Blocks
pricing-single|Pricing with one price|A finished page made of 6 blocks.|Pages
support-dashboard|Support Dashboard|An inbox you can answer from, next to the numbers that matter.|Dashboards
dock-navbar|Dock Navbar|A floating bar with a highlight that follows the section you are in.|Sections
curtain-menu|Curtain Menu|A menu that drops over the whole page with large links and a picture.|Sections
pinned-story|Pinned Story|A scene that changes while the words scroll.|Motion
grow-card|Grow Card|A small card that grows into its own page.|Motion
plan-card|Plan Card|One plan with a clear price, a list and one button.|Cards
target-bars|Target Bars|Thin bars against a mark, for goals that are nearly there.|Charts
check-group|Check Group|A list of boxes with one box on top that knows when only some are ticked.|Forms
switch-list|Switch List|Rows of switches with a squeeze as they move.|Forms
file-table|File Table|Folders that open in place, with sizes and who touched them last.|Tables
grid-or-list|Grid or List|The same things as tiles or rows. Each one glides to its new place.|Layouts
checkout|Checkout|Three short steps on one page. Finished ones fold into a line.|Blocks
pricing-compare|Pricing with a comparison|A finished page made of 6 blocks.|Pages
marketing-dashboard|Marketing Dashboard|Campaigns side by side, the path to a sale and who came back.|Dashboards
column-footer|Column Footer|Link columns, a sign-up line and small print.|Sections
giant-footer|Giant Footer|The name fills the width and rises letter by letter.|Sections
toss-deck|Toss Deck|A deck of cards you throw left or right.|Motion
voice-wave|Voice Wave|A voice that listens, thinks and speaks.|Motion
slider-plan|Slider Plan|Drag to set how many people. The price follows.|Cards
donut-chart|Donut Chart|Slices push out when chosen and the middle tells you more.|Charts
select-menu|Select Menu|A dropdown with an icon, a note and full keyboard control.|Forms
multi-select|Multi Select|Tick several, search the list, clear them all in one go.|Forms
live-log|Live Log|Events stream in. Pause it, or keep only the errors.|Tables
docs-page|Docs Page|Contents on the side with a marker that follows what you are reading.|Layouts
changelog-list|Changelog|Releases down a line, with small labels for new, better and fixed.|Blocks
about-story|About, the story|A finished page made of 7 blocks.|Pages
server-dashboard|Server Dashboard|Ninety days of uptime, live load and the last thing that broke.|Dashboards
slim-footer|Slim Footer|One line for small sites: name, links and a live clock.|Sections
scene-footer|Scene Footer|A last call and links resting on a moonlit ridge.|Sections
context-ring|Context Ring|Shows how full an AI's memory is.|Motion
spotlight-grid|Spotlight Grid|Cards lit by one light that follows the pointer.|Motion
coupon-card|Coupon Card|A ticket with a torn edge. Tap to copy the code.|Cards
gauge|Gauge|A dial of ticks with a needle that settles like a real one.|Charts
date-picker|Date Picker|One date in a pop-up month. Months slide the way you go.|Forms
date-range|Date Range|Pick a start and an end. The days between fill as you move.|Forms
return-table|Return Table|Who came back, month by month, as shaded cells you can trace.|Tables
job-list|Job List|Open roles by team, with a row that opens to tell you more.|Blocks
about-team|About, the team|A finished page made of 6 blocks.|Pages
line-grid-features|Line Grid Features|Six points on a hairline grid. The cell you hover fills.|Sections
timed-tabs|Timed Tabs|A list that plays by itself and swaps a large picture as it goes.|Sections
ink-flow|Ink Flow|A slow, liquid background with fine lines.|Motion
light-shafts|Light Shafts|Morning light falling through a window.|Motion
stat-card|Stat Card|A number that counts up over a line that draws itself.|Cards
ring-set|Ring Set|Three rings for three goals, each with its own pace.|Charts
time-slots|Time Slots|Free times as buttons. Choose one and it opens to confirm.|Forms
color-picker|Color Picker|Drag through shade and hue, or paste a hex value.|Forms
week-roster|Week Roster|A week of shifts. Tap a cell to change it and the hours add up.|Tables
lost-page|Lost Page|A 404 with numbers you can only read by moving a light over them.|Blocks
about-mission|About, the mission|A finished page made of 6 blocks.|Pages
side-rows|Side by Side Rows|Words and pictures trade sides, and each picture opens like a blind.|Sections
sticky-story|Sticky Story|The picture stays put while the words scroll past and change it.|Sections
grid-wave|Grid Wave|A wave that runs from the square you tap.|Motion
compare-slider|Compare Slider|Two pictures and a line you drag between them.|Motion
goal-card|Goal Card|Progress shown as a grid of squares that fill one by one.|Cards
year-grid|Year Grid|Every day of the year as a square. They light up in a wave.|Charts
action-buttons|Action Buttons|Solid, outline and quiet, each with text that rolls on hover.|Forms
copy-button|Copy Button|Copies a command. The icon turns into a tick and back.|Forms
market-table|Market Table|Prices with a small line each. Numbers flash when they move.|Tables
countdown|Countdown|Coming soon: days, hours and minutes that roll, and one email box.|Blocks
blog-home|Blog home|A finished page made of 5 blocks.|Pages
before-after|Before and After|Two lists on one card. Flip the switch to see what changes.|Sections
icon-row|Icon Row Features|A quiet strip of four facts under a hero.|Sections
night-poster|Night Poster|A new drawn poster on every click.|Motion
cursor-trail|Cursor Trail|Squares that follow the pointer and fade.|Motion
split-stat|Split Stat|Two numbers on one bar. The divider moves to show who leads.|Cards
hour-grid|Hour Grid|When things happen: seven days by twenty-four hours.|Charts
like-button|Like Button|A heart that fills with a small square burst and a rolling count.|Forms
hold-button|Hold Button|Press and hold to confirm. Let go early and it drains back.|Forms
edit-table|Edit Table|Click a cell and type. Row totals and the sum update as you go.|Tables
login-stage|Login Stage|A full page for signing in, with the form resting on a night scene.|Blocks
blog-article|Blog article|A finished page made of 4 blocks.|Pages
spread-cards|Spread Cards|Cards in a row. The one you point at opens and the rest make room.|Sections
bento-pictures|Bento Pictures|Tall, wide and square pictures with short words over them.|Sections
letter-depth|Letter Depth|Letters that sit near and far, and drift as you scroll.|Motion
logo-drift|Logo Drift|A row of logos that never stops.|Motion
streak-card|Streak Card|A month of days. Today beats while the streak is alive.|Cards
tree-map|Tree Map|Boxes sized by share. Point at one and the rest step back.|Charts
submit-button|Submit Button|Shrinks to a spinner while it works, then opens with the result.|Forms
button-group|Button Group|Joined tools with one shared highlight and short tips.|Forms
spec-table|Spec Table|Compare three products, or hide everything that is the same.|Tables
work-grid|Work Grid|Case studies at two sizes that lift their titles on hover.|Blocks
blog-topic|Blog topic|A finished page made of 5 blocks.|Pages
three-plans|Three Plans|Monthly or yearly, with prices that roll when you switch.|Sections
compare-plans|Compare Plans|A long table with a header that sticks and a column you can light up.|Sections
ascii-loader|ASCII Loader|A picture made of letters that fills while you wait.|Motion
toast-stack|Toast Stack|Short messages that pile up and leave by themselves.|Motion
person-card|Person Card|A portrait that sharpens as you hover, with a follow button.|Cards
funnel-chart|Funnel Chart|Each step narrows into the next, with what was lost between.|Charts
dialog-box|Dialog|A centered window that traps focus and closes with Escape.|Forms
side-drawer|Side Drawer|A panel that slides in from the edge with filters or details.|Forms
timeline-story|Timeline Story|A company story by year. The year in view grows.|Blocks
contact-form|Contact form|A finished page made of 4 blocks.|Pages
one-price|One Price|A single offer beside what is inside, on a split card.|Sections
review-wall|Review Wall|Columns of quotes that drift past each other. Point to stop one.|Sections
reorder-list|Reorder List|A list you sort by dragging.|Motion
month-picker|Month Picker|A calendar for one day or a first and last day.|Motion
contact-card|Contact Card|Name and details that copy with one tap.|Cards
radar-chart|Radar Chart|Two shapes on one web, to see where they differ.|Charts
confirm-dialog|Confirm Dialog|Asks people to type a word before something final.|Forms
hover-card|Hover Card|A name in a sentence that opens a small profile.|Forms
event-schedule|Event Schedule|Talks by hour on two stages. Star the ones you want to see.|Blocks
contact-help|Help and contact|A finished page made of 5 blocks.|Pages
big-quote|Big Quote|One large quote at a time. Choose a face to hear from someone else.|Sections
review-flow|Review Flow|Two rows of short quotes running in opposite directions.|Sections
code-input|Code Input|A field for the code from a text message.|Motion
file-tree|File Tree|Folders and files that open and close.|Motion
flip-card|Flip Card|Turns over to show the story behind the face.|Cards
bubble-chart|Bubble Chart|Three facts in one square: across, up and size.|Charts
tooltip-row|Tooltip|A tip that follows along between neighbors instead of blinking.|Forms
drop-menu|Drop Menu|A menu with shortcuts, a divider and a highlight that glides.|Forms
login|Log in|A finished page in one block.|Pages
logo-flow|Logo Flow|One slow line of names that stops when you point at it.|Sections
logo-grid|Logo Grid|A grid where one name at a time turns over to a new one.|Sections
model-viewer|Model Viewer|Shows your own 3D file in a small studio.|Motion
spline-scene|Spline Scene|Shows your own Spline scene, only when asked.|Motion
feature-card|Feature Card|An icon that redraws itself and a border that lights up.|Cards
flow-chart|Flow Chart|Bands that split from one side to the other. Follow one.|Charts
line-tabs|Line Tabs|Tabs with a line that stretches across to the next one.|Forms
accordion|Accordion|Rows that open one at a time with a plus that turns into a minus.|Forms
signup|Sign up|A finished page in one block.|Pages
faq-split|FAQ Split|A big heading on the left that stays while the answers open.|Sections
faq-search|FAQ Search|Type a word and the questions sort themselves out.|Sections
rive-player|Rive Player|Plays your own Rive file.|Motion
lottie-player|Lottie Player|Plays a Lottie file on hover, on scroll or always.|Motion
tilt-card|Tilt Card|Leans toward the pointer, with layers that move at different depths.|Cards
candle-chart|Candle Chart|Open, high, low and close, with a line that reads each day.|Charts
step-bar|Step Bar|Steps joined by a line that fills as you go on.|Forms
breadcrumbs|Breadcrumbs|A path that folds its middle and opens when you ask.|Forms
login-code|Log in with a code|A finished page made of 4 blocks.|Pages
yellow-call|Yellow Call|A solid yellow block with one line and one button.|Sections
scene-call|Scene Call|A last word over a wide moving landscape.|Sections
sound-switch|Sound Switch|Turns on clicks, ticks and small buzzes.|Motion
smooth-scroll|Smooth Scroll|Makes the whole page glide.|Motion
code-card|Code Card|A short snippet that types itself, with a copy button.|Cards
pagination|Pagination|Page numbers with a marker that slides between them.|Forms
alert-stack|Alert Stack|Four tones of message. Close one and the rest move up.|Forms
shop-catalog|Shop catalog|A finished page made of 4 blocks.|Pages
running-call|Running Call|Huge text runs across the page and turns yellow on hover.|Sections
letter-call|Letter Call|A short sign-up for a newsletter with a peek at the last one.|Sections
review-card|Review Card|A quote with stars that fill from left to right.|Cards
banner-bar|Banner Bar|A slim line for the top of a site that swaps between messages.|Forms
undo-bar|Undo Bar|Something was removed. A line runs out while you can still take it back.|Forms
shop-cart|Shop cart|A finished page made of 4 blocks.|Pages
stat-row|Stat Row|Four numbers that count up over lines that draw.|Sections
stat-story|Stat Story|One very large number built from dots, with the story beside it.|Sections
rating-card|Rating Card|The average and how the scores spread. Tap a row to filter.|Cards
inbox-menu|Inbox Menu|A bell with a count. Open it to read, or mark everything as read.|Forms
login-card|Login Card|Email, password and one other way in, on a quiet card.|Forms
shop-checkout|Shop checkout|A finished page made of 3 blocks.|Pages
team-grid|Team Grid|Portraits drawn in dots. Names slide in when you point at one.|Sections
team-list|Team List|A plain list of names with a portrait that floats to the pointer.|Sections
event-card|Event Card|A date block, a place and a seat count. Joining stamps the card.|Cards
split-login|Split Login|A sign-up form beside a living night scene.|Forms
code-login|Code Login|Ask for an email, then a six-digit code, in one card that turns over.|Forms
docs|Docs|A finished page made of 5 blocks.|Pages
lead-story|Lead Story|One large story with three smaller ones beside it.|Sections
filter-blog|Filter Blog|Posts by topic. Choose one and the grid closes up around it.|Sections
track-card|Track Card|A small player with bars that dance and a line you can scrub.|Cards
empty-state|Empty State|A small scene and one clear next step for a blank page.|Forms
loading-card|Loading Card|Gray shapes that wipe into the real thing.|Forms
changelog|Changelog|A finished page made of 4 blocks.|Pages
contact-split|Contact Split|Ways to reach you beside a short form that thanks people.|Sections
office-cards|Office Cards|Cities with their local time and light that match the hour.|Sections
job-card|Job Card|Role, place and pay, with a save flag.|Cards
error-state|Error State|Says what broke, what is safe, and offers another try.|Forms
avatar-stack|Avatar Stack|Faces that fan out on hover, with a count for the rest.|Forms
careers|Careers|A finished page made of 6 blocks.|Pages
drawn-steps|Drawn Steps|A line draws itself through the steps as you scroll.|Sections
step-cards|Step Cards|Three cards joined by arrows, each with a tiny live demo.|Sections
badge-set|Badge Set|Status labels with a live dot, a trend and a plain count.|Forms
not-found|404 page|A finished page made of 3 blocks.|Pages
coming-soon|Coming soon|A finished page in one block.|Pages`
    .split("\n")
    .map((r) => { const [slug, name, line, group] = r.split("|"); return { slug, name, line, group } })
const FREE = new Set("project-dashboard coming-soon not-found eclipse-hero simple-navbar slim-footer countdown lost-page float-field product-card bar-chart target-bars radar-chart".split(" "))
const LIVE: Record<string, string> = { "project-dashboard": "/live/project-dashboard", "coming-soon": "/live/coming-soon", "not-found": "/live/404" }
const LOCKED = ROWS.filter((r) => !FREE.has(r.slug))
const SCOPES: Record<string, (r: Row) => boolean> = { Everything: () => true, Pages: (r) => r.group === "Pages" || r.group === "Dashboards", Parts: (r) => !/^(Pages|Dashboards|Motion)$/.test(r.group) }
const GROUPS: [string, string][] = [["", "All"], ["Pages", "Pages"], ["Dashboards", "Dashboards"], ["Sections", "Sections"], ["Blocks", "Page blocks"], ["Cards", "Cards"], ["Forms", "Forms and basics"], ["Tables", "Tables"], ["Charts", "Charts"], ["Layouts", "Layouts"], ["Motion", "Motion, 3D and AI"]]
type Row = (typeof ROWS)[number]
const MONO = '"JetBrains Mono", ui-monospace, monospace', SANS = '"Inter Display", "Inter", sans-serif'
const text = "var(--token-G8nDZuBz7, #F5F3EE)", soft = "var(--token-gLm_ko8kU, #C4C0B6)", dim = "var(--token-h9L8YjGoJ, #A19C90)", line = "var(--token-LLjI4iQF1, #2C2A25)", strong = "var(--token-cjVv6gJXV, #736D61)", arc = "var(--token-iX7vfXGBH, #FFD400)", wash = "var(--token-oVB9ZLDQF, #3A3107)", page = "var(--token-iHlTtHELG, #141412)", surface = "var(--token-oGuXYdZkU, #1C1B19)"
const CSS = `.pg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:28px 16px;align-items:start}
.pg-card{appearance:none;display:block;width:100%;min-width:0;padding:0;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer;text-decoration:none}
.pg-pic{position:relative;aspect-ratio:16/10;overflow:hidden;background:${page};border:1px solid ${line};transition:border-color .25s}
.pg-pic img,.pg-pic video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0}
.pg-clip{background:${surface}}
.pg-clip img,.pg-clip video{object-fit:contain;object-position:50% 50%}
.pg-tall img{transition:object-position 1.2s cubic-bezier(.3,0,.2,1)}
.pg-veil{position:absolute;inset:0;display:grid;place-items:center;background:repeating-linear-gradient(135deg,rgba(20,20,18,.14) 0 8px,rgba(20,20,18,.32) 8px 16px);transition:opacity .3s}
.pg-key{width:44px;height:44px;display:grid;place-items:center;background:rgba(20,20,18,.86);border:1px solid ${arc};color:${arc};transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.pg-link{color:${text};text-decoration:none;border-bottom:1px solid ${strong};font-family:${MONO};font-size:12px;letter-spacing:.06em;text-transform:uppercase;padding:4px 0;transition:color .2s,border-color .2s}
.pg-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 18px;box-sizing:border-box;background:transparent;border:1px solid ${strong};color:${text};text-decoration:none;font-family:${MONO};font-size:12px;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:filter .2s,border-color .2s,transform .12s}
.pg-main{background:${arc};border-color:${arc};color:#141412}
.pg-btn:active{transform:scale(.97)}
.pg-chip{appearance:none;height:32px;padding:0 12px;background:transparent;border:1px solid ${line};color:${dim};font-family:${MONO};font-size:12px;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;transition:color .2s,border-color .2s,background-color .2s}
.pg-chip[aria-pressed=true]{background:${wash};border-color:${arc};color:${arc}}
.pg input::placeholder{color:${dim}}.pg input::-webkit-search-cancel-button{display:none}
@media(hover:hover){.pg-card:hover .pg-pic{border-color:${strong}}.pg-card:hover .pg-veil{opacity:0}.pg-link:hover{color:${arc};border-color:${arc}}.pg-tall:hover img{object-position:50% 100%;transition:object-position 6s cubic-bezier(.4,0,.4,1)}.pg-btn:hover{border-color:${text}}.pg-main:hover{filter:brightness(1.1);border-color:${arc}}.pg-chip:hover{border-color:${strong};color:${text}}.pg-chip[aria-pressed=true]:hover{border-color:${arc};color:${arc}}}
.pg-link:focus-visible,.pg-card:focus-visible,.pg-btn:focus-visible,.pg-chip:focus-visible,.pg-x:focus-visible,.pg input:focus-visible,.pg-view:focus-visible{outline:2px solid ${arc};outline-offset:2px}
@keyframes pg-in{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}
@keyframes pg-fade{from{opacity:0}to{opacity:1}}
.pg-new{animation:pg-in .4s cubic-bezier(.2,.8,.2,1) both}
@media(prefers-reduced-motion:reduce){.pg-new,.pg-pop,.pg-bg{animation:none!important}.pg-tall img,.pg-veil{transition:none!important}}`
type Props = { mode: "Full" | "Strip"; scope: "Everything" | "Pages" | "Parts"; more: string; picks: string; start: number; base: string; clips: string; buyUrl: string; proUrl: string; price: string; style?: React.CSSProperties }
const tall = (r: Row) => r.group === "Pages" || r.group === "Dashboards"
const Lock = () => <svg aria-hidden width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="square"><rect x="5" y="11" width="14" height="9" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
const label = (g: string) => (GROUPS.find((x) => x[0] === g) || ["", ""])[1]

function Pic({ r, p, live }: { r: Row; p: Props; live: boolean }) {
    const [on, setOn] = React.useState(false), clip = r.group === "Motion", free = FREE.has(r.slug)
    return (
        <div className={"pg-pic" + (tall(r) ? " pg-tall" : clip ? " pg-clip" : "")} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(true)} onPointerLeave={() => setOn(false)}>
            <img src={clip ? p.clips + r.slug + ".jpg" : p.base + r.slug + ".webp"} alt="" loading="lazy" decoding="async" draggable={false} />
            {clip && live && on && <video src={p.clips + r.slug + ".mp4"} autoPlay muted loop playsInline aria-hidden />}
            {!free && <span className="pg-veil" aria-hidden><span className="pg-key"><Lock /></span></span>}
            <span style={{ position: "absolute", right: 8, bottom: 8, fontFamily: MONO, fontSize: 11, lineHeight: "16px", letterSpacing: ".06em", textTransform: "uppercase", color: free ? "#141412" : soft, background: free ? arc : page, border: "1px solid " + (free ? arc : line), padding: "1px 6px" }}>{free ? "Free" : "Pro"}</span>
        </div>
    )
}

function Viewer({ list, at, go, close, p }: { list: Row[]; at: number; go: (i: number) => void; close: () => void; p: Props }) {
    const box = React.useRef<HTMLDivElement>(null), view = React.useRef<HTMLDivElement>(null), r = list[at], clip = r.group === "Motion", still = useStill()
    const move = React.useRef(go), now = React.useRef(at)
    move.current = go
    now.current = at
    React.useEffect(() => { if (view.current) view.current.scrollTop = 0 }, [at])
    React.useEffect(() => {
        const prev = document.activeElement as HTMLElement | null, scroll = document.documentElement.style.overflow
        document.documentElement.style.overflow = "hidden"
        box.current?.focus()
        const key = (e: KeyboardEvent) => {
            if (e.key === "Escape") { e.preventDefault(); close(); return }
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); move.current(now.current + (e.key === "ArrowRight" ? 1 : -1)); return }
            if (e.key !== "Tab" || !box.current) return
            const f = [...box.current.querySelectorAll<HTMLElement>("a[href],button,[tabindex='0']")], first = f[0], last = f[f.length - 1]
            if (e.shiftKey && (document.activeElement === box.current || document.activeElement === first)) { e.preventDefault(); last?.focus() } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
        }
        document.addEventListener("keydown", key)
        return () => { document.removeEventListener("keydown", key); document.documentElement.style.overflow = scroll; prev?.focus?.() }
    }, [])
    const arrow = (d: number, name: string) => <button type="button" className="pg-btn" aria-label={name} onClick={() => go(at + d)} style={{ width: 44, padding: 0 }}><svg aria-hidden width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4}><path d={d > 0 ? "M3 8h10M9 4l4 4-4 4" : "M13 8H3M7 4L3 8l4 4"} /></svg></button>
    return createPortal(
        <div className="pg-bg pg" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }} style={{ position: "fixed", inset: 0, zIndex: 100000, background: "rgba(0,0,0,.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, animation: "pg-fade .18s ease both" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div ref={box} className="pg-pop" role="dialog" aria-modal="true" aria-labelledby="pg-title" tabIndex={-1} style={{ position: "relative", width: "min(100%, 920px)", maxHeight: "calc(100dvh - 32px)", display: "flex", flexDirection: "column", boxSizing: "border-box", background: surface, border: "1px solid " + strong, color: text, fontFamily: SANS, fontSize: 14, lineHeight: "21px", outline: "none", animation: "pg-in .24s cubic-bezier(.2,.8,.2,1) both" }}>
                <div ref={view} key={r.slug} className="pg-view" tabIndex={tall(r) ? 0 : undefined} role={tall(r) ? "group" : undefined} aria-label={tall(r) ? "Picture of " + r.name + ", scrolls" : undefined} style={{ flex: "1 1 auto", minHeight: 0, overflowY: tall(r) ? "auto" : "hidden", maxHeight: "min(64dvh, 575px)", background: page, borderBottom: "1px solid " + line, animation: "pg-fade .25s ease both" }}>
                    {clip && !still ? <video src={p.clips + r.slug + ".mp4"} poster={p.clips + r.slug + ".jpg"} autoPlay muted loop playsInline aria-label={"Clip of " + r.name} style={{ display: "block", width: "100%", aspectRatio: "16 / 10", maxHeight: "min(64dvh, 575px)", objectFit: "contain", background: surface }} /> : <img src={clip ? p.clips + r.slug + ".jpg" : p.base + r.slug + ".webp"} alt={r.name + ", " + label(r.group).toLowerCase()} style={{ display: "block", width: "100%", minHeight: 160, ...(tall(r) ? {} : { maxHeight: "min(64dvh, 575px)", objectFit: "contain" }) }} />}
                </div>
                <button type="button" className="pg-x" aria-label="Close" onClick={close} style={{ appearance: "none", position: "absolute", right: 8, top: 8, width: 40, height: 40, display: "grid", placeItems: "center", background: page, border: "1px solid " + line, color: text, cursor: "pointer" }}><svg aria-hidden width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4}><path d="M3 3l10 10M13 3L3 13" /></svg></button>
                <div style={{ flex: "0 0 auto", padding: "18px 20px 20px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 24px" }}>
                    <div style={{ flex: "1 1 260px", minWidth: 0 }}>
                        <h2 id="pg-title" style={{ margin: 0, fontWeight: 500, fontSize: 18, lineHeight: "24px", letterSpacing: "-0.02em", color: text }}>{r.name}</h2>
                        <p style={{ margin: "2px 0 0", color: soft }}>{r.line}</p>
                        <p style={{ margin: "8px 0 0", display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: dim }}><svg aria-hidden width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={arc} strokeWidth={2}><rect x="5" y="11" width="14" height="9" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>Locked. The code comes with Pro, in a private GitHub repo.</p>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                        {list.length > 1 && arrow(-1, "Previous piece")}
                        {list.length > 1 && arrow(1, "Next piece")}
                        <a className="pg-btn pg-main" href={p.buyUrl} target="_blank" rel="noopener noreferrer">Buy Pro for {p.price}</a>
                    </div>
                </div>
            </div>
        </div>,
        document.body,
    )
}

/**
 * Gallery of the Pro pieces, with filters, search and a large view.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1120
 */
export default function ProGallery(props: Props) {
    const { mode, scope, more, picks, start, proUrl, style } = props
    const isStatic = useIsStaticRenderer(), full = mode === "Full"
    const pool = React.useMemo(() => LOCKED.filter(SCOPES[scope] || SCOPES.Everything), [scope])
    const [g, setG] = React.useState(""), [q, setQ] = React.useState(""), [n, setN] = React.useState(start), [open, setOpen] = React.useState(-1), first = React.useRef(0)
    const list = React.useMemo(() => {
        if (!full) return picks.split(",").map((s) => ROWS.find((r) => r.slug === s.trim())).filter(Boolean) as Row[]
        const words = q.toLowerCase().split(/\s+/).filter(Boolean)
        return pool.filter((r) => (!g || r.group === g) && words.every((w) => (r.name + " " + r.line + " " + label(r.group)).toLowerCase().includes(w)))
    }, [full, picks, g, q, pool])
    // The big search field on the Components page also searches the locked parts here.
    React.useEffect(() => {
        if (!full || scope !== "Parts") return
        const hear = (e: Event) => { const v = String((e as CustomEvent).detail || ""); setQ(v); setG(""); setN(start); first.current = 0; const w = v.toLowerCase().split(/\s+/).filter(Boolean); window.dispatchEvent(new CustomEvent("kit-search-more", { detail: w.length ? pool.filter((r) => w.every((x) => (r.name + " " + r.line + " " + label(r.group)).toLowerCase().includes(x))).length : 0 })) }
        window.addEventListener("kit-search", hear)
        return () => window.removeEventListener("kit-search", hear)
    }, [full, scope, pool, start])
    // ?see=name opens one piece, so a single locked piece can be shared as a link.
    React.useEffect(() => { if (!full) return; const i = pool.findIndex((r) => r.slug === new URLSearchParams(window.location.search).get("see")); if (i >= 0) setOpen(i) }, [])
    const seen = open >= 0 ? list[open]?.slug : "", was = React.useRef(false)
    React.useEffect(() => { if (!full || (!seen && !was.current)) return; was.current = true; const u = new URL(window.location.href); seen ? u.searchParams.set("see", seen) : u.searchParams.delete("see"); window.history.replaceState(window.history.state, "", u) }, [seen, full])
    const shown = full ? list.slice(0, n) : list
    const pick = (k: string) => { setG(k); setN(start); first.current = 0 }
    const go = (i: number) => setOpen((i + list.length) % list.length)
    return (
        <div className="pg" style={{ ...style, width: "100%", color: text, fontFamily: SANS, fontSize: 14, lineHeight: "20px" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            {full && (
                <div role="search" style={{ marginBottom: 24 }}>
                    <div style={{ position: "relative" }}>
                        <svg aria-hidden width={16} height={16} viewBox="0 0 16 16" fill="none" stroke={dim} strokeWidth={1.4} style={{ position: "absolute", left: 14, top: 16 }}><path d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM11 11l3 3" /></svg>
                        <input type="search" aria-label="Search locked pieces" placeholder="Search locked pieces" value={q} maxLength={60} onChange={(e) => { setQ(e.target.value); setN(start); first.current = 0 }} onKeyDown={(e) => { if (e.key === "Escape") setQ("") }} style={{ appearance: "none", boxSizing: "border-box", width: "100%", height: 48, padding: "0 16px 0 42px", background: page, border: "1px solid " + strong, borderRadius: 0, color: text, font: "inherit", fontSize: 16 }} />
                    </div>
                    <div role="group" aria-label="Groups" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>{GROUPS.filter(([k]) => !k || pool.some((r) => r.group === k)).map(([k, name]) => <button key={k} type="button" className="pg-chip" aria-pressed={g === k} onClick={() => pick(k)}>{name} {k ? pool.filter((r) => r.group === k).length : pool.length}</button>)}</div>
                    <div role="status" style={{ marginTop: 12, color: dim }}>{list.length ? (list.length === 1 ? "1 locked piece" : list.length + " locked pieces") : <span style={{ color: text }}>Nothing matches. <button type="button" onClick={() => { setQ(""); pick("") }} style={{ appearance: "none", background: "transparent", border: 0, padding: 0, color: arc, font: "inherit", cursor: "pointer" }}>Show all</button></span>}</div>
                </div>
            )}
            <div className="pg-grid">
                {shown.map((r, i) => FREE.has(r.slug) ? (
                    <div key={r.slug}>
                        <a className="pg-card" href={LIVE[r.slug] || "/components/" + r.slug} aria-label={r.name + (LIVE[r.slug] ? ", free. Opens it live." : ", free. Opens its details.")}><Pic r={r} p={props} live={!isStatic} /></a>
                        <span style={{ display: "block", marginTop: 10, color: text }}>{r.name}</span>
                        <span style={{ display: "block", color: dim, fontSize: 13 }}>{r.line}</span>
                        <span style={{ display: "flex", gap: 18, marginTop: 8 }}>{LIVE[r.slug] && <a className="pg-link" href={LIVE[r.slug]}>Open live</a>}<a className="pg-link" href={"/components/" + r.slug}>Get the code</a></span>
                    </div>
                ) : (
                    <button key={r.slug} type="button" className={"pg-card" + (i >= first.current && first.current > 0 ? " pg-new" : "")} aria-haspopup="dialog" onClick={() => !isStatic && setOpen(i)} style={i >= first.current && first.current > 0 ? { animationDelay: Math.min(i - first.current, 12) * 35 + "ms" } : undefined}>
                        <Pic r={r} p={props} live={!isStatic} />
                        <span style={{ display: "block", marginTop: 10, color: text }}>{r.name}</span>
                        <span style={{ display: "block", color: dim, fontSize: 13 }}>{r.line}</span>
                    </button>
                ))}
            </div>
            {full && shown.length < list.length && <div style={{ marginTop: 32, display: "flex", justifyContent: "center" }}><button type="button" className="pg-btn" onClick={() => { first.current = shown.length; setN(n + 24) }}>Show {Math.min(24, list.length - shown.length)} more</button></div>}
            {!full && more && <div style={{ marginTop: 32 }}><a className="pg-btn" href={proUrl}>{more}</a></div>}
            {open >= 0 && list[open] && !isStatic && <Viewer list={full ? list : list.filter((r) => !FREE.has(r.slug))} at={full ? open : list.filter((r) => !FREE.has(r.slug)).indexOf(list[open])} go={full ? go : (i) => { const l = list.filter((r) => !FREE.has(r.slug)); setOpen(list.indexOf(l[(i + l.length) % l.length])) }} close={() => setOpen(-1)} p={props} />}
        </div>
    )
}
ProGallery.defaultProps = {"mode": "Full", "scope": "Everything", "more": "See everything in Pro", "picks": "landing-saas, finance-dashboard, shop-product, landing-event, analytics-dashboard, blog-magazine", "start": 12, "base": "https://cdn.jsdelivr.net/gh/justmehul88/3am-kit@66ce5296ce332e4742222f788aee70da0d295622/previews/", "clips": "https://cdn.jsdelivr.net/gh/justmehul88/3am-kit@66ce5296ce332e4742222f788aee70da0d295622/previews/", "buyUrl": "https://buy.polar.sh/polar_cl_A7qEnALMXEs9XH9p4RtTWUNmKooJLNPiLLrKj0glUZ0", "proUrl": "/pricing", "price": "$99"}
addPropertyControls(ProGallery, {
    mode: { type: "enum" as any, title: "Layout", options: ["Full", "Strip"], defaultValue: "Full", description: "Full has search, filters and every piece. Strip shows only your picks and a link." } as any,
    scope: { type: "enum" as any, title: "Show", options: ["Everything", "Pages", "Parts"], defaultValue: "Everything", hidden: (p: any) => p.mode !== "Full", description: "Which locked pieces to list. Pages also has the dashboards." } as any,
    more: { type: "string" as any, title: "Link text", defaultValue: "See everything in Pro", hidden: (p: any) => p.mode === "Full", description: "Leave empty to hide the link." } as any,
    picks: { type: "string" as any, title: "Picks", displayTextArea: true, defaultValue: "landing-saas, finance-dashboard, shop-product, landing-event, analytics-dashboard, blog-magazine", hidden: (p: any) => p.mode === "Full", description: "Names in the address, with commas between them." } as any,
    start: { type: "number" as any, title: "Show first", min: 3, max: 60, step: 3, defaultValue: 12, hidden: (p: any) => p.mode !== "Full" } as any,
    price: { type: "string" as any, title: "Price", defaultValue: "$99" } as any,
    buyUrl: { type: "string" as any, title: "Buy link", defaultValue: "https://buy.polar.sh/polar_cl_A7qEnALMXEs9XH9p4RtTWUNmKooJLNPiLLrKj0glUZ0" } as any,
    proUrl: { type: "string" as any, title: "Pro page", defaultValue: "/pricing" } as any,
    base: { type: "string" as any, title: "Picture folder", defaultValue: "https://cdn.jsdelivr.net/gh/justmehul88/3am-kit@66ce5296ce332e4742222f788aee70da0d295622/previews/" } as any,
    clips: { type: "string" as any, title: "Clip folder", defaultValue: "https://cdn.jsdelivr.net/gh/justmehul88/3am-kit@66ce5296ce332e4742222f788aee70da0d295622/previews/" } as any,
})
