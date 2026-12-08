// Towel glossary: the terms a buyer meets on a towel quotation, spec sheet
// or shipping document, each in two or three plain sentences.
//
// Written as a page other sites can link to (a teacher, a student, a
// sourcing blog explaining "what is GSM"), so every term has its own
// anchor: /resources/towel-glossary#gsm. Where one of our guides explains
// the term properly, `guide` points to it.
//
// Rules for adding a term: general industry definitions only, no figures
// about our own products, and no certification claimed for us. Plain
// JavaScript, no imports, so the build scripts can read it too.

export const GLOSSARY = [
  {
    term: 'Absorbency',
    def: 'How quickly and how much water a towel takes up. New towels often absorb poorly because of softeners and finishes left on the cotton; absorbency usually improves after the first washes and can be tested by a lab.',
    guide: '/updates/why-new-towels-dont-absorb-and-how-to-specify-absorbency',
  },
  {
    term: 'AQL (Acceptable Quality Limit)',
    def: 'A sampling system, set out in ISO 2859-1, used in pre-shipment inspection. It tells the inspector how many pieces to check from an order and how many defects of each class are allowed before the lot fails.',
    guide: '/updates/pre-shipment-inspection-for-a-towel-order',
  },
  {
    term: 'Bath mat',
    def: 'A heavy terry or woven mat placed on the floor outside a bath or shower. Hotel bath mats are usually heavier than the towels in the same set and often carry the same border.',
  },
  {
    term: 'Bath sheet',
    def: 'A towel larger than a bath towel, used to wrap the whole body. Sizes differ between markets and suppliers, so a specification should give the finished size in centimetres rather than the name alone.',
  },
  {
    term: 'Bill of lading',
    def: 'The document issued by the shipping line for goods carried by sea. It is a receipt for the cargo, evidence of the contract of carriage and, in its original negotiable form, a document of title to the goods.',
    guide: '/updates/export-documents-for-a-towel-shipment-from-india',
  },
  {
    term: 'Border',
    def: 'A band woven across the towel near each end, plain or patterned, often called a dobby border. Hotels use borders so staff can tell sizes apart at a glance; because it is woven, a border does not fade or peel.',
    guide: '/solutions/dobby-border-towel-manufacturer',
  },
  {
    term: 'Carded cotton',
    def: 'Cotton that has been opened, cleaned and passed through carding rollers that untangle the fibres, but not combed. It keeps more short fibre than combed cotton, so it is cheaper and sheds more lint.',
    guide: '/updates/combed-carded-ringspun-cotton-towel-yarn',
  },
  {
    term: 'Certificate of origin',
    def: 'A document stating the country where the goods were made. Customs authorities use it to apply the right duty, including any reduced rate under a trade agreement; it says nothing about quality.',
    guide: '/updates/what-a-certificate-of-origin-proves',
  },
  {
    term: 'CIF (Cost, Insurance and Freight)',
    def: 'An Incoterms rule under which the seller pays ocean freight and minimum insurance to the named destination port. The risk passes to the buyer when the goods are on board the vessel at the port of shipment.',
    guide: '/updates/choosing-an-incoterm-for-a-towel-container',
  },
  {
    term: 'Colourfastness',
    def: 'How well a dyed towel keeps its colour when it is washed, rubbed, exposed to light or to chlorine. It is measured by laboratory tests and graded on a scale, usually 1 to 5, where higher is better.',
    guide: '/updates/how-to-read-a-towel-test-report',
  },
  {
    term: 'Combed cotton',
    def: 'Cotton that has been carded and then combed to remove short fibres and remaining impurities. The yarn is smoother, stronger and sheds less lint than carded yarn, and costs more.',
    guide: '/updates/combed-carded-ringspun-cotton-towel-yarn',
  },
  {
    term: 'Commercial invoice',
    def: 'The seller’s invoice for an export shipment, listing the goods, quantities, prices and trade terms. Customs uses it to value the goods, so it must agree with the packing list and the other documents.',
    guide: '/updates/export-documents-for-a-towel-shipment-from-india',
  },
  {
    term: 'Container (20ft, 40ft, 40ft high-cube)',
    def: 'The standard steel boxes used for sea freight. Towels fill a container by volume long before they reach its weight limit, so the carton size and how tightly the towels are packed decide how many fit.',
    guide: '/tools/towel-container-calculator',
  },
  {
    term: 'Cotton origin names',
    def: 'Names such as Egyptian, Pima, Supima or Indian cotton that describe where, or from which variety, the cotton was grown. Some are protected trademarks with their own verification, and the name alone says little about the finished towel.',
    guide: '/updates/cotton-origin-names-on-a-towel-quote',
  },
  {
    term: 'Defect classes',
    def: 'The grouping of faults found at inspection into critical, major and minor. The class decides how many of each fault an AQL inspection allows, so buyer and supplier should agree the list before production.',
    guide: '/updates/towel-defects-explained-and-how-to-classify-them',
  },
  {
    term: 'Dobby',
    def: 'A loom attachment, or the weave it makes, that lifts warp threads in small repeating patterns. On towels it is mostly used for borders and simple geometric designs; larger designs need jacquard.',
    guide: '/solutions/dobby-border-towel-manufacturer',
  },
  {
    term: 'Face towel',
    def: 'The smallest towel in a set, a small square used for the face and hands, also called a washcloth or face cloth. As with every towel, give the finished size in a specification.',
  },
  {
    term: 'FCA (Free Carrier)',
    def: 'An Incoterms rule under which the seller delivers the goods to the carrier named by the buyer, for example at a container depot. It is the rule usually recommended for container shipments, though FOB is still widely used.',
    guide: '/updates/choosing-an-incoterm-for-a-towel-container',
  },
  {
    term: 'FOB (Free On Board)',
    def: 'An Incoterms rule under which the seller delivers the goods on board the vessel at the named port of shipment. From there the buyer pays the ocean freight and insurance and carries the risk.',
    guide: '/updates/what-fob-actually-means-when-buying-towels-from-india',
  },
  {
    term: 'GOTS (Global Organic Textile Standard)',
    def: 'A certification for textiles made from organic fibre that covers the whole processing chain, including social and environmental criteria. Each site in the chain needs its own certificate, and goods need a transaction certificate to be sold as GOTS.',
    guide: '/updates/oeko-tex-gots-bsci-iso-what-each-certification-actually-means',
  },
  {
    term: 'Greige (grey) cloth',
    def: 'Woven towelling as it comes off the loom, before scouring, bleaching, dyeing and finishing. It is stiff, still contains size and natural waxes, and absorbs little water.',
  },
  {
    term: 'Ground warp',
    def: 'The warp yarns that, woven with the weft, form the flat base fabric of a terry towel. They are held at high tension on the loom and give the towel its strength; the loops are formed by a separate pile warp.',
    guide: '/updates/terry-towel-pile-loops-pick-count-and-pile-height',
  },
  {
    term: 'GSM (grams per square metre)',
    def: 'The weight of one square metre of the towel, the figure most towel specifications start from. It does not describe the yarn, the loop height or the finished size, so two towels of the same GSM can feel quite different.',
    guide: '/updates/hotel-towel-gsm-guide',
  },
  {
    term: 'Hand towel',
    def: 'A mid-sized towel used for drying hands, larger than a face towel and smaller than a bath towel. In hotel sets it usually carries the same border as the bath towel.',
  },
  {
    term: 'Hem',
    def: 'The folded and stitched finish at the cut ends of a towel. A double-stitched hem lasts longer in commercial laundering; the long sides are usually finished on the loom as selvedges instead.',
  },
  {
    term: 'HS code',
    def: 'The Harmonized System number customs uses to classify goods. Cotton terry towels fall under subheading 6302.60; the digits after the first six, and the duty, are set by each importing country.',
    guide: '/updates/hs-code-for-towels-what-the-code-covers-and-how-to-confirm-it',
  },
  {
    term: 'Incoterms',
    def: 'The set of trade terms published by the International Chamber of Commerce, such as FOB, FCA, CFR, CIF and DAP. Each states where the seller’s costs and risk end and the buyer’s begin.',
    guide: '/updates/choosing-an-incoterm-for-a-towel-container',
  },
  {
    term: 'Jacquard',
    def: 'A loom mechanism that controls warp threads individually, so a full pattern, a logo or a name can be woven into the towel itself rather than printed or embroidered on it.',
    guide: '/towels/jacquard',
  },
  {
    term: 'Lab dip',
    def: 'A small piece of cloth dyed to the target colour and sent to the buyer for approval before bulk dyeing. The approved lab dip becomes the colour reference for the order and for every reorder.',
    guide: '/updates/lab-dip-and-colour-matching-explained',
  },
  {
    term: 'Lint',
    def: 'Loose fibre that comes off a towel, mostly in its first washes. Short fibres in the yarn are the main cause, which is why combed yarn sheds less than carded or open-end yarn.',
    guide: '/updates/combed-carded-ringspun-cotton-towel-yarn',
  },
  {
    term: 'MOQ (minimum order quantity)',
    def: 'The smallest order a manufacturer will accept for a product. It depends on how much set-up a product needs, such as a new dye lot, a jacquard design or custom packaging, and is often quoted per colour or per design.',
    guide: '/updates/towel-minimum-order-quantity-explained',
  },
  {
    term: 'OEKO-TEX STANDARD 100',
    def: 'A product label showing that a textile has been tested for a list of harmful substances. The certificate covers named articles from a named holder, so a buyer should check that it covers the product being bought.',
    guide: '/updates/oeko-tex-gots-bsci-iso-what-each-certification-actually-means',
  },
  {
    term: 'Open-end (rotor) yarn',
    def: 'Yarn spun by feeding fibre into a fast-spinning rotor. It is quicker and cheaper to make than ring-spun yarn and can use shorter fibre, but it is bulkier, more uneven and usually feels harsher.',
    guide: '/updates/combed-carded-ringspun-cotton-towel-yarn',
  },
  {
    term: 'Packing list',
    def: 'The document that lists what is in each carton of a shipment: product, quantity, carton numbers, dimensions and weights. It must match the commercial invoice and the cartons themselves.',
    guide: '/updates/export-documents-for-a-towel-shipment-from-india',
  },
  {
    term: 'Par level',
    def: 'The number of complete sets of each towel a hotel keeps per room, so that one set is in the room while others are in the laundry or on the shelf. Rooms × items per room × par level gives the stock to hold.',
    guide: '/updates/how-many-towels-does-a-hotel-need-par-levels-and-quantity',
  },
  {
    term: 'Pick (picks per inch)',
    def: 'One pass of weft yarn across the loom. The number of picks per inch or per centimetre is a measure of how densely a towel is woven, and it affects how firmly the loops are held.',
    guide: '/updates/terry-towel-pile-loops-pick-count-and-pile-height',
  },
  {
    term: 'Piece-dyed',
    def: 'Dyed after weaving, as finished cloth. It gives an even single colour and is common for plain hotel and retail towels; patterns in several colours need yarn-dyed towelling instead.',
    guide: '/updates/yarn-dyed-or-piece-dyed-towels-what-the-dyeing-method-changes',
  },
  {
    term: 'Pile',
    def: 'The loops on the surface of a terry towel, formed by the pile warp. The pile does most of the drying, and its height and density decide much of how the towel feels.',
    guide: '/updates/terry-towel-pile-loops-pick-count-and-pile-height',
  },
  {
    term: 'Ply (single, two-ply)',
    def: 'Whether a yarn is one strand or two strands twisted together. Two-ply pile is stronger and fuller; single-ply pile can feel softer and dries faster.',
    guide: '/updates/combed-carded-ringspun-cotton-towel-yarn',
  },
  {
    term: 'Pre-shipment sample',
    def: 'A sample taken from bulk production and sent to the buyer before the goods ship, to confirm that bulk matches the approved sample. It differs from the development sample approved before production.',
    guide: '/updates/reading-a-pre-shipment-sample-properly',
  },
  {
    term: 'Private label',
    def: 'Goods made to a buyer’s own specification and sold under the buyer’s brand. White label, by contrast, is a standard product that several buyers can rebrand.',
    guide: '/updates/private-label-vs-white-label',
  },
  {
    term: 'Ring-spun yarn',
    def: 'Yarn spun by drawing fibres out and twisting them continuously around a spindle. It is finer, stronger and softer than open-end yarn of the same weight, and slower and more costly to make.',
    guide: '/updates/combed-carded-ringspun-cotton-towel-yarn',
  },
  {
    term: 'Selvedge',
    def: 'The finished long edge of a woven fabric, made on the loom so that it does not fray. On a towel the selvedges run along the sides and the cut ends are hemmed.',
  },
  {
    term: 'Shrinkage',
    def: 'The reduction in length and width after washing, given as a percentage. Cotton towels shrink most in their first hot washes, so a buyer should check measurements after washing a sample and agree a limit.',
    guide: '/updates/how-to-read-a-towel-test-report',
  },
  {
    term: 'Sizing',
    def: 'A starch-based or synthetic coating applied to warp yarn to protect it from abrasion during weaving. It is washed out during processing; size left in the towel lowers absorbency.',
  },
  {
    term: 'Terry',
    def: 'A fabric with uncut loops on one or both faces, the construction of most bath towels. The loops increase the surface area that takes up water.',
    guide: '/updates/terry-vs-woven-towels',
  },
  {
    term: 'Three-pick terry',
    def: 'The common way terry loops are woven: the reed beats two picks only part of the way, then pushes all three into place together, which forces the slack pile warp up into loops.',
    guide: '/updates/terry-towel-pile-loops-pick-count-and-pile-height',
  },
  {
    term: 'Tolerance',
    def: 'The variation from a specified figure that buyer and supplier agree to accept, for example a percentage either side of the GSM or a few centimetres on the size. A figure without a tolerance cannot be checked fairly.',
    guide: '/updates/reading-a-towel-spec-sheet',
  },
  {
    term: 'Transaction certificate',
    def: 'A document issued under standards such as GOTS for a specific shipment, confirming that the goods in it are certified. A supplier’s scope certificate alone does not cover a particular order.',
    guide: '/updates/oeko-tex-gots-bsci-iso-what-each-certification-actually-means',
  },
  {
    term: 'Velour',
    def: 'Terry with the loops on one face sheared to a short, smooth, velvety pile. It looks and feels upmarket and takes printing and embroidery cleanly, but the sheared face absorbs less than looped terry.',
  },
  {
    term: 'Waffle weave',
    def: 'A flat weave with a raised grid of small square pockets, also called honeycomb. Waffle towels and robes are light, dry quickly and pack small, and absorb less than terry.',
    guide: '/updates/zero-twist-ringspun-waffle-which-towel-construction-suits-which-buyer',
  },
  {
    term: 'Weft',
    def: 'The yarn that runs across a woven fabric, from side to side, interlacing with the warp. In a terry towel the weft binds both the ground warp and the pile warp.',
  },
  {
    term: 'White label',
    def: 'A standard product, made the same way for several buyers, that each buyer sells under its own brand. Private label means the product itself is developed to one buyer’s specification.',
    guide: '/updates/private-label-vs-white-label',
  },
  {
    term: 'Yarn count',
    def: 'A number describing how thick a yarn is. Cotton is usually counted on the English system (Ne, written as 16s, 20s and so on), where a higher number means a finer yarn.',
    guide: '/updates/combed-carded-ringspun-cotton-towel-yarn',
  },
  {
    term: 'Yarn-dyed',
    def: 'Dyed as yarn, before weaving. It allows stripes, checks and multicolour jacquard patterns in the cloth, because each colour is already in the yarn before the loom.',
    guide: '/updates/yarn-dyed-or-piece-dyed-towels-what-the-dyeing-method-changes',
  },
  {
    term: 'Zero twist',
    def: 'Pile yarn spun with little or no twist, held together during weaving by a soluble yarn that is washed out afterwards. The loose fibre makes a very soft, absorbent towel that needs careful laundering.',
    guide: '/solutions/zero-twist-towel-manufacturer',
  },
];

/** The anchor for a term: lower case, words joined by hyphens. */
export function glossaryId(term) {
  return term
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
