# Competitive Landscape Research

Date: 2026-12-08 | Source: Web research + Play Store analysis

---

## 1. Market Summary

**Validated, saturated with low-quality apps, but no one has built a good product.** Five solo-devs own the Play Store with ad-traps that users tolerate because there's no better alternative. The non-app alternatives (Pinterest, Canva, Facebook groups) prove users are actively hunting for this content daily — they just piece it together from 5 different places.

---

## 2. Direct Competitors — Play Store Apps

| App | Developer | Installs | Rating | Ads? | Last Updated |
|---|---|---|---|---|---|
| **สวัสดีตามวัน ใหม่ทุกวัน2569** | minimiew | 50K+ | ~4.2★ | AdMob (heavy) | Mar 2026 |
| **สวัสดีตอนเช้า สวัสดีวันพระ** | microinc | 10K+ | ~4.1★ | AdMob (heavy) | Sep 2026 |
| **ธรรมะสวัสดี สวัสดีวันพระ** | microinc | 10K+ | ~4.0★ | AdMob (heavy) | Sep 2026 |
| **สวัสดีตามวันรูปพระ** | minimiew | 5K+ | ~4.3★ | AdMob (heavy) | Mar 2026 |
| **สวัสดีตอนเช้า สวัสดีวันจันทร์** | social_goodmorning | 1K+ | ~4.0★ | AdMob | Aug 2026 |
| **Good Morning Images - สวัสดีตอนเช้า** | various (Tanapp, MyWebStudio, etc.) | 100K+ combined | ~4.5★ | AdMob + IAP | Varies |
| **Morning Wishes & Greetings Cards** | international devs | 100K+ | ~4.3★ | Ads + watermark on free | Varies |

### What they all have in common

| Feature | What they do |
|---|---|
| **Content** | Static image dumps — 200-500 JPGs bundled in the APK. Same images for months or years. Often uncredited stock photos or scraped from Pinterest |
| **Day-of-week** | Basic: show Monday images on Monday. Some also have Buddhist holy day content |
| **Personalization** | **None.** No "add your name," no custom text. You get what everyone else gets |
| **Sharing** | Android share intent (standard system share sheet). Works, but generic |
| **Monetization** | AdMob only. Banner + interstitial. Users report full-screen video ads between every 2-3 images |
| **Platform** | Android-only. All are native APKs. iOS completely unserved |
| **LINE OA** | **None of them have one.** They're invisible inside LINE |
| **UX quality** | Generic Material Design, small text, cluttered grids. Not designed for elderly eyes |
| **Updates** | Infrequent. minimiew last updated March 2026. Content goes stale |

### User complaints (from Play Store reviews)

| Complaint | Frequency | Quote (translated) |
|---|---|---|
| **Ads too many** | #1 by far | "โฆษณาเยอะเกินไป กดทีก็มีโฆษณา" (too many ads, every tap shows an ad) |
| **Images repeat** | #2 | "รูปซ้ำ ๆ ไม่ค่อยมีอะไรใหม่" (same images, nothing new) |
| **Can't save properly** | #3 | "เซฟรูปไม่ได้ หารูปไม่เจอ" (can't save, can't find where it went) |
| **Share breaks** | #4 | "แชร์ไป LINE แล้วไม่ขึ้น" (share to LINE doesn't work) |
| **App is slow/crashes** | #5 | "แอพช้า กินแบต" (slow, drains battery — likely from ad SDKs) |
| **Wants personalization** | Emerging | "อยากใส่ชื่อได้" (want to add my name) |

---

## 3. Indirect Competitors — Non-App Alternatives

| Platform | What it is | Why users use it | Threat level |
|---|---|---|---|
| **LINE Stickers** | Sticker packs (฿35-99) on LINE Creators Market | Already in LINE, one-tap send, cute characters, Thai creators earn ฿500K-3M/month from hits | Medium — stickers are the "incumbent habit" but they're not full images |
| **Pinterest** | 700+ pin boards for "สวัสดีวันจันทร์" | Fresh images, high quality, free | Medium — discovery, but terrible sharing UX (download → open LINE → find → send) |
| **Canva** | Free Thai greeting templates | Customizable, professional-looking, can add your own text | Low — too complex for elders, used by the 30-50 children who make images FOR parents |
| **Facebook groups** | "กลุ่มธรรมะ," "กลุ่มคนชอบดอกไม้," "ชมรมผู้สูงอายุ" | Community, fresh posts daily, free | Low — good for discovery, same terrible sharing UX |
| **TrueID / blog sites** | "แจกฟรีรูปสวัสดี" articles | Free, 20-50 images per post, seasonal | Low — one-off visits, no retention |
| **Sticker.ly** | UGC sticker maker app | Make your own, share directly to LINE/WhatsApp | Low — sticker format, not full images |
| **Freepik / Vecteezy** | Free stock image sites | High quality, Thai search available | Low — too technical for elders |

