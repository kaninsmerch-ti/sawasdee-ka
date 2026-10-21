# สวัสดีวันจันทร์ App — Feasibility Research & Plan

Date: 2026-10-20 · Status: DRAFT for review before any coding

---

## 1. One-paragraph verdict

**Feasible, cheap to build, and the demand is proven — but the money is not where you think it is.**
The "good morning image" habit among Thai elders is a real, daily, high-frequency behaviour, and several one-person Thai studios already ship ad-funded Android apps with 10K–50K+ installs each. Your proposed differentiators (clean catalog, AI generation, one-tap share) are achievable in weeks. The two things that will decide success are **distribution to elders who don't install apps** (answer: live inside LINE, not the app stores) and **monetization** (answer: ads + personalization upsell + sponsored/branded images; affiliate "thank you" is a minor side stream, not the core). Details and numbers below.

---

## 2. Market evidence

### 2.1 The behaviour is real and daily
- Thai people routinely receive morning blessing images on LINE/Facebook from parents, aunts, uncles and older siblings; it is a recognised cultural habit, widely discussed and meme'd ("มุกสวัสดีวันจันทร์").
- Content archetypes that recur: day-of-week greeting (each day has a colour: Mon yellow, Tue pink, Wed green, Thu orange, Fri blue, Sat purple, Sun red), flowers/nature, coffee, Buddhist imagery and ธรรมะ quotes, คำคม / กำลังใจ, วันพระ (Buddhist holy day) greetings, holidays (ปีใหม่, สงกรานต์, วันแม่, วันพ่อ, ลอยกระทง).
- Pinterest boards with 700+ pins for "สวัสดีวันจันทร์", Lemon8 posts curating "images to save for LINE", and TrueID "แจกฟรี" articles confirm people actively hunt for new images.

### 2.2 Audience size
- Thailand 60+ population: roughly 12–14 million (about 17–20% of population; "aged society", heading to "super-aged" ~2031).
- Elderly smartphone ownership ~74–79% in recent Thai studies.
- LINE: ~56M monthly users in Thailand (78% of population). One rural study found LINE reaches only ~33% of older adults and Facebook ~22% — so the realistic core audience is the **urban/semi-urban 50–75 cohort who already use LINE daily**, plus their adult children who forward content. Still millions of people.
- The habit also extends to the 45–60 "pre-senior" group, who are more comfortable with apps and purchases.

### 2.3 Competitors (Google Play, scraped 2026-10-20)

| App | Installs | Reviews | Ads | Last update |
|---|---|---|---|---|
| สวัสดีตามวัน ใหม่ทุกวัน2569 (minimiew) | 50K+ | ~2,070 | Yes | Mar 2026 |
| สวัสดีตอนเช้า สวัสดีวันพระ (microinc) | 10K+ | ~380 | Yes | Sep 2026 |
| ธรรมะสวัสดี สวัสดีวันพระ (microinc) | 10K+ | ~620 | Yes | Sep 2026 |
| สวัสดีตามวันรูปพระ (minimiew) | 5K+ | ~117 | Yes | Mar 2026 |
| สวัสดีตอนเช้า สวัสดีวันจันทร์ (social_goodmorning) | 1K+ | ~56 | Yes | Aug 2026 |

What this tells us:
- **Demand is validated** by small solo developers with no marketing budget reaching 50K+ installs.
- **All are ad-funded (AdMob)**, generic UI, image dumps, no personalization, no AI, often uncredited stock photos.
- **No one owns the LINE-native experience.** Everyone forces an Android install. iOS is basically unserved.
- Moat is low (anyone can copy a catalog), so the moat must come from distribution (LINE OA subscribers), brand, and personalization features.

---

## 3. Feasibility by component

