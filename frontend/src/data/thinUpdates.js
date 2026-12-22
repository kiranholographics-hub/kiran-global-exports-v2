// Posts too short to be worth a search result. Most posts written in /hq
// run 80-200 words: a title, a few bullets and the contact line. Search
// Console lists 63 pages as "Discovered - currently not indexed", and a
// site with many pages that say little is crawled and trusted less as a
// whole, the full guides and landing pages included.
//
// A short post stays online and in the updates list, but asks Google not
// to index it ("noindex, follow": its links still count) and leaves the
// sitemap and llms.txt. Once a post is expanded past the limit in /hq it
// becomes indexable again on the next deploy, with nothing to edit here.
//
// Plain JavaScript with no imports, because generate-seo-files.js reads it
// in Node as well.

export const MIN_INDEXED_WORDS = 250;

/** Number of words in a post's body. */
export function wordCount(body) {
  return String(body || '').split(/\s+/).filter(Boolean).length;
}

/** True when a post is too short to be indexed on its own. */
export function isThinUpdate(update) {
  return wordCount(update && update.body) < MIN_INDEXED_WORDS;
}