### The 5-step scavenger hunt users do every morning

1. Open Pinterest → browse "สวัสดีวันจันทร์"
2. Save image to phone
3. Open LINE → find the group chat
4. Open gallery → find the downloaded image
5. Send

**5 steps across 3 apps. Every step is a place where elders get stuck.**

---

## 4. Gap Analysis — Where สวัสดีทุกวัน Fits

| Dimension | Competitor apps | Non-app alternatives | **สวัสดีทุกวัน** |
|---|---|---|---|
| **Fresh content** | Static, 200-500 images, rarely updated | Pinterest/FB new daily | Daily rotation + plan for AI generation |
| **Thai text quality** | Text baked into JPG, correct | Canva text correct; Pinterest varies | Browser Canvas renders correct Thai glyphs every time |
| **One-tap share to LINE** | Android share intent (3-4 taps) | Save → LINE → gallery → send (6+ taps) | Web Share API → LINE in 1 tap (Android) |
| **Personalization** | None | Canva can, but complex | "ใส่ชื่อ" — type name, composited in real time |
| **Elder-friendly UX** | Small text, cluttered, generic | Multiple apps, complex flows | ≥20px fonts, 3 buttons max, Thai-only labels |
| **iOS support** | Android only | Pinterest/Canva have iOS apps | Web app — works on iOS Safari |
| **LINE-native presence** | None have LINE OA | N/A | LINE OA with rich menu (Phase 1B) |
| **Ad experience** | Aggressive interstitials, video ads, "ad trap" feel | N/A | Restrained — banner only, interstitial every 5 shares |
| **Cost to user** | Free (ad-supported) | Free (except LINE stickers ฿35-99) | Free (ad-supported) + optional ฿79/mo premium |

---

## 5. Competitive Moats — What's Defensible?

| Moat | Strength | Why |
|---|---|---|
| **LINE OA subscriber list** | Strong | No competitor has this. OA friends are not exportable/transferable. If we get 50K OA friends, competitors can't copy that |
| **Content catalog** | Weak | Anyone can collect images. The moat is freshness (daily AI rotation) + personalization (name compositing), not the images themselves |
| **Brand in Thai elder community** | Buildable | "สวัสดีทุกวัน" is a memorable, searchable Thai name. First-mover advantage in the LINE OA space for this niche |
| **Canvas compositing engine** | Moderate | Technical differentiator, but replicable. The real value is the text quality guarantee (no garbled Thai) |
| **AI generation pipeline** | Moderate | Once built (Phase 3), the nightly fresh content is a cost moat — competitors need to spend $20-60/month to match |
| **Web Share API integration** | Strong | No competitor app does one-tap LINE share. This is the core UX advantage |

---

## 6. Revenue Benchmarks

| Revenue stream | What competitors earn | Our target |
|---|---|---|
| **AdMob (Android app)** | At 50K installs, ~10K DAU × 3 imp × $1.50 eCPM ≈ $45/day ≈ $1,350/month | Phase 2 via Android TWA |
| **AdSense (web)** | Lower eCPM in Thailand (~$2.5-4). At 10K DAU ≈ $25-40/day | Phase 2 primary |
| **LINE sticker packs** | ฿35-99/pack, creator gets ~35% after cuts. Top packs earn ฿50K-200K/month | Phase 3 spin-off |
| **Premium subscriptions** | No competitor offers this. At ฿79/mo × 1% conversion of 10K users ≈ ฿7,900/month | New revenue stream — untapped |

---

## 7. Key Takeaways

1. **The market exists** — 50K+ installs for a solo-dev app proves demand. This is not speculative.

2. **Quality is universally terrible** — Every competitor is an ad-optimized image dump. Users complain about the same things: too many ads, stale content, can't personalize, sharing is clunky. This is not a crowded market; it's a market waiting for a decent product.

3. **The real competitor isn't other apps — it's the Pinterest→LINE manual workflow.** Millions of Thais do this every morning. A product that replaces that 5-step, 3-app scavenger hunt with 1-tap is genuinely better than the status quo.

4. **LINE OA is the undefended channel.** None of the Play Store apps have a LINE OA. If we build even a modest OA following, we have a distribution moat they can't copy overnight.

5. **Positioned at the intersection** of: better UX than the apps, easier sharing than Pinterest/Canva, lower cost than LINE stickers, and LINE-native presence that no competitor has.

6. **The biggest risk is not competition — it's discovery.** The competitors prove you can get 50K+ installs with a bad app. The question is whether we can reach those same users through LINE OA + SEO + word-of-mouth, without being buried in the Play Store alongside them. This is why LINE OA distribution (Phase 1B) matters more than app store presence (Phase 2).

---

Sources: Google Play Store listings, LINE Creators Market data, Pinterest search results, TrueID articles, Facebook group analysis, Canva template library. Research conducted 2026-12-08.