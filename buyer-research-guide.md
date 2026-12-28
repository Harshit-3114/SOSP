# Buyer Research Kit — closing the persona gaps

Created 2026-12-28 alongside `user-personas.md`. The personas are
hypotheses built from analytics clusters; this kit is how to validate
or kill them with real buyers, and the internal data only SOSP can
supply. Nothing here needs engineering except the access grants listed
at the end.

## 1. Who to interview (5–6 people, 45 min each)

Recruit from **existing SOSP customers** (they already buy drums):

| Slot | Persona being tested | Who |
|---|---|---|
| 2 | Rakesh (primary) | Purchase/plant heads at cable manufacturers who ordered in the last 12 months |
| 2 | Sunita (returning) | Stores/accounts staff at client factories who place repeat indents |
| 1–2 | Arjun (mobile) | Small-unit owners/traders who enquired or ordered recently |

Screener (ask before booking, disqualify if all "no"):
1. Have you bought steel cable drums, process drums or tie rods in the
   last 12 months?
2. Were you involved in choosing the supplier or preparing the indent?
3. Can you walk me through the last order you placed — from needing a
   drum to receiving it?

## 2. Recruitment message (WhatsApp/email to existing clients)

> Namaste [Name] ji, we are improving our website so buyers like you
> find specs and rates faster. Could we take 30–45 minutes for a short
> call about how you last selected/ordered drums? No sales pitch — this
> is only to understand your buying process. We will share a summary of
> findings. Preferred time?

## 3. Interview guide (with kill criteria per persona)

Warm-up (5 min)
- Tell me about your plant/unit and what you dispatch on drums.
- Walk me through the last drum order, step by step. (Where did you
  start your search?)

Rakesh hypotheses — validate or kill
- "Buyers go search → homepage → contact/brochure, skipping product
  pages." Ask: *Show me how you'd check a new drum supplier right now.*
  Kill if: they systematically read full product/spec pages first.
- "Specs/lead-time before price objections; rate band expected online."
  Ask: *What stops an enquiry — missing price, missing dimensions, or
  slow reply?* Probe the wooden-drum incumbent: *what would make you
  switch fully?*
- Brochure behaviour: *Do you forward brochures/PDFs internally? To whom?*
  Kill if: nobody forwards anything; suppliers are chosen by phone call.

Sunita hypotheses
- *How do you reorder? Who do you call first?* Kill if: reorders go
  through a dealer/portal, not phone/WhatsApp to SOSP.
- *Where do you find certificates/specs for your vendor file?*

Arjun hypotheses
- *Do this on your phone: find the price/MOQ for a process drum.*
  Kill if: he comfortably completes the web form instead of WhatsApp.
- *What quantity do you start with? What minimum order feels safe?*

Close (all)
- Card sort (show 6 options, pick top 2): published dimensions / price
  band / lead time / photos of actual drums / scrap-value calculator /
  one-tap WhatsApp.
- *If our site could do one thing differently, what?*
- Permission to quote anonymously + referral to one more buyer.

## 4. SOSP internal worksheet — fill before publishing any price/spec

Do NOT publish invented numbers. SOSP to complete, then engineering can
publish the "indicative" band per product card:

| Product | Sizes (mm) | MOQ | Indicative rate (₹, band) | Lead time | Finish options |
|---|---|---|---|---|---|
| Corrugated steel cable drum | | | | | |
| Process drum | | | | | |
| M.S tie rod | | | | | |
| Hybrid drum | | | | | |
| Export drum | | | | | |
| Refurbished drum | | | | | |

Win/loss log (start now, 2 lines per enquiry): date · customer type ·
product · quoted band · won/lost · reason. Review monthly; this replaces
guessing in the pricing gap.

## 5. Access grants needed (owner action, 10 minutes)

0. **RESOLVED 2026-12-28 — forms repaired and redeployed:** (original
   finding below) A dedicated Gmail account now owns the Apps Script
   project (`SOSP Website Forms`, corrected `doPost` with JSON/form
   fallback, honeypot guard, recipient amitshyamsukha@sospackaging.com);
   `PUBLIC_GAS_SCRIPT_ID` was deleted and re-added as **Config**
   (Production + Preview) with the new deployment ID, production was
   redeployed (sosp-jhdyqat6f), live chunks verified to contain the
   endpoint, and a labelled test POST returned `{"success":true}`.
   Remaining: recipient confirms exactly one test email arrived.
   Original finding: forms are dead in production (found 2026-12-28):
   `PUBLIC_GAS_SCRIPT_ID` exists on the Vercel project but is stored as
   a *Sensitive* variable, which Vercel does not expose at build time.
   Astro inlines `PUBLIC_*` vars at build, so both live forms compiled
   to the "Form is not yet configured" branch — web enquiries have been
   silently failing since deployment. Fix (owner only, ~2 minutes;
   per current Vercel docs a Secret cannot be converted to Config in
   place — verified 2026-12-28):
   1. Get the script ID: script.google.com → the form project →
      Deploy → Manage deployments → copy the ID between `/s/` and
      `/exec` in the Web app URL (the value cannot be pulled via CLI —
      `vercel env pull` returns the literal `[SENSITIVE]` placeholder).
   2. Vercel Dashboard → project `sosp` → Settings → Environment
      Variables → delete `PUBLIC_GAS_SCRIPT_ID`.
   3. Add it again: same key and value, Type **Config**, environments
      Production + Preview. (This ID is public by design — it ships in
      client JS for a static form — so Secret was the wrong type.)
   4. Redeploy (env changes alone don't rebuild a static site).

1. **Google Sheet (form submissions):** share the sheet that receives
   website form rows (view access) with the research account — this is
   the only way to answer "who actually enquired, about what, and did
   anything from DE/scraper traffic submit?"
2. **Google Search Console:** add the research account as a user on
   sospackaging.com — needed for real search queries behind the
   google.com referral traffic.
3. **Vercel custom events:** reading `vercel.analytics.event.*` via API
   returned `payment_required` (Pro/Enterprise feature on this hobby
   team). Either upgrade the team plan, or accept pageview-only insight
   plus the GAS sheet as the enquiry record. Pageviews remain readable
   for 30 days on hobby.

## 6. Bot-traffic follow-up

Once (1) is shared: filter sheet rows by country/time for the
DE → /contact pattern (31 views in 30d). If rows exist, they are form
spam — the site now ships a honeypot trap, and the Apps Script should
add a server-side rate limit (the GAS code lives outside this repo).
If no rows exist, the DE views were page scrapers only and no form
change is needed beyond the honeypot.
