# BnS marketplace: UX plan

## What was wrong with the last version

- The landing page was a brochure. It explained BnS in paragraphs and asked people to read before they could do anything.
- Cards were pictures with labels. A buyer could not act on a card.
- Sign-up asked for everything at the start, so people left before they saw a product.
- The value proposition was spread across six sections. Nobody could say in one line why BnS beats calling a trader.
- Socials did not exist in the flow, and the marketplace had no link to people.

## Who uses BnS

| Person | What they want in the first minute | What stops them |
|---|---|---|
| Buyer: wholesaler, brand, factory purchase head | Find a maker for a product, see a price and a minimum order, ask for a quote | Forms before results, unclear prices, fear of traders posing as makers |
| Seller: food, packaging or machining maker | Get real orders without paying commission | Long listing forms, no proof that buyers are active |
| Member using Socials | Talk to other owners, see what the industry is doing, show their unit | A feed that looks like a catalogue |

Most users are 40 to 60 years old and on a phone between shop-floor rounds. Text is 15px or larger, tap targets are 44px or larger, and every screen has one obvious next step.

## The value proposition, in one line

**Buy direct from checked Indian factories. No traders, no commission.**

Three facts back it up, and the home screen shows each one as something you can see, not a paragraph:

1. Every seller's GST or Udyam number is checked. Shown as a "GST checked" badge on every card.
2. You talk to the factory, not a middleman. Shown as the owner's face and name on the card and in the thread.
3. BnS takes 0% commission. Shown once, in the hero.

## Information architecture

Socials is one tab inside the same app. It shares the shell, the type and the colour. It gets its own rhythm: faces, big photos, stories and reactions.

```
BnS
├── Market (home)          search, categories, products, makers
│   ├── Search results     filters, sort, grid
│   ├── Product            photos, price, minimum order, enquiry card
│   ├── Storefront         products, about, posts, reviews
│   └── Saved
├── Requirements           what buyers need now
│   ├── Requirement        spec sheet, send a quote
│   └── Post a requirement
├── Sell                   dashboard, list a product
├── Socials                feed, communities, people
└── Messages               enquiry threads, quotes, meetings
```

### Navigation

- **Laptop:** top bar with the wordmark, a search capsule and the account menu. Under it, tabs for Market, Requirements and Socials, with a sliding underline. Sell and Messages sit on the right.
- **Phone:** bottom bar with five tabs: Market, Requirements, Sell (a raised + button), Socials, Messages. Search sits at the top of Market.

## Key flows

### 1. Buyer: from landing to enquiry in under a minute

Home → search or tap a category → results → tap "Get quote" on a card or open the product → the enquiry sheet asks only for quantity and a note → send.

If the buyer is signed out, sending opens sign-up on top of the page. After sign-up the enquiry is sent and the thread opens. The buyer never loses what they typed.

### 2. Sign-up: email, code, GST

One sheet with three short steps and a progress bar:

1. Email.
2. 6-digit code, with auto-advance between boxes and paste support.
3. GST or Udyam number. BnS looks it up and shows the company name, city and status as a card. The user confirms it with one tap.

Then a short success screen and the user returns to what they were doing. No company profile, logo or sector forms at sign-up. Those come later, in Sell.

### 3. Seller: list a product in three steps

Sell → "List a product" → photos → name, category and price, with a live preview of the card → publish. A success screen shows the card as buyers see it, with a link to share it to Socials.

### 4. Requirements

- **Buyer:** "Post a requirement": what, how many, where, by when. A live preview shows the card as makers will see it.
- **Seller:** board → requirement → "Send quote": price per unit, lead time and a note. Quoting needs BnS membership, so a non-member sees the two plans with real prices, then a preview of the quote going out.

### 5. Messages

Each enquiry is a thread. The thread pins the product at the top. The seller can send a quote card (price, quantity, total, lead time) that the buyer can accept or ask to revise. Either side can propose a meeting with time slots.

### 6. Socials

- Stories row: short updates from companies you follow, like a new machine or a shipment out.
- Composer: post text and photos, or share a product or requirement.
- Posts: text, photos, polls, and shared products and requirements with a button that goes straight to the market page.
- Communities: Food makers, Packaging, CNC and machining, Wholesalers.
- People to follow, with their company and a Follow button.

Socials feeds the market: a shared product in a post has a "Get quote" button, and every person links to their storefront.

## Card anatomy, every card has an action

| Card | Content | Actions |
|---|---|---|
| Product | Photo, "GST checked" badge, heart, name, maker and city, price and minimum order, lead time | "Get quote" button, heart |
| Maker | Cover photo, logo, name, sector and city, response time, product count | Follow, Visit store |
| Requirement | Sector, title, quantity, deliver to, days left, buyer type, number of quotes | Send quote, save |
| Post | Face, name, company, time, text, photos or poll | Like, comment, share, plus Get quote on product shares |

## Visual system

From the Airbnb reference, changed for BnS:

- White surfaces, #f7f7f7 bands, #222222 text, #6a6a6a secondary text.
- Coral #ff385c for primary actions and active hearts only.
- DM Sans for all text, the BnS serif wordmark kept.
- 12px card corners, pill buttons and chips, no card borders or shadows. Shadows only on floating things: the search capsule, sheets and menus.
- Sector dots: yellow for food, green for packaging, orange for machining. These are the only other colours, and they are small.
- Photos carry the colour.

What keeps it from being an Airbnb copy: the BnS wordmark, sector colours, B2B facts on every card (minimum order, lead time, GST checked), an action button on every card, and the Socials tab.

## Motion plan (Emil Kowalski's rules)

| Moment | Motion | Why |
|---|---|---|
| Any button press | Scale to 0.97 in 160ms | Shows the press registered |
| Heart | Spring scale with a ring of small dots bursting out | Rare, rewarding action |
| Get quote sent | Button turns into a tick, then a small photo flies to the Messages tab and its badge bumps | Shows where the enquiry went |
| Tabs and segmented controls | Shared underline or pill slides between tabs | Spatial consistency |
| Sheets on phone | Slide up with the drawer curve, drag down to close, flick to close fast | Native feel |
| Dialogs on laptop | Scale from 0.96 and fade, centred | Modals stay centred |
| Sign-up steps | Slide sideways between steps, progress bar fills | Shows progress |
| Code boxes | Each box pops as a digit lands; a wrong code shakes | Clear feedback |
| GST lookup | Skeleton, then the company card reveals | Makes the check visible |
| Publish | A tick draws itself, a few sector-coloured dots fall | Celebrates a rare event |
| Post like | Double-tap a photo for a big heart; the count rolls to the new number | Social energy |
| Poll vote | Bars grow to their percentages | Shows the result |
| Page change | 200ms fade and 8px rise | Avoids a hard cut |

All motion uses transform and opacity. Hover effects only run with a mouse. Reduced motion keeps fades and drops movement.

## Copy rules (unslop)

- Short sentences. One idea each.
- No em dashes, no "seamless", "elevate", "empower" or "unlock".
- Numbers over adjectives: "Replies in 2 hours", not "Fast replies".
- Buttons say what happens: "Get quote", "Send quote", "Post requirement", "Follow".
- Sentence case for headings.

## Photos and media

The build reuses only the photos from the first version, in the same frames: square product images with 20px corners, 16:10 store covers with an overlapping initial, 4:5 sector photos that wipe in, round category images, the three-photo mosaic and the full-bleed closing photo. People are shown as initials on a sector tint, not portraits.

## Out of scope for this build

No backend. State lives in the browser (localStorage), so flows work end to end in one session. Payments, real GST lookup and real messaging are previews.
