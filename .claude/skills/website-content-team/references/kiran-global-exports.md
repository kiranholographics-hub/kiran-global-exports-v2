# Kiran Global Exports: site facts and hard rules

Read this before writing anything for www.kiranglobal-exports.com. It overrides the general defaults where they differ.

## The business

- **Towels are the core business** (owner, 31 Dec 2026: "hum sirf towels mai hi zyada kaam karte hai"). Choose towel topics and towel buyer pages first; write linen content only when the owner asks for it.
- B2B exporter of cotton towels and cotton linen from India. Buyers: importers, hotel groups, distributors, private-label brands, spas. Not retail customers.
- Towels are woven by the partner mill **V P Mundada, Solapur**. Linen (bed sheets, table linen, aprons, cushion covers) comes from **Cotonex, Karur**.
- Certifications: state only what the site already states. **GOTS applies only to Cotonex organic linen, never to towels.**
- Product facts come only from `frontend/src/data/towelCatalog.js`, `frontend/src/data/linenCatalog.js` and the existing landing pages in `frontend/src/data/seoLandingPages.js`. If a fact is not there, mark it [CONFIRM: ...] and leave it out of the published copy.
- Never state lead times, capacity, prices, MOQ figures, bath-sheet sizes, customer names, testimonials or test results unless the business has supplied them.
- Zero-twist towels are not for commercial tunnel laundering.
- Never claim that towels and linen from the two mills match in shade.

## Language and tone

- Site copy: British English, plain and specific, for a buyer writing a specification. No hype.
- Conversation with the owner and staff: short Hinglish.

## Where content goes in this repo

| Page type | Where | Notes |
|---|---|---|
| Buyer guide or blog | `content-drafts/NN-slug.md` | Front matter `title`, `slug`, `excerpt`, `published: true`. The title is the H1 and the SEO title, so keep it at most 60 characters. The excerpt is the meta description, at most 155. |
| Product or buyer landing page | `frontend/src/data/seoLandingPages.js` | `seoTitle` ≤ 60, `seoDescription` ≤ 155, then heading, lead, intro, FAQs. Test translated routes (/ar/...) if the page has translations. |
| Staff checklist | `content-checklists/NN-slug.md` | Never inside `content-drafts/`: every `.md` there is published. |

Guide bodies support only: paragraphs, `## ` subheadings, `- ` lists, `|` tables and `**bold**`. No `###`, links or images. Write FAQs as a `## Frequently asked questions` section with each question in **bold** at the start of its paragraph.

After writing a guide: add it to `ARTICLE_GUIDES` in `frontend/src/data/articleGuides.js` with 3–5 related landing pages, add live checks in `.github/workflows/verify-live.yml`, log it in `content-drafts/CALENDAR.md`, then publish dry run → publish → one deploy → verify-live.

## Which writers fit this site

- Buyer guides: 1 SEO Blog + 2 How-To Guide, with 21 Fashion and Lifestyle (home textiles) for product detail.
- Landing pages: 5 Service Page or 7 Product Description.
- Regulations (labelling, customs, HS codes): add 18 Legal and Compliance, and put "needs review by a qualified person" in the checklist.
- Never use 10 Local SEO for city pages: the site does not build one page per city.

## Volume

One or two well-researched pieces per working day at most. Never more than 5 in a batch without the owner's review.
