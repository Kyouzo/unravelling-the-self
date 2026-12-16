# Content Guide — Unravelling the Self

A static portfolio site for the BSIT final collaborative output in **Understanding the Self** at Eastern Visayas State University. Seven chapters, a members page, no build step, no framework, no database. Open `index.html` and it runs.

This guide is for the group. It explains where each piece of content lives, which numbers are placeholders, and what to check before submitting.

---

## 1. Quick start

Double-click `index.html`, or serve the folder locally:

```powershell
cd D:\Activities\UTS
python -m http.server 8000
```

Then open `http://localhost:8000`. A local server is recommended because it matches how the site behaves when hosted and avoids file:// quirks with some browsers.

There is nothing to install, compile, or bundle.

---

## 2. File map

```text
D:\Activities\UTS\
├─ index.html              Home page
├─ physical.html           Chapter 01 · Physical Self
├─ sexual-self.html        Chapter 02 · Sexual Self
├─ material-self.html      Chapter 03 · Material / Economic Self
├─ spiritual-self.html     Chapter 04 · Spiritual Self
├─ political-self.html     Chapter 05 · Political Self
├─ digital-self.html       Chapter 06 · Digital Self
├─ health.html             Chapter 07 · Taking Care of One's Health
├─ members.html            Members, roles, workflow, privacy
├─ 404.html                Not-found page (served by Vercel / GitHub Pages on bad URLs)
├─ vercel.json             Vercel config: clean URLs, cache + security headers
├─ .vercelignore           Files kept out of a Vercel upload
├─ .nojekyll               Tells GitHub Pages to serve files as-is
├─ assets\
│  ├─ css\site.css         All styling
│  ├─ js\site.js           All behaviour (GSAP, Lenis, widgets)
│  ├─ img\                 EVSU seal and favicons, member portraits (pesca.jpg, djullian.jpg, elhex.jpg, jaymatthew.jpg, johnlouie.jpg, lym.jpg)
│  └─ vendor\              GSAP, ScrollTrigger, Lenis (local copies)
└─ CONTENT-GUIDE.md        This file
```

Keep the folder structure. Every page references `assets/…` with relative paths, so the whole folder can be uploaded to any static host.

Layers are kept apart: `.html` files hold markup only, all styling lives in `assets/css/site.css`, and all behaviour lives in `assets/js/site.js`. There are no `<style>` blocks, no inline `<script>`, and no `style="…"` attributes in the HTML; pages only link the stylesheet and load the scripts at the bottom.

---

## 3. Shared page anatomy

All pages repeat the same header and footer. If you add a chapter or change a nav label, update **every** `.html` file.

- **Header** — brand (`Eastern Visayas State University · BSIT-1C` under the site name; it breaks to two lines at 520px and below via `.brand__uni` / `.brand__sec`), primary nav, chapter dropdown, CTA, mobile menu button, scroll progress bar.
- **Mobile menu** — the `div.menu` block after the header.
- **Footer** — seal, chapter links, site links, credits.

Chapter pages follow this order:

1. `.phero` — chapter number, kicker, title, standfirst, three meta items.
2. `.sec` × n — the idea, one or more interactive modules, takeaways.
3. `.band` — the reflection quote.
4. `.next` — link to the next chapter.
5. Footer.

The page visually reads as finished. The parts meant to be replaced are marked in the copy itself:

- Reflections end with **“Draft reflection · chapter lead · replace after the group discussion.”**
- Sample charts and polls say **“Sample”** or **“Illustrative only.”**
- Member roles on `members.html` are the final division of work: Christopher Luke B. Pesca is credited as main developer (built the whole website); the other five members are credited for chapter content.

Search for those phrases before submission.

---

## 4. Page-by-page edit map

### index.html — Home

