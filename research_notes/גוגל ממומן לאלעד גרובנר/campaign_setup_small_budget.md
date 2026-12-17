# Google Ads setup for a tiny-budget niche B2B service: interior and architecture photographer in Israel (as of Dec 2026)

## 1. Which campaign type? Search vs Performance Max vs Smart vs Demand Gen/YouTube/Display vs remarketing

### Takeaway
Current practitioner consensus, which matches Google's own stated requirements, is that a small, low-conversion account should start with a tightly built standard **Search** campaign. PMax and Smart campaigns need conversion data and take control away (keywords, match types, search-term visibility). Display, Demand Gen and YouTube find people who are not actively looking, so they make a poor first test on 50-100 ILS a day. Remarketing only works once there is traffic to remarket to.

### Cited Findings
- One 2026 guide recommends a standard Search campaign for accounts with fewer than about 20 tracked enquiries a month, because PMax lacks the data to learn and Search shows which queries convert. Another source sums it up as "Low budget favors Search. Higher budgets favor a combined approach." These are agency and vendor blogs, so treat them as opinion. — [sagnikbhattacharya.com](https://sagnikbhattacharya.com/blog/performance-max-vs-ai-max-local-business); [groas.com 2026](https://www.groas.com/post/performance-max-vs-search-campaigns-2026-which-should-you-use)
- Search shows which keywords produce qualified leads. One source says "PMax does not give you that visibility." — [groas / search results summary](https://www.groas.com/post/performance-max-vs-search-campaigns-b2b-lead-gen-search-only-wins)
- Google's own Performance Max lead-gen best practices: pick a conversion goal with "at least 15 conversions in the last 30 days" for value-based bidding, set tCPA close to your maximum acceptable cost per lead, and expect learning to take "up to 6 weeks for more complex setups or low conversion volume." — [Google Ads Help: PMax best practices for lead gen](https://support.google.com/google-ads/answer/13775965?hl=en)
- Google's PMax budget guidance (Ads API docs): an average daily budget of at least about 3x the target CPA. A low budget relative to CPA means slower ramp-up and fewer conversions. — [Google Ads API: Create a PMax budget](https://developers.google.com/google-ads/api/performance-max/create-budget?hl=en)
- PMax got more control in 2025: search terms now appear in the Search Terms report, campaign-level negative keyword lists arrived, and the negative keyword limit rose (reported as up to 10,000 per campaign). PMax negatives apply only to Search and Shopping inventory, not to Display or YouTube placements. — [Google Ads Help: Negative keywords in PMax](https://support.google.com/google-ads/answer/15726455); [Google Ads Help: More visibility and control in PMax](https://support.google.com/google-ads/answer/16451273?hl=en); [Optmyzr PMax 2025 updates](https://www.optmyzr.com/blog/performance-max-2025-updates-study-analysis/)
- Google's comparison of **Smart campaigns** and Search: in Smart campaigns "Google AI generates the keywords" from keyword themes, bidding is automatic with no strategy choice, match types can't be set, "your search terms will be maintained and updated over time", reporting is a simplified dashboard, and there is **one landing page per campaign**. Search gives you individual keywords, match types, your own bid strategy and reports down to the search term. — [Google Ads Help: Compare Smart campaigns](https://support.google.com/google-ads/answer/7652853?hl=en)
- AI Max for Search (2025) requires Smart Bidding. Independent reports are mixed: one analysis said "99% of impressions have 0 conversions" across about 30,000 AI Max search terms. That figure is secondary and unverified. — [PPC Land: AI Max](https://ppc.land/ai-max/)
- Google began moving Local Services Ads into Google Ads/PMax in August 2026, per a single SEL-linked source. This was not verified, and LSA has historically not covered photographers in Israel. — [Search Engine Land: LSA vs Search ads](https://searchengineland.com/google-local-services-ads-vs-search-ads-leads-464015)
- Jyll Saskin Gales (former Googler, "Inside Google Ads" podcast): "if you don't have money and patience, don't run ads." Only run ads if you can sustain the daily budget "for at least two months." — [Inside Google Ads ep. 46, Small Budgets](https://www.buzzsprout.com/2295853/16217074/transcript)

### Inferences
- For Elad, the right first campaign is **one Search campaign, one or two tight ad groups** (for example "interior design photography / photographer for designers" and "architecture photography"). Search network only: untick Search Partners and the Display Network expansion that Search campaigns offer by default.
- PMax is a poor fit for now. There is no conversion history, the budget can't reach 3x a meaningful CPA, and much of the spend could go to Display and YouTube, where negatives don't apply. Smart campaigns hide the very thing a niche B2B test needs to learn: which searches actually happen and convert.
- Demand Gen, YouTube and Display are visual, so they suit a photographer's portfolio in principle. But they are discovery channels and would duplicate what Meta already does better for him with a known designer audience. Leave them out of the 1,500 ILS test.
- Remarketing (Display or YouTube to site visitors) has a minimum audience size and needs traffic first. Revisit it only after the site has a few hundred visitors a month from ads, SEO and Instagram. That threshold is my inference; I did not verify Google's current minimum list size.

### Gaps
- No source gave Hebrew search volumes or CPCs for terms like "צלם אדריכלות", "צילום עיצוב פנים" or "צלם פרויקטים למעצבות". These must be checked in Google Keyword Planner inside the account before launch. Volume may be very low (tens of searches a month), which is the main risk for this whole channel.
- Not verified whether LSA or "Google Guaranteed" style products exist for photographers in Israel.

## 2. Keywords: match types, negative keywords, schedule, location

### Takeaway
Without Smart Bidding and conversion data, use **phrase and exact match**, not broad. Google itself says broad match should be paired with Smart Bidding. Load a negative keyword list before launch, read the Search Terms report every 2-3 days during the test, and target Israel or the areas where he works by "presence".

### Cited Findings
- Google: "it's critical to use Smart Bidding with broad match", because per-query bids should reflect auction-time signals. Manual bidding "uses only the static bid that was provided." — [Google Ads Help: Broad match keywords setting](https://support.google.com/google-ads/answer/13389795?hl=en)
- Practitioner guidance: broad match works best with Smart Bidding and conversion tracking. "Without them, stick to exact or phrase match." — [Semrush: keyword match types](https://www.semrush.com/blog/keyword-match-types)
- Counterpoint: a Search Engine Land contributor reports that phrase-match CPCs rose 43% versus 29% for broad (June 2023 - June 2025). Gales also does not advise dropping broad entirely, but calls 100 broad keywords in one budget-limited campaign "too many". — [Search Engine Land: phrase match losing ground](https://searchengineland.com/phrase-match-losing-ground-broad-match-google-ads-458393); [Inside Google Ads ep. 46](https://www.buzzsprout.com/2295853/16217074/transcript)
- Negative keywords can be broad, phrase or exact. An exact negative blocks only that exact query, in that order with no extra words, so choose the negative match type carefully. Shared negative lists exist: up to 20 lists per account and 5,000 negatives per list. — [Google Ads Help (Hebrew): About negative keywords](https://support.google.com/google-ads/answer/2453972?hl=iw)
- An Israeli source recommends regularly analysing the search terms report and adding irrelevant searches as negatives. — [bhol.co.il](https://www.bhol.co.il/news/856231)
- With a small budget "you can't wait for statistical significance before turning off an underperforming keyword", so cut obvious waste fast. — [nestscale: Google Ads on a low budget](https://nestscale.com/blog/google-ads-low-budget.html)

### Inferences
- **Starter keyword ideas** (phrase or exact, to be validated in Keyword Planner): "צלם אדריכלות", "צילום אדריכלות", "צלם עיצוב פנים", "צילום עיצוב פנים", "צילום פרויקטים למעצבות פנים", "צלם למעצבות פנים", "צילום מטבחים" (for kitchen suppliers), "צילום נדל"ן יוקרה" (riskier: realtor intent), plus English variants (interior photographer Israel, architectural photographer Tel Aviv). Keep the list to about 10-20 keywords.
- **Suggested negative list** (domain inference, not sourced). Hebrew is morphologically rich, so add common prefixed and plural forms, and phrase-match negatives where needed:
  - Inspiration / free images: תמונות, תמונה, השראה, רעיונות, פינטרסט, pinterest, wallpaper, טפט, להורדה, הורדה, חינם, בחינם, stock, סטוק, png, רקע
  - Learning / jobs: קורס, קורסים, לימודי, ללמוד, סדנה, מדריך, איך לצלם, טיפים, דרושים, דרוש, משרה, משרות, עבודה, שכר, משכורת, סטודנט
  - Other photography genres: חתונה, חתונות, בר מצווה, בת מצווה, ניובורן, הריון, משפחה, משפחתי, תדמית, אירועים, אירוע, מוצרים, אוכל, בוק, בייבי, סטודיו להשכרה
  - DIY / gear: מצלמה, מצלמות, עדשה, עדשות, טלפון, אייפון, לייטרום, lightroom, פוטושופ, רחפן (unless he offers drone), מכירה, יד שנייה
  - Real-estate consumer intent (optional): דירה למכירה, דירות להשכרה, יד2
- **Location:** Israel, or the areas where he works (Center, Sharon, Jerusalem, and so on). Use "Presence: people in or regularly in your targeted locations", not "presence or interest", to avoid people abroad.
- **Schedule:** B2B audience. Weekdays Sun-Thu roughly 08:00-20:00, with Friday morning optional. Pause Friday afternoon and Saturday. This matches when designers plan and when he can answer WhatsApp quickly.
- **Language:** Hebrew and English (Israelis often have English UI settings).
- Expect the Search Terms report to show many irrelevant "photos of designed interiors" searches at first. Daily or every-other-day negative pruning in the first two weeks is the single most important management task.

### Gaps
- No verified source on how Google handles Hebrew prefixes (ה/ב/ל/ו/ש) as close variants for negatives. Conservatively, assume negatives do not expand to variants and list key forms explicitly.

## 3. Conversion tracking: WhatsApp clicks, calls, forms (WordPress)

### Takeaway
Before launch, set up at least one primary conversion, **"click on WhatsApp link (wa.me / api.whatsapp.com)"**, plus phone-click and form-submit conversions. Use Google Tag Manager on WordPress, or the Google tag with a click event. Without conversions you can't judge the test, and conversion-based bidding has nothing to learn from. So start with **Manual CPC or Maximize Clicks with a max CPC cap**, and switch to Maximize Conversions only after about 15+ conversions a month.

### Cited Findings
- Google supports tracking clicks on a website button or link as conversions, for example via an onclick snippet that passes the link (website or tel:) to the conversion function. — [Google Ads Help: Track clicks on your website as conversions](https://support.google.com/google-ads/answer/6331304?hl=en)
- Google also documents tracking phone-number clicks on a mobile site, and call assets with call reporting. — [Google Ads Help: Track phone number clicks on a mobile website](https://support.google.com/adwords/answer/6095878?hl=en)
- The current general setup flow for web conversions: [Google Ads Help: Set up your web conversions](https://support.google.com/google-ads/answer/16560108?hl=en); [Set up conversion tracking for your website](https://support.google.com/google-ads/answer/12216226)
- GTM method (third-party guide, 2026): a Click - Just Links trigger where Click URL matches RegEx `wa\.me|api\.whatsapp\.com|web\.whatsapp\.com`, firing a Google Ads Conversion Tracking tag (Conversion ID + Label) and/or a GA4 event. Test in GTM Preview, confirm in GA4 Realtime, then import the GA4 key event into Google Ads or use the native Ads tag. — [boei.help: Track WhatsApp button clicks in GTM & GA4 (2026)](https://boei.help/blog/track-whatsapp-clicks-google-tag-manager/); [respond.io guide](https://respond.io/help/capture-leads/how-to-attribute-whatsapp-conversations-to-non-meta-ads)
- Limitation: a WhatsApp click is not a real conversation. Pre-filled text does not sync to Google Ads or GA4, so linking chats to clicks needs extra steps. — [respond.io](https://respond.io/help/capture-leads/how-to-attribute-whatsapp-conversations-to-non-meta-ads)
- **Native WhatsApp "message assets"** (click-to-WhatsApp button on Search ads): Google says they are "currently in beta". They work with Search and PMax and require advertiser verification, a good policy history, an eligible vertical, a WhatsApp Business number and a headline that doesn't mention the messaging platform. "New advertisers may see temporarily limited impressions." Earlier reports said availability was limited to Brazil and India. Availability in Israel was not confirmed. — [Google Ads Help: About message assets](https://support.google.com/google-ads/answer/14888522?hl=en); [SERoundtable](https://www.seroundtable.com/google-ads-click-to-whatsapp-message-assets-37818.html)
- **Bidding without data:** Google says Maximize Clicks suits new campaigns lacking conversion data. You can set a max CPC bid limit so you "never pay more than what you are comfortable with", but limits set too low may stop the strategy reaching its goal. Manual CPC is the alternative for full control. — [Google Ads Help: About Maximize clicks](https://support.google.com/google-ads/answer/6268626?hl=en)
- **Smart Bidding learning:** it "can take up to around 50 conversion events or 3 conversion cycles" for the bid strategy to calibrate. The "Learning" status label itself lasts at most about 7 days. Learning does not apply to Manual CPC. — [Google Ads Help: Duration of the learning period](https://support.google.com/google-ads/answer/13020501)
- Gales: Target ROAS works best with about 60-90 conversions a month. She has seen it work at about 15 a month but slowly. Micro-conversions can feed Smart Bidding when volume is low. — [Inside Google Ads ep. 46](https://www.buzzsprout.com/2295853/16217074/transcript)

### Inferences
- Recommended conversion set for Elad:
  1. **Primary:** WhatsApp click (GTM trigger on wa.me / api.whatsapp.com links). Count "one" per click, not "every".
  2. **Primary:** tel: click and calls from call assets (only if he wants calls; he prefers WhatsApp).
  3. **Primary:** contact form submit (thank-you page or form-submit event), if the site has a form.
  4. **Secondary (observation only):** 2+ project pages viewed, or 60 seconds on site, as a micro-conversion signal.
- **Ground truth sits in the CRM:** a WhatsApp click does not equal a lead. The real metric is the WhatsApp conversations that mention Google and get logged in the CRM with source "google ads". Add a CRM source option for Google and ask each new lead how they found him. This mirrors how the Meta campaign is judged today.
- **Bidding plan:** Weeks 1-3 use Maximize Clicks with a max CPC cap (set from the Keyword Planner range, for example the low-to-mid range for the main terms) or Manual CPC. Consider Maximize Conversions only once there are about 15+ tracked WhatsApp clicks a month. With 1,500 ILS that will probably never happen inside the credit period.
- Avoid letting Google "auto-create" conversions from GA4 page views or "engaged sessions" as primary goals. They inflate numbers and mislead automated bidding.

### Gaps
- Could not confirm whether message assets (click-to-WhatsApp) are open to Israeli advertisers in Dec 2026. Check in the account under Assets > + > Message.
- Did not verify whether eladgrubner.co.il already has GTM, GA4 or a Google tag, or what WhatsApp button plugin it uses. The trigger CSS or URL depends on that.

## 4. Landing page requirements

### Takeaway
Send ad traffic to a **dedicated page for designers and architects**, not the homepage or a single blog post. The page needs a fast mobile load, RTL Hebrew, a short promise, the best 6-12 project images, who it's for, a 3-step process, social proof (designer names and quotes), and one sticky WhatsApp CTA that is tracked.

### Cited Findings
- Smart campaigns allow only one landing page per campaign. Search supports multiple. — [Google Ads Help: Compare Smart campaigns](https://support.google.com/google-ads/answer/7652853?hl=en)
- Practitioner view on small budgets: "Fewer clicks, better clicks." A "tight build" matters more than the campaign type. — [Claire Jarrett, 3 Jul 2026](https://clairejarrett.com/you-cant-test-google-ads-on-a-budget-that-was-never-going-to-work/)

### Inferences
- These points are general CRO practice applied to his niche; I fetched no landing-page study for this run.
  - **Above the fold (mobile):** one strong wide interior shot, a headline speaking to designers (for example, photography that shows the project the way you designed it), a single WhatsApp button, and a sticky WhatsApp button on scroll.
  - **Who it's for:** interior designers, architects, kitchen and furniture suppliers. This matches search intent and helps Quality Score.
  - **Portfolio:** 6-12 wide, full-space images (consistent with Elad's own rule of showing whole spaces), lazy-loaded and compressed WebP. Link to 2-3 full project posts.
  - **Process:** a short explanation of what a shoot day includes, delivery time, and usage rights for designers and suppliers. Whether to show "from 2,000 ILS + VAT" should be tested. Showing a price filters out low-budget inquiries, which suits a 50-100 ILS a day budget.
  - **Proof:** designer names and logos with a short quote, and Google reviews if any.
  - **Tech:** check mobile speed in PageSpeed Insights (heavy photo pages on WordPress are often slow). Turn off popups. Make sure the WhatsApp link has a pre-filled message and that GTM tracks it.
- The homepage is usually too general. Blog project posts are good SEO assets but have no clear CTA, so they are weaker as ad landing pages.

### Gaps
- No live audit of eladgrubner.co.il speed or structure was done in this research.

## 5. Ad assets

### Takeaway
Use 1-2 responsive search ads per ad group with 10-15 headlines in Hebrew. Add sitelinks (portfolio, for designers, process, contact), callouts, structured snippets (service types), image assets (his own photos, which matter a lot for a photographer), a call asset (optional) and a location asset linked to his Google Business Profile.

### Cited Findings
- Message assets (WhatsApp button on RSAs) exist in beta. The headline must not mention the messaging platform. — [Google Ads Help: About message assets](https://support.google.com/google-ads/answer/14888522?hl=en)
- Phone-click and call tracking is supported for mobile and call assets. — [Google Ads Help: Track phone number clicks](https://support.google.com/adwords/answer/6095878?hl=en)

### Inferences
- **RSA headline ideas** (Hebrew, gender-neutral where possible, avoiding exaggerated claims): "צלם אדריכלות ועיצוב פנים", "צילום פרויקטים למעצבות פנים", "תמונות שמראות את החלל כולו", "אלעד גרובנר - צילום פנים", "תיק עבודות של עשרות פרויקטים", "יום צילום מסודר, תוצאה לתיק העבודות", "שליחת וואטסאפ ותיאום מהיר".
- **Image assets:** use real wide interior shots (square 1:1 and landscape 1.91:1). Google requires eligibility, and new accounts may not get image assets at first; not verified.
- **Location asset:** link his Google Business Profile so the address and reviews show in ads.
- Don't use dynamic keyword insertion with Hebrew keyword variants; it produces awkward grammar.

### Gaps
- I didn't fetch Google's current image-asset eligibility rules for new advertisers (historically there were account-history requirements).

## 6. Test duration, data needed, stop or continue rule

### Takeaway
The 1,500 ILS credit buys a test of about **4-6 weeks at about 35-50 ILS a day**, rather than 15 days at 100. That is enough to learn whether real searches exist and whether designers reply on WhatsApp, but not enough for Smart Bidding to learn. Judge by real leads in the CRM, not by clicks.

### Cited Findings
- Rule of thumb: get at least about **10 clicks a day**, setting the daily budget as about 10x the expected CPC from Keyword Planner. Run ads only if you can keep that up "for at least two months." — [Inside Google Ads ep. 46](https://www.buzzsprout.com/2295853/16217074/transcript)
- A budget that is too small to compete cannot be fairly tested ("You can't test Google Ads on a budget that was never going to work"). — [Claire Jarrett, Jul 2026](https://clairejarrett.com/you-cant-test-google-ads-on-a-budget-that-was-never-going-to-work/)
- Google gives no click threshold for judging a keyword. It advises small bid changes and reviewing clicks and conversions before editing again. — [Google Ads Help: Evaluate and optimize your bids](https://support.google.com/google-ads/answer/7085711)
- PMax lead-gen learning: up to 6 weeks with low volume. Smart Bidding: up to about 50 conversions or 3 conversion cycles. — [Google PMax lead-gen](https://support.google.com/google-ads/answer/13775965?hl=en); [Google learning period](https://support.google.com/google-ads/answer/13020501)
- **The credit is not free upfront.** Google's new-advertiser promotions typically require a set amount of spend within 60 days, then there is a verification period of up to 35 days, and the credit expires 60 days after it is applied. One credit per customer. Terms vary by billing country, and the Israel terms page was not readable. A third-party page listed Israel as "spend USD 300 in 60 days, get USD 300". Unverified. — [Google Ads Help: What is a promotion?](https://support.google.com/google-ads/answer/16463965?hl=en); [Google coupon terms](https://www.google.com/ads/coupons/terms); [Hostinger promo terms (third-party)](https://www.hostinger.com/support/hostinger-google-ads-promotional-terms-and-conditions/)

### Inferences
- **Realistic math (assumed CPC, to be checked in Keyword Planner):** if niche Hebrew CPC is about 3-8 ILS, then 40 ILS a day gives about 5-13 clicks a day, or about 150-350 clicks per 1,500 ILS. At a 3-8% click-to-WhatsApp rate that is about 5-25 WhatsApp clicks, and perhaps 2-8 real designer conversations. The CPC and rate figures are illustrative, not sourced.
- **Simple decision rule:**
  - **After 7 days:** if impressions are under about 100 a week, search volume is too low and the channel isn't viable. Stop, or widen the keywords once. If there are clicks but most search terms are irrelevant, add negatives and continue.
  - **After about 3-4 weeks or about 150 clicks:** if WhatsApp clicks are 0-1, stop and check the landing page and tracking. If there are 1+ relevant designer conversations, continue to the end of the credit.
  - **At the end of the credit:** compare cost per real conversation and quality against Meta (logged in the CRM). Continue with his own money only if Google brought at least 1-2 serious designer inquiries. Because of his slow sales cycle (2-3+ weeks), judge on lead quality, not closed deals.
- Before committing, read the exact credit terms inside the account: how much must be spent, by when, and when the credit applies. The credit may only arrive after he has spent his own 1,500 ILS.

### Gaps
- Actual Israeli Hebrew CPCs for these keywords: unknown.
- Exact Israel promotion terms for this specific offer: unverified.

## 7. Alternatives that may work better for this niche (brief)

### Takeaway
For a niche B2B photographer, low-cost organic Google channels — **Google Business Profile with reviews from designers**, and **SEO on project posts** naming the designer and location — likely give a better return than paid search. Remarketing comes later. Pinterest is a reasonable secondary SEO-like channel for an interior portfolio, but is unproven here.

### Cited Findings
- Whitespark's 2026 Local Search Ranking Factors (expert survey, Nov 2025) puts review signals near the top: star rating, number of reviews with text, recency and a steady flow, keywords and photos in reviews. Services listed in GBP "now directly impact rankings", and negative reviews hurt less than having none. A 4.7+ rating target is suggested. Whitespark sells GBP services, so weigh accordingly. — [Whitespark LSRF](https://whitespark.ca/local-search-ranking-factors/); [Uberall summary](https://uberall.com/en-us/resources/local-beat/master-local-seo-whitespark); [Whitespark GBP tier list](https://whitespark.ca/blog/how-to-outrank-99-of-local-competitors-google-business-profile-tier-list/)
- Gales: a business not ready for ads should focus on organic growth first. — [Inside Google Ads ep. 46](https://www.buzzsprout.com/2295853/16217074/transcript)

### Inferences
- **Google Business Profile:** category "Photographer", with "Architectural photography" and "Interior photography" listed in Services. Upload weekly project photos (Metricool already schedules GBP posts in this project's pipeline) and ask each satisfied designer for a written Google review that mentions "צילום עיצוב פנים".
- **SEO:** each project post should name the designer, city and space type, plus alt text. This builds long-tail ranking for "מעצבת פנים + city" searches, where designers also check credits.
- **Remarketing:** after Google tags are on the site, build audiences now so they are ready later. Run YouTube or Display remarketing only once there is enough traffic.
- **Pinterest:** interior imagery performs well there, but there is no evidence for Israeli B2B lead generation. It's low priority.

### Gaps
- No Israel-specific data comparing GBP or SEO leads with paid search for B2B creative services.
