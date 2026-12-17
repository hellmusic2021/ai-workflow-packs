# Example 03 · Delivery Email — filled and used

> A real scenario end to end: the job facts, the filled prompt, and
> the delivery email that came out. Same couple as Example 01 —
> the pack covers the whole lifecycle, not one email.
> 繁中：真實情境完整行一次。Same couple 為 Example 01 嘅 Nora &
> James——呢個 pack cover 成個 lifecycle，唔係淨係一封 email。

## The scenario / 情境

Two weeks after the wedding, Mara Ellison's gallery for **Nora &
James** (12 September 2027, barn venue near Portland) is ready:
612 edited images, private link, full-resolution downloads. She
wants them to pick favourites in time for album options before the
holidays, and she's happy to ask for a review.

## The filled prompt / 填好嘅 prompt

Only the blocks that change are shown; the rest is identical to
`prompts/03-delivery-email.md`.

```text
THE JOB:
- Client name(s): Nora & James
- Job and date: wedding, 12 Sep 2027
- What they get: private online gallery, 612 edited images,
  full-resolution downloads, print rights
- Gallery link: gallery.ellisonphotography.com/nora-james
- Time-sensitive facts: pick favourites by 10 Oct so album options
  land before the holidays
- Optional highlight: their first look in the rain, under the
  string lights — they laughed straight through it
- My tone: warm, plain-spoken
- Review ask: a short review on my Google profile
- Next step: pick 30 favourites and Mara prepares album options

After the email, suggest 3 subject lines.
```

## The email that came out / 產出嘅 email

Suggested subject lines: *Your gallery is here* · *612 images from
12 September* · *Nora & James — the day, ready for you*

> Hi Nora and James,
>
> They're ready — all of them.
>
> Your full gallery from 12 September is live: 612 edited images,
> from the empty barn at dawn to the last dance — including that
> first look in the rain under the string lights, which made us all
> laugh right along with you.
>
> Your private link, with full-resolution downloads and print
> rights:
>
> gallery.ellisonphotography.com/nora-james
>
> One timing note: if you pick your 30 favourites by 10 October,
> I'll have your album options ready before the holidays. After
> that, no rush — they'll simply take a little longer.
>
> And one small favour: if these images make you feel the day again,
> a short review on my Google profile would mean a great deal —
> it's how other couples find me.
>
> Thank you for trusting me with the best day of your lives.
>
> Mara

## What to notice / 值得留意

- **The highlight did the human work.** "First look in the rain
  under the string lights" came from the filled facts — the email
  would have been generic praise without it. This is the line
  buyers should protect when they adapt the prompt.
- **The deadline helped instead of pushing.** "After that, no
  rush" keeps the 10 October date useful, not demanding.
- **The review ask is one sentence**, conditional on the fill, and
  gives a reason (other couples find me) — not a guilt trip.
- **Continuity with Example 01:** the same couple moved from
  enquiry to delivery through the pack's four prompts. That arc is
  the product.

## 繁中筆記

- 交相信一次做三件事：交相、guiding next step（favourites→album）、
  review ask——分別對應 prompt 規則 1–4。
- Highlight 字段係呢個 prompt 嘅靈魂：填一個真瞬間，output 就有
  人味；留空就得 generic 稱讚。賣 pack 時呢點值得喺 listing 講。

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
| Elapsed | 8.8 s |
| Prompt limit | 180 words（email body） |
| Actual | **83 words** — body only, greeting → sign-off；subject lines 不計 |
| Tokens | 355 prompt / 2,095 completion（completion 含 reasoning） |
| Re-run | `powershell -File docs\run-examples.ps1 -Include 03` |

### Raw output / 產出留底（原樣，連 subject lines）

<details>
<summary>docs\raw-outputs\03-delivery-email.raw.txt — verbatim</summary>

```text
Nora & James,

Your private online gallery from 12 Sep 2027 is ready. I’m still smiling about your first look in the rain, under the string lights — you laughed straight through it.

You’ll find 612 edited images with full-resolution downloads and print rights.

Gallery: gallery.ellisonphotography.com/nora-james  
Please pick 30 favourites by 10 Oct so Mara can prepare album options before the holidays.

If you’d like to help me out, a short review on my Google profile would mean a lot.

Warmly,  
Ellison Photography

Subject line ideas:
1. Your wedding gallery is ready, Nora & James
2. Nora & James — your 12 Sep gallery is ready
3. Pick your favourites by 10 Oct: wedding gallery ready
```

</details>

### Buyer's view / 買家視角

- **The highlight did the human work, zero invention.** "Your first
  look in the rain, under the string lights — you laughed straight
  through it" comes straight from the fill; the model added no
  imagery of its own. This is the "never invent" discipline made
  visible — the email would have been generic praise without the
  highlight field.
- **All five rules held:** warm announcement, link + deadline in
  plain lines, next step exactly once, review ask in one conditional
  sentence ("If you'd like to help me out…"), well under the word
  cap.
- **Same echo caveat as 02:** "so Mara can prepare album options" is
  the fill's third-person wording copied verbatim. Phrase the next
  step in first person ("…and I'll prepare album options").
- 83 of 180 words — the cap is not binding here; the email is tight.
  Buyers who want more warmth should add a line by hand (the
  hand-written reference shows one way).

### Diff vs the hand-written email / 同手寫示例之差異

- The hand-written email (139 words) is lyrical — "from the empty
  barn at dawn to the last dance". But dawn and the last dance are
  **not in the facts**: mild invention. The raw run (83 words) stayed
  strictly inside the filled facts.
- The hand-written softens the deadline ("After that, no rush —
  they'll simply take a little longer"); the raw states it plainly.
  Both work — the softening is a human touch worth keeping.
- Net: raw = the prompt's discipline demonstrated; hand-written = the
  ceiling after a human pass adds imagery. For the listing, the raw
  run is the truer demo; the hand-written email shows what "good"
  looks like once you edit.

### 繁中筆記

- Highlight 字段實測成立：raw output 直接用填好嘅瞬間、零 invent——
  「俾一個真細節」呢條 tip 有實證支持。
- 手寫版嘅 "dawn / last dance" 係 facts 以外嘅 imagery——正正展示
  「人手的加工」同「prompt 的紀律」之間嘅取捨；兩份留底並排，買家
  自己睇到分別。
- Third-person echo（"Mara can prepare"）同 02 一樣：next step 用
  第一人稱填，output 就順。
