# Prompt 01 · Enquiry Reply / 查詢回覆

> The first reply to "are you free, and how much?" — answer what was
> asked, ask only what's missing, end with one next step.
> 用途：回覆第一封查詢——答咗佢問嘅、補問缺嘅、以一個 next step 收尾。

## When to use / 何時用

Any new enquiry by email or DM asking about availability, pricing,
or coverage. The goal is not to close in this email — it is to
answer honestly, capture the facts you need for a quote, and move
the client to the next step (a call, a proposal, or a booking
link).

新查詢（問檔期、問價、問服務）嘅第一封回覆。目標唔係喺呢封 email
成交，係：誠實答覆＋補齊報價所需 facts＋推去下一步。

## Prompt / Prompt 本文

Copy the block below into ChatGPT or Claude. Replace every
`{{placeholder}}` first — or fill them once and save the filled
copy as your own reusable prompt (see HOW-TO.md).

```text
You are my email-writing assistant. I am a {{niche}} photographer
working as {{business name}}, based in {{location}}. A potential
client has sent me an enquiry. Write my reply.

MY BUSINESS FACTS — use only these; never invent anything else:
- Services and starting prices: {{services and starting prices}}
- Booking process: {{booking process, e.g. reply, 30-min call,
  proposal, 30% deposit}}
- My tone: {{tone, e.g. warm, plain-spoken, no exclamation-mark
  spam}}
- Boundaries — things I do not offer or never say yes to:
  {{boundaries, optional}}

THE ENQUIRY, verbatim:
"""
{{paste the client's enquiry here}}
"""

WRITE A REPLY THAT:
1. Thanks them and answers every question the enquiry asks,
   directly.
2. Asks at most 3 qualifying questions — only for facts still
   missing for a quote (date, time span, location, group size,
   budget).
3. Ends with exactly one next step: {{next step, e.g. offer a
   30-min call or a booking link}}.
4. Stays under 180 words. Plain email body, greeting and sign-off
   included, no subject line.
5. Does not quote a final price unless the enquiry asks for one and
   the facts above allow it — otherwise give the starting range.

After the email, suggest 3 subject lines.
```

## Placeholders / Placeholder 說明

| Placeholder | What to fill / 填什麼 | Example |
|---|---|---|
| `{{niche}}` | Your photography niche / 你的攝影類型 | `wedding` |
| `{{business name}}` | Studio or your name as clients see it / 工作室或署名 | `Ellison Photography` |
| `{{location}}` | Where you shoot and travel to / 拍攝及外景範圍 | `Portland, OR, and anywhere within 2 hours` |
| `{{services and starting prices}}` | Packages and from-prices, exactly as you quote them / 方案與起步價（照實際報價寫） | `Weddings from $3,400: 8 hours, second shooter, ~600 edited images` |
| `{{booking process}}` | Your real steps from reply to booked / 由回覆到落訂嘅實際步驟 | `reply, 30-min video call, proposal, 30% deposit` |
| `{{tone}}` | How you sound / 你想嘅語氣 | `warm, plain-spoken` |
| `{{boundaries}}` | Your no's — optional but powerful / 你唔做嘅嘢（可略，但有效） | `no coverage over 12 hours without an extra shooter` |
| `{{next step}}` | The one action you want / 你想佢做嘅一個動作 | `book a 30-min call at <link>` |

## Tips / 貼士

- Fill the facts once, save the filled file — every future enquiry
  is then paste-and-run. Facts 填一次、存檔，之後每封查詢都係貼上即跑。
- If a reply feels off, fix the facts, not the prompt — most odd
  outputs come from thin business facts.
- Run it twice with different `{{tone}}` values and keep the better
  one. 唔啱聲就改 tone 值，唔好改 prompt 結構。