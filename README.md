# AI Workflow Packs — AI for 攝影師 內容產品線

> 狀態：**MVP**（2026-12-18）。首件產品＝`packs/client-communication/` 骨架（4 prompts＋3 示例＋買家說明）。
> 產品線＝俾攝影師／創作者嘅 AI workflow 包。
> 兄弟產品線：`..\portfolio-templates\`（模板）、`..\client-gallery\`（選相交相工具）。

## Positioning

**Niche 好過通用**：generic prompt pack 係 $5–$27 commodity；
「AI for 攝影師工作流」（client email、caption、portfolio 文案、交相流程）係交叉空缺。

## 市場調研（2026-12-18 查證）

| 類型 | 行情 | 備註 |
|---|---|---|
| 通用 prompt pack | $5–$27 | commodity；「人肯俾 $10–15 買執靈好嘅 prompt」 |
| 策劃 workflow／template | $19–$39 高量；$39–$79 最高 margin | digitalapplied 2026 |
| Agent skills | €10–$25 | afterworkstartup 行情 |
| Notion 模板 | $39 | Eslo 賣到 $1M（Gumroad case） |

Case：prompt pack 兩個月賺第一個 $1,000（Simple Scale）。

## 定價建議

- **$19–$39** 起步；可兼任另外兩條產品線嘅入口貨／lead magnet
- Fee：$19+ 避開 cheap-product 固定費問題；Payhip free（5%）係低成本場

## 第一個 pack 主題（2026-12-18 揀選）

**揀候選 1：攝影師 client communication** → `packs/client-communication/`

理由：

1. **頻率最高嘅痛點**：enquiry → 報價 → 交相 → 跟進係每單 job 重複嘅循環，唔係一鎚嘅文案；recurring value 先 support 到 $19–$39 定價。候選 2（portfolio 文案）寫一次用耐，recurring 弱。
2. **Cross-sell 兩條兄弟線最強**：`..\client-gallery\`（選相交相）嘅買家喺同一個 job moment 自然需要交相信；`..\portfolio-templates\`（網站）嘅買家要覆網站引嚟嘅 enquiry。呢個 pack 係三條線嘅入口貨／lead magnet。（候選 2 都掛到模板線，但文案係一次性資產，communication 係循環性。）
3. **Niche 差異化成立**：generic prompt pack 有「email prompt」但冇「攝影師 client lifecycle」全流程；候選 3（批次命名、選相指引）同 client-gallery 功能重疊——係競爭，唔係 synergy。
4. **質素標準嘅三個場景（enquiry 回覆、報價、交相信）剛好構成 pack 完整弧線**：第一封信 → 成交 → 交相 → 跟進，買家睇一眼就明賣咩。

### 語言模式（揀選：英文本文＋繁中註釋層）

- Prompt 本文與示例輸出用**英文**：Payhip／Gumroad 主市場係英文，買家貼上即用；同 `..\portfolio-templates\` demo 文案慣例一致。
- 用途、placeholder 說明、貼士加**繁中層**：owner 複核同買家在地化都方便。
- 全雙語兩份完整 prompt 會令骨架工作量翻倍——註釋層先攞八成價值；完整中文版排入下一步。

## 第一個 pack：client-communication（MVP 骨架）

`packs/client-communication/` — 每單 photography job 都要行嘅四封 client email：
enquiry 回覆、報價／proposal、交相信、跟進信。

- **4 個 prompt**：每個＝用途＋貼得上即跑嘅 prompt 本文＋placeholder 表＋貼士
- **3 個真實場景示例**：填好嘅 prompt＋產出 email＋筆記（wedding enquiry、family-session 報價、wedding 交相；01 同 03 用同一對新人行成個 lifecycle 弧線）
- **買家說明** `HOW-TO.md`：十分鐘 quickstart（facts 填一次 → 貼上即跑 → 調聲 → 發）
- **語言**：英文 prompt 本文＋繁中註釋層（理由見「第一個 pack 主題」節）

```
packs/client-communication/
├── README.md            ← pack 說明頁（買家第一眼：入面有咩、俾邊個、點用）
├── HOW-TO.md            ← 購買者說明（十分鐘 quickstart＋FAQ）
├── prompts/
│   ├── 01-enquiry-reply.md
│   ├── 02-quote-proposal.md
│   ├── 03-delivery-email.md
│   └── 04-follow-up.md
└── examples/
    ├── 01-enquiry-reply.md
    ├── 02-quote-proposal.md
    └── 03-delivery-email.md
```

## 檔案清單

| 檔案 | 職責 |
|---|---|
| `README.md` | 本檔：產品線定位、市場調研、主題揀選、pack 說明、檔案清單、下一步 |
| `LICENSE.md` | 共用買家條款（one studio per purchase；原檔＝`..\gumroad-listing\LICENSE.md`） |
| `log.md` | 結構化變更記錄（AGENTS.md §5） |
| `packs/client-communication/README.md` | Pack 說明頁：入面有咩、俾邊個、點用、語言、license |
| `packs/client-communication/HOW-TO.md` | 購買者說明：十分鐘 quickstart、調聲、FAQ |
| `packs/client-communication/prompts/*.md` | 4 個 prompt（用途＋本文＋placeholder 表＋貼士） |
| `packs/client-communication/examples/*.md` | 3 個真實場景示例（情境＋填好嘅 prompt＋產出＋筆記） |

## 下一步

1. ~~揀第一個 pack 主題~~ → done（client communication，見上）
2. ~~寫 pack（prompt＋用法＋例子）~~ → **MVP 骨架 done**：結構＋4 prompts＋3 示例＋買家說明
3. **上架**：~~Payhip／Gumroad 上架（邊個場、listing copy＝owner 決定）~~ → **Gumroad 首場已定**（owner 拍板）：listing copy 就緒＝`..\gumroad-listing\`（paste-ready，等 owner 開帳號上架）；cross-sell：掛喺 `..\portfolio-templates\` 產品頁同 `..\client-gallery\` 頁（交相信 ↔ 選相交相工具係同一個 job moment）
4. Pack 擴充（上架後）：booking-confirmation prompt；完整中文版 prompts；niche 分支（wedding-only／family-only）
5. 殘留：~~license 條款（one studio per purchase?）待 owner 確認~~ → **owner 已確認**：共用 LICENSE（one studio per purchase）＝`LICENSE.md`（原檔＝`..\gumroad-listing\LICENSE.md`）；示例 email 係英文市場場景，中文市場版往後加