| Section | What to edit |
|---|---|
| Hero | Course, program, group size, chapter count |
| Premise | The three paragraphs explaining why the group built one site |
| Chapter index | Chapter titles and one-line descriptions |
| Band | The three principles and the pull quote |
| People | Six names, roles, chapter assignments |
| Closer | Link to chapter 01 |

The hero title is split into masked lines for the entrance animation. Keep the structure:

```html
<span class="line"><span>Unravelling</span></span>
<span class="line"><span>the <em>Self</em></span></span>
```

If a line needs to break differently on mobile, edit the text, not the nesting.

### Dimension chapters (01–06)

Each page answers its course indicators in the `.note` aside. If the group adds a new indicator, add a matching paragraph to the `.prose` block — do not leave the indicator list and the prose mismatched.

| Page | Indicators currently answered | Interactive piece |
|---|---|---|
| `physical.html` | Body image, others' views, body as identity, beauty standards, change over time | Then / now toggle |
| `sexual-self.html` | Sexuality and gender as identity, development and expression, respect and consent, norms and stigma | Flip cards + expectations pillars |
| `material-self.html` | Possessions and identity, consumerism, social class, family economic background, cost of having | Needs / wants sorter + sample budget |
| `spiritual-self.html` | Beliefs, faith and values, purpose, religion and culture, doubt and respect | Values wall + purpose stages |
| `political-self.html` | Citizenship, voice and participation, power, social issues, Filipino identity | Non-partisan sample poll + participation pillars |
| `digital-self.html` | Online persona, social media and identity, digital footprint, privacy, validation and comparison | Profile / offline toggle + footprint + sample screen time |

### health.html — Chapter 07

| Section | Current content |
|---|---|
| 07.1 The idea | Stress and stressors, primary/secondary appraisal, eustress/distress, acute/episodic/chronic, GAS, coping, self-care, self-compassion |
| 07.2 The curve | SVG GAS chart with three stages: alarm, resistance, exhaustion |
| 07.3 Coping | Eight-item healthy/unhealthy sorter |
| 07.4 Self-care | Eight-item checklist saved in `localStorage` |
| 07.5 Takeaways | Three closing points |

The GAS model is attributed to Hans Selye in the module footnote. The chart is a teaching model, not a medical tool.

### members.html

- Six `.member` cards: name, role, content focus, review assignment; all six members have self-supplied portraits (`.member__photo`), each with an `object-position` modifier class.
- Christopher Luke B. Pesca is the main developer and built the entire site; the other members gathered chapter content. The same credit appears in the footer of every page and in the home people list.
- `.workflow`: plan, build, review.
- Privacy section: the public-site rules and the group's checklist.

The brand subtitle carries **Eastern Visayas State University · BSIT-1C**, and **BSIT-1C** also appears in the mobile menu footer, page footers, chapter hero kickers, and members meta. The home hero has no kicker — the subtitle lives in the header instead; the course name sits in the hero meta ("Understanding the Self"). Change names, roles, or portraits here **and** in `index.html`, and update the chapter leads in each `.phero__meta`.

---

## 5. Replacing sample data

All sample data is labelled. Replace it with real, anonymous group data only.

### Poll — political-self.html

Each option carries a base count:

```html
<button class="poll__opt" type="button" data-vote="welfare" data-base="41">
```

1. Replace the four `data-base` numbers with your anonymous counts.
2. Update the total fallback text (`<span data-total>120</span>`) to the sum.
3. Keep the wording “not a scientific survey” unless the group actually ran one.
4. Never publish names or individual answers.

The percentages are calculated by `site.js` when a visitor votes.

### Budget — material-self.html

Bar widths live in data attributes, not inline style:

```html
<i class="budget__fill" data-w="34"></i>
```

1. Replace each `data-w` number with the new percentage.
2. Update the visible `.budget__pct` text to match.
3. Make the shares add up to 100%.
4. Report ranges or averages only — never a classmate's actual allowance.

`site.js` turns each `data-w` into the `--w` custom property when the page loads; the bar animates when the block scrolls into view.

