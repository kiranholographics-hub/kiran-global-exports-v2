# SEO audit (30 Dec 2026): what has been done

Source: ACTION-PLAN.md and the full audit report. Recheck date: 29 January 2027.

## Week 1: done in code (31 Dec 2026)

| # | Task | What changed |
|---|---|---|
| 4 | Four linen links opened the home page | Product cards now link linen items to `/linen/<subcategory>/<product>/`. All 15 old flat addresses (`/linen/cotton-curtains/` etc.) 301-redirect to the right page in `.htaccess`. |
| 5 | "What we manufacture" on 52 pages | Now "What we supply." in English and the 6 translations. The chat helper's "We manufacture" is now "We supply". |
| 6 | Long titles | Home: "Cotton Towel Exporter from India \| Kiran Global Exports" (55). Towel and linen category pages: "<Category> Supplier from India", with a fuller description. Guide titles not changed yet: that needs your OK, because a guide title is also its H1. |
| 7 | Product offers without a price | `offers` removed from the product markup. No price invented. |
| 8 | Company markup in two blocks | One Organization block now, with a description naming the partner mill. `sameAs` stays empty until you send real profile links. |
| 9 | Missing video poster | Poster now points to the `.webp` file. The homepage social image also points to an image that exists. |
| 11 | Pictures too large | 25 images recompressed: 12.7 MB down to 6.1 MB. The hero poster went from 504 KB to 269 KB. |
| 12 | Oshibori page had no markup | Robots tag, Open Graph title, description and image, WebPage and breadcrumb markup, and links to the Oshibori specification page and the main site. |
| 3 | First screen did not say what you sell | The heading "Cotton Towels, Bathrobes & Hotel Linen for Importers Worldwide" now shows over the video on phone and desktop (owner's OK, 31 Dec). |
| 2 (part) | IEC claims did not agree | The About page now says, in all 8 languages, that Kiran Global Exports holds its own IEC, matching the certifications section and the Jaipur page (owner confirmed, 31 Dec). |
| 2 (part) | "22+ years" did not match a partnership from January 2025 | Every "22+ years" stat (home, export page, market pages) now reads "50+ years weaving at our partner mill" or "Mill weaving since 1972", which the site already states. Owner: "jo change karne hai karo", 31 Dec. If the company's own export start year is confirmed later, it can be added as its own fact. |
| 13 | First picture loads late | Already handled: the first product image is eager and category grids load the first two eagerly. No change needed. |

## Needs a decision or a fact from you

| # | Task | What is needed |
|---|---|---|
| 8 | Profile links for the company markup | Real LinkedIn, FIEO, IndiaMART or other profile URLs. |
| — | Number of countries supplied | Only if you want it stated. |

## URGENT: site blocked outside the allowed country (found 1 Jan 2027)

Since about 11:20 UTC on 31 Dec 2026 Hostinger CDN answers every request from outside the allowed country with `403` and the body "Your country is not allowed to access this resource" (`server: hcdn`, edge `phx` = Phoenix, USA). It happens for a normal browser, for Googlebot and for robots.txt. Googlebot crawls from the USA, so Google cannot read the site, and buyers abroad cannot open it. Visitors in India still see it, which is why it looks fine from the office.

Fix (owner, hPanel): Websites > kiranglobal-exports.com > Performance > CDN > Manage > Traffic blocking. Remove every country from BOTH "Allow only specific countries" and "Block specific countries", and save. If the rule cannot be found, turn Hostinger CDN off for now (Performance > CDN), or ask Hostinger support to remove the country rule. Then Search Console > URL Inspection > Test live URL on the home page.

## Main website: decided

The owner confirmed on 31 Dec 2026 that **www.kiranglobal-exports.com is the main website**. The old site, www.kiranglobalexports.com, stays for Google Maps and phone enquiries, but its facts must match the main site. To do on the old site (owner, in NowFloats):

- Remove "established in 2002" until the true start year is confirmed, and remove "100% In-House-Made": the towels are woven by the partner mill.
- Use the same line as the main site: "Kiran Global Exports, Jaipur, India: exporter of cotton towels, bathrobes and hotel linen woven by partner mill V P Mundada, Solapur."
- Add a clear link to https://www.kiranglobal-exports.com on the home page and in every post.
- Use the same name, phone and email as the main site.

## Weeks 2 to 8: not started

- Home page video weight (load only the phone video on phones, compress under 2 MB)
- Translated menus linking to English-only pages
- Country page pairs (`/usa/` and `/export/usa-cotton-towel-supplier/`) to merge
- 21 thin category pages to expand with 150–300 useful words each
- Internal links to pages that have only one link
- Older articles linked but not in the sitemap
- Off-site profiles (LinkedIn, FIEO, directories) with the same facts
- Fixed width and height on images (week 1 #10): needs each image's size stored with it; not done yet