### 3.1 Catalog + save + share — EASY (1–2 weeks)
- Static image library served from object storage + CDN. Tags: day of week, category (ธรรมะ, คำคม, ดอกไม้, กาแฟ, วันพระ, เทศกาล), style.
- **Share path is the whole product for elders.** Two mechanisms:
  1. **Web Share API** (`navigator.share({files:[...]})`) — on Android Chrome and iOS Safari this opens the native share sheet with LINE as a target. One tap, no install.
  2. **Inside LINE (LIFF app)** — `liff.shareTargetPicker()` lets the user pick friends/groups and sends an image message directly. This is the most elder-friendly flow: open from a LINE Official Account menu → tap image → tap "ส่งให้เพื่อน" → pick group → done.
- "Save to phone" via download link / long-press; on iOS inside LINE, the `line://` scheme or share sheet is needed. Needs real-device testing (see Risks).

### 3.2 AI image generation — FEASIBLE, but design it differently than "type a prompt" 
**Key insight: do NOT ask the AI to render Thai text.** Even in late 2026, Thai glyph rendering in general image models is improved (GPT Image 2 claims <5% error for Thai; iApp's Thai-made model claims ~97%) but still not 100%, and 1 wrong character in "สวัสดี" is unacceptable for this audience. Instead:

- **Hybrid pipeline:** AI generates the *background* (flowers, temple, sunrise, coffee — no text) → server composites Thai text with real fonts (sharp / node-canvas / Satori) → 100% correct text, choice of 10+ licensed Thai fonts (Google Fonts OFL: Kanit, Sarabun, Mitr, Pattaya, Charmonman, Srisakdi, Itim, Chonburi, Maitree, Pridi, Taviraj…).
- **Generation UX for elders is menu-driven, not prompt-driven:** pick day → pick style (ดอกไม้ / วัด / ทะเล / กาแฟ) → pick quote (from curated list or auto) → optionally add your name ("จาก ป้าแดง"). The app builds the prompt.
- **Cost control:**
  - Pre-generate a daily batch of backgrounds (e.g. 20/day) at night → unlimited "new image for today" at zero marginal cost per user.
  - User-triggered generation only behind a daily quota (e.g. 1 free/day, more with premium or rewarded ad).
  - Cache backgrounds; text overlay is free and instant.

**Model/cost options (per 1K-ish image, Oct 2026 list prices):**

| Option | Cost / image | Notes |
|---|---|---|
| Gemini "Nano Banana 2" (gemini-3.1-flash-image) | ~$0.045 (0.5K) – $0.067 (1K); 50% off via Batch API | Best quality/price for backgrounds; batch pre-gen at night is ideal |
| GPT Image 2, low/medium quality | ~$0.009 – $0.034 | Cheapest; good enough for backgrounds |
| iApp Image Generation (Thai company, THB billing) | 1.5 IC ≈ 1.9 THB (promo), 3 IC list | Native Thai text, Thai fonts, local invoice; use only if you want AI to draw text |
| Nano Banana via iApp | 3 IC ≈ 3.75 THB | Local billing alternative |

**Example budget:** 20 pre-generated backgrounds/day × 30 days × $0.034 (batch Nano Banana 1K) ≈ **$20/month ≈ 700 THB** for an effectively unlimited daily catalog. User-triggered generation at 1/day/user for 1,000 active generators ≈ $30–60/month. Very manageable.

### 3.3 Distribution — THE HARD PART (and the opportunity)
Elders rarely browse app stores. Three channels ranked by fit:

1. **LINE Official Account (OA) + LIFF web app** — Elders already live in LINE. Add OA as friend (via QR shared by their children, or in LINE groups) → rich menu "รูปวันนี้" → LIFF catalog → share picker. No install. Works on iOS and Android. OA friend count becomes your retention asset.
   - Caveat: LINE OA *broadcast* messages cost money above the free tier (Thailand plans: free ~300 msgs/month; Basic/Pro plans ~1,200–1,500+ THB/month for 15K–35K msgs). So **daily push-to-everyone is not free** — design the product as pull (rich menu) first, broadcast selectively later or sell "daily delivery" as premium.
2. **Mobile web / PWA** (shareable URL) — zero friction, SEO on Thai keywords ("รูปสวัสดีวันจันทร์ ฟรี"), shareable in Facebook groups (ชมรมผู้สูงอายุ, กลุ่มธรรมะ).
3. **Native Android app (Play Store)** — the competitors' channel. Worth doing in Phase 2 via Capacitor/TWA wrapper of the same web app so you get AdMob and Play Store search traffic without a separate codebase.

Seeding tactics: give it to your own parents and their LINE groups first; post in Facebook elder groups; short TikTok/Reels "สอนแม่ส่งรูปสวัสดี"; ask temples / ชมรมผู้สูงอายุ to add the QR.

### 3.4 Legal / sensitivity
- **Copyright:** Do not scrape existing images (competitors do; it's a liability). Use AI-generated + licensed/CC0 stock + your own designs. Keep a quote list of public-domain / attributed ธรรมะ (Buddha's teachings and well-known proverbs are fine; modern monks' quotes need attribution or paraphrase).
- **Buddhist imagery:** Avoid AI-generated Buddha images and monks (easy to produce something disrespectful; Thai audiences are sensitive and there are rules about Buddha image use). Use temples, lotus, candles, chedi silhouettes instead.
- **Monarchy-related days** (วันพ่อ 5 Dec, วันแม่ 12 Aug, etc.): use generic blessings; no royal images.
- **PDPA:** Keep it simple by collecting nothing — no login for the core flow. If you add LINE login for favourites/premium, publish a Thai privacy policy and store only LINE userId + preferences. Consent screen on first login.
- **Shopee employee note:** You work at Shopee. Check the internal policy on employees participating in Shopee Affiliate before relying on it; an alternative is Lazada / AccessTrade / Involve Asia, or sponsor deals.

---

## 4. Revenue — honest numbers

### 4.1 The "Thank you → affiliate link" idea
Reality check with generous assumptions:

| Assumption | Value |
|---|---|
| Daily active users | 10,000 |
| Tap "ขอบคุณ" button | 5% → 500 |
| Click through to shop | 30% → 150 |
| Buy within cookie window | 2% → 3 orders |
| Avg order | 300 THB |
| Commission (after Shopee's affiliate service fee, since Jun 2025) | ~5% |
| **Revenue** | **~45 THB/day ≈ 1,350 THB/month at 10K DAU** |

Elders are low-intent shoppers via links and Shopee's own affiliate rates for general goods are low (large "up to 25–30%" numbers apply to specific campaign categories). Affiliate is a nice extra, best done as **contextual product cards** (e.g. "ชาสมุนไพร", "เบาะรองนั่ง", "แว่นอ่านหนังสือ", flower delivery on วันแม่) rather than a generic thank-you button. Keep it, but don't plan the business around it.

### 4.2 Better-fitting streams (ranked)

1. **Ads (AdMob / AdSense)** — what every competitor runs on. Thailand interstitial eCPM ≈ $2.5–4; banners much lower; rewarded ads higher. 10K DAU × 3 impressions × $3 CPM ≈ **$90/day ≈ 90K THB/month**. This is the realistic base. Rewarded ad = "watch to unlock a custom AI image" fits perfectly.
2. **Premium (฿39–79/month or ฿299/year)** — ad-free, unlimited AI images, add your own name/photo, HD, early access to festival sets, "daily delivery to my LINE". Adult children will buy this for parents. 1–2% conversion of 10K users ≈ 100–200 subs ≈ 5–15K THB/month.
3. **Sponsored / branded images (B2B)** — Thai small businesses *already* put "สวัสดีวันจันทร์ จากร้าน XYZ" images in their LINE groups. Offer a self-serve "ใส่โลโก้ร้าน / ชื่อร้าน" generator at ฿99–299/month, or sell sponsored watermarks on daily free images to local brands, insurance, hospitals, temples' merit events. Unique to this niche, no competitor does it.
4. **Affiliate** — as above; contextual, seasonal (flowers on วันแม่, ปีใหม่ gift baskets, amulet frames, health products — careful with FDA/health-claim rules).
5. **LINE Creators Market stickers** — spin your best characters/flower art into sticker packs (฿30–60 per pack, creator gets ~35% after store + LINE cut). Thailand is one of LINE's top sticker markets; this cross-sells well to the same audience.

### 4.3 Cost to run (MVP)
| Item | Monthly |
|---|---|
| Hosting (Cloudflare Pages/Workers or Vercel hobby) + R2/S3 storage + CDN | 0–300 THB |
| Database (Supabase/Cloudflare D1 free tier) | 0 |
| AI pre-generation (20/day) | ~700 THB |
| LINE OA (free plan, pull-based) | 0 |
| Domain | ~40 THB |
| **Total** | **≈ 1,000–1,500 THB/month** |

Break-even is trivial; the question is only reach.

---

## 5. Product plan

### 5.1 Target user & UX principles
- Primary: 55–75, Thai-only, LINE daily, low tech confidence, eyesight issues.
- Secondary: 30–50 adult children who set it up for parents and may pay.
- UX rules: Thai only (no English labels), fonts ≥ 20px, 3 buttons max per screen, one-tap share, no login required, no onboarding, everything works in LINE's in-app browser, huge "ส่งให้เพื่อน" and "บันทึกรูป" buttons, large thumbnails, today's day-colour as theme, speech-free (no audio autoplay).

### 5.2 MVP feature set (Phase 1)
1. Home = "รูปวันนี้": today's day-of-week set (auto), วันพระ set when applicable, festival set when within ±3 days.
2. Browse by category: ตามวัน / ธรรมะ / คำคม / ดอกไม้ / กาแฟ / เทศกาล.
3. Image detail: big preview → **ส่งให้เพื่อน (LINE)** / **บันทึกรูป** / ❤ favourite (local storage, no login).
4. "ใส่ชื่อ" lite personalization: add "จาก ___" text at bottom with a Thai font (server-rendered, no AI cost). This alone is a differentiator.
5. Ads: one banner on home + interstitial every N shares (web: AdSense; app wrapper: AdMob).
6. Analytics: PostHog/Umami — shares, saves, category popularity, device/in-LINE vs browser.

### 5.3 Phase 2 — AI & personalization
- Nightly pre-generation job (Nano Banana 2 batch) → 20 new backgrounds/day → composited into day sets automatically.
- "สร้างรูปใหม่" wizard (style → quote → name → generate), 1 free/day, more via rewarded ad or premium.
- LINE Login (optional) to sync favourites + premium status.
- Premium via Stripe/Omise (PromptPay QR is essential for Thai users) or Play billing in the wrapped app.

### 5.4 Phase 3 — Growth & B2B
- Android wrapper (TWA/Capacitor) → Play Store listing with ASO on competitor keywords.
- Shop-branded generator for SMEs.
- Contextual affiliate cards; seasonal campaigns.
- LINE sticker packs.
- Optional LINE OA daily broadcast as a paid plan once revenue covers OA messaging fees.

### 5.5 Tech stack (recommended)
- **Frontend:** Next.js (App Router) or SvelteKit, PWA, Tailwind; Thai Google Fonts self-hosted.
- **LINE:** LIFF SDK (`liff.shareTargetPicker`, `liff.isInClient`), LINE OA with rich menu linking to LIFF URL.
- **Backend:** Serverless (Cloudflare Workers or Vercel functions). Image compositing with `sharp` (Node) or `@napi-rs/canvas`; Satori + resvg for text layout.
- **Storage/CDN:** Cloudflare R2 + Images (or S3 + CloudFront). Store master backgrounds + cached composited variants.
- **DB:** Supabase Postgres (catalog metadata, quotes, favourites, premium) — free tier fine.
- **AI:** Gemini API (Nano Banana 2) for backgrounds; keep adapter interface so GPT Image 2 / iApp can be swapped.
- **Jobs:** Cron (Cloudflare Cron Triggers / GitHub Actions) for nightly generation + moderation pass (auto-reject images containing faces/Buddha/text via a vision check).
- **Ads/analytics/payments:** AdSense + AdMob, PostHog, Omise (PromptPay) / Stripe.

### 5.6 Timeline (solo, part-time)
| Week | Deliverable |
|---|---|
| 0 | Validation: show 10 elders (your family's LINE groups) 20 hand-made images + a Google Form / observed test of share flow in LINE. Confirm they can do it in ≤3 taps. |
| 1–2 | MVP web app: catalog, day-of-week logic, share/save, "ใส่ชื่อ", ads, analytics. Seed 200 images (AI backgrounds + composited text). |
| 3 | LINE OA + LIFF integration, rich menu, real-device testing (iOS Safari, Android Chrome, LINE in-app both OS). Soft launch to family groups. |
| 4–5 | Iterate on share success rate; publish to Facebook elder groups; Thai SEO landing pages per day/festival. |
| 6–8 | Phase 2: nightly AI generation, wizard, LINE Login, premium with PromptPay. |
| 9–12 | Android wrapper + Play Store, B2B branded generator, affiliate cards, first sticker pack. |

### 5.7 Success metrics
- Share rate (shares ÷ image views) ≥ 25%.
- D7 retention of LINE OA friends ≥ 40% (they come back on their own each morning).
- Share-flow completion by elders in testing ≥ 80% without help.
- Month 3: 5K+ OA friends / DAU; month 6: 20K+, ad revenue covering costs 10×.

---

## 6. Risks & mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Elders can't complete share/save in LINE's in-app browser (iOS image save is clunky) | High | Test on real devices week 0; prefer `shareTargetPicker` inside LINE; provide "กดค้างที่รูปเพื่อบันทึก" fallback with illustrated instructions |
| Commoditised content, easy to copy | Medium | Win on distribution (OA friends), freshness (daily AI sets), personalization, brand |
| AI produces culturally off or disrespectful imagery | High (reputation) | No Buddha/monk/royal generation; nightly batch is human-reviewed (20/day is 5 minutes) |
| LINE OA broadcast costs scale with friends | Medium | Pull-based rich menu; broadcast only to premium or in bulk-cheap tiers |
| Affiliate revenue underwhelms | Low (expected) | Treat as side stream; lead with ads + premium + B2B |
| Shopee employee affiliate restrictions | Low | Verify policy; use alternative networks if needed |
| PDPA / privacy | Low | No-login default; minimal data; Thai privacy policy |
| Ad policy (AdSense on "low value content") | Medium | Ensure original images, text content on landing pages, proper site structure |

---

## 7. Decisions I need from you

1. **Primary channel for MVP:** LINE OA + LIFF web app (recommended) vs. Android app first vs. plain web only.
2. **Monetization for MVP:** ads from day 1 (recommended) vs. ad-free launch for growth.
3. **AI vendor:** Gemini Nano Banana 2 (recommended, cheapest good quality) vs. iApp (Thai billing/invoice) vs. GPT Image 2.
4. **Scope of Phase 1 personalization:** "ใส่ชื่อ" only (recommended) vs. full AI wizard in MVP.
5. **Brand/name** — need a short Thai name (ideas: "สวัสดีทุกวัน", "อรุณสวัสดิ์", "ส่งใจทุกเช้า", "รูปสวัสดี"). I'll check domain + LINE OA ID availability once you pick.
6. **Validation group:** can you recruit ~10 elders (family/friends) for the week-0 test?

Once you confirm these, I'll set up the repo structure and start Phase 1.

---

## Sources
- Competitor listings: Google Play pages for [สวัสดีตามวัน ใหม่ทุกวัน2569](https://play.google.com/store/apps/details?id=com.minimiew.kamkomsawaddee), [สวัสดีตอนเช้า สวัสดีวันพระ](https://play.google.com/store/apps/details?id=com.microinc.SawaddeeWanpra), [ธรรมะสวัสดี](https://play.google.com/store/apps/details?id=com.microinc.kamkomthamma), [สวัสดีตามวันรูปพระ](https://play.google.com/store/apps/details?id=com.minimiew.sawaddeebuddha), [สวัสดีตอนเช้า สวัสดีวันจันทร์](https://play.google.com/store/apps/details?id=com.social_goodmorning_sawatdee_monday.comment)
- Culture/demand: [bestreview.asia daily greetings](https://bestreview.asia/how-to/daily-greetings-message-in-thai/), [Lemon8 curated LINE images](https://www.lemon8-app.com/@smildly.case/7392135020736954881?region=us), [Pinterest สวัสดีวันจันทร์](https://www.pinterest.com/ple55/%E0%B8%AA%E0%B8%A7%E0%B8%AA%E0%B8%94%E0%B8%A7%E0%B8%99%E0%B8%88%E0%B8%99%E0%B8%97%E0%B8%A3/), [TrueID แจกฟรีรูปสวัสดี](https://horoscope.trueid.net/detail/VaN8AXBowlX7)
- Demographics: [Statista Thailand aging](https://statista.com/statistics/713667/thailand-forecast-aging-population), [Wikipedia Demographics of Thailand](https://en.wikipedia.org/wiki/Demographics_of_Thailand), [Frontiers Digital Health 2026 older adults study](https://www.frontiersin.org/journals/digital-health/articles/10.3389/fdgth.2026.1696118/full), [Wiley Thai older persons' digital capacity](https://doi.org/10.1155/jare/8080561), [Meltwater Thailand social stats](https://www.meltwater.com/en/blog/social-media-statistics-thailand), [Elite Asia Thailand 2026 trends](https://www.eliteasia.co/digital-and-social-media-trends-in-thailand-in-2026/)
- AI image models: [iApp Image Generation launch](https://iapp.co.th/blog/iapp-image-generation-launch), [iApp pricing](https://www.iapp.co.th/pricing), [ChatGPT Images 2.0 Thai text review](https://chercode.com/en/blog/chatgpt-image-2-update-2026), [ThaiGraph AI in Thai design 2026](https://thaigraph.com/industry/trends/ai-thai-design-2026/), [GPT Image 2 pricing](https://framia.converge.ai/page/en-US/news/gpt-image-2-pricing), [Nano Banana API pricing](https://www.myarchitectai.com/blog/nano-banana-api-pricing), [Nano Banana 2 cost](https://tech-insider.org/?p=21439)
- LINE: [LIFF share messages](https://developers.line.biz/en/docs/line-mini-app/develop/share-messages), [LINE URL scheme](https://developers.line.biz/en/docs/line-login/using-line-url-scheme/), [LINE Creators Market Thailand (Bangkok Post)](https://bangkokpost.com/business/general/1311251), [Rest of World sticker creators](https://restofworld.org/2022/artists-dream-of-becoming-digital-sticker-millionaires/)
- Affiliate/ads: [Shopee affiliate blog (TH)](https://shopee.co.th/blog/what-is-affiliate-marketing), [Shopee Affiliate service fee notice](https://help.shopee.co.th/10/article/177422), [Involve Asia Shopee TH CPS](https://app.involve.asia/directory/shopee-thailand-cps-affiliate-program), [Cuelinks SEA affiliate programs](https://www.cuelinks.com/blog/top-affiliate-programs-southeast-asia/), [AnyMind eCPM trends 2024–Q1 2025](https://anymindgroup.com/?p=49164), [MonetizeMore 2026 eCPM](https://www.monetizemore.com/blog/ecpm-insights/)
- PDPA: [Tilleke & Gibbins PDPA consent guidelines](https://www.tilleke.com/insights/thailand-issues-guidelines-on-pdpa-consent-and-notification-requirements), [PDPA developer guide](https://cdn.presencis.com/regulations/pdpa/guide/developer)