### Screen time — digital-self.html

Same pattern as the budget bars. Use anonymised averages, not a screenshot or one person's phone report.

### Chapter reflections

Replace the placeholder line:

```html
<p class="reflect__by">Draft reflection · chapter lead · replace after the group discussion</p>
```

with a real attribution, for example:

```html
<p class="reflect__by">Reflection · Christopher Luke Pesca · Chapter 01</p>
```

The quote itself can be rewritten. Keep it to one or two sentences; the band is sized for a short statement.

---

## 6. Editing without breaking the interactions

The widgets depend on `data-*` attributes. Copy an existing block, then change only the text or value.

| Widget | Attribute contract |
|---|---|
| Toggle panels | `[data-toggle]` root; buttons `[data-state="key"]`; panels `[data-panel="key"]` |
| Flip cards | `[data-flip]` on the button; `.flip.is-flipped` is toggled by JS |
| Sorter | `[data-sorter]` root; `[data-item]` rows; `[data-pick="value"]` buttons; `[data-count="value"]` or `[data-count="left"]` |
| Values wall | `[data-values]` with `data-max`; chips `[data-value]`; output `[data-wall]`; counter `[data-values-note]` |
| Poll | `[data-poll]`; `[data-vote]` with `data-base`; `[data-results]`; rows `[data-row]`; bars `[data-bar]`; labels `[data-pct]`; `[data-total]`; `[data-reset]` |
| GAS | `[data-gas]`; tabs `[data-stage]`; panels `[data-panel]`; dots `[data-dot]` |
| Checklist | `[data-checklist]` with `data-key`; inputs `[data-check]`; bar `[data-check-bar]`; label `[data-check-text]` |

Rules of thumb:

- Do not rename a `data-*` value unless you also rename its pair (button and panel, vote and row).
- Keep `aria-pressed`, `aria-selected`, `hidden`, and `role` attributes intact.
- If you add a sorter item, increase the “Left” fallback number in the summary (`8` → new total). JS recalculates it on first load anyway.
- If you add a checklist item, update the fallback text `0 of 8 done`; JS recalculates on load.
- If you add a chapter, copy a dimension page, update the title, phero, meta, nav (all pages), footer (all pages), and the home chapter index.

### Optional motion

- Add `data-enter` to a hero-like section and `data-enter-fade` to fade-in children. Masked title lines must use `.line > span`.
- Add `data-reveal` to a block to fade it in on scroll.
- Reduced-motion users get the static version automatically.

---

## 7. Privacy rules

The site is public. The course brief is explicit, and the site is built around it:

- No home addresses, contact numbers, student IDs, birth dates, or passwords.
- No health information, diagnoses, or medication details.
- No one is required to reveal sexuality, family income, or political choice.
- Stress and self-care examples are general or composite.
- Poll, budget, and screen-time figures are labelled sample data.
- Peer evaluation ratings go to the instructor, not the website.
- Ask before posting a photo of another person.
- Cite every borrowed image, code snippet, and template.

Before publishing, search the HTML for phone-number patterns, `@` handles, and any real student number. When in doubt, use a hypothetical.

---

## 8. Credits and assets

| Asset | Source / licence note |
|---|---|
| EVSU seal | Wikimedia Commons; variants generated locally for header, hero, footer, favicon |
| Fraunces, Inter, IBM Plex Mono | Google Fonts (SIL Open Font License) |
| GSAP + ScrollTrigger | Local vendor copy, GSAP standard licence |
| Lenis | Local vendor copy, MIT licence |
| Member portraits (`assets/img/pesca.jpg`, `djullian.jpg`, `elhex.jpg`, `jaymatthew.jpg`, `johnlouie.jpg`, `lym.jpg`) | Photos supplied by the six members themselves; resized to 800px wide and compressed locally |
| Website build | Christopher Luke B. Pesca (main developer) |

The footer carries a short credit line. If you add a photo, icon set, or code snippet, add its credit there or in the section where it appears.

