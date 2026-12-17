# Client Communication Pack

> AI prompts for the client emails every photographer dreads —
> from first enquiry to delivery and follow-up.
> 繁中：攝影師 client email 的 AI prompt 包：查詢回覆、報價、交相信、跟進信。
>
> Status: v0.2 — examples verified by real LLM runs (2026-12-18).
> Part of **AI Workflow Packs** — see the [product-line
> README](https://hellmusic2021.github.io/ai-workflow-packs/).

## What this is / 這是什麼

A ready-to-use prompt pack for the four emails that run every
photography job:

1. **Enquiry reply** — first response to "are you free, and how much?"
2. **Quote / proposal** — the email that closes the booking
3. **Delivery email** — sending the gallery, setting next steps
4. **Follow-up** — the nudge, the check-in, the review ask

Each prompt is written once and filled with your business facts
once, then reused for every client. No app, no subscription, no
code — just markdown you paste into ChatGPT or Claude.

## Who it's for / 俾邊個

- Wedding, portrait, family, event, or commercial photographers who
  handle clients by email.
- Freelancers and small studios without an admin assistant.
- Photographers in any market: prompt bodies are English (the main
  sales market); notes carry a Traditional Chinese layer.

## What's inside / 入面有咩

| Path | What it does |
|---|---|
| `HOW-TO.md` | Set up and use this pack in 10 minutes |
| `prompts/01-enquiry-reply.md` | Reply to a new enquiry: answer, qualify, next step |
| `prompts/02-quote-proposal.md` | Turn client needs into a quote email that closes |
| `prompts/03-delivery-email.md` | Deliver the gallery, set next steps, ask for review |
| `prompts/04-follow-up.md` | Unanswered enquiry, post-delivery check-in, review/referral |
| `examples/01-enquiry-reply.md` | Filled prompt + the email that came out + real-run verification (wedding enquiry) |
| `examples/02-quote-proposal.md` | Filled prompt + output + real-run verification (family-session quote) |
| `examples/03-delivery-email.md` | Filled prompt + output + real-run verification (wedding gallery delivery) |
| `examples/04-follow-up.md` | Follow-up nudge (Scenario A) — the raw LLM run is the record |

## How it works / 點用

1. Open a prompt file under `prompts/`.
2. Replace every `{{placeholder}}` with your business facts —
   **once** — then save the filled copy as your own reusable prompt.
3. Paste the client's email into the marked spot.
4. Run it in ChatGPT or Claude.
5. Read, tweak what doesn't sound like you, send.

The files in `examples/` show a full filled prompt and its output,
so you can see exactly what "good" looks like before your first
run. Every example also carries a **Verification** section: the
real LLM run behind it — run metadata, the raw output verbatim,
word counts against the prompt's caps, and a buyer's-eye check.
Full guide: [HOW-TO.md](HOW-TO.md).

Rerun any example yourself: the rerun script
(`docs/run-examples.ps1`), raw outputs, and the run manifest ship
with the product's public repo —
<https://github.com/hellmusic2021/ai-workflow-packs>.

## Language / 語言

- Prompt bodies and example emails: **English** — paste-and-use for
  the main sales market (Gumroad), consistent with the product
  line's buyer-facing copy.
- Section notes, placeholder tables, and tips: **English +
  Traditional Chinese** — so you can review, adapt, and localise.
- Full Chinese versions of the prompts are the first planned
  expansion (product-line README → 下一步).

## Buying license / 買家使用權

- Use and adapt every prompt and example for your own business,
  forever; change the wording, add rules, translate into your
  language.
- Don't resell the files as-is (a portfolio of your own prompts is
  fine; this pack verbatim is not).
- One photographer or studio per purchase. *(Confirmed — shared buyer
  license: LICENSE.md ships at the top level of this zip (one studio
  per purchase); the same file also sits at this repo's root.)*