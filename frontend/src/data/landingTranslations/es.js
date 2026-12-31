// Spanish copy for the country landing pages listed for 'es' in
// LOCALIZED_LANDING_PAGES (src/data/localeRoutes.js). A translation of the
// English pages in src/data/seoLandingPages.js, not new copy: every claim
// here is one the English page already makes.

export default {
  ui: {
    home: 'Inicio',
    sections: { export: 'Exportación', solutions: 'Soluciones' },
    meta: ['Directo de fábrica, FOB', '100 % algodón ringspun', 'Muestra primero'],
    whoWeSupply: 'A quién abastecemos',
    howEyebrow: 'Cómo abastecemos',
    howTitle: 'Fabricado según su especificación, en la propia fábrica.',
    rangeEyebrow: 'Gama de productos',
    rangeTitle: 'Qué suministramos.',
    cataloguePdf: 'Descargar nuestro catálogo de productos (PDF, en inglés)',
    catalogueOnline: 'Ver nuestro catálogo completo en línea (en inglés)',
    faqEyebrow: 'Preguntas frecuentes',
    faqTitle: 'Lo primero que nos preguntan los compradores.',
    relatedEyebrow: 'También abastecemos',
    relatedTitle: 'Otros mercados de habla hispana.',
    ctaEyebrow: (name) => `Consulta desde ${name}`,
    ctaTitle: 'Envíenos su especificación.',
    ctaLead:
      'Indíquenos el producto, la medida, el gramaje y la cantidad que necesita — nuestro equipo de exportación responde en 24 horas con una cotización FOB.',
    emailSubject: (name) => `Consulta desde ${name} — Kiran Global Exports`,
    ctaPrimary: 'Contacte a Nuestro Equipo de Exportación',
    ctaSecondary: 'Ver Colecciones',
    ctaNote: 'Respuesta habitual en 24 horas',
  },

  shared: {
    capabilities: [
      {
        title: 'Una fábrica, no una cadena de intermediarios',
        body: 'Las toallas se fabrican en nuestro socio productor V P Mundada en Solapur, que teje desde 1972. Las cotizaciones y los envíos salen FOB directamente de la fábrica, así que su relación comercial es con las personas que manejan los telares.',
      },
      {
        title: 'Especificación fijada antes de producir',
        body: 'El gramaje (GSM), la medida, el color, la cenefa, el tejido y el embalaje se ajustan a su especificación, y nada pasa a producción hasta que usted haya aprobado una muestra física.',
      },
      {
        title: 'Planta de producción certificada',
        body: 'La fábrica cuenta con las certificaciones OEKO-TEX STANDARD 100, OEKO-TEX MADE IN GREEN, OEKO-TEX STeP, ISO 9001:2015, GRS y BSCI. La lencería de algodón orgánico la fabrica nuestro socio Cotonex en Karur bajo GOTS versión 7.0.',
      },
      {
        title: 'Pedidos repetidos que coinciden',
        body: 'El color se aprueba mediante lab dip antes del teñido en producción y cada lote se revisa contra la muestra aprobada, para que su segundo contenedor sea igual al primero.',
      },
      {
        title: 'Documentación de exportación preparada',
        body: 'Los certificados de origen, las listas de empaque y la documentación de cumplimiento que pide su agente de aduanas se preparan como parte estándar de cada pedido.',
      },
    ],
    range: [
      'Toallas de baño y toallones',
      'Toallas de mano y de cara',
      'Toallas de hotel y con cenefa',
      'Toallas zero twist',
      'Toallas teñidas a la tina',
      'Toallas waffle y jacquard',
      'Toallas de piscina y de playa',
      'Alfombras de baño',
      'Albornoces',
    ],
    faqs: {
      moq: {
        q: '¿Cuál es el pedido mínimo?',
        a: 'El pedido mínimo depende del producto y del nivel de personalización: para las gamas estándar suele basarse en cargas de contenedor y, para marca propia, depende del acabado. Indíquenos el producto y el mercado y nuestro equipo de exportación le confirmará la cifra exacta.',
      },
      match: {
        q: '¿Pueden igualar una toalla que ya compramos a otro proveedor?',
        a: 'Sí: envíenos una fotografía o una referencia física y desarrollaremos una especificación equivalente (gramaje, construcción, cenefa, color) y cotizaremos sobre ella antes de que usted se comprometa a nada.',
      },
      sample: {
        q: '¿Podemos ver una muestra antes de hacer el pedido?',
        a: 'Siempre. Las muestras se desarrollan según su especificación y usted las aprueba antes de que comience la producción: es la secuencia normal en cada pedido, no un paso extra que tenga que pedir.',
      },
    },
  },

  pages: {
    'export/spain-cotton-towel-supplier': {
      eyebrow: 'España',
      seoTitle: 'Proveedor de toallas de algodón para importadores y hoteles en España',
      seoDescription:
        'Toallas de algodón para cadenas hoteleras e importadores en España: gamas de piscina, playa y baño a medida en Solapur, FOB a Valencia y Barcelona.',
      heading: 'Proveedor de toallas de algodón para España.',
      lead: 'Toallas de piscina y de playa, gamas de baño para hoteles, albornoces y alfombras de baño fabricados según su especificación en nuestra fábrica asociada de Solapur y enviados FOB directo, pensados para los volúmenes de los resorts y la hostelería española.',
      intro: [
        'La hostelería española funciona con toallas de piscina y de playa en cantidades que la mayoría de los mercados nunca alcanzan, y estas fallan de forma distinta a las toallas de baño: el sol, el cloro y el lavado industrial diario le quitan el color a una toalla mal teñida en una sola temporada. El algodón teñido a la tina es la respuesta habitual, y el color se aprueba mediante lab dip antes del teñido en producción para que una reposición a mitad de temporada coincida con las toallas que ya están junto a la piscina.',
        'Las gamas de baño, los albornoces y las alfombras de baño pueden fabricarse con una misma especificación coordinada para un mismo establecimiento. El etiquetado de composición y de cuidado se prepara en español, los productos cumplen REACH y GPSR, y todo se teje en nuestro socio productor V P Mundada en Solapur y se cotiza FOB directo.',
      ],
      buyers: [
        'Cadenas hoteleras, resorts y beach clubs',
        'Importadores y distribuidores que abastecen a la hostelería española',
        'Marcas de retail y de marca propia',
        'Operadores de spa, bienestar y apartamentos turísticos',
      ],
      faqs: [
        {
          q: '¿A qué puertos españoles envían?',
          a: 'Coordinamos el envío FOB a Valencia, Barcelona, Algeciras y Bilbao; su transitario se encarga de la ruta y del tramo posterior desde el origen.',
        },
        {
          q: '¿El color de las toallas de piscina aguanta una temporada de sol y cloro?',
          a: 'El algodón teñido a la tina es lo que solemos recomendar para los programas de piscina y playa precisamente porque mantiene el color frente al sol y al lavado comercial repetido. Indíquenos los colores que necesita y desarrollaremos lab dips para su aprobación antes de producir.',
        },
      ],
    },

    'export/mexico-cotton-towel-supplier': {
      eyebrow: 'México',
      seoTitle: 'Proveedor de toallas de algodón para importadores y resorts en México',
      seoDescription:
        'Toallas de algodón para resorts y cadenas hoteleras en México: toallas ringspun de nuestra fábrica asociada en Solapur, muestra primero, FOB a Manzanillo.',
      heading: 'Proveedor de toallas de algodón para importadores y resorts en México.',
      lead: 'Toallas de baño, gamas de piscina y playa, albornoces y alfombras de baño en algodón 100 % ringspun, fabricados según su especificación en nuestra fábrica asociada de Solapur y enviados FOB directo a México.',
      intro: [
        'El corredor de resorts de México —Cancún, la Riviera Maya, Los Cabos y Puerto Vallarta, entre otros— tiene una de las rotaciones de toallas más altas de todos los mercados hoteleros que cotizamos, ya que allí las toallas de piscina y de playa se usan una vez por sesión de camastro en lugar de reutilizarse durante la estancia. Ese volumen convierte el diseño de color en la primera decisión y no en un detalle de último momento: las toallas de piscina a rayas o con estampado duran visiblemente más que las blancas lisas frente al cloro y al sol, algo que pesa más con la rotación de un resort que en un hotel urbano estándar.',
        'México forma parte del tratado T-MEC junto con Estados Unidos y Canadá, ambos mercados a los que ya exportamos. Las toallas se tejen en nuestro socio productor V P Mundada en Solapur, que teje desde 1972, y se cotizan FOB directo, con el envío coordinado a Manzanillo, el principal puerto de contenedores de México en el Pacífico.',
      ],
      buyers: [
        'Grupos de resorts y beach clubs en los corredores costeros de México',
        'Importadores y distribuidores que abastecen al retail y la hostelería en México',
        'Marcas propias que desarrollan gamas de amenidades con la marca del resort',
        'Operadores de spa y bienestar dentro de los resorts',
      ],
      faqs: [
        {
          q: '¿A qué puerto mexicano envían?',
          a: 'El envío FOB se coordina a Manzanillo, el principal puerto de contenedores de México en el Pacífico; su transitario confirma la ruta y el tramo posterior hasta su destino.',
        },
        {
          q: '¿Qué diseño de color recomiendan para un programa de piscina de resort?',
          a: 'Diseños a rayas o con estampado en lugar de blanco liso, porque la rotación de un resort implica más exposición al cloro y al sol por toalla que en un hotel estándar, y el estampado disimula esas manchas mucho mejor que el blanco.',
        },
      ],
    },

    'export/chile-cotton-towel-supplier': {
      eyebrow: 'Chile',
      seoTitle: 'Proveedor de toallas de algodón para importadores en Chile',
      seoDescription:
        'Toallas de algodón para importadores y hoteles en Chile: toallas ringspun de nuestra fábrica asociada en Solapur, muestra primero, FOB a San Antonio.',
      heading: 'Proveedor de toallas de algodón para importadores en Chile.',
      lead: 'Toallas de baño, gamas para hoteles, albornoces y alfombras de baño en algodón 100 % ringspun, fabricados según su especificación en nuestra fábrica asociada de Solapur y enviados FOB directo a Chile.',
      intro: [
        'Los distribuidores chilenos que compran toallas en India suelen comparar una fábrica india con opciones de China o Brasil primero por costo puesto en destino y, después, por si la calidad se mantiene en el segundo y el tercer pedido, que es justo donde termina importando el proceso del proveedor y no su lista de precios. La aprobación del color mediante lab dip antes del teñido en producción y la revisión de cada lote contra la muestra original son lo que hace que un pedido repetido un año después coincida con el que ya está en el estante.',
        'Chile es miembro de la Alianza del Pacífico junto con México, Colombia y Perú, todos mercados a los que exportamos. Las toallas se tejen en nuestro socio productor V P Mundada en Solapur, que teje desde 1972, y se cotizan FOB directo, con el envío coordinado a San Antonio, el principal puerto de contenedores de Chile.',
      ],
      buyers: [
        'Importadores y distribuidores que abastecen al retail y la hostelería en Chile',
        'Cadenas hoteleras y operadores de resorts',
        'Cadenas de retail y marcas propias',
        'Compradores institucionales de spa y bienestar',
      ],
      faqs: [
        {
          q: '¿A qué puerto chileno envían?',
          a: 'El envío FOB se coordina a San Antonio, el principal puerto de contenedores de Chile; su transitario se encarga de la ruta y del tramo posterior desde allí.',
        },
        {
          q: '¿Cómo se comparan en costo puesto en destino con un proveedor chino o brasileño?',
          a: 'Cotizamos FOB directo desde la fábrica para que usted mismo arme la comparación de costo puesto en destino con sus propias tarifas de flete. Lo que sí podemos explicarle directamente es el proceso detrás del precio: muestra primero, aprobación del color mediante lab dip y revisión de cada lote contra lo que usted aprobó.',
        },
      ],
    },

    'export/colombia-cotton-towel-supplier': {
      eyebrow: 'Colombia',
      seoTitle: 'Proveedor de toallas de algodón para importadores en Colombia',
      seoDescription:
        'Toallas de algodón para importadores y hoteles en Colombia: toallas ringspun de nuestra fábrica asociada en Solapur, muestra primero, FOB a Cartagena.',
      heading: 'Proveedor de toallas de algodón para importadores en Colombia.',
      lead: 'Toallas de baño, gamas de piscina y playa, albornoces y alfombras de baño en algodón 100 % ringspun, fabricados según su especificación en nuestra fábrica asociada de Solapur y enviados FOB directo a Colombia.',
      intro: [
        'El sector hotelero y de resorts de Cartagena se ha convertido en uno de los mercados de hostelería más consolidados de la costa colombiana, y los compradores allí suelen necesitar tanto un programa de toallas de baño para las habitaciones como una especificación aparte de piscina o playa para la zona frente al mar: dos decisiones distintas de color y peso dentro de un mismo pedido, en lugar de una sola especificación estirada para cubrir ambos usos.',
        'Colombia es miembro de la Alianza del Pacífico junto con México, Chile y Perú. Las toallas se tejen en nuestro socio productor V P Mundada en Solapur, que teje desde 1972, y se cotizan FOB directo, con el envío coordinado a Cartagena, el principal puerto de contenedores de Colombia en el Caribe.',
      ],
      buyers: [
        'Operadores de hoteles y resorts en la costa caribe de Colombia',
        'Importadores y distribuidores que abastecen al retail y la hostelería en Colombia',
        'Cadenas de retail y marcas propias',
        'Operadores de spa y bienestar',
      ],
      faqs: [
        {
          q: '¿A qué puerto colombiano envían?',
          a: 'El envío FOB se coordina a Cartagena, el principal puerto de contenedores de Colombia en el Caribe; su transitario confirma la ruta y el tramo posterior desde allí.',
        },
        {
          q: '¿Se pueden pedir juntos un programa de toallas de baño y uno de piscina?',
          a: 'Sí: normalmente se especifican por separado incluso dentro de un mismo pedido, porque un programa de baño se construye para que todo el juego coincida, mientras que una gama de piscina o playa suele funcionar mejor con un diseño a rayas o estampado que resista el cloro y el sol.',
        },
      ],
    },

    'export/peru-cotton-towel-supplier': {
      eyebrow: 'Perú',
      seoTitle: 'Proveedor de toallas de algodón para importadores en Perú',
      seoDescription:
        'Toallas de algodón para importadores y cadenas hoteleras en Perú: toallas ringspun de nuestra fábrica asociada en Solapur, muestra primero, FOB a Callao.',
      heading: 'Proveedor de toallas de algodón para importadores en Perú.',
      lead: 'Toallas de baño, gamas para hoteles, albornoces y alfombras de baño en algodón 100 % ringspun, fabricados según su especificación en nuestra fábrica asociada de Solapur y enviados FOB directo a Perú.',
      intro: [
        'La demanda hotelera de Perú se reparte entre dos tipos de establecimiento muy distintos —los hoteles urbanos de Lima orientados al viaje de negocios y el circuito turístico de Cusco y el Valle Sagrado, con un huésped completamente diferente— y una especificación que funciona para uno no se adapta automáticamente al otro. Los establecimientos de altura en torno a Cusco son operaciones más pequeñas y boutique, donde un juego coordinado y constante para un número modesto de habitaciones importa más que el precio por volumen.',
        'Perú es miembro de la Alianza del Pacífico junto con México, Chile y Colombia. Las toallas se tejen en nuestro socio productor V P Mundada en Solapur, que teje desde 1972, y se cotizan FOB directo, con el envío coordinado a Callao, el principal puerto de contenedores de Perú, cerca de Lima.',
      ],
      buyers: [
        'Hoteles urbanos y establecimientos de viaje de negocios en Lima',
        'Hoteles boutique y lodges del circuito turístico de Cusco y el Valle Sagrado',
        'Importadores y distribuidores que abastecen al retail y la hostelería en Perú',
        'Marcas propias y operadores de spa',
      ],
      faqs: [
        {
          q: '¿A qué puerto peruano envían?',
          a: 'El envío FOB se coordina a Callao, el principal puerto de contenedores de Perú, cerca de Lima; su transitario se encarga de la ruta y del tramo posterior desde allí.',
        },
        {
          q: '¿Un establecimiento boutique pequeño puede obtener igualmente una especificación coordinada?',
          a: 'Sí: el tamaño del pedido no cambia el proceso. Se aprueba una muestra física antes de producir sea cual sea la cantidad, así que incluso un número modesto de habitaciones obtiene la misma coherencia en todo el juego que un establecimiento más grande.',
        },
      ],
    },

    'export/south-america-cotton-towel-supplier': {
      eyebrow: 'Sudamérica',
      seoTitle: 'Proveedor de toallas de algodón para importadores en Sudamérica',
      seoDescription:
        'Toallas de algodón para importadores y distribuidores de toda Sudamérica: toallas ringspun de nuestra fábrica asociada en Solapur, muestra primero, FOB.',
      heading: 'Proveedor de toallas de algodón para importadores en Sudamérica.',
      lead: 'Toallas de baño, gamas de playa y piscina, albornoces y alfombras de baño en algodón 100 % ringspun, fabricados según una especificación aprobada en nuestra fábrica asociada de Solapur y enviados FOB directo a importadores y distribuidores de toda Sudamérica.',
      intro: [
        'Los distribuidores de Brasil, Argentina, Perú, Chile y Colombia suelen manejar varias gamas de toallas a la vez, y el riesgo de comprar a una fábrica nueva es que esas gamas dejen de coincidir entre sí de un envío a otro. Como el color se aprueba mediante lab dip antes del teñido en producción y cada lote se revisa contra la muestra aprobada, un solo pedido puede combinar varias especificaciones y aun así llegar coherente, y lo mismo el pedido repetido seis meses después.',
        'Las toallas de baño de algodón, las gamas de playa y piscina, los albornoces y las alfombras de baño se tejen en nuestro socio productor V P Mundada en Solapur y se cotizan FOB directo desde la fábrica, con el certificado de origen, la factura comercial y la lista de empaque preparados como parte estándar de cada envío.',
      ],
      buyers: [
        'Importadores y distribuidores que manejan varias gamas de toallas',
        'Operadores de hoteles, resorts y beach clubs',
        'Cadenas de retail y marcas propias',
        'Mayoristas que abastecen a mercados hoteleros regionales',
      ],
      faqs: [
        {
          q: '¿A qué puertos de Sudamérica envían?',
          a: 'Coordinamos el envío FOB a los principales puertos de la región, entre ellos Santos, Buenos Aires, Callao y Cartagena; su transitario se encarga de la ruta y del tramo posterior desde el origen.',
        },
        {
          q: '¿Pueden atender a distribuidores que manejan varias gamas?',
          a: 'Sí: un solo pedido puede combinar varias especificaciones y, como el color se aprueba mediante lab dip antes del teñido en producción, los envíos repetidos se mantienen coherentes en toda su gama.',
        },
      ],
      relatedMarket: { href: '/south-america', label: 'Exportar a Sudamérica (en inglés)' },
    },
  },
};
