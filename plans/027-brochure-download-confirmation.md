# 027 — Brochure download confirmation feedback

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: MEDIUM
- **Category**: 8 Missed opportunity (Feedback)
- **Estimated scope**: 2 files (`src/components/Header.astro` inline script + anchors), small

## Problem
Both brochure anchors (`Header.astro:64-65` desktop, `:98` mobile) fire analytics on click (`track("brochure_downloaded", …)` at `:139`) but give the user zero on-page confirmation — the browser download starts silently and users re-click or don’t notice. Purpose: **Feedback**. Frequency: occasional.

## Target
On click, the anchor’s label swaps to "Downloading…" with the house masked crossfade, then restores after 1200ms:
- Wrap each anchor’s visible label text in `<span class="dl-label">…</span>` (keep icon svg outside the span).
- Click handler (inline script, existing delegation listener): `el.animate([{opacity:1, filter:'blur(0px)'},{opacity:.7, filter:'blur(2px)'}], {duration:150, easing:'cubic-bezier(0.23, 1, 0.32, 1)', fill:'forwards'})` on the span, set text `Downloading…`, after 1200ms animate back (150ms) and restore original text. Guard re-entry while a swap is in flight (ignore clicks on that anchor for 1200ms — use a dataset flag).
- Reduced motion: skip filter/opacity animation (instant text swap only) — check `matchMedia("(prefers-reduced-motion: reduce)")` in the handler.

## Repo conventions to follow
- Form submit uses the exact pattern: label blur/opacity while sending, restored in `finally` (`EnquiryForm.astro:238ff`, `blur-[2px] opacity-70`) — reuse its values.
- Analytics delegation lives in the module script (`Header.astro:134-146`); confirmation should be added there (same listener) or a small inline addition — keep `track()` call untouched and first.

## Steps
1. `Header.astro` desktop brochure anchor (~:65): wrap its text node in `<span class="dl-label">Brochure</span>` (icon stays outside).
2. `Header.astro` mobile brochure anchor (~:98): same wrap around `Brochure` text.
3. Inline script delegation listener: in the `/brochure.pdf` branch, after `track(…)`, call `confirmDownload(ev.currentTarget)` where `confirmDownload` implements Target exactly (WAAPI on `.dl-label`, dataset guard, 1200ms restore, reduced-motion instant swap). Note: listener is on `document` — use `a` (already resolved via `closest('a')`), not `currentTarget`.
4. No CSS changes needed (WAAPI inline styles).

## Boundaries
- Do NOT change the download href, `download` attribute, tracking payloads, or other branches of the delegation listener.
- Do NOT animate the whole anchor (transforms would fight `.pressable`).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `dl-label` in Header.astro = 3 (2 spans + handler); `track("brochure_downloaded"` unchanged.
- **Feel check**: click Brochure (desktop + mobile viewport) — label softens to “Downloading…” within a frame, download starts, label restores after ~1.2s; spam-clicking doesn’t stack swaps; reduced-motion emulation → instant text swap, no blur.
- **Done when**: both brochure buttons visibly confirm within 150ms, restore cleanly, build green.
