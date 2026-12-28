# SOSP Buyer Survey — Design

**Purpose:** Quantify how cable-industry buyers use the SOSP website and what
they need from it, to validate the `user-personas.md` hypotheses and settle
open decisions: what specs/pricing/lead-time information to publish, how long
the enquiry form should be, and which contact channels matter most.

**Time:** ~3 minutes · 14 questions · Anonymous (optional contact field is
separate from answers) · Pilot with 3–5 people before launch.

> Surveys quantify; they do not discover. This instrument validates persona
> hypotheses (prevalence, frequency) — it does not replace the buyer
> interviews in `buyer-research-guide.md`, which explain *why*.

## Sampling plan

- **Population:** people who enquire via the website (form/WhatsApp/call) and
  IndiaMART enquirers — the real buyer pool is small, so run this as a
  **census attempt**, not a representative-sample exercise. The classic
  ±5% / 95% figure (~385 responses) is unreachable here; report `n` and
  response rate with every finding and treat results as directional.
- **Invite path:** link on the post-submission confirmation + one follow-up
  message (email/WhatsApp) 24–48h after enquiry. Do not beg for survey
  completion inside the form itself.
- **Bias to acknowledge in reporting:** responders skew toward satisfied,
  recent, successful enquirers. Cross-tab new vs returning (Q3) to check.

## Decisions this survey must answer

| Decision | Question(s) |
|---|---|
| Publish indicative specs/prices on product cards? | Q10, Q12 |
| Keep brochure prominent vs expand product pages? | Q8, Q13 |
| Shorten the enquiry form? | Q11 |
| Which contact channels to staff first (call/WhatsApp/email)? | Q7 |
| Are personas’ “skips products, goes to contact” behaviour real? | Q5, Q6 |
| Greenwood/steel starting point for sales conversations | Q4 |

## Instrument (copy into Google Forms / Typeform verbatim)

**Introduction (shown before Q1):**
> Shree Om Sai Packaging is improving its website for cable industry buyers
> and wants to hear about your experience today. This takes about 3 minutes.
> Your answers are anonymous unless you choose to leave contact details at
> the end. There are no right or wrong answers.

### Screening & role

**Q1. What best describes your role in purchasing drums/packaging?** *(single-choice)*
- Purchase head / plant head
- Stores or accounts staff
- Engineer / technical staff
- Owner / director
- Other (please specify)

**Q2. What best describes your company?** *(single-choice)*
- Wire & cable manufacturer
- Electrical / cable accessories manufacturer
- Exporter / trading company
- Other industrial manufacturer
- Other (please specify)

**Q3. Have you bought from Shree Om Sai Packaging before?** *(single-choice)*
- Yes, more than 3 months ago
- Yes, within the last 3 months
- No, this was my first enquiry
- No, I was only browsing

### Behaviour

**Q4. For your most recent drum requirement, what did you use?** *(single-choice, last-30-days recall)*
- Wooden drums
- Steel cable drums
- Process drums
- We have not needed drums recently

**Q5. How did you first reach the SOSP website today?** *(single-choice)*
- Google search
- IndiaMART listing
- Direct / bookmarked link
- A colleague forwarded it
- WhatsApp / social media
- Other (please specify)

**Q6. On today's visit, what did you do first?** *(single-choice)*
- Looked for contact details / phone number
- Downloaded or opened the brochure
- Looked at products and specifications
- Checked certifications or clients
- Submitted / started an enquiry form
- Other (please specify)

**Q7. Which of these would you actually use to contact a new drum supplier?** *(multi-select)*
- Phone call
- WhatsApp message
- Email
- Website enquiry form
- IndiaMART chat/enquiry

### Task success (today's visit)

**Q8. Did you find the brochure PDF?** *(single-choice)*
- Yes, easily · Yes, with difficulty · No, I did not look for it · No, and I needed it

**Q9. Did you find a phone number or WhatsApp option?** *(single-choice)*
- Yes, easily · Yes, with difficulty · No, I did not look for it · No, and I needed it

**Q10. Did you find the drum specifications you needed (size, capacity, finish)?** *(single-choice)*
- Yes, easily · Yes, with difficulty · No, I did not look for it · No, and I needed it

### Attitudes (5-point Likert — 1 = Strongly disagree, 5 = Strongly agree, same direction throughout)

**Q11.** “The enquiry form asked for only information I could answer quickly.”

**Q12.** “I got enough information on the website to forward to my stores/purchase team.”

**Q13.** “The certifications and client information on the site increased my confidence in SOSP.”

### Preference + recommendation

**Q14. When evaluating a new drum supplier, what pricing information do you prefer on the website?** *(single-choice)*
- Indicative price range per drum size
- “Request quote” only (no prices published)
- Price on WhatsApp/email enquiry
- Lead time matters more than price information

**Q15 (NPS).** “How likely are you to recommend Shree Om Sai Packaging to a colleague who buys cable drums?” *(0–10; 0 = Not at all likely, 10 = Extremely likely; NPS = %9–10 − %0–6)*

### Open text (end, optional)

**Q16.** “What was the biggest piece of information missing from the website today?”

**Q17.** “Is there anything else about buying drums from SOSP you would like us to know?”

**Closing:** “Thank you for your time. If you’d like us to contact you about
your answers, leave your email/WhatsApp below (optional, stored separately
from your responses):” [optional short-text field]

## Analysis plan (decide before launch)

1. Report **n, response rate, and full distributions** — not just averages.
   Likert: show % per point 1–5 per item; NPS with promoter/passive/detractor split.
2. Cross-tabulate Q8–Q10 success and Q11–Q13 attitudes by **Q3 (new vs
   returning)** and **Q1 (role)** — personas predict returning users (Sunita)
   succeed fast, first-time buyers (Rakesh) stall on specs (Q10).
3. Code Q16/Q17 into themes with example quotes; a theme needs ≥3 mentions
   (or ≥10% of responses) before it drives a change.
4. Pre-registered reads: if Q10 “needed but not found” > 25%, publish spec
   tables on product cards. If Q11 mean < 3.5, shorten the form. If Q14
   picks indicative pricing by >2:1, publish price ranges.
5. Pair with 3–5 buyer interviews from `buyer-research-guide.md` before
   acting on any single survey number — surveys say *how many*, interviews
   say *why*.
