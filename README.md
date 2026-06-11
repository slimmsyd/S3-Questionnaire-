# Handoff: StreetEconomics “The Questionnaire”

## Overview
A community intake questionnaire for **StreetEconomics**. Members answer ~13 questions across 5 sections (who they are, what they're building, AI tool usage, content creation, and a closing qualifier + email capture). The visual language is a Virgil Abloh–inspired minimal luxury treatment: all-caps Helvetica, “quoted” headings, hairline rules, industrial labels, a single blue on canvas white, and a full-bleed hero image of blue dice spelling CHA$E.

The form's strategic goal: surface each member's **bottleneck** (Q on what they'd hand off/automate) and qualify them as DIY-learner vs. done-for-you buyer, then capture email for a "solution webinar."

## About the Design Files
The files in this bundle are **design references created in HTML** — a working prototype showing intended look and behavior, not production code to copy directly. The task is to **recreate this design in your target stack** (Next.js/React, Vue, plain HTML+JS, etc.) using its established patterns — or, if no codebase exists yet, choose an appropriate framework (a simple Next.js or Astro site is plenty; this is one page).

`Questionnaire.dc.html` uses a proprietary streaming-component format; treat it as the source of truth for markup structure, inline styles, and logic (the `class Component` script near the bottom contains the full question data model and state machine).

## Fidelity
**High-fidelity.** Colors, typography, spacing, copy, and interactions are final. Recreate pixel-perfectly.

## Design Tokens
- **Blue (only accent, used for ALL type, borders, fills):** `#1C50DE`
- **Canvas (background):** `#F4F2EC`
- **Veil:** canvas-colored overlay at `opacity: 0.91` over the fixed background image during form/done phases; `0` on intro. 600ms ease transition.
- **Hover tint:** `rgba(28, 80, 222, 0.08)`
- **Placeholder text:** `rgba(28, 80, 222, 0.35)`
- **Selection:** background `#1C50DE`, text `#F4F2EC`
- **Font:** `'Helvetica Neue', Helvetica, Arial, sans-serif` — weight 700 for ALL caps-label text; answers typed by users render in the same stack.
- **Radius:** `0` everywhere. No rounded corners. No shadows.
- **Letter-spacing:** `0.18em` on 12px meta labels, `0.2em` on 10–11px micro labels, `0.14em` on option buttons, `-0.01em` on display headings.
- **Type scale:**
  - Display (intro/thank-you): `clamp(42px, 7.5vw, 94px)`, line-height 0.96
  - Question heading: `clamp(24px, 3.6vw, 42px)`, line-height 1.1
  - Text inputs: `clamp(18px, 2.2vw, 24px)`; extra/other inputs `clamp(16px, 1.8vw, 20px)`
  - Meta/labels: 10–12px caps
  - Option buttons: 13px caps

## Background
`assets/CHASEBG.webp` (1175×1338) is `position: fixed; inset: 0; object-fit: cover; object-position: center 42%; z-index: 0`. A full-viewport veil div sits above it (see tokens). All content is `z-index: 10+`.

## Screens / Views

### 1. Intro
- Fixed header (all screens): `STREETECONOMICS®` left, contextual label right (`“QUESTIONNAIRE” — c. 2026` here), 12px/700/0.18em, padding 22px 28px.
- Two `✕` marks at top corners (12px, below header).
- Content bottom-aligned: eyebrow `SECTION 00 — “INTRODUCTION”`, display heading `“THE QUESTIONNAIRE”`, meta line `APPROX. 13 QUESTIONS — 4 MIN — c. 2026`.
- **START →** button right-aligned: solid blue, canvas text, 1px blue border, padding 18px 34px, 14px/700/0.18em caps. Hover: inverts to transparent bg + blue text.
- Bottom hairline rule + micro labels: `FOR COMMUNITY PURPOSES ONLY™` / `N.Y.C. — EVERYWHERE`.
- Dice image fully visible (veil opacity 0).

### 2. Form
Content column max-width 940px, centered, padding `120px 28px 200px`.

**Section header** (per section): 1px blue top rule, then `SECTION 0N` left / `“TITLE”` right, 12px caps.

**Question block** (80px gap between questions, 110px between sections):
- Meta row: `Q.0N` + `✱ REQUIRED` when required (12px caps).
- Heading in typographic quotes: `“WHY DID YOU JOIN THIS COMMUNITY?”`
- Optional bracketed note: `[ THE BOTTLENECK ]` (11px, 60% opacity).
- **Long text:** 3-row textarea, transparent, 1px blue bottom border only, no resize. Focus: extra 1px via `box-shadow: 0 1px 0 #1C50DE` (avoids layout shift). Placeholder: `“TYPE YOUR ANSWER HERE.”`
- **Short text / email:** same treatment, single-line input. Email placeholder: `NAME@DOMAIN.COM`.
- **Single/multi choice:** vertical grid, 10px gap, max-width 680px. Each option = full-width 1px-blue-bordered button, padding 17px 20px, left: prefix + label, right: `✕` mark when selected.
  - Single-choice prefix: `( A )`, `( B )`, … Multi-choice prefix: `□` unselected / `■` selected.
  - Selected: solid blue bg, canvas text. Unselected hover: 8% blue tint. 120ms ease bg/color transition.
- **Extra "other" field:** some questions have a text input below the options — micro label in brackets (e.g. `[ NOT LISTED? — TYPE YOUR OWN ]`) + underline input.

**Paged footer** (focus & sections flows): fixed bottom bar, `rgba(244,242,236,0.94)` + 6px backdrop blur, 1px blue top border. Above the controls: 7px progress track (1px blue bottom border) filled with a **diagonal stripe pattern** — `repeating-linear-gradient(-45deg, #1C50DE 0 8px, transparent 8px 16px)`, width animates 300ms ease. Controls row: `← BACK` (ghost, bordered) / centered hint text / `NEXT →` or `SUBMIT →` (solid blue, inverts on hover).

**Hints** (11px caps, 75% opacity, centered): `ENTER ↵ TO CONTINUE` (text Qs), `SELECT ONE`, `TAP ALL THAT APPLY`, and on failed validation `✱ REQUIRED — ANSWER TO CONTINUE`.

### 3. Confirmation
- Header right: `“COMPLETE”`.
- Meta: `RESPONSE № NNNN — RECORDED` (or `— RESULTS TO EMAIL@X.COM` if email given).
- Display heading `“THANK YOU.”`, body copy (13px caps, 1.8 line-height): `YOUR ANSWERS WILL SHAPE WHAT GETS BUILT NEXT. SEAT DETAILS FOR THE SOLUTION WEBINAR TO FOLLOW.`
- Ghost button `SUBMIT ANOTHER →` resets all state.
- Bottom hairline + micro labels: `FOR COMMUNITY PURPOSES ONLY™` / `c. 2026`.

## Flow Modes
The prototype supports three flows via a `flow` prop — **ship `focus` as default** (the other two are explorations):
1. **`focus`** — one question per screen (Typeform-style). Counter: `04 / 13`.
2. **`sections`** — one section per screen. Counter: `SEC. 02 / 05`.
3. **`scroll`** — single page, all questions; inline SUBMIT block at the end. Counter: `13 QUESTIONS`.

## Question Data Model & Branching
Sections and questions (caps copy is exact):

**SECTION 01 — “YOU”**
1. `why` — textarea, **required** — WHY DID YOU JOIN THIS COMMUNITY?
2. `where` — radio — WHERE ARE YOU RIGHT NOW? — RUNNING A BUSINESS / BUILDING ONE RIGHT NOW / PLANNING TO START / HERE TO LEARN — plus extra text field `[ WHAT ARE YOU BUILDING RIGHT NOW? — OPTIONAL ]`

**SECTION 02 — “YOUR WORLD”**
3. `building` — textarea — WHAT ARE YOU BUILDING OR WORKING ON?
4. `industry` — radio — WHAT INDUSTRY OR SPACE? — E-COMMERCE / RETAIL, CONTENT / MEDIA, AGENCY / SERVICES, TECH / SOFTWARE, REAL ESTATE, FINANCE / TRADING, HEALTH / FITNESS, FOOD & BEVERAGE, OTHER — plus extra field `[ NOT LISTED? — TYPE YOUR OWN ]`
5. `time` — textarea — WHAT'S EATING MOST OF YOUR TIME RIGHT NOW?
6. `bottleneck` — textarea, **required**, note `[ THE BOTTLENECK ]` — WHAT'S THE ONE THING YOU WISH YOU COULD HAND OFF OR AUTOMATE?

**SECTION 03 — “TOOLS”**
7. `ai` — radio — DO YOU USE AI TODAY? — YES / NO
   - If **YES**: `ai_tools` multi (CHATGPT, CLAUDE, GEMINI, MIDJOURNEY, PERPLEXITY, COPILOT, OTHER) → `ai_use` textarea (WHAT DO YOU USE IT FOR?) → `ai_pay` radio (PAYING / FREE TIER)
   - If **NO**: `ai_stop` textarea (WHAT'S STOPPED YOU SO FAR?) → `ai_stance` radio (CURIOUS / SKEPTICAL) → `ai_wish` textarea (ONE THING YOU'D WANT IT TO DO FOR YOU?)

**SECTION 04 — “CONTENT”**
8. `content` — radio — DO YOU CREATE CONTENT? — YES / NO
   - If **YES**: `dist` multi (INSTAGRAM, TIKTOK, YOUTUBE, X / TWITTER, LINKEDIN, NEWSLETTER, PODCAST, OTHER) → `hardest` textarea (HARDEST PART OF IT?)
   - If **NO**: `start` radio (WANT TO START? — YES / MAYBE / NO)

**SECTION 05 — “BEFORE YOU GO”**
9. `tried` — textarea — WHAT HAVE YOU ALREADY TRIED THAT DIDN'T WORK?
10. `solve` — radio (the qualifier) — IF WE SOLVED ONE BOTTLENECK FOR YOU, WOULD YOU RATHER — LEARN TO DO IT MYSELF / HAVE SOMEONE BUILD IT FOR ME / NOT SURE YET
11. `email` — email input, optional, note `[ LEAVE YOUR EMAIL — OPTIONAL ]` — WANT THE RESULTS AND A SEAT AT THE SOLUTION WEBINAR?

Branch questions are **hidden until their parent is answered**; the flat question list, numbering (`Q.0N`), and progress bar recompute as branches appear. Extra "other" fields are stored under `<id>_extra`.

## Interactions & Behavior
- **Radio auto-advance** (focus flow only): selecting an option advances after ~320ms — EXCEPT on questions with an extra text field (`where`, `industry`), which wait for NEXT.
- **Enter ↵** advances in focus flow (Shift+Enter = newline in textareas).
- **Validation:** only `why` and `bottleneck` are required. Blocking happens at NEXT/SUBMIT; show the `✱ REQUIRED` hint, don't disable the button. Email is optional and unvalidated (add light validation in production).
- **BACK** from the first question returns to intro. State is preserved going back/forward.
- Scroll to top on every step change.
- All transitions: background/color 120ms ease; veil 600ms; progress width 300ms.

## State Management
- `phase`: `intro | form | done`
- `step`: index into the flat visible-question list (focus) or section list (sections)
- `answers`: flat map of question id → string or string[] (multi); `<id>_extra` for other-fields
- `attempted`: validation-failure flag, reset on any input
- Response № is generated client-side at submit (4 digits) in the prototype — replace with a server-issued id.

## Production: Submitting & Keeping It Up
The prototype has **no backend**. To run this for real:
1. **Endpoint:** POST the `answers` map on submit. Easiest: a serverless function writing to a database/Sheet, or a form backend (Formspree, Basin) / Airtable / Supabase table. Schema: one row per response — timestamp, all question ids as columns, email.
2. **Response №:** return it from the server (row count or short id) and display it on the thank-you screen.
3. **Resilience:** persist `answers` to `localStorage` on every change and rehydrate on load, so a refresh mid-form doesn't lose answers; clear after successful submit.
4. **Hosting:** static hosting (Vercel/Netlify/Cloudflare Pages) is sufficient; the only dynamic piece is the submit endpoint.
5. **Email capture:** pipe into your list tool (ConvertKit/Mailchimp) tagged `solution-webinar`.
6. Serve `CHASEBG.webp` (131KB) as-is; preload it so the intro never paints without it.

## Assets
- `assets/CHASEBG.webp` — 1175×1338 WebP, blue CHA$E dice on textured canvas. Supplied by client; the canvas color `#F4F2EC` is sampled from it so the full-bleed image blends seamlessly with page background.

## Files
- `Questionnaire.dc.html` — the full prototype (markup, inline styles, and the `class Component` logic with the complete data model and state machine).
- `assets/CHASEBG.webp` — background image.
