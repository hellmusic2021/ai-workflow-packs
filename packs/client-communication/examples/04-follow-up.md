# Example 04 · Follow-up — filled and used

> A real scenario end to end: the quiet-client context, the filled
> prompt, and the follow-up email. Unlike 01–03, there is no
> hand-written ideal here — the raw LLM run **is** the record, with
> the verification notes below.
> 繁中：真實情境完整行一次。同 01–03 唔同，呢份冇手寫理想產出——
> raw LLM run 本身就係留底，附驗證筆記。

## The scenario / 情境

Ellison Photography answered a fall family-portrait enquiry on
4 December and heard nothing. Five days on, Mara sends the one
nudge — with a reason to reply, never just "checking in". This is
**Scenario A** of the three (unanswered enquiry); B (post-delivery
check-in) and C (review/referral ask) run the same prompt with a
different context block.

## The filled prompt / 填好嘅 prompt

The full filled prompt is `docs\filled-prompts\04-follow-up.txt`
(repo root — the run harness lives there, not in the buyer zip).
The part that changes:

```text
SCENARIO — follow exactly one:
A. Unanswered enquiry / quiet client:
   """
   Tom Whitaker asked on 2 December about fall family portraits — his family of four, kids aged 6 and 9, outdoors in Portland, about two hours of coverage. I replied on 4 December: family sessions start at $450, and I offered two open October weekends. No answer since — today is 9 December.
   """
```

## The email that came out / 產出嘅 email

Real LLM run, quoted for reading — the verbatim record (with
subject lines) is in the Verification fold below:

> Hi Tom,
>
> The two October weekends I mentioned have passed, but fall light
> in Portland is worth planning early. Family sessions start at
> $450, and I’m opening next fall dates to past enquiries first.
>
> If you’d like two-hour outdoor portraits for your family of four,
> I can hold one Saturday slot for 48 hours.
>
> No pressure—just reply “hold” if it still fits.
>
> Warmly,
> Ellison Photography

Suggested subject lines (from the run): *Portland fall family
portraits: next fall dates* · *Holding a Saturday slot for you?* ·
*Fall dates are opening up*

## Verification / 驗證 — real LLM run (2026-12-18)

### Run metadata / 實跑記錄

| Field | Value |
|---|---|
| Date | 2026-12-18 |
| Model | `qwen3.8-next-flash`（radiance endpoint） |
| Temperature | 0.7 |
| Elapsed | 13.0 s |
| Prompt limit | 120 words（email body） |
| Actual | **65 words** — body only, greeting → sign-off；subject lines 不計 |
| Tokens | 330 prompt / 3,014 completion（completion 含 reasoning） |
| Re-run | `powershell -File docs\run-examples.ps1 -Include 04` |
| Scenario | A（unanswered enquiry）— B／C 共用同一 prompt，只換 context block |

### Raw output / 產出留底（原樣，連 subject lines）

<details>
<summary>docs\raw-outputs\04-follow-up.raw.txt — verbatim</summary>

```text
Hi Tom,

The two October weekends I mentioned have passed, but fall light in Portland is worth planning early. Family sessions start at $450, and I’m opening next fall dates to past enquiries first.

If you’d like two-hour outdoor portraits for your family of four, I can hold one Saturday slot for 48 hours.

No pressure—just reply “hold” if it still fits.

Warmly,  
Ellison Photography

Subject line ideas:
- Portland fall family portraits: next fall dates
- Holding a Saturday slot for you?
- Fall dates are opening up
```

</details>

### Why this file exists / 點解有呢份 example

Prompt 04 shipped without an example: the 120-word cap was untested
and "the email most photographers skip" was the least demonstrated
of the four. This run closes both gaps. Scenario A was chosen
because it is the headline follow-up case (an enquiry gone quiet)
and it needs no new persona — Mara's world continues from Examples
01 and 03. Recording it in the repo keeps the four-prompt arc
complete: every prompt in the pack now has a filled example a buyer
can read before buying.

### Buyer's view / 買家視角

- **The model reasoned over the scenario, not just filled it.** The
  fill says the offered October weekends are gone (today is 9
  December) — the email notices ("The two October weekends I
  mentioned have passed") and pivots to next fall plus a 48-hour
  hold. That is the nudge with a reason to reply: exactly the
  prompt's rule.
- **All three MY RULES held:** the reader gets something (the $450
  anchor and a held slot), exactly one ask ("reply 'hold'"), zero
  pressure.
- **One minor invention:** "I'm opening next fall dates to past
  enquiries first" is a perk the fill never stated. Harmless voice —
  a strict-facts buyer would cut it.
- 65 of 120 words: the cap is a ceiling, not a target. Follow-ups
  land near half on their own; **120 is a sensible number — no
  change needed.**

### Diff vs the other examples / 差異筆記

No hand-written reference exists for 04 — the raw run is the record.
Compared with 01–03's hand-written emails, this output is the
plainest of the four: no congratulations, no lyrical imagery, one
job done in 65 words. A follow-up that performed that much would
stop being a nudge — plainness is the feature here, not the bug.

### 繁中筆記

- 120 words 上限合理：實跑 65 字，模型自然落喺一半左右——上限係
  天花板唔係目標，不用改。
- Model 自己計到「十月 weekend 已經過咗」再轉策略——scenario 填得
  好，output 就有判斷力。呢點係 follow-up prompt 最難得嘅地方。
- "past enquiries first" 係 facts 以外嘅小 invent——strict-facts
  買家會砍走佢；屬 tone 同紀律之間嘅正常取捨，筆記記低。
