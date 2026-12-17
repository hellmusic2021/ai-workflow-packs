# Example 02 · Quote / Proposal — filled and used

> A real scenario end to end: what the client asked for, the filled
> prompt, and the proposal email that came out.
> 繁中：真實情境完整行一次——客戶需要、填好嘅 prompt、產出嘅報價 email。

## The scenario / 情境

Dana Whitfield runs **Whitfield Photo** (family and portrait
sessions, Minneapolis). After a phone call, she writes down what
the Reyes family asked for:

- Holiday portraits, late November, outdoors
- Five people: two adults, kids aged 4 and 7 ("two busy kids")
- About 2.5 hours of coverage
- Finished holiday cards in hand by 15 December
- Budget mentioned on the call: $900–$1,000

## The filled prompt / 填好嘅 prompt

Only the blocks that change are shown; the rest is identical to
`prompts/02-quote-proposal.md`.

```text
WHAT THE CLIENT NEEDS (from the enquiry or our call):
"""
Client: Daniel Reyes — he made the call. Holiday portraits, late
November, outdoors in Minneapolis. Five people: two adults and kids
aged 4 and 7. They want about 2.5 hours of coverage and finished
holiday cards in hand by 15 December. Budget mentioned on the call:
$900-1000.
"""

MY OFFER — use only these:
- Packages: Holiday Session & Gallery $480 — 2 hours, one location,
  40+ edited images, private online gallery, print release. Full
  Family Story $850 — up to 4 hours, two locations (home +
  outdoor), 120+ edited images, 48-hour sneak peek, print release.
- Add-ons: Holiday card design and ordering $140; extra 30 minutes
  $120.
- Payment terms: 50% deposit to book, balance due on delivery.
- Quote validity: 30 days.
- My tone: warm, direct, practical.
- Booking next step: reply with two preferred dates and Dana holds
  the first one.
```

## The email that came out / 產出嘅 email

Suggested subject lines: *Your family's holiday portraits — the
plan* · *Proposal: Full Family Story for the Reyes family* ·
*Cards by 15 December — here's how*

> Hi Daniel,
>
> Thanks for the call today — here's the plan we discussed for
> your family's holiday portraits.
>
> What I heard: five of you (including two busy kids), outdoor
> portraits in late November, and finished cards in hand by 15
> December.
>
> My recommendation is the **Full Family Story** package — $850.
> With two young kids, time matters more than any other upgrade:
> up to 4 hours covers the tantrum window, the golden-hour slot,
> and the family formals without rushing. You'd receive 120+
> edited images, a 48-hour sneak peek (so card designs can start
> before December), and full print rights.
>
> I'd add the **holiday card design and ordering service** ($140).
> With a 15 December deadline, having the cards designed and sent
> to the printer for you removes the one step that usually slips.
>
> **Total: $990**
>
> - 50% deposit to book your date; balance due on delivery
> - Quote valid for 30 days
> - 48-hour sneak peek included
>
> Send me two preferred dates in November and I'll hold the first
> one for you.
>
> Dana

## What to notice / 值得留意

- **The recap proves listening.** One sentence mirrors their event
  back — including their own words ("two busy kids").
- **One recommendation, one justified add-on.** The prompt says
  "never stack options", so the AI recommended a single package and
  added the card service only because the 15 December deadline made
  it genuinely helpful.
- **Price, terms, and validity as a plain list** — easy to forward
  to a partner, easy to say yes to.
- **The total ($990) sat inside the budget they mentioned** without
  the AI padding or discounting anything.
- Where a human would still tweak: "tantrum window" is Dana's voice
  leaking in from the call notes — keep it if it sounds like her,
  cut it if not.

## 繁中筆記

- 注意 add-on 點樣通過 prompt 規則 2（"only if it genuinely
  helps"）：因為 client 有 15 December deadline，card design 先至
  幫到佢——唔係無腦堆 option。
- 報價 email 嘅弧線＝重述 → 一個推介＋點解 → 價＋terms（list 式）→
  一個 next step。呢四步就係 prompt 規則 1–4。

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
| Elapsed | 14.9 s（post-fix run） |
| Prompt limit | 250 words（email body） |
| Actual | **168 words** — body only, greeting → sign-off；subject lines 不計 |
| Tokens | 464 prompt / 3,302 completion（completion 含 reasoning） |
| Re-run | `powershell -File docs\run-examples.ps1 -Include 02` |
| Fix note | 第一次 run（pre-fix）開頭係 "Hi [Name],"——template 嘅 summarize hint 冇列 client name。已修：hint 加 "client name"，fill 加 "Client: Daniel Reyes"，呢個留底係 post-fix run。 |

### Raw output / 產出留底（原樣，連 subject lines）

<details>
<summary>docs\raw-outputs\02-quote-proposal.raw.txt — verbatim（post-fix run）</summary>

```text
Hi Daniel,

Thanks for sharing your plans: a late-November outdoor holiday portrait session in Minneapolis for your family of five—two adults and kids aged 4 and 7—with about 2.5 hours of coverage and finished holiday cards in hand by December 15.

I recommend the Full Family Story package. It gives you up to 4 hours, which is comfortable for relaxed outdoor portraits with young children, and it gives you more time if the session needs to run a little longer. I also recommend adding holiday card design and ordering so we can get cards designed and ordered in time for your December 15 deadline.

Included:
- Full Family Story: up to 4 hours, two locations (home + outdoor), 120+ edited images, 48-hour sneak peek, print release
- Holiday card design and ordering
- Total: $990
- Payment: 50% deposit to book, balance due on delivery
- Quote valid for 30 days

To book, reply with two preferred dates and Dana holds the first one.

Best,  
Dana  
Whitfield Photo

Subject line suggestions:
1. Holiday Portrait Quote for Daniel Reyes  
2. Your Minneapolis Holiday Session Proposal  
3. Holiday Portraits + Cards by Dec 15
```

</details>

### Buyer's view / 買家視角

- **Every rule held.** One-sentence recap mirrors their event; exactly
  ONE package plus ONE add-on, each justified (4 hours covers the
  2.5 hours with young kids; the card service ties to the 15 December
  deadline); included/total/terms/validity as a plain list; the
  booking step closes it. Total $990 sits inside the $900–1000
  budget — no padding, no discounting.
- **The "[Name]" catch is the verification working.** The first run
  opened "Hi [Name]," because nothing in the template asked for the
  client's name. Fixed in the prompt (summarize hint + placeholder
  table), re-run, and the output now greets Daniel. A buyer filling
  the template literally would have hit the same wall — now it can't.
- **Echo behaviour to know about:** "Dana holds the first one" is the
  fill's own wording, copied verbatim — including the third person.
  The model echoes your next step as written; phrase it the way you
  would say it ("…and I'll hold the first one").
- Subject lines: three varied and usable as-is.

### Diff vs the hand-written email / 同手寫示例之差異

- Both are 168–172 words, one package + one justified add-on, $990
  total. The structures match — that is the prompt working.
- The hand-written email has more voice: "tantrum window", bold
  markdown, the sneak-peek rationale tied to card-design timing. The
  raw run is neutral and plainer ("comfortable for relaxed outdoor
  portraits with young children").
- The hand-written email greets "Daniel" — a name its author took
  from the call context. The raw run made the missing name visible
  ("[Name]") and drove the prompt fix.
- Net: hand-written = the better voice; raw = the truer demo of what
  the template produces unfed-extra-context. Keep "tantrum window"
  only if it sounds like you (the hand-written notes already say so).

### 繁中筆記

- [Name] 事件＝驗證嘅價值所在：實跑先抓到 template 漏咗 client name
  欄——修 prompt＋重跑＋留底，唔係默默改。呢個 loop 就係「真跑」同
  「手寫理想」嘅分別。
- Next step 被逐字 echo（連第三人稱 "Dana holds"）：填 next step 時
  用你自己嘅語氣寫——model 會照講。
- Add-on 規則（"only if it genuinely helps"）兩邊都守到：card service
  嘅理由都鉤住 15 December deadline——規則有效。
