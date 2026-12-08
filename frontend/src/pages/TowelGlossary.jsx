import { useMemo } from 'react';
import Link from '@/components/Link/Link';
import SEO from '@/components/SEO/SEO';
import PageIntro from '@/components/PageIntro/PageIntro';
import ScrollReveal from '@/components/ScrollReveal/ScrollReveal';
import SectionHeading from '@/components/SectionHeading/SectionHeading';
import CTASection from '@/components/CTASection/CTASection';
import { GLOSSARY, glossaryId } from '@/data/towelGlossary';
import styles from './TowelGlossary.module.css';

// A reference page meant to be linked to: every term has its own anchor,
// and the page says so. See data/towelGlossary.js for the rules on what
// may go in it.

const BREADCRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Export', href: '/export' },
  { label: 'Towel glossary' },
];

export default function TowelGlossary() {
  const terms = useMemo(
    () => [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'en')),
    []
  );

  // One heading per starting letter, and the letter bar above links to them.
  const groups = useMemo(() => {
    const byLetter = new Map();
    terms.forEach((t) => {
      const letter = t.term[0].toUpperCase();
      if (!byLetter.has(letter)) byLetter.set(letter, []);
      byLetter.get(letter).push(t);
    });
    return [...byLetter.entries()];
  }, [terms]);

  return (
    <>
      <SEO
        title="Towel Glossary: Terms Buyers Meet, Explained"
        description="A plain-English glossary of towel terms for buyers and students: GSM, terry, pile, ring-spun, lab dip, AQL, FOB and more, each with a link to a full guide."
        breadcrumbs={BREADCRUMBS}
      />

      <PageIntro
        eyebrow="Reference"
        title="Towel glossary."
        lead={`${terms.length} terms a buyer meets on a towel quotation, spec sheet or shipping document, each explained in two or three plain sentences.`}
        breadcrumbs={BREADCRUMBS}
      />

      <section className={`section section--spacious ${styles.section}`}>
        <div className="container">
          <nav className={styles.letters} aria-label="Jump to letter">
            {groups.map(([letter]) => (
              <a key={letter} href={`#letter-${letter}`}>{letter}</a>
            ))}
          </nav>

          <p className={styles.note}>
            Each term has its own link: copy it from the term&rsquo;s heading, for example{' '}
            <a href="#gsm">#gsm</a>. Teachers, students and writers are welcome to link to any
            definition.
          </p>

          {groups.map(([letter, items]) => (
            <div key={letter} className={styles.group}>
              <h2 id={`letter-${letter}`} className={styles.letter}>{letter}</h2>
              <dl className={styles.list}>
                {items.map((t) => {
                  const id = glossaryId(t.term);
                  return (
                    <div key={id} id={id} className={styles.item}>
                      <dt>
                        <a href={`#${id}`} className={styles.anchor}>{t.term}</a>
                      </dt>
                      <dd>
                        <p>{t.def}</p>
                        {t.guide && (
                          <p className={styles.more}>
                            <Link to={t.guide}>More on {t.term.replace(/\s*\(.*\)$/, '')}</Link>
                          </p>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className={`section ${styles.toolsSection}`}>
        <div className="container">
          <ScrollReveal>
            <SectionHeading eyebrow="Free tools" title="Put the terms to work." />
          </ScrollReveal>
          <ul className={styles.tools}>
            <li><Link to="/tools/towel-container-calculator">Towel container loading and weight calculator</Link></li>
            <li><Link to="/tools/towel-quotation-comparison">Towel quotation comparison tool</Link></li>
            <li><Link to="/updates">All buyer guides</Link></li>
          </ul>
        </div>
      </section>

      <CTASection
        eyebrow="Ready to specify"
        title="Send us your specification."
        lead="Tell us the product, size, GSM, quantity and destination port. Our export team replies within 24 hours with an FOB quotation, and a sample is approved before bulk production."
        emailSubject="Towel specification enquiry — Kiran Global Exports"
        primaryHref="/contact"
        primaryLabel="Contact Our Export Team"
        secondaryHref="/collections"
        secondaryLabel="Browse Collections"
        note="Typical response within 24 hours"
      />
    </>
  );
}
