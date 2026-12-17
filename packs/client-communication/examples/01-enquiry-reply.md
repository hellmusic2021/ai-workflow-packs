# Example 01 · Enquiry Reply — filled and used

> A real scenario end to end: the enquiry, the filled prompt, and
> the email that came out. Notes point at what to copy and what a
> human would still tweak.
> 繁中：真實情境完整行一次——查詢、填好嘅 prompt、產出嘅 email、筆記。

## The scenario / 情境

Mara Ellison runs **Ellison Photography** (weddings and portraits,
Portland, OR). A stranger emails:

> Hi Mara — we're getting married on 12 September 2027 at a barn
> venue outside Portland. Our friend Ana mentioned you! Do you have
> that date available, and roughly what does full-day coverage
> cost? We'd expect around 80 guests. Thanks! — Nora

Note what the enquiry gives (date, venue area, guest count) and
what it lacks (timeline, ceremony/reception setup, budget). The
prompt's job: answer the two questions asked, capture the missing
facts, one next step.

## The filled prompt / 填好嘅 prompt

Only the blocks that change are shown; the rest is identical to
`prompts/01-enquiry-reply.md`.

```text
MY BUSINESS FACTS — use only these; never invent anything else:
- Services and starting prices: Weddings from $3,400 — 8 hours of
  coverage, a second shooter, ~600 edited images, private online
  gallery. Engagement sessions are complimentary with any wedding
  booking.
- Booking process: reply, 30-minute video call, written proposal,
  30% deposit to hold the date.
- My tone: warm, plain-spoken, no exclamation-mark spam.
- Boundaries: no coverage longer than 12 hours without an extra
  shooter.

THE ENQUIRY, verbatim:
"""
Hi Mara — we're getting married on 12 September 2027 at a barn
venue outside Portland. Our friend Ana mentioned you! Do you have
that date available, and roughly what does full-day coverage
cost? We'd expect around 80 guests. Thanks! — Nora
"""
```

## The email that came out / 產出嘅 email

Suggested subject lines: *Re: 12 September 2027 — we're available* ·
*Your date is open — and two quick questions* · *Nora & the barn
wedding*

> Hi Nora,
>
> Thank you for reaching out — and thank Ana for the introduction!
>
> Good news first: 12 September 2027 is still available, so you're
> in excellent timing.
>
> On pricing: full-day wedding coverage starts at $3,400. That
> includes 8 hours with me and a second shooter, about 600 edited
> images, and a private online gallery for you and your family.
>
> The exact quote depends on your timeline, so may I ask two quick
> things?
>
> 1. What time does your day start and end?
> 2. Are the ceremony and reception at the same venue?
>
> Once I know those, I'll send a written proposal within two days.
> If a call is easier, I'm happy to do 30 minutes whenever suits —
> just send a couple of times.
>
> Congratulations to you both!
>
> Mara

## What to notice / 值得留意

- **It answered first.** Availability and a price range came before
  any questions — the enquiry's two actual questions got direct
  answers.
- **No invented facts.** "$3,400" and "8 hours" came from the
  filled facts; the AI did not dream up a cheaper package.
- **Two qualifying questions, nothing more.** Timeline and venue
  setup are exactly what the proposal needs; budget was left alone
  for now.
- **One next step.** Proposal within two days, or a call — a single
  path, not three.
- Where a human would still tweak: the congratulations line is
  generic; Mara would add one detail from the enquiry ("a barn
  wedding in September sounds perfect for the light").

## 繁中筆記

- 呢個 example 示範「facts 先行」：business facts 填得好，output 就
  唔會憑空作價。
- 注意 email 點樣答咗查詢嘅兩個問題（檔期、價錢），先至補問缺嘅
  facts——呢個次序係 prompt 規則 1、2、5 嘅功勞。
- 換你自己嘅 facts 入去，同一個 prompt 就變成你嘅查詢回覆機。