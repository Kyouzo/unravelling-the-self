# Unravelling the Self — BSIT-1C Portfolio

A collaborative portfolio for the final output in **Understanding the Self** at **Eastern Visayas State University**, BSIT-1C. The question it answers: *what does it take to be an IT professional?* Seven chapters, one per dimension of the self plus a lesson on health, each with its own interactive piece.

**Live site:** https://kyouzo.github.io/unravelling-the-self/ · Vercel: https://unravelling-the-self.vercel.app

## What's inside

| Chapter | Page | Covers |
|---|---|---|
| Home | `index.html` | Premise, the seven chapters, the group |
| 01 · Physical Self | `physical.html` | Body as identity, then-and-now comparison |
| 02 · Sexual Self | `sexual-self.html` | Sex and gender, respect, consent |
| 03 · Material / Economic Self | `material-self.html` | Possessions, class, needs-vs-wants, sample budget |
| 04 · Spiritual Self | `spiritual-self.html` | Belief, values, doubt, values wall |
| 05 · Political Self | `political-self.html` | Citizenship, voice, power, sample poll |
| 06 · Digital Self | `digital-self.html` | Online identity, screen-time split |
| 07 · Taking Care of One's Health | `health.html` | Stress, appraisal, GAS, coping, self-care checklist |
| The team | `members.html` | Roles, workflow, privacy rules |
| Not found | `404.html` | Served on unknown URLs by Vercel and GitHub Pages |

Every dimension page answers at least three course indicators and pairs the idea with something you can use: a toggle, a sorter, a flip card, a poll, a checklist.

## Stack

No framework, no build step, no package manager. The folder is the site.

- **HTML** — ten pages, markup only.
- **CSS** — `assets/css/site.css`, all styling and responsive rules.
- **JavaScript** — `assets/js/site.js`, all behaviour.
- **Motion** — GSAP + ScrollTrigger and Lenis, vendored locally under `assets/vendor/` so the site works without a CDN.
- **Type** — Fraunces, Inter, IBM Plex Mono via Google Fonts (the only runtime external request).

Layers stay apart: no `<style>` blocks, no inline scripts, and no `style="…"` attributes in the HTML.

## Run it locally

Double-clicking `index.html` mostly works, but a local server matches hosting behaviour:

```powershell
cd D:\Activities\UTS
python -m http.server 8000
```

Then open http://localhost:8000.

## Editing

Start with [`CONTENT-GUIDE.md`](CONTENT-GUIDE.md). It maps every section of every page to what you edit, lists which figures are sample data, and carries the pre-submission checklist.

Short version:

- Shared header, mobile menu, and footer repeat in every `.html` file — change one, change all ten.
- Sample figures live in data attributes: `data-base` on poll options, `data-w` on budget bars.
- Placeholder reflections end with **"Draft reflection · chapter lead · replace after the group discussion."**
- Keep class names and structure; change the words.

## Deploy

**GitHub Pages** — enabled on `main`, root folder. Pushing to `main` rebuilds the live site.

**Vercel** — the repo is connected; pushes deploy automatically. [`vercel.json`](vercel.json) sets clean URLs, no trailing slash, immutable caching for `assets/vendor/`, and `nosniff` / referrer headers. `404.html` handles unknown routes.

Any static host works: upload the folder contents, not the folder itself.

## Privacy

The site is public, and the course brief demands care:

- No addresses, contact numbers, student IDs, birth dates, passwords, or health records.
- No member is required to disclose anything private; reflections are general or composite where needed.
- Poll counts, budget shares, and screen-time figures are labelled sample data — never a real person's report.
- Peer evaluations stay with the instructor; members are not ranked against each other.

## Credits

- EVSU seal — Wikimedia Commons, variants generated locally.
- Fraunces, Inter, IBM Plex Mono — Google Fonts, SIL Open Font License.
- GSAP + ScrollTrigger — GSAP standard licence, local vendor copy.
- Lenis — MIT licence, local vendor copy.
- Member portraits — supplied by the six members themselves, resized and compressed locally.

Coursework content © the BSIT-1C members who wrote it. If you reuse a chapter, credit the section and the course.
