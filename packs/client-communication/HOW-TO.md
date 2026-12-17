# HOW-TO — from download to your first sent email in 10 minutes

> Buyer guide. 繁中：買家指南——十分鐘由開檔到發出第一封 email。

## 0. What you need / 你需要什麼 (1 min)

- This pack's files — markdown, opens in any editor. No app, no
  plugin, no account with the pack.
- Any AI chat tool: ChatGPT, Claude, Gemini, or similar.
- Your business facts (services, prices, booking steps, tone).
  Write them down once — that is the whole setup.

## 1. Fill your business facts once / Facts 填一次 (3 min)

Every prompt uses `{{placeholders}}` for your business facts.

1. Pick `prompts/01-enquiry-reply.md`.
2. Copy it into a folder of your own (e.g. `my-prompts/`) — the
   pack stays pristine as reference.
3. Replace every `{{placeholder}}` with your real facts (each file
   has a placeholder table explaining what to fill).
4. Save it. This is now **your** enquiry prompt — reuse it for
   every future enquiry.

Repeat for the other three prompts when you need them. Ten minutes
in, you have a working setup; everything after this is copy-paste.

## 2. Send your first email / 發出第一封 (4 min)

1. A client enquiry lands in your inbox.
2. Open your filled `01-enquiry-reply` prompt.
3. Paste the client's email into the marked spot (between the
   `"""` marks).
4. Run the whole thing in ChatGPT or Claude.
5. Read the reply. Change anything that doesn't sound like you —
   usually one or two lines. Send.

That's the loop: **paste enquiry → run → tweak → send**. The same
loop covers quotes, deliveries, and follow-ups (prompts 02–04).

## 3. Make it sound like you / 調到似你 (2 min)

- **Tone is a placeholder.** Set `{{tone}}` to how you actually
  write ("warm, short, no exclamation marks") — the output follows.
- **Run it twice.** Generate two versions, keep the better one, or
  merge the best lines of each.
- **Feed it your voice.** Add one email you wrote well to the
  prompt and ask the AI to match that voice.

## 4. Learn from the examples / 用 examples/ (ongoing)

`examples/` holds four filled prompts and their outputs: a wedding
enquiry, a family-session quote, a wedding gallery delivery, and a
follow-up nudge. Examples 01 and 03 follow the same couple through
the enquiry-to-delivery arc; example 02 is a different client. Each
carries a Verification section with the real LLM run behind it,
raw output included, so you can see what "good" looks like and
where to tweak. Read one before your first run of each prompt.

## FAQ

**Do I need to know prompting?** No. Fill placeholders, paste,
run. The prompts carry the structure.

**Which AI works?** Anything that takes pasted text: ChatGPT,
Claude, Gemini, and similar. Outputs differ slightly; the
structure is the same.

**Can I adapt the prompts for my studio?** Yes — that's the point.
Change wording, add rules, translate into your language. One
recommendation: keep the "MY BUSINESS FACTS — use only these"
block; it's what stops invented prices.

**My client writes in another language.** Add one line to the
prompt: "Reply in the same language as the enquiry." The AI
matches.

**Can I share this pack with my team?** One photographer or studio
per purchase; adapt freely inside it (see the license note in the
pack README).