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

## Verification / 驗證 — real LLM run (2026-12-18)

> The email above is the hand-written reference. This section is the
> real run: the filled prompt sent to an actual model, the raw output
> kept verbatim, and a buyer's-eye check. Reproduce with
> `docs\run-examples.ps1` (repo root).
> 繁中：上面係手寫參考產出；下面＝真實模型實跑留底＋買家視角驗證。

### Run metadata / 實跑記錄

| Field | Value |
|---|---|
| Date | 2026-12-18 |
| Model | `qwen3.8-next-flash`（radiance endpoint） |
| Temperature | 0.7 |
| Elapsed | 30.6 s |
| Prompt limit | 180 words（email body） |
| Actual | **128 words** — body only, greeting → sign-off；subject lines 不計 |
| Tokens | 446 prompt / 5,685 completion（completion 含 reasoning） |
| Re-run | `powershell -File docs\run-examples.ps1 -Include 01` |

### Raw output / 產出留底（原樣，連 subject lines）

<details>
<summary>docs\raw-outputs\01-enquiry-reply.raw.txt — verbatim</summary>

```text
Hi Nora,

Thanks for reaching out—and hi to Ana. I can tentatively hold 12 September 2027 for you. For full-day coverage, my starting package is 8 hours at $3,400, including a second shooter, about 600 edited images, and a private online gallery. Engagement sessions are complimentary with any wedding booking. If you need longer than 8 hours, I can quote it; I don’t schedule more than 12 hours without an extra shooter. For a barn venue with around 80 guests, I’d need three details to quote accurately: what time should coverage begin and end, what’s the venue name or address, and do you have a rough budget? Next step: I’ll send a written proposal within two days, or a 30-minute call if that’s easier.

Best,
Mara
Ellison Photography

Subject line ideas:
- Wedding photography for 12 September 2027
- Ellison Photography — 12 September 2027
- Barn wedding coverage on 12 September 2027
```

</details>

### Buyer's view / 買家視角

- **Usable as-is, minus one formatting pass.** The reply answers both
  questions first (availability, then the $3,400 starting price with
  what it includes), asks exactly three qualifying questions, and
  ends with the filled next step. The middle lands as one dense
  paragraph — a human would split it into two or three.
- **"Never invent" held.** Every figure — $3,400, 8 hours, ~600
  images, the 12-hour boundary — comes from the filled facts. The
  model even volunteered the boundary rule unprompted.
- **One soft spot:** "I can tentatively hold 12 September 2027 for
  you" is slightly stronger than the facts (a hold happens at the
  deposit). Soften it to "looks open" if that's how you'd say it.
- **Subject lines are the weak spot:** all three reuse "12 September
  2027". Pick one and rewrite, or run twice for variety (HOW-TO §3).

### Diff vs the hand-written email / 同手寫示例之差異

- The hand-written email (130 words) is warmer — "you're in
  excellent timing", a congratulations line — and better
  paragraphed. The raw run (128 words) is plainer and denser.
- Different qualifying questions: raw asks coverage hours, venue
  name, budget; hand-written asks timeline, ceremony/reception
  setup. Both stay within the 3-question cap.
- The raw run's subject lines repeat one date; the hand-written set
  varies. Hand-written wins here.
- Note on rule 3 ("exactly one next step"): the raw output offers a
  proposal **or** a call because the *fill* did — the model echoes
  the next step you give it. One next step in the fill → one next
  step in the email.
- Net: the hand-written email is the better piece of writing; the
  raw run proves the prompt produces a sendable first draft with no
  invented facts. The gap is voice and paragraphing — exactly what
  the HOW-TO's tweak step is for.

### 繁中筆記

- 「never invent」守到：所有數字嚟自 facts，連 boundary 都自行引用
  ——呢個係 pack 嘅賣點，實測成立。
- Raw output 同手寫版嘅差異＝voice＋分段，非結構——結構（答覆→補問
  →next step）兩邊一致，即 prompt 規則 1、2、5 生效。
- Subject line 重複係模型慣性；對策已喺 HOW-TO（run it twice）。