Do not replace the seal with a modified or unofficial version.

---

## 9. Pre-submission checklist

### Content (30)

- [ ] All six dimensions and Lesson 3 have a page.
- [ ] Each dimension answers at least three indicators; the `.note` list matches the prose.
- [ ] Lesson 3 covers stress, appraisal, eustress/distress, stress duration, GAS, coping, self-care, self-compassion.
- [ ] Examples are Philippine or student-life specific, not generic.
- [ ] Every “Draft reflection …” line has been replaced.

### Functionality and code (20)

- [ ] Every nav link, footer link, and “next chapter” link works.
- [ ] Mobile menu opens, closes, and locks scroll.
- [ ] Dropdown works with mouse and keyboard.
- [ ] Every interactive piece works at phone and laptop widths.
- [ ] No console errors.
- [ ] Every member can explain the page they own.

### Design and UX (15)

- [ ] Consistent colours, type, and spacing across all pages.
- [ ] Text is readable at 390 px wide.
- [ ] Images have `alt` text (decorative seal in the header uses `alt=""`).
- [ ] Focus states are visible; the skip link works.

### Creativity (15)

- [ ] The interactive pieces have a purpose tied to the chapter idea.
- [ ] The site does not look like an unchanged template.
- [ ] Copy is the group's own.

### Teamwork (10)

- [ ] Roles on `members.html` match what actually happened.
- [ ] Each member reviewed at least two other pages.
- [ ] Peer evaluation forms submitted privately to the instructor.

### Compliance (10)

- [ ] Submitted on time with a working link.
- [ ] Theme and privacy guidelines followed.
- [ ] Borrowed assets credited.
- [ ] Required AI use declaration handled through the course's own form/process. It is intentionally not published as a page on this site.

---

## 10. Publishing

Any static host works. The repo ships with config for both GitHub Pages and Vercel.

**Vercel (recommended for a clean URL)**

1. Sign in at `vercel.com` with GitHub.
2. **Add New → Project**, pick the `unravelling-the-self` repository, and leave every build setting at its default (Framework Preset: Other, no build command, output directory root).
3. Deploy. The site goes live on `unravelling-the-self.vercel.app`.

`vercel.json` already sets `cleanUrls` (so `/physical` and `/physical.html` both reach chapter 01; the `.html` links redirect to the clean form), `trailingSlash: false` (keeps `assets/` relative paths resolving from the root), long cache on the vendored libraries, and `nosniff` / referrer headers. `404.html` is picked up automatically for unknown URLs. Pushing to `main` redeploys automatically.

If you deploy with the CLI instead: `npx vercel --prod` from this folder, after `npx vercel login`. `.vercelignore` keeps `.opencode`, the source PDF, and this guide out of the upload.

**GitHub Pages**

1. Already enabled on `main` / root for `Kyouzo/unravelling-the-self`.
2. For a new repo: upload the contents of this folder (not the folder itself), then Settings → Pages → deploy from `main`, root folder.

**Netlify Drop**

1. Open `app.netlify.com/drop`.
2. Drag the contents of the `UTS` folder onto the page (not the folder itself).
3. Rename the site and copy the URL.

All of them keep the relative paths intact. The only external dependency at runtime is Google Fonts; the animation libraries are vendored locally.

---

## 11. If something breaks

- **Animations stopped** — check that `assets/vendor/gsap.min.js`, `ScrollTrigger.min.js`, and `lenis.min.js` exist and load before `site.js`.
- **Widget does nothing** — open the console; usually a missing `data-*` pair or a duplicated `id`.
- **Menu will not close** — confirm `data-menu-btn` and `data-menu` still exist once each per page.
- **Checklist resets** — expected in private browsing or after clearing site data; the checklist is stored per browser, per device.
- **Layout looks off after an edit** — compare the block against the same component on another page and keep the class names.

When in doubt, keep the structure and change only the words.
