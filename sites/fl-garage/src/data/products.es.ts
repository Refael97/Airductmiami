/**
 * Contenido en español de la guía de compra: materiales, tipos de motor y
 * marcas, con la misma clave (slug) que products.ts.
 *
 * No es una traducción. Son los mismos hechos y los mismos precios de
 * research/fl-garage/BRIEF.md, escritos en español latinoamericano neutro
 * con trato de usted, sin guiones largos y sin signos de exclamación.
 */
import type { ProductEs, BrandEs } from './types';

export const materialEs: Record<string, ProductEs> = {
  'steel-garage-doors': {
    name: 'Puertas de Garaje de Acero',
    shortName: 'Acero',
    metaTitle: 'Puertas de Garaje de Acero en Florida | Precios',
    metaDescription:
      'Puertas de garaje de acero instaladas en Florida desde $950 hasta $3,000. Calibre, galvanizado contra la humedad y el salitre, y carga de viento.',
    answer:
      'Una puerta de garaje de acero es la opción más común en Florida y se instala desde unos $950 en una puerta sencilla certificada contra viento, y hasta unos $3,000 en una puerta doble aislada con acabado decorativo. Las versiones resistentes a impactos empiezan alrededor de $1,800. El acero es fuerte, económico y de poco mantenimiento, y sus debilidades aquí son las abolladuras y el óxido en cualquier rayón que atraviese el acabado, algo que la humedad y el salitre encuentran rápido.',
    intro: [
      'El acero es el material predeterminado en Florida porque es la forma más barata de cumplir con la carga de viento que el Código de Construcción de Florida exige en su dirección. Toda puerta de acero nueva lleva una presión de diseño, una aprobación de producto de Florida fuera de Miami-Dade y Broward, y un NOA de Miami-Dade dentro de esos dos condados. La certificación cambia la puerta: láminas de calibre más grueso, refuerzos horizontales atrás de cada sección, más soportes de riel y herrajes más pesados. Una puerta de acero resistente a impactos añade la prueba de impacto de misil grande sobre la presión de diseño y empieza cerca de $1,800 instalada.',
      'El número que importa al comparar puertas de acero es el calibre, y mientras más bajo, más grueso. Una puerta de calibre 24 resiste las abolladuras mucho mejor que una de calibre 27 o 28 de las que instalan los constructores, y en un garaje de Florida que también es bodega y taller esa diferencia vale lo que cuesta. El aislamiento importa aquí por una razón distinta a la del norte del país: un núcleo de poliuretano endurece las secciones y mantiene más fresco un garaje orientado al oeste en agosto, lo cual alivia al motor y a todo lo que usted guarda adentro.',
      'Lo que hay que entender del acero en humedad y salitre es que el galvanizado y la pintura de fábrica son la protección. Cuando un rayón llega al acero desnudo, el óxido arranca en ese punto y avanza por debajo del acabado. A pocas millas de cualquiera de las dos costas, de Jupiter a Homestead y de Naples a Clearwater, ese es el modo de falla que más vemos, y aparece primero en la sección de abajo y en los tornillos de las bisagras.',
    ],
    pros: [
      'El costo instalado más bajo entre los materiales que cumplen con la carga de viento de Florida',
      'Versiones certificadas contra viento y resistentes a impactos de todos los fabricantes grandes, con aprobación de producto de Florida y opciones con NOA de Miami-Dade',
      'Se consigue aislada, lo que endurece la puerta y mantiene el garaje más fresco en verano',
      'No hay que volver a pintarla ni barnizarla, a diferencia de la madera',
    ],
    cons: [
      'Se abolla, y una sección de acero abollada casi siempre se reemplaza en vez de repararse',
      'Se oxida en cualquier rayón que atraviese el galvanizado, lo cual es un problema real cerca de la costa',
      'Una puerta delgada de grado constructor se flexiona con el viento y se abolla con un golpe cualquiera',
    ],
    bestFor:
      'La mayoría de las casas de Florida, desde las puertas dobles de los años ochenta en Coral Springs y Brandon hasta las construcciones nuevas de Wesley Chapel y Lake Nona, y cualquier caso donde la prioridad sea cumplir con el código al menor costo y no volver a pensar en la puerta por años.',
    facts: [
      { label: 'Precio instalado', value: '$950 a $3,000' },
      { label: 'Versión resistente a impactos', value: 'Desde unos $1,800' },
      { label: 'Calibre recomendado', value: 'Calibre 24 o 25' },
      { label: 'Cuidado en la costa', value: 'Enjuague el salitre, retoque los rayones' },
    ],
    faq: [
      {
        question: '¿Qué calibre de puerta de acero conviene en Florida?',
        answer:
          'Para una casa de familia, calibre 24 o 25. Las puertas de grado constructor de muchos fraccionamientos de los años dos mil son calibre 27 o 28, que son más delgadas, se abollan con un golpe cualquiera y se flexionan más con el viento. La diferencia de precio al comprar es mucho menor que el costo de reemplazar después una sección abollada, que empieza en $250.',
      },
      {
        question: '¿Una puerta certificada contra viento es lo mismo que una puerta para huracanes?',
        answer:
          'No. Una puerta certificada contra viento resiste la presión de diseño de su dirección, y toda puerta nueva en Florida debe cumplir al menos con eso. Una puerta resistente a impactos además pasa la prueba de impacto de misil grande, y eso es lo que la mayoría entiende por puerta para huracanes. El acero certificado contra viento empieza en $950 instalado y el resistente a impactos alrededor de $1,800. En Miami-Dade y Broward la puerta necesita un NOA de Miami-Dade en cualquiera de los dos casos.',
      },
      {
        question: '¿Cómo evito que una puerta de acero se oxide cerca de la costa?',
        answer:
          'Mantenga intacto el acabado de fábrica, enjuague la puerta con agua dulce cuando lave el carro y retoque los rayones la misma semana que los note, no el año siguiente. Pida bisagras, soportes y tornillos galvanizados o de acero inoxidable, porque los herrajes se oxidan mucho antes que el panel, y un soporte inferior oxidado es un problema de seguridad porque sostiene el cable bajo la tensión del resorte.',
      },
    ],
  },
  'aluminium-garage-doors': {
    name: 'Puertas de Garaje de Aluminio',
    shortName: 'Aluminio',
    metaTitle: 'Puertas de Garaje de Aluminio en Florida | Precios',
    metaDescription:
      'Puertas de garaje de aluminio en Florida desde $1,300 hasta $4,000, y de vista completa con vidrio de impacto desde $8,000. Salitre, peso y reglas de HOA.',
    answer:
      'Una puerta de garaje de aluminio cuesta entre $1,300 y $4,000 instalada en Florida, y una puerta de vista completa con vidrio resistente a impactos llega a $8,000 y más. El aluminio no se oxida, lo que lo vuelve la opción sensata en las dos costas, y pesa menos que el acero, lo cual alivia a los resortes y al motor. Se abolla más fácil que el acero y las versiones con vidrio aíslan mal contra el calor del verano.',
    intro: [
      'El aluminio se gana su lugar en dos situaciones de Florida: a pocas millas del agua salada, donde no oxidarse vale dinero real, y en casas contemporáneas donde un marco de aluminio sostiene paneles de vidrio. La puerta de vista completa ya es parte normal de las remodelaciones modernas en Boca Raton, Fort Lauderdale, Miami y Naples, y la versión que pasa el código es un marco con vidrio laminado resistente a impactos, probado a la misma carga de viento y al mismo impacto de misil grande que cualquier otra puerta certificada.',
      'El peso es la ventaja de la que poco se habla. Una puerta de aluminio pesa menos que la equivalente de acero, lo que significa un resorte más chico, menos esfuerzo para el motor y menos masa moviéndose sobre su cabeza. Menos peso también significa que la puerta abre y cierra con más facilidad en una casa que la usa ocho o diez veces al día, algo normal aquí donde el garaje es la segunda puerta principal.',
      'Las desventajas son claras. El aluminio es más blando, así que se abolla con golpes que en el acero solo dejarían una marca. No se oxida, pero en aire salino sí se corroe en la superficie, sobre todo donde toca tornillos y bisagras de acero, así que la especificación de los herrajes importa. Y una puerta de vidrio en una entrada orientada al oeste convierte el garaje en un invernadero a las 3 de la tarde en julio, a menos que el vidrio sea polarizado o aislado, y ese es un costo que conviene preguntar antes.',
    ],
    pros: [
      'No se oxida, que es todo el argumento en la costa',
      'Pesa menos que el acero, así que carga menos al motor y a los resortes',
      'Es el único marco práctico para una puerta de vista completa con vidrio resistente a impactos',
      'Mantenimiento mínimo, un enjuague con agua dulce y nada más',
    ],
    cons: [
      'Se abolla con más facilidad que el acero',
      'Cuesta más que el acero al mismo tamaño, y las versiones con vidrio de impacto cuestan mucho más',
      'Las versiones de vista completa dejan entrar el calor del verano directo al garaje',
    ],
    bestFor:
      'Casas frente al agua y cerca de la costa en Jupiter, Delray Beach, Cape Coral, Fort Lauderdale y Clearwater, y casas contemporáneas o remodeladas en Boca Raton, Miami y Naples que quieren una puerta de vista completa con vidrio resistente a impactos.',
    facts: [
      { label: 'Precio instalado', value: '$1,300 a $4,000' },
      { label: 'Vista completa con vidrio de impacto', value: '$8,000 y más' },
      { label: 'Óxido', value: 'No se oxida, puede picarse con salitre' },
      { label: 'Resistencia a abolladuras', value: 'Menor que la del acero' },
    ],
    faq: [
      {
        question: '¿El aluminio es mejor que el acero cerca del mar en Florida?',
        answer:
          'Para el panel en sí, sí, porque no puede oxidarse. Los herrajes todavía pueden, así que una puerta de aluminio en la costa se debe pedir con tornillería inoxidable o galvanizada y rodillos de nailon con balineras selladas. Enjuáguela con agua dulce cuando lave el carro y durará más que el motor.',
      },
      {
        question: '¿Cuánto cuesta una puerta de vista completa con vidrio resistente a impactos?',
        answer:
          'Están en la parte más alta del rango del aluminio y por encima de él. Una puerta de vista completa con vidrio laminado de impacto, con aprobación de producto de Florida o NOA de Miami-Dade, y a la medida de un vano de 16 pies, suele costar $8,000 o más instalada. El vidrio es la mayor parte de ese número. El vidrio polarizado o aislado sube el precio, pero mantiene el garaje utilizable en verano.',
      },
      {
        question: '¿Mi asociación de propietarios permitirá una puerta de vidrio?',
        answer:
          'Algunas sí y otras no, y la respuesta está en las normas arquitectónicas de la comunidad, no con nosotros. Las comunidades cerradas de Weston, Wellington y Lakewood Ranch a menudo limitan el estilo y el color de la puerta, y la solicitud suele pedir el plano del fabricante y el color. Consiga la aprobación por escrito antes de ordenar, porque una puerta de vidrio hecha a la medida no se puede devolver.',
      },
    ],
  },
  'wood-garage-doors': {
    name: 'Puertas de Garaje de Madera',
    shortName: 'Madera',
    metaTitle: 'Puertas de Garaje de Madera en Florida | Precios',
    metaDescription:
      'Puertas de garaje de madera en Florida desde $2,200 hasta $9,000. Termitas, pudrición en la sección inferior, barnizado al sol y el resorte más pesado.',
    answer:
      'Una puerta de garaje de madera cuesta entre $2,200 y $9,000 instalada en Florida según la especie, el tamaño y si es hecha a la medida, y una puerta de madera certificada contra viento que cumple el Código de Construcción de Florida queda en la parte alta de ese rango. La madera se ve mejor que cualquier otro material en una casa de Coral Gables, Winter Park o el Old Northeast, pesa mucho más que el acero, necesita un resorte más pesado y en Florida enfrenta termitas, pudrición y un ciclo de barnizado de uno a dos años.',
    intro: [
      'La madera es lo que la gente quiere en una casa mediterránea de los años veinte en Coral Gables, en un bungalow de College Park o en una casa cerca del centro histórico de St. Augustine, y en esas casas nada más se ve bien. También es el material que más se vende sin explicar del todo lo que implica tenerlo en Florida, que es mucho sol, mucha agua e insectos que se lo comen.',
      'Las termitas son el primer problema. Las termitas subterráneas están activas en todo el estado y las de madera seca son comunes en el sur de Florida, y una puerta de madera parada sobre una losa, con un sello inferior que pasa mojado medio año, es un blanco fácil. La pudrición es el segundo. Las tormentas de la tarde de junio a septiembre dejan agua en la sección inferior todos los días, y donde el acabado falló el agua sube por la madera y la sección se hincha. Elija una especie que aguante la humedad, mantenga sellado el canto inferior y cuide la puerta como cuida la casa.',
      'El peso es la consecuencia mecánica. Una puerta de madera puede pesar una vez y media lo que pesa una de acero del mismo tamaño, lo que significa otra especificación de resorte y muchas veces un motor más fuerte. Y la certificación aplica igual: una puerta de madera nueva necesita aprobación de producto de Florida o NOA de Miami-Dade como cualquier otra, lo que reduce la lista de modelos y sube el precio. Las puertas de acero o de material compuesto con apariencia de madera dan el mismo aspecto en una casa estilo carruaje de Weston o Palm Beach Gardens sin nada de esto, y son lo que recomendamos a la mayoría de quienes preguntan por madera.',
    ],
    pros: [
      'Es el único material que de verdad le queda a una casa de época',
      'Se puede fabricar en cualquier medida y cualquier diseño, incluso para igualar una fachada existente',
      'Se repara de formas que un panel de acero abollado no permite, porque la madera se rellena y se vuelve a acabar',
      'Es silenciosa y sólida al usarse',
    ],
    cons: [
      'El mantenimiento más alto de todos los materiales en Florida: barnizar cada uno o dos años a pleno sol, y una sección inferior que las termitas y la pudrición atacan primero',
      'Es la más pesada, así que necesita un resorte más fuerte y carga más al motor',
      'Es la más cara, y los modelos certificados contra viento o resistentes a impactos son pocos y hechos a la medida',
    ],
    bestFor:
      'Casas de época y de arquitectura específica en Coral Gables, Winter Park, College Park, el Old Northeast de St. Petersburg y el St. Augustine histórico, donde la puerta es parte de la fachada y el dueño va a mantener el acabado.',
    facts: [
      { label: 'Precio instalado', value: '$2,200 a $9,000' },
      { label: 'Peso frente al acero', value: 'Cerca de 1.5 veces' },
      { label: 'Barnizado', value: 'Cada 1 a 2 años a pleno sol' },
      { label: 'Insectos', value: 'Revisar termitas en cada servicio' },
    ],
    faq: [
      {
        question: '¿Una puerta de madera necesita otro resorte?',
        answer:
          'Sí. El tamaño del resorte se decide por el peso de la puerta, y una puerta de madera pesa bastante más que una de acero de las mismas medidas. Una puerta con un resorte de menos no se queda quieta a media altura cuando usted la levanta con la mano, y va destruyendo en silencio el motor que la mueve. Pesamos o calculamos la puerta antes de cotizar el resorte.',
      },
      {
        question: '¿Cada cuánto hay que barnizar una puerta de madera en Florida?',
        answer:
          'Cada uno o dos años en una puerta orientada al sur o al oeste, y más tiempo si está bajo un alero profundo. Las primeras 18 pulgadas desde el piso son las que más importan, porque ahí se queda la lluvia de la tarde y sube por la madera. Si el acabado está agrietado o gredoso, el agua ya está entrando.',
      },
      {
        question: '¿Puedo conseguir una puerta de madera certificada contra huracanes?',
        answer:
          'Existen puertas de madera certificadas contra viento y algunas son resistentes a impactos, pero son hechas a la medida, pesadas y caras, y la lista es corta en la zona HVHZ donde se exige un NOA de Miami-Dade. Una puerta de acero o de material compuesto con apariencia de madera y la misma certificación empieza muy por debajo, y desde la calle casi nadie nota la diferencia. Le mostramos las dos antes de que decida.',
      },
    ],
  },
  'fiberglass-garage-doors': {
    name: 'Puertas de Garaje de Fibra de Vidrio',
    shortName: 'Fibra de vidrio',
    metaTitle: 'Puertas de Garaje de Fibra de Vidrio en Florida',
    metaDescription:
      'Puertas de garaje de fibra de vidrio en Florida desde $1,400 hasta $3,800. Sin óxido ni termitas, veteado de madera y el desvanecimiento por el sol.',
    answer:
      'Una puerta de garaje de fibra de vidrio cuesta entre $1,400 y $3,800 instalada en Florida. La fibra de vidrio no se oxida, pesa poco y toma un veteado de madera muy convincente, lo que la vuelve una respuesta común para una casa en la costa que quiere el aspecto de la madera sin termitas ni barnizado. Sus debilidades aquí son el desvanecimiento por el sol en una entrada expuesta y las grietas por un golpe fuerte, y un panel agrietado se reemplaza, no se repara.',
    intro: [
      'La fibra de vidrio queda entre el aluminio y la madera. La mayoría de estas puertas son una piel de fibra de vidrio moldeada, pegada a un marco de acero con núcleo de espuma, así que la piel no se puede oxidar y el marco es el que carga la certificación de viento. Desde la calle, una buena puerta de fibra de vidrio con veteado se lee como madera, y a las termitas no les interesa, por eso aparece tanto en Melbourne, Palm Coast, Venice y otros pueblos costeros donde una puerta de madera real sería un proyecto de mantenimiento.',
      'La salvedad en Florida es el sol. La fibra de vidrio se desvanece y se pone gredosa bajo los rayos UV más rápido que una puerta de acero con acabado de fábrica, y un acabado oscuro en una entrada orientada al oeste en Cape Coral o Port St. Lucie se verá bastante más claro en diez años. Un color claro y un alero profundo lo retrasan, y una buena capa protectora lo retrasa más. Pregunte qué cubre en realidad la garantía del acabado, porque el desvanecimiento suele quedar excluido.',
      'También se agrieta en vez de abollarse. Un golpe de defensa de carro o una escalera que se cae, que en acero solo dejarían una abolladura, pueden agrietar la piel de fibra de vidrio, y una vez agrietada la sección se reemplaza en lugar de repararse. La pregunta de la certificación es igual que con cualquier material: hay puertas de fibra de vidrio certificadas contra viento con aprobación de producto de Florida, las resistentes a impactos son menos, y en Miami-Dade y Broward la puerta necesita un NOA de Miami-Dade.',
    ],
    pros: [
      'No se oxida y las termitas no se la comen, así que sirve para la costa y para el aspecto de madera a la vez',
      'Pesa poco, lo que es fácil para los resortes y para el motor',
      'Acabados con veteado de madera convincentes, sin el mantenimiento de la madera',
      'No se abolla como el acero',
    ],
    cons: [
      'Se desvanece y se pone gredosa bajo el sol de Florida, más rápido en una entrada orientada al sur o al oeste',
      'Se agrieta con un golpe fuerte, y un panel agrietado se reemplaza, no se repara',
      'Hay menos modelos certificados contra viento y resistentes a impactos que en acero, así que la elección es más corta',
    ],
    bestFor:
      'Casas costeras desde Melbourne hasta Jupiter y desde Naples hasta Palm Coast que quieren la apariencia de la madera sin termitas ni barnizado, sobre todo en una entrada sombreada o hacia el norte.',
    facts: [
      { label: 'Precio instalado', value: '$1,400 a $3,800' },
      { label: 'Óxido y termitas', value: 'Ninguno de los dos' },
      { label: 'Sol', value: 'Se desvanece, elija colores claros' },
      { label: 'Aislamiento', value: 'Depende del núcleo, pida el valor R' },
    ],
    faq: [
      {
        question: '¿La fibra de vidrio se desvanece con el sol de Florida?',
        answer:
          'Sí, más rápido que el acero pintado de fábrica. Un tono oscuro en una puerta orientada al oeste se aclara de forma visible en unos diez años. Los colores claros, un alero profundo y una buena capa protectora lo retrasan. Es un tema estético, no estructural, pero es la queja que más escuchamos sobre la fibra de vidrio.',
      },
      {
        question: '¿La fibra de vidrio aísla bien?',
        answer:
          'Eso depende del núcleo, no de la piel. Pida el valor R en vez de suponerlo. Una puerta de fibra de vidrio con núcleo de poliuretano mantiene el garaje bastante más fresco en verano y es más rígida ante el viento. Una hueca no hace ninguna de las dos cosas.',
      },
      {
        question: '¿Puedo conseguir una puerta de fibra de vidrio certificada contra huracanes?',
        answer:
          'Los fabricantes grandes venden puertas de fibra de vidrio certificadas contra viento con aprobación de producto de Florida. La lista de las resistentes a impactos es más corta, y en la zona HVHZ la puerta necesita un NOA de Miami-Dade. Revisamos la aprobación para su dirección y su zona de viento antes de cotizar, porque el mismo modelo puede estar aprobado a una presión y no a otra.',
      },
    ],
  },
  'vinyl-garage-doors': {
    name: 'Puertas de Garaje de Vinilo',
    shortName: 'Vinilo',
    metaTitle: 'Puertas de Garaje de Vinilo en Florida | Precios',
    metaDescription:
      'Puertas de garaje de vinilo en Florida desde $1,100 hasta $2,800. No se abollan ni se oxidan, no se pueden pintar y el calor manda en el color.',
    answer:
      'Una puerta de garaje de vinilo cuesta entre $1,100 y $2,800 instalada en Florida. El vinilo no se oxida, no se abolla en el uso normal y no necesita repintarse, lo que la vuelve la puerta de menor mantenimiento que se puede comprar para una comunidad de carritos de golf o para un garaje familiar muy usado. A cambio, la variedad de colores es limitada, no se puede pintar, los tonos oscuros se ablandan con el calor y hay menos modelos certificados contra viento y resistentes a impactos que en acero.',
    intro: [
      'El vinilo es la respuesta para un garaje que recibe maltrato. Se flexiona en vez de abollarse, por eso aparece en The Villages y en las comunidades de 55 años o más de Boynton Beach y Spring Hill, donde la puerta abre y cierra varias veces al día por el carrito de golf, y en garajes familiares donde bicicletas y botes de basura pasan junto a la puerta a diario. El aire salino no le hace nada.',
      'El calor es la consideración de Florida. El vinilo se expande con el calor, y un color oscuro en una entrada orientada al oeste puede ablandarse y mostrar una leve ondulación en las secciones al caer la tarde. Los fabricantes hacen casi todas las puertas de vinilo en blanco y en colores claros justamente por eso. Elija claro, y elija una puerta con respaldo rígido o núcleo de espuma en vez de una piel hueca, y se comporta bien.',
      'El color está integrado en el material en lugar de estar pintado encima, y eso es a la vez la ventaja y la limitación. No se descarapela y no se puede repintar, así que el color que compra es el color que se queda, y a una asociación de propietarios que después cambie su paleta aprobada no se le puede responder con una mano de pintura. La variedad de estilos también es más corta que en acero, igual que la lista de modelos certificados contra viento, así que revisamos la aprobación de producto de Florida para su zona de viento antes de cotizar.',
    ],
    pros: [
      'Prácticamente no se abolla en el uso normal, lo que le queda a los garajes de carritos de golf y a los garajes familiares',
      'No se oxida y no necesita barnizarse ni repintarse',
      'El color atraviesa el material en vez de quedarse encima, así que no se descarapela',
      'Las versiones con núcleo de espuma aíslan bien y mantienen el garaje más fresco en verano',
    ],
    cons: [
      'No se puede repintar, así que la elección de color es permanente',
      'Los colores oscuros se ablandan y pueden ondularse con el calor de la tarde, así que la paleta práctica es blanco y tonos claros',
      'Hay menos fabricantes y menos modelos certificados contra viento y resistentes a impactos que en acero',
    ],
    bestFor:
      'Comunidades de carritos de golf como The Villages, desarrollos de 55 años o más, y garajes familiares muy usados en Riverview, Oviedo y Port St. Lucie donde la prioridad es no volver a pensar en la puerta.',
    facts: [
      { label: 'Precio instalado', value: '$1,100 a $2,800' },
      { label: 'Resistencia a abolladuras', value: 'La más alta de todos los materiales' },
      { label: 'Calor', value: 'Elija blanco o colores claros' },
      { label: 'Repintado', value: 'No es posible' },
    ],
    faq: [
      {
        question: '¿Se puede pintar una puerta de garaje de vinilo?',
        answer:
          'No de forma confiable. El color es parte del material y la pintura no se adhiere bien. Elija el color dando por hecho que es permanente, y consiga primero la aprobación por escrito de su asociación de propietarios.',
      },
      {
        question: '¿El vinilo se deforma con el calor de Florida?',
        answer:
          'Un vinilo oscuro en una puerta orientada al oeste puede ablandarse y mostrar una ondulación al caer la tarde, y luego asentarse durante la noche. El blanco y los colores claros no lo hacen, y por eso casi toda puerta de vinilo que se vende aquí es de esos tonos. Un núcleo de espuma o un respaldo rígido mantiene planas las secciones.',
      },
      {
        question: '¿Una puerta de vinilo es certificada contra huracanes?',
        answer:
          'Algunas puertas de vinilo tienen aprobación de producto de Florida a las presiones de viento comunes tierra adentro, y la lista se acorta a las presiones de la costa y en la zona HVHZ. Si usted está a pocas millas del mar o en Miami-Dade o Broward, espere que lo llevemos hacia el acero o el aluminio. Las puertas certificadas contra huracanes de cualquier material empiezan alrededor de $1,800 instaladas.',
      },
    ],
  },
};

export const openerEs: Record<string, ProductEs> = {
  'chain-drive-openers': {
    name: 'Motores de Cadena para Puerta de Garaje',
    shortName: 'Motor de cadena',
    metaTitle: 'Motor de Cadena para Puerta de Garaje en Florida',
    metaDescription:
      'Motores de cadena para puerta de garaje instalados en Florida desde $275 hasta $450. La tracción más barata y resistente, y también la más ruidosa.',
    noise: 'Ruidoso',
    answer:
      'Un motor de cadena para puerta de garaje cuesta de $275 a $450 instalado en Florida, y el respaldo de batería para los apagones de tormenta añade $60 a $150. Mueve la puerta con una cadena de metal, lo que lo vuelve el tipo de tracción más barato y más resistente, y también el más ruidoso. Es la opción correcta para un garaje separado o un taller, y la incorrecta para un garaje debajo de una recámara.',
    intro: [
      'El motor de cadena es el abridor original y sigue siendo el más común en los garajes de Florida, sobre todo en los fraccionamientos de los años ochenta y noventa de Coral Springs, Pembroke Pines, Brandon y Kendall, donde los constructores los instalaron por millares. Una cadena de metal corre por el riel y jala el carro, un mecanismo sencillo con muy poco que fallar.',
      'Es ruidoso, y el ruido es estructural, no incidental: cadena de metal contra riel de metal, transmitido a la estructura de la casa. En un garaje separado o debajo de un cuarto donde nadie duerme, eso no molesta. Debajo de una recámara sí, y un motor de correa cuesta apenas $75 a $150 más.',
      'El desgaste de Florida es el calor, no la cadena. Un garaje cerrado aquí llega a 100 grados F y más durante todo el verano, y lo que falla en un motor de cadena viejo es el engrane plástico dentro de la cabeza del motor, que se barre y deja el motor corriendo mientras la puerta no se mueve. Un juego de engranes es una reparación de $95 a $300. La cadena en sí necesita una lubricación ligera una vez al año, de preferencia en la afinación anual.',
    ],
    pros: [
      'El tipo de tracción más barato de comprar e instalar',
      'El más resistente, sobre todo en una puerta pesada certificada contra viento o resistente a impactos',
      'Las refacciones se consiguen en todas partes, y un juego de engranes es reparación del mismo día',
      'Se consigue con respaldo de batería y WiFi en los modelos actuales',
    ],
    cons: [
      'Es el más ruidoso por un margen claro',
      'Transmite vibración a la estructura de la casa',
      'El engrane plástico de las unidades viejas se desgasta más rápido en un garaje caliente',
    ],
    bestFor:
      'Garajes separados, talleres y cualquier garaje de Florida que no esté debajo ni al lado de una recámara, en especial donde la puerta es pesada.',
    facts: [
      { label: 'Precio instalado', value: '$275 a $450' },
      { label: 'Respaldo de batería', value: 'Añade $60 a $150' },
      { label: 'Ruido', value: 'Ruidoso' },
      { label: 'Vida típica', value: '10 a 15 años' },
    ],
    faq: [
      {
        question: '¿Un motor de cadena es demasiado ruidoso para un garaje adosado?',
        answer:
          'Depende de lo que haya arriba. Casi todos los garajes de Florida son adosados y la mayoría son de una planta, sin nada encima, y ahí un motor de cadena está bien. En una casa de dos plantas con una recámara o un cuarto de juegos sobre el garaje, la mayoría se arrepiente. El motor de correa es la mejora directa si el ruido importa.',
      },
      {
        question: '¿Cuánto dura un motor de cadena en Florida?',
        answer:
          'De diez a quince años en uso normal, siempre que la puerta esté balanceada. El calor del verano acorta la vida del engrane plástico y de la tarjeta electrónica, y una puerta desbalanceada acorta la vida de cualquier motor sin importar el tipo de tracción. Una puerta que no se queda a media altura cuando usted la levanta con la mano es lo primero que hay que arreglar.',
      },
      {
        question: '¿Le conviene un respaldo de batería a un motor de cadena?',
        answer:
          'Sí, si el garaje es su entrada principal a la casa, que es el caso en la mayoría de los hogares de Florida. Los apagones después de una tormenta pueden durar días, y el liberador manual es incómodo con el carro estacionado debajo de la puerta. El respaldo de batería añade $60 a $150 y le da una cantidad limitada de ciclos, por lo general unos 20 en las primeras 24 horas.',
      },
    ],
  },
  'belt-drive-openers': {
    name: 'Motores de Correa para Puerta de Garaje',
    shortName: 'Motor de correa',
    metaTitle: 'Motor de Correa para Puerta de Garaje en Florida',
    metaDescription:
      'Motores de correa para puerta de garaje en Florida desde $350 hasta $600. Casi sin ruido, sin lubricación, y la opción correcta si duermen arriba.',
    noise: 'Muy silencioso',
    answer:
      'Un motor de correa para puerta de garaje cuesta de $350 a $600 instalado en Florida, y el respaldo de batería añade $60 a $150. Usa una correa de hule reforzada con acero en lugar de una cadena, lo que lo vuelve mucho más silencioso y libre de mantenimiento. Es la opción correcta siempre que haya una recámara o un cuarto de juegos sobre el garaje, que es el caso de casi toda casa de dos plantas construida en Florida desde los años noventa.',
    intro: [
      'Un motor de correa es mecánicamente la misma idea que uno de cadena, con la cadena reemplazada por una correa de hule reforzada con acero. Ese único cambio elimina casi todo el ruido y toda la lubricación.',
      'Es nuestra recomendación por defecto para las casas de dos plantas que llenan los fraccionamientos de los noventa y los dos mil en Weston, Wellington, Wesley Chapel, Oviedo y Lake Nona, donde el cuarto de juegos o una recámara queda justo sobre el garaje y la puerta es lo primero que se oye a las 6 de la mañana. Casi todos los motores de correa que se venden hoy traen WiFi y una aplicación tipo MyQ, y el respaldo de batería viene incluido o como accesorio, algo que aquí importa más que en cualquier otro lugar.',
      'La duda que la gente tiene sobre la correa es el calor, y la respuesta es que una correa reforzada con acero aguanta un garaje a 100 grados F sin problema y por lo general dura más que el motor. Lo que el calor sí afecta es la tarjeta electrónica de la cabeza del motor, igual que en cualquier tipo de tracción, y por eso montamos la unidad donde el calor del ático pega menos y ponemos un supresor de picos donde los rayos son frecuentes, que en el centro de Florida es en todas partes.',
    ],
    pros: [
      'Mucho más silencioso que la cadena, casi sin ruido al usarse',
      'No hay que lubricar cadena, así que en la práctica no necesita mantenimiento',
      'Recorrido más suave, lo que es mejor para los herrajes de la puerta',
      'Se consigue con facilidad con respaldo de batería, WiFi y cámara',
    ],
    cons: [
      'Cuesta de $75 a $150 más que un motor de cadena',
      'En una puerta doble muy pesada resistente a impactos, la cadena o el motor lateral de pared siguen siendo más duraderos',
      'La tarjeta electrónica es tan sensible al calor como la de cualquier otro motor',
    ],
    bestFor:
      'Casas de dos plantas con una recámara o un cuarto de juegos sobre el garaje, y cualquier garaje adosado donde alguien duerme cerca de la puerta.',
    facts: [
      { label: 'Precio instalado', value: '$350 a $600' },
      { label: 'Respaldo de batería', value: 'Añade $60 a $150' },
      { label: 'Ruido', value: 'Muy silencioso' },
      { label: 'Mantenimiento', value: 'Ninguno en la correa' },
    ],
    faq: [
      {
        question: '¿Vale la pena pagar más por un motor de correa?',
        answer:
          'Si hay una recámara o un cuarto de juegos sobre el garaje o junto a él, sí sin dudarlo. Si el garaje está separado o la casa es de una planta y no hay nada cerca de la puerta, lo que paga de más le compra poco más que un recorrido suave.',
      },
      {
        question: '¿Las correas se rompen con el calor?',
        answer:
          'Rara vez. Una correa reforzada con acero en uso residencial suele durar más que el motor que la mueve, y el calor del garaje en Florida no cambia eso. Lo que sí rompe correas es una puerta desbalanceada, que carga la correa en cada ciclo, así que revisamos el balance de los resortes antes de colgar la unidad.',
      },
      {
        question: '¿El motor de correa trae respaldo de batería?',
        answer:
          'Muchos modelos actuales lo incluyen y el resto acepta una batería como accesorio. En cualquier caso añade $60 a $150 al precio instalado y mueve la puerta una cantidad limitada de ciclos durante un apagón por tormenta, por lo general unos 20 el primer día. La batería es una pieza de desgaste y hay que cambiarla cada dos o tres años en un garaje caliente.',
      },
    ],
  },
  'screw-drive-openers': {
    name: 'Motores de Tornillo Sinfín para Puerta de Garaje',
    shortName: 'Motor de tornillo sinfín',
    metaTitle: 'Motor de Tornillo Sinfín para Puerta de Garaje en Florida',
    metaDescription:
      'Motores de tornillo sinfín para puerta de garaje en Florida desde $300 hasta $500. Pocas piezas móviles, buen levante, y qué le hace el calor a la grasa.',
    noise: 'Moderado',
    answer:
      'Un motor de tornillo sinfín para puerta de garaje cuesta de $300 a $500 instalado en Florida, y el respaldo de batería añade $60 a $150. Mueve el carro a lo largo de una barra de acero roscada, lo que significa muy pocas piezas móviles y buena fuerza de levante en una puerta pesada. Su debilidad es el calor: la grasa de la barra se adelgaza y escurre en un garaje de verano, y una barra seca desgasta rápido el carro de plástico.',
    intro: [
      'Un motor de tornillo sinfín usa una barra de acero roscada en lugar de una cadena o una correa. Menos piezas móviles significan menos cosas que fallan, y la rosca directa le da fuerza real de levante, lo que le queda a una puerta pesada resistente a impactos. Genie fabrica la mayoría de los tornillos sinfín que vemos en los garajes de Florida.',
      'El problema en Florida es la grasa de esa barra. En un garaje que pasa la tarde a 100 grados F, el lubricante equivocado se adelgaza, escurre por la barra y junta polvo, y la barra queda seca justo donde se desliza el carro. Una barra seca se come el carro de plástico, lo que se nota primero como un rechinido y después como una puerta que se detiene a medio camino. La solución es la grasa correcta de alta temperatura una vez al año, no un motor nuevo.',
      'Los tornillos sinfín modernos manejan esto mucho mejor que las unidades de los años noventa, y un tornillo sinfín bien lubricado es un abridor confiable y rápido. Es más ruidoso que una correa y más silencioso que una cadena, y tiene menos modelos con respaldo de batería y WiFi, que es la razón principal por la que hoy instalamos menos de estos que antes.',
    ],
    pros: [
      'Muy pocas piezas móviles',
      'Buena fuerza de levante, lo que le queda a puertas pesadas certificadas contra viento o resistentes a impactos',
      'Recorrido más rápido que la cadena o la correa en la mayoría de los modelos',
      'Poco mantenimiento de rutina, más allá de una lubricación al año',
    ],
    cons: [
      'La grasa de la barra se adelgaza con el calor del verano, y una barra seca desgasta el carro rápido',
      'Más ruidoso que la correa, aunque más silencioso que la cadena',
      'Menos modelos con respaldo de batería y WiFi que en cadena o correa',
    ],
    bestFor:
      'Puertas pesadas o de medida especial en una casa de una planta sin nada encima del garaje, y dueños que van a cumplir con la lubricación anual.',
    facts: [
      { label: 'Precio instalado', value: '$300 a $500' },
      { label: 'Respaldo de batería', value: 'Añade $60 a $150 en modelos actuales' },
      { label: 'Ruido', value: 'Moderado' },
      { label: 'Mantenimiento', value: 'Grasa de alta temperatura en la barra una vez al año' },
    ],
    faq: [
      {
        question: '¿Mi motor de tornillo sinfín rechina y se para a medio camino?',
        answer:
          'Por lo general no está acabado. Una barra seca y un carro de plástico gastado son la causa más común, y un carro nuevo más una lubricación correcta de alta temperatura lo resuelve por $95 a $300. Si aun así batalla, lo siguiente que revisamos es el ajuste de fuerza y el balance de los resortes.',
      },
      {
        question: '¿Qué grasa se le pone a un tornillo sinfín en Florida?',
        answer:
          'El lubricante de litio o de silicón que indique el fabricante, no aceite en aerosol ni grasa de uso general. El aceite en aerosol se evapora en semanas en un garaje caliente y la grasa espesa junta polvo. Una capa delgada a lo largo de toda la barra una vez al año, de preferencia en la afinación anual, es suficiente.',
      },
      {
        question: '¿Le puedo agregar respaldo de batería a un tornillo sinfín?',
        answer:
          'En los modelos actuales sí, y añade $60 a $150. Los tornillos sinfín viejos casi nunca la aceptan, y si su preocupación principal son los apagones después de una tormenta, un motor de correa o de cadena con batería incluida es mejor compra al mismo precio.',
      },
    ],
  },
  'direct-drive-openers': {
    name: 'Motores de Transmisión Directa para Puerta de Garaje',
    shortName: 'Transmisión directa',
    metaTitle: 'Motor de Transmisión Directa en Florida | Precios',
    metaDescription:
      'Motores de transmisión directa para puerta de garaje en Florida desde $400 hasta $600. Una sola pieza móvil, muy silencioso y sin engrane plástico.',
    noise: 'Muy silencioso',
    answer:
      'Un motor de transmisión directa para puerta de garaje cuesta de $400 a $600 instalado en Florida, y el respaldo de batería añade $60 a $150 donde se ofrece. El motor mismo viaja por el riel, así que todo el sistema tiene una sola pieza móvil y no lleva engrane plástico que se barra en un garaje caliente. Es muy silencioso, muy confiable y tiene las garantías más largas de todos los tipos de tracción.',
    intro: [
      'La transmisión directa invierte el arreglo de siempre. En lugar de un motor fijo que jala una cadena o una correa, el motor va montado en el carro y se impulsa a sí mismo sobre una cadena fija dentro del riel.',
      'Una sola pieza móvil es todo el argumento, y funciona. Los motores de transmisión directa están entre los más confiables que se venden y suelen traer las garantías de fábrica más largas de la categoría. Para un garaje de Florida eso es una ventaja real, porque la pieza que falla primero en un motor de cadena o de correa después de años a 100 grados F es el engrane plástico de la cabeza, y la transmisión directa no lo tiene.',
      'Son silenciosos, del mismo nivel que un motor de correa, y le quedan a las mismas casas de dos plantas con una recámara sobre el garaje. La razón por la que son menos comunes aquí es simplemente el precio y el número más chico de fabricantes que los hacen, lo que también significa menos opciones de respaldo de batería y WiFi y más refacciones específicas de marca.',
    ],
    pros: [
      'Una sola pieza móvil, así que hay muy poco que falle',
      'No lleva engrane plástico, que es la pieza que el calor mata en otros motores',
      'Muy silencioso, comparable al motor de correa',
      'Las garantías más largas de la categoría',
    ],
    cons: [
      'Más caro que la cadena o la correa',
      'Menos fabricantes, así que menos opciones de respaldo de batería y WiFi',
      'Las refacciones son específicas de marca y pueden tardar días en llegar',
    ],
    bestFor:
      'Garajes adosados donde importan tanto el silencio como la confiabilidad a largo plazo, y dueños que prefieren pagar una vez en lugar de cambiar un juego de engranes en el año seis.',
    facts: [
      { label: 'Precio instalado', value: '$400 a $600' },
      { label: 'Respaldo de batería', value: 'Añade $60 a $150 donde se ofrece' },
      { label: 'Ruido', value: 'Muy silencioso' },
      { label: 'Piezas móviles', value: 'Una' },
    ],
    faq: [
      {
        question: '¿Transmisión directa o motor de correa?',
        answer:
          'Los dos son silenciosos. La transmisión directa tiene garantía más larga y no lleva engrane que se barra con el calor. El motor de correa tiene más modelos, y el respaldo de batería y el WiFi vienen de serie en más de ellos. Para la mayoría de las casas de Florida cualquiera de los dos es buena respuesta, y le decimos cuál instalaríamos en su garaje y por qué.',
      },
      {
        question: '¿La transmisión directa tiene respaldo de batería?',
        answer:
          'Algunos modelos lo ofrecen y añade $60 a $150 donde está disponible. Si un apagón por tormenta es su primera preocupación, revise que la unidad específica acepte batería antes de elegir transmisión directa, porque son menos las que la aceptan que entre los motores de correa.',
      },
      {
        question: '¿Cuánto dura un motor de transmisión directa?',
        answer:
          'Quince años o más en uso residencial normal, y las garantías de fábrica lo reflejan. La tarjeta electrónica sigue siendo electrónica dentro de un garaje caliente, así que un supresor de picos en el contacto es un seguro barato en los meses de rayos, de junio a septiembre.',
      },
    ],
  },
  'jackshaft-wall-mount-openers': {
    name: 'Motores Laterales de Pared (Jackshaft)',
    shortName: 'Motor lateral de pared',
    metaTitle: 'Motor Lateral de Pared (Jackshaft) en Florida',
    metaDescription:
      'Motores laterales de pared jackshaft en Florida desde $450 hasta $800. Liberan el techo, caben con poca altura libre y giran el tubo de torsión.',
    noise: 'Silencioso',
    answer:
      'Un motor lateral de pared, o jackshaft, cuesta de $450 a $800 instalado en Florida, y el respaldo de batería añade $60 a $150 cuando no viene incluido. Se monta en la pared junto a la puerta y gira directamente el tubo de torsión, así que no necesita riel en el techo y solo pide unas pulgadas de altura libre. Es la respuesta para un garaje de los años cincuenta con poca altura, para un garaje de techo alto con tapanco de almacenamiento y para una puerta pesada resistente a impactos con sistema de torsión.',
    intro: [
      'Un motor jackshaft elimina por completo el riel del techo. Se atornilla a la pared junto a la puerta y gira directamente el tubo de torsión, lo que libera todo el techo y solo necesita unas pulgadas de espacio arriba de la puerta.',
      'Eso resuelve dos garajes de Florida muy distintos. El primero es la puerta sencilla de los años cincuenta a setenta en Hialeah, el Kendall viejo, el este de Hollywood, St. Petersburg y los barrios viejos de Orlando, donde no hay espacio arriba de la puerta para un riel estándar. El segundo es lo contrario: las construcciones nuevas de Lake Nona, Wesley Chapel, Parkland y Cape Coral con techos de 10 y 12 pies, donde el dueño quiere racks de almacenamiento o un tapanco y un riel en medio del techo le estorba.',
      'Requiere un sistema de resortes de torsión, porque gira el tubo, y requiere una puerta bien balanceada. Eso lo vuelve buena pareja para una puerta pesada resistente a impactos, que casi siempre va en torsión, y mala pareja para una puerta vieja de resortes de extensión, a menos que convirtamos los resortes como parte del trabajo. Casi todas estas unidades incluyen respaldo de batería o lo aceptan, y el cerrojo automático que traen es una ventaja de seguridad real en una puerta que además es la entrada principal.',
    ],
    pros: [
      'Casi no necesita altura libre, así que cabe donde nada más cabe',
      'Libera todo el techo del garaje para racks de almacenamiento o un tapanco',
      'Gira directamente el tubo de torsión, lo que le queda a puertas pesadas resistentes a impactos',
      'Silencioso, con cerrojo automático y respaldo de batería en casi todos los modelos',
    ],
    cons: [
      'Cuesta más que cualquier motor montado en riel',
      'Requiere resortes de torsión, no de extensión',
      'Requiere una puerta bien balanceada y no tolera una en mal estado',
    ],
    bestFor:
      'Garajes de poca altura de los años cincuenta a setenta en Hialeah, Kendall, Hollywood y St. Petersburg, garajes de techo alto con tapanco en los fraccionamientos nuevos, y puertas pesadas resistentes a impactos con sistema de torsión.',
    facts: [
      { label: 'Precio instalado', value: '$450 a $800' },
      { label: 'Respaldo de batería', value: 'Añade $60 a $150, incluido en algunos modelos' },
      { label: 'Altura libre necesaria', value: 'Unas pocas pulgadas' },
      { label: 'Tipo de resorte requerido', value: 'Torsión' },
    ],
    faq: [
      {
        question: '¿Cuánta altura libre necesita un motor estándar?',
        answer:
          'Un motor de riel estándar suele necesitar de 12 a 14 pulgadas arriba de la puerta, y los kits de perfil bajo lo reducen a unas 8. Por debajo de eso, el motor lateral de pared es la respuesta, y en los garajes viejos de puerta sencilla de Hialeah y St. Petersburg muchas veces es el único que cabe.',
      },
      {
        question: '¿Le puedo poner un jackshaft a cualquier puerta?',
        answer:
          'Necesita un sistema de resortes de torsión y una puerta correctamente balanceada. Si su puerta trabaja con resortes de extensión, la conversión a torsión es parte del trabajo y se cotiza aparte en lugar de esconderse en el total. Una puerta pesada certificada contra huracanes con resortes de torsión es el caso ideal.',
      },
      {
        question: '¿Un jackshaft funciona durante un apagón?',
        answer:
          'Con respaldo de batería sí, por una cantidad limitada de ciclos. Sin él, el liberador manual es un cordón en el motor sobre la pared en lugar de una manija en medio del techo, así que se alcanza más fácil con el carro debajo de la puerta. Casi todas estas unidades incluyen la batería o la aceptan por $60 a $150.',
      },
    ],
  },
};

export const brandEs: Record<string, BrandEs> = {
  liftmaster: {
    metaTitle: 'Reparación de Motores LiftMaster en Florida | Desde $95',
    metaDescription:
      'Reparación e instalación de motores LiftMaster en toda Florida. Reparación desde $95, instalación desde $275, respaldo de batería y MyQ configurados.',
    answer:
      'Reparamos e instalamos motores LiftMaster para puerta de garaje en toda Florida. La reparación empieza en $95 y un LiftMaster nuevo instalado empieza en $275, con el respaldo de batería añadiendo $60 a $150. LiftMaster es la marca de canal profesional del mismo fabricante que Chamberlain, y la disponibilidad de refacciones es la mejor de la categoría. Somos una empresa independiente, no un distribuidor ni un centro de servicio autorizado de LiftMaster.',
    intro: [
      'LiftMaster es la marca que más instalan los técnicos profesionales, y es la que más vemos en los garajes de Florida, desde los motores de cadena que los constructores colgaron en los años noventa hasta los de correa y los laterales de pared que hoy se ponen en casas nuevas. Comparte fabricante con Chamberlain, que vende al detalle, y muchos componentes son intercambiables entre las dos.',
      'La ventaja práctica son las refacciones. Las tarjetas electrónicas, los módulos de recorrido, los sensores de seguridad, los juegos de engrane y catarina, las baterías y los controles para unidades LiftMaster se consiguen con facilidad, lo que significa que reparar una unidad de diez años o más es posible de verdad y no solo en teoría. LiftMaster también vende respaldo de batería y WiFi MyQ en casi toda su línea, que son las dos funciones que más importan en un estado con apagones por tormenta y un garaje que además es la puerta principal.',
      'Somos una empresa independiente de reparación e instalación. No somos distribuidor ni centro de servicio autorizado de LiftMaster y no decimos serlo. Instalamos y reparamos LiftMaster porque es lo que hay en la mayoría de los garajes y lo que más nos piden, y cotizamos cada trabajo por escrito antes de tocarlo.',
    ],
    common: [
      'Desgaste del engrane y la catarina en motores de cadena después de años en un garaje caliente, que se nota como un motor que corre sin mover la puerta',
      'Falla de la tarjeta electrónica después de un pico por rayo, lo más común de junio a septiembre',
      'Fallas de los sensores de seguridad, por desalineación o por el sol bajo de la tarde pegando en el ojo eléctrico de una puerta orientada al oeste',
      'Baterías de respaldo que ya no retienen carga después de dos o tres veranos',
    ],
    faq: [
      {
        question: '¿Vale la pena reparar mi LiftMaster?',
        answer:
          'Por lo general sí, si tiene menos de unos quince años y la falla es un juego de engranes, un sensor, una batería o una tarjeta. Si la reparación se acerca a la mitad del precio de una unidad nueva, o si el motor es anterior a 1993 y no tiene ojos de seguridad, el reemplazo desde $275 es mejor gasto y se lo decimos.',
      },
      {
        question: '¿Puedo usar un control Chamberlain con un motor LiftMaster?',
        answer:
          'Muchas veces sí, porque comparten fabricante y sistema de códigos. Depende del año y del sistema de seguridad de su unidad, y el color del botón de aprendizaje en la cabeza del motor nos dice cuál tiene.',
      },
    ],
  },
  chamberlain: {
    metaTitle: 'Reparación de Motores Chamberlain en Florida | Desde $95',
    metaDescription:
      'Reparación e instalación de motores Chamberlain en toda Florida. Reparación desde $95, instalación desde $275, MyQ y respaldo de batería configurados.',
    answer:
      'Reparamos e instalamos motores Chamberlain para puerta de garaje en toda Florida. La reparación empieza en $95 y la instalación en $275, con el respaldo de batería añadiendo $60 a $150. Chamberlain es la marca de venta al detalle del mismo fabricante que LiftMaster, así que la mayoría de las piezas internas son compartidas. Somos una empresa independiente, no un distribuidor ni un centro de servicio autorizado de Chamberlain.',
    intro: [
      'Chamberlain es la contraparte de venta al detalle de LiftMaster, hecha por el mismo fabricante y vendida en las tiendas grandes que anclan cada suburbio de Florida. Muchas veces son el mismo mecanismo en otra carcasa, lo cual es buena noticia para la reparación.',
      'Las llamadas de Chamberlain que más recibimos son de unidades compradas e instaladas por el propio dueño, donde la falla resulta ser la instalación y no el motor: sensores montados demasiado alto, límites de recorrido que nunca se ajustaron a la puerta, o la unidad colgada de un travesaño del techo que nunca se hizo para cargarla. En un garaje caliente aparecen las mismas fallas de engrane y de tarjeta que en LiftMaster, y en el mismo calendario.',
      'Somos una empresa independiente de reparación e instalación, no un distribuidor ni un centro de servicio autorizado de Chamberlain, y lo decimos. Si su unidad está dentro de la garantía del fabricante se lo avisamos antes de empezar, porque una pieza en garantía de Chamberlain más nuestra mano de obra suele ser el camino más barato.',
    ],
    common: [
      'Sensores de seguridad montados por arriba de las 6 pulgadas recomendadas, así que no detectan obstrucciones, o cegados por el sol bajo en una entrada orientada al oeste',
      'Límites de recorrido y de fuerza dejados en los valores de fábrica en lugar de ajustarse a la puerta',
      'Desgaste de engrane y catarina en unidades de cadena viejas después de años de calor de verano',
      'Problemas de conexión MyQ después de cambiar de router o de un apagón',
    ],
    series: {
      title: 'Reparación de motores Chamberlain para puerta de garaje: síntomas, qué revisar y cuándo llamar',
      intro: [
        'Casi todas las llamadas por un motor Chamberlain empiezan con una de seis quejas: la puerta se regresa, el motor zumba y no mueve nada, los controles o el teclado dejaron de funcionar, una luz no para de parpadear, el mecanismo hace ruido de molienda, o la unidad no da señales de vida. Algunas tienen una causa que usted mismo puede encontrar en cinco minutos, y vale la pena revisar antes de pedir la visita. La tabla muestra qué mirar primero y en qué punto ya no es trabajo para el dueño de la casa.',
        'Dos reglas antes de tocar nada. No toque los resortes de torsión ni los cables, porque sostienen todo el peso de la puerta bajo tensión. Y si la puerta está abierta y un resorte se ve roto, no jale la cuerda roja de liberación, porque sin el resorte la puerta puede caerse de golpe. Todas las revisiones de la primera columna se hacen con la puerta cerrada.',
        'Los motores Chamberlain y LiftMaster salen del mismo fabricante, así que el diagnóstico es el mismo en los dos y muchas piezas sirven para cualquiera. La mayoría de las reparaciones Chamberlain que hacemos cuestan de $95 a $300. Cuando la unidad ya tiene tantos años que la reparación se acerca al precio de una nueva, le ponemos al lado el precio de un motor nuevo instalado, desde $275, para que usted decida.',
      ],
      columns: ['Lo que usted puede revisar primero', 'Lo que necesita un técnico'],
      rows: [
        {
          label: 'La puerta empieza a bajar y se regresa',
          values: [
            'Mire los dos sensores cerca del piso. Las dos luces deben estar fijas. Limpie los lentes, quite lo que esté atravesado en el haz, y si un soporte recibió un golpe, empújelo hasta que las luces dejen de titilar.',
            'Si se regresa con el haz libre y las luces fijas, el problema está en los ajustes de fuerza o de recorrido, en una puerta desbalanceada o en un cable de sensor roto dentro de la pared.',
          ],
        },
        {
          label: 'El motor zumba pero la puerta no se mueve',
          values: [
            'Revise que el cerrojo manual de la puerta esté abierto y que nada esté trabado en los rieles. Mire el resorte encima de la puerta por si tiene un espacio abierto en la espiral. Si lo ve, pare y no use el motor.',
            'Un resorte roto, un rodillo trabado o, en unidades viejas, un motor que ya falló. Si el motor gira libre y la puerta no se mueve, casi siempre se barrió el engranaje.',
          ],
        },
        {
          label: 'Los controles o el teclado dejaron de funcionar',
          values: [
            'Confirme que el botón de bloqueo del control de pared esté apagado, porque el bloqueo deja fuera los controles remotos. Después cámbiele la pila al control o al teclado y vuelva a enlazarlo con el botón de aprendizaje de la cabeza del motor.',
            'Si ningún control se enlaza, lo más probable es que falle el receptor de la tarjeta electrónica, o que los controles sean de un sistema de códigos distinto al de la unidad.',
          ],
        },
        {
          label: 'La luz de la cabeza del motor no para de parpadear',
          values: [
            'Si la puerta no cierra y las luces parpadean, revise primero los sensores de seguridad. Cuente los parpadeos de la luz del botón de aprendizaje y búsquelos en el manual de su modelo.',
            'Un código que apunta a la tarjeta electrónica, al módulo de recorrido o al cableado. Lo leemos en su garaje en lugar de adivinar por teléfono.',
          ],
        },
        {
          label: 'Ruido de molienda, chasquidos o una puerta que se mueve a tirones',
          values: [
            'Escuche la cabeza del motor mientras la puerta corre y fíjese si la cadena o la banda cuelga muy por debajo del riel. No acerque las manos al mecanismo en movimiento.',
            'Engranaje y catarina gastados, una cadena estirada o un carro desgastado. En un motor de cadena de más de unos 10 años en un garaje caliente de Florida, eso es lo que solemos encontrar.',
          ],
        },
        {
          label: 'Ni luces ni respuesta',
          values: [
            'Revise el tomacorriente donde se conecta el motor y el breaker, y restablezca cualquier tomacorriente GFCI del garaje. Pruebe el control de pared además del remoto.',
            'Un pico de corriente que quemó la tarjeta electrónica, algo muy común después de las tormentas de verano, o una fuente de poder dañada. Si la unidad pasa de unos 15 años le cotizamos el reemplazo junto con la reparación.',
          ],
        },
      ],
      source:
        'Basado en las fallas que diagnosticamos en motores Chamberlain en garajes de Florida. La distribución de los botones y los códigos de parpadeo cambian según el año del modelo, así que la referencia para su unidad es el manual del dueño, y si no coincide con esta tabla, haga caso al manual.',
    },
    faq: [
      {
        question: '¿Cuánto cuesta reparar un motor Chamberlain de puerta de garaje?',
        answer:
          'De $95 a $300 para la mayoría de las fallas: sensores de seguridad, engranaje y catarina, tarjeta electrónica, límites de recorrido y de fuerza, y programación de controles o teclado. Una visita el mismo día o fuera de horario lleva el recargo de emergencia de $150 a $300, que le decimos antes de salir. Si el motor pasa de unos 15 años y la tarjeta falló, muchas veces conviene más un Chamberlain o LiftMaster nuevo instalado desde $275, y le cotizamos las dos opciones.',
      },
      {
        question: 'Mi Chamberlain zumba pero la puerta no abre. ¿La puedo abrir a mano?',
        answer:
          'Solo si la puerta está cerrada y los dos resortes están enteros. Jale la cuerda roja de liberación hacia abajo y levante; si la puerta pesa demasiado para subirla, se rompió un resorte y lo mejor es dejarla cerrada hasta que lleguemos. Un zumbido sin movimiento casi siempre quiere decir que el motor empuja contra algo que no puede mover, como un resorte roto, una puerta con el cerrojo puesto o un rodillo trabado.',
      },
      {
        question: '¿Por qué mis controles Chamberlain dejaron de funcionar si el botón de pared sí funciona?',
        answer:
          'Revise primero el botón de bloqueo del control de pared. Es fácil apretarlo sin querer al buscar el de la luz, y deja fuera los controles remotos hasta que se apaga. Si el bloqueo está apagado, cámbiele la pila al control y vuelva a enlazarlo con el botón de aprendizaje. Si ninguno de sus controles se enlaza, lo más probable es que falle el receptor de la tarjeta electrónica, y eso entra en una reparación normal del motor.',
      },
      {
        question: '¿Instalé yo mismo un Chamberlain y la puerta se regresa?',
        answer:
          'Casi siempre los sensores de seguridad están desalineados o montados demasiado alto, o la fuerza de bajada está muy baja para la puerta. Las dos cosas se corrigen rápido. También vale la pena revisar que la puerta esté balanceada, porque un motor peleando con una puerta pesada dispara sus propios límites de seguridad.',
      },
      {
        question: '¿Mi MyQ de Chamberlain dejó de funcionar después de la tormenta?',
        answer:
          'Por lo general el motor perdió el enlace WiFi cuando volvió la luz, o el router tomó una dirección nueva. Volver a enlazarlo toma unos minutos. Si la unidad no enciende del todo, lo siguiente que revisamos es la tarjeta o la batería, y un pico de corriente durante el apagón suele ser la causa.',
      },
    ],
  },
  genie: {
    metaTitle: 'Reparación de Motores Genie en Florida | Desde $95',
    metaDescription:
      'Reparación e instalación de motores Genie en toda Florida. Reparación desde $95, instalación desde $275, lubricación del tornillo sinfín y controles.',
    answer:
      'Reparamos e instalamos motores Genie para puerta de garaje en toda Florida. La reparación empieza en $95 y la instalación en $275, con el respaldo de batería añadiendo $60 a $150. Genie es la principal alternativa a la familia LiftMaster y Chamberlain, y está detrás de la mayoría de los motores de tornillo sinfín de los garajes de Florida. Somos una empresa independiente, no un distribuidor ni un centro de servicio autorizado de Genie.',
    intro: [
      'Genie es la mayor alternativa independiente a la familia LiftMaster y lleva décadas en los garajes de este país. Buena parte de los motores de tornillo sinfín que vemos en los fraccionamientos de Florida de los años noventa y dos mil son unidades Genie, y las líneas actuales de correa y de motor lateral de pared aparecen en construcciones nuevas.',
      'Dos cosas salen en las llamadas de Genie más que en otras marcas. La primera es la barra del tornillo sinfín quedándose seca con el calor del verano, lo que desgasta el carro y hace rechinar la unidad. La segunda son los controles: los modelos Genie viejos usaron un sistema de códigos distinto al de la familia LiftMaster, y esa es la fuente más común de confusión cuando alguien compra un control de repuesto en una ferretería. Lo que hace que un control funcione es que el sistema de códigos coincida con la unidad, no la marca de la caja.',
      'Somos una empresa independiente de reparación e instalación, no un distribuidor ni un centro de servicio autorizado de Genie. Llevamos los juegos de carro, los sensores y los controles más comunes de las unidades que más vemos, y cada trabajo se cotiza por escrito antes de empezar.',
    ],
    common: [
      'Desgaste del carro y del riel en unidades de tornillo sinfín cuando la barra se queda seca con el calor',
      'Fallas al enlazar controles y teclados después de cambiar la pila o por un sistema de códigos que no coincide',
      'Fallas del haz de seguridad en sensores Safe-T-Beam viejos, y reflejo del sol en puertas orientadas al oeste',
      'Falla de la tarjeta electrónica en unidades de más de unos doce años, muchas veces después de un pico por rayo',
    ],
    faq: [
      {
        question: '¿Por qué mi control nuevo no se enlaza con el Genie?',
        answer:
          'Casi siempre es un sistema de códigos que no coincide. Genie ha usado varios a lo largo de los años, y el control tiene que coincidir con el de su unidad. El número de modelo en la carcasa del motor nos dice cuál tiene.',
      },
      {
        question: '¿Mi Genie de tornillo sinfín rechina en verano?',
        answer:
          'Por lo general no está acabado. La grasa de la barra se adelgazó y escurrió con el calor, y el carro de plástico se está desgastando sobre una barra seca. Un carro nuevo más una lubricación correcta de alta temperatura es una reparación de $95 a $300. Si el motor mismo está fallando en una unidad de más de doce años, el reemplazo desde $275 es mejor gasto.',
      },
    ],
  },
  clopay: {
    metaTitle: 'Puertas de Garaje Clopay en Florida | Reparación',
    metaDescription:
      'Reparación, cambio de sección e instalación de puertas Clopay en Florida. Puertas nuevas desde $950, secciones desde $250, WindCode y NOA por escrito.',
    answer:
      'Reparamos e instalamos puertas de garaje Clopay en toda Florida. El reemplazo de sección empieza en $250 y una puerta Clopay nueva certificada contra viento e instalada empieza en $950, con las resistentes a impactos desde unos $1,800. Clopay es el fabricante residencial de puertas más grande de Norteamérica, su programa WindCode cubre las presiones de viento de Florida y la disponibilidad de secciones suele ser buena. Somos una empresa independiente, no un distribuidor de Clopay.',
    intro: [
      'Clopay es el fabricante de puertas de garaje residenciales más grande de Norteamérica, y es la marca detrás de buena parte de las puertas de las casas de Florida, incluidas muchas vendidas con nombre de tienda. Su programa WindCode es la forma en que Clopay clasifica las puertas por presión de viento, y sus líneas para Florida llevan aprobación de producto de Florida, con versiones con NOA de Miami-Dade para la zona HVHZ. Ajustamos la certificación a su dirección y su zona de viento y la documentamos en el permiso.',
      'Para las reparaciones, esa escala es una ventaja. Los perfiles de sección se mantienen en producción más tiempo que en fabricantes chicos, así que reemplazar un panel dañado en una puerta Clopay de diez años es posible con más frecuencia que en una marca de nicho. El detalle en una puerta de Florida es el color: diez años de sol desvanecen el acabado, y una sección nueva junto a una desvanecida se nota desde la calle.',
      'Somos una empresa independiente de reparación e instalación. No somos distribuidor ni instalador autorizado de Clopay y no decimos serlo. Instalamos Clopay porque se consigue, está certificada y es reparable, y le mostramos el documento de aprobación de la puerta que cotizamos.',
    ],
    common: [
      'Daño en la sección inferior por la lluvia diaria en el sello y por golpes, reemplazable si el perfil sigue vigente',
      'Óxido en bisagras, rodillos y soporte inferior en puertas a pocas millas de la costa',
      'Colores descontinuados difíciles de igualar en puertas desvanecidas de más de unos diez años',
      'Refuerzos y soportes de riel faltantes o flojos, de los que depende la certificación de viento',
    ],
    faq: [
      {
        question: "¿Son distribuidores autorizados de Clopay?",
        answer:
          "No, y lo decimos claramente. Somos una empresa independiente de reparación e instalación. Reparamos cualquier puerta Clopay e instalamos puertas Clopay nuevas pedidas por la cadena de suministro, con la aprobación de producto de Florida o el NOA de Miami-Dade del modelo exacto en el permiso, y la garantía del fabricante cubre la puerta. Lo que le damos que una sala de exhibición no siempre da es un precio instalado por escrito que incluye el permiso, el retiro de la puerta vieja y resortes calculados para el peso de la puerta nueva.",
      },
      {
        question: '¿Pueden conseguir una sección Clopay para una puerta vieja?',
        answer:
          'Muchas veces sí, porque Clopay mantiene sus perfiles en producción más tiempo que la mayoría. El color es lo difícil de igualar en una puerta que lleva una década desvaneciéndose bajo el sol de Florida. Revisamos la disponibilidad y le mostramos la comparación honesta antes de que se comprometa, y le decimos cuándo conviene más una puerta nueva certificada desde $950.',
      },
      {
        question: '¿Una puerta Clopay WindCode es una puerta para huracanes?',
        answer:
          'WindCode es el sistema de clasificación, no un producto en particular. Una puerta WindCode clasificada para la presión de diseño de su casa está certificada contra viento y cumple el Código de Construcción de Florida. Una puerta resistente a impactos añade la prueba de misil grande y es lo que la mayoría entiende por puerta para huracanes. Las dos existen en la línea Clopay, y en Miami-Dade y Broward la puerta debe llevar un NOA de Miami-Dade.',
      },
    ],
  },
  amarr: {
    metaTitle: 'Puertas Amarr en Florida | Reparación e Instalación, 2400 y 2500',
    metaDescription:
      'Reparación e instalación de puertas Amarr en Florida, residenciales y las series comerciales 2000, 2400 y 2500. Secciones desde $250, puertas nuevas desde $950.',
    answer:
      'Reparamos e instalamos puertas de garaje Amarr en toda Florida, residenciales y comerciales. El reemplazo de sección empieza en $250 y una puerta Amarr residencial nueva certificada contra viento e instalada empieza en $950, con las resistentes a impactos desde unos $1,800. Del lado comercial suministramos e instalamos las series seccionales de acero Amarr 2000, 2400 y 2500, las tres que aparecen en naves y bodegas desde Lake Worth Beach y North Palm Beach hasta West Palm Beach, Riviera Beach y Wellington. Una puerta comercial se cotiza después de medir, porque el número depende del tamaño del vano, del calibre y del paquete de carga de viento, no de una lista de precios. Somos una empresa independiente, no un distribuidor de Amarr.',
    intro: [
      'Amarr es un fabricante grande de Norteamérica y en Florida aparece en dos lugares muy distintos. En casas es la línea estilo carruaje, común en Weston, Wellington, Palm Beach Gardens, Lakewood Ranch y Naples, donde la puerta es parte de la fachada. En edificios comerciales son las series seccionales de acero 2000, 2400 y 2500, que es lo que la gente busca cuando la consulta es un número de cuatro dígitos y un pueblo. Aquí cubrimos las dos.',
      'El estilo carruaje cambia el panorama de la reparación del lado residencial. Los herrajes decorativos y los perfiles de panel específicos están ligados al modelo, así que una sección dañada en una puerta de carruaje es primero una pregunta de disponibilidad y después de precio. Las manijas y las bisagras tipo correa decorativas también son lo primero que se oxida en una puerta costera, y cambiarlas por las versiones de acero inoxidable es un trabajo chico que mantiene la puerta viéndose bien.',
      'Somos una empresa independiente de reparación e instalación, no un distribuidor ni instalador autorizado de Amarr, y lo decimos. Cada sección, juego de herrajes y puerta nueva se cotiza por escrito con el documento de aprobación adjunto.',
    ],
    common: [
      'Herrajes decorativos oxidándose por el aire salino en puertas estilo carruaje',
      'Disponibilidad del perfil de sección en modelos viejos descontinuados',
      'Desgaste normal de bisagras, rodillos y balineras, más rápido en las costas',
      'Errores en la especificación del resorte, donde una puerta aislada o resistente a impactos, que pesa más, quedó con un resorte estándar',
      'Puertas comerciales pedidas sin el paquete de carga de viento, que no se le agrega después porque la certificación cubre el conjunto que se probó',
      'Secciones comerciales de una capa golpeadas en la parte baja en vanos con tráfico diario, donde la versión de dos capas habría aguantado el golpe',
    ],
    series: {
      title: 'Puertas comerciales Amarr: las series 2000, 2400 y 2500',
      intro: [
        'Las tres son puertas seccionales de acero de Amarr, y los números de modelo siguen un patrón que conviene entender antes de pedir. Dentro de cada serie, los dos últimos dígitos son la construcción: la 2402 es de una capa, la 2412 de dos capas y la 2422 de tres. El número de la serie es la clasificación de servicio. La 2000 es de servicio extra pesado en acero calibre 20, la 2400 es de servicio pesado en calibre 24, y la 2500 es de servicio mediano en calibre 24 nominal para proyectos ajustados de presupuesto. Calibre más bajo significa acero más grueso, igual que en una puerta residencial.',
        'Lo que casi siempre decide no es el calibre sino los límites de tamaño. La serie 2400 acepta el vano estándar más ancho de las tres, 30 pies 2 pulg; la serie 2000 llega a 26 pies 2 pulg; y la serie 2500 se detiene en 20 pies 2 pulg de ancho y 16 pies 1 pulg de alto. Si su vano pasa de 20 pies, la 2500 queda descartada sin importar el precio, y esa es la razón más común por la que la especificación cambia entre la cotización y el pedido.',
        'El aislamiento solo existe en las versiones de dos y tres capas. Las de una sola capa, las x02, no traen nada, y las aisladas llevan un valor R de 7.0 con poliestireno sin CFC. En un edificio de Florida con un vano orientado al oeste eso no es una cuestión de confort, es carga sobre el aire acondicionado toda la tarde, y sale más barato especificarlo al pedir que lamentarlo después.',
        'La parte de Florida es la carga de viento. Amarr ofrece la opción de carga de viento en las tres series, y en Florida una puerta comercial necesita un documento de aprobación que corresponda a la presión de diseño de su dirección, con NOA de Miami-Dade dentro de la zona HVHZ y aprobación de producto de Florida fuera de ella. Es una opción, no lo predeterminado, así que hay que pedirla cuando se ordena la puerta. Nosotros conseguimos el documento vigente del fabricante y va en el permiso. Cotizamos e instalamos estas puertas en todo el condado de Palm Beach, incluidos Lake Worth Beach y las direcciones no incorporadas de Lake Worth al oeste, North Palm Beach, Riviera Beach, West Palm Beach, Wellington, Jupiter y Palm Beach Gardens.',
      ],
      columns: ['2002 / 2012 / 2022', '2402 / 2412 / 2422', '2502 / 2512 / 2522'],
      rows: [
        { label: 'Clasificación de servicio', values: ['Extra pesado', 'Pesado', 'Mediano'] },
        { label: 'Acero exterior', values: ['Calibre 20', 'Calibre 24', 'Calibre 24 nominal'] },
        {
          label: 'Panel',
          values: ['Acanalado profundo, liso', 'Acanalado profundo, liso', 'Acanalado profundo, liso'],
        },
        { label: 'Espesor de la puerta', values: ['2 pulg', '2 pulg', '2 pulg'] },
        {
          label: 'Construcción',
          values: ['Una, dos o tres capas', 'Una, dos o tres capas', 'Una, dos o tres capas'],
        },
        {
          label: 'Aislamiento',
          values: ['Solo dos y tres capas', 'Solo dos y tres capas', 'Solo dos y tres capas'],
        },
        { label: 'Valor R, aislada', values: ['7.0', '7.0', '7.0'] },
        {
          label: 'Ancho estándar máximo',
          values: ['26 pies 2 pulg', '30 pies 2 pulg', '20 pies 2 pulg'],
        },
        {
          label: 'Alto estándar máximo',
          values: ['26 pies 1 pulg', '26 pies 1 pulg', '16 pies 1 pulg'],
        },
        { label: 'Carga de viento', values: ['Opción', 'Opción', 'Opción'] },
        { label: 'Garantía limitada', values: ['10 años', '10 años', '10 años'] },
      ],
      source:
        'Datos tomados de la ficha de especificaciones que Amarr publica para cada serie, consultada el 10 de septiembre de 2026. Los fabricantes las actualizan, así que verificamos contra el plano vigente antes de ordenar cualquier cosa.',
    },
    faq: [
      {
        question: '¿Cuánto cuesta cambiar una puerta de garaje Amarr?',
        answer:
          'El cambio de una puerta de garaje Amarr residencial empieza en $950 instalada para una puerta certificada contra viento y llega a unos $4,200 para una doble aislada con acabado decorativo. Las resistentes a impactos empiezan alrededor de $1,800. Si lo dañado es una sección y no la puerta entera, el reemplazo de sección empieza en $250 y casi siempre conviene más, siempre que el perfil del panel siga disponible. Las puertas comerciales de las series 2000, 2400 y 2500 se cotizan después de medir, porque el número depende del vano y del paquete de carga de viento.',
      },
      {
        question: '¿Cuál serie comercial de Amarr necesito, la 2000, la 2400 o la 2500?',
        answer:
          'Empiece por el vano, no por el precio. La serie 2500 se detiene en 20 pies 2 pulg de ancho y 16 pies 1 pulg de alto, así que un vano más ancho la descarta de inmediato. Arriba de eso, la 2400 es la puerta de servicio pesado en calibre 24 y acepta el vano estándar más ancho, 30 pies 2 pulg, y la 2000 es la de servicio extra pesado en calibre 20 para vanos que reciben golpes o que abren y cierran todo el día. Medimos, preguntamos con qué frecuencia trabaja la puerta y qué pasa por ahí, y cotizamos la serie que corresponde.',
      },
      {
        question: '¿Cuál es la diferencia entre una Amarr 2402, 2412 y 2422?',
        answer:
          'La construcción. Dentro de una serie, los dos últimos dígitos son el número de capas: la 2402 es de una capa sin aislamiento, la 2412 es de dos capas con poliestireno recubierto de vinilo, y la 2422 es de tres capas. El mismo patrón corre en las otras dos series, así que una 2502 y una 2522 son la misma puerta en una y en tres capas. Las versiones aisladas llevan un valor R de 7.0 y son más rígidas, que es la razón por la que aguantan mejor en un vano que recibe golpes.',
      },
      {
        question: '¿Una puerta comercial Amarr necesita certificación de viento en el condado de Palm Beach?',
        answer:
          'Sí. El condado de Palm Beach está fuera de la zona HVHZ, pero la presión de diseño sigue siendo alta y es más alta cerca del agua, así que una puerta comercial de reemplazo necesita una aprobación de producto de Florida que corresponda a la presión de su dirección, y un permiso tramitado por un contratista con licencia. Dentro de Miami-Dade y Broward necesita un NOA de Miami-Dade. La carga de viento es una opción de fábrica en las series 2000, 2400 y 2500, no lo predeterminado, así que hay que especificarla al ordenar. Adaptarla después no es camino: la certificación cubre el conjunto que se probó.',
      },
      {
        question: '¿Una puerta estilo carruaje es más difícil de reparar?',
        answer:
          'El mecanismo es igual al de cualquier puerta seccional. Lo que cambia son las piezas: los herrajes decorativos y los perfiles de panel están ligados al modelo, así que hay que revisar la disponibilidad antes de darle un número real. El herraje es la parte fácil. Un perfil descontinuado puede significar una puerta nueva.',
      },
      {
        question: '¿Una puerta de carruaje Amarr pasa mi asociación de propietarios y el código de viento?',
        answer:
          'La pregunta de la asociación es de estilo y color, y vive en sus normas arquitectónicas. La pregunta del código es de certificación, y Amarr vende estilos de carruaje en versiones certificadas contra viento y resistentes a impactos, con aprobación de producto de Florida o NOA de Miami-Dade. Le entregamos el plano del fabricante y el número de aprobación para las dos solicitudes.',
      },
    ],
  },
  'wayne-dalton': {
    metaTitle: 'Reparación de Puertas Wayne Dalton en Florida | Desde $150',
    metaDescription:
      'Reparación, cambio de sección e instalación de puertas Wayne Dalton en Florida. Puertas nuevas desde $950, secciones desde $250, resortes TorqueMaster.',
    answer:
      'Reparamos e instalamos puertas de garaje Wayne Dalton en toda Florida. El reemplazo de sección empieza en $250 y una puerta Wayne Dalton nueva certificada contra viento e instalada empieza en $950, con las resistentes a impactos desde unos $1,800. Wayne Dalton es conocida por su sistema de resortes cerrado TorqueMaster, y sus líneas certificadas contra viento llevan aprobación de producto de Florida y NOA de Miami-Dade. Somos una empresa independiente, no un distribuidor de Wayne Dalton.',
    intro: [
      'Wayne Dalton es uno de los fabricantes grandes de puertas residenciales y fue una elección común de los constructores en los fraccionamientos de los años noventa y dos mil de Pembroke Pines, Brandon, Oviedo y Port St. Lucie. Sus líneas certificadas contra viento llevan aprobación de producto de Florida, con versiones con NOA de Miami-Dade para la zona HVHZ, y las uniones de sección que no pellizcan los dedos, presentes en muchas de sus puertas de acero, son una ventaja de seguridad real en una puerta que usan niños.',
      'Lo que distingue a Wayne Dalton para la reparación es el sistema de resortes TorqueMaster, que mete los resortes dentro del tubo de torsión en lugar de ponerlos encima. Es más limpio y más seguro en el uso normal, pero cuando un resorte se rompe las piezas son específicas de ese sistema y el procedimiento de tensado es distinto, y muchas empresas no lo tocan. Nosotros sí, y donde las piezas ya no existen cotizamos la conversión a un sistema de torsión estándar para que la puerta siga funcionando.',
      'Somos una empresa independiente de reparación e instalación, no un distribuidor ni instalador autorizado de Wayne Dalton, y lo decimos. Resortes, secciones y puertas nuevas se cotizan por escrito, y en una puerta nueva le mostramos la aprobación de producto de Florida o el NOA para su zona de viento.',
    ],
    common: [
      'Fallas de resortes TorqueMaster, con piezas específicas del sistema y un procedimiento de tensado que muchas empresas evitan',
      'Daño en la sección inferior y en el sello por la lluvia diaria de la temporada húmeda',
      'Óxido en bisagras, rodillos y soportes en puertas costeras',
      'Disponibilidad del perfil de sección en puertas de los años noventa y principios de los dos mil',
    ],
    series: {
      title: 'Reparación de puertas de garaje Wayne Dalton: síntomas, qué revisar y cuándo llamar',
      intro: [
        'Casi todas las llamadas por una puerta Wayne Dalton en Florida terminan en los resortes, los cables, la sección de abajo o el motor. La marca ha usado más de un sistema de resortes con los años, así que lo primero es averiguar cuál tiene su puerta. Párese dentro del garaje con la puerta cerrada y mire la barra que está encima. Si ve un resorte en espiral alrededor de la barra, es un sistema de torsión estándar. Si solo ve un tubo liso de pared a pared, con los herrajes en los dos extremos, es el sistema TorqueMaster, y los resortes están dentro de ese tubo, donde no se ven.',
        'Dos reglas antes de tocar nada. No toque los resortes, los cables ni los soportes de los extremos, porque sostienen todo el peso de la puerta bajo tensión, y con más razón en un TorqueMaster, que se tensa desde el extremo del tubo de una forma propia de ese sistema. Y si la puerta está abierta y sospecha que un resorte se rompió, no jale la cuerda roja de liberación, porque sin el resorte la puerta puede caerse de golpe. Todas las revisiones de la primera columna se hacen con la puerta cerrada.',
        'Las reparaciones Wayne Dalton salen de la misma lista publicada que cualquier otra puerta: resortes de $150 a $350 cada uno, hacia la parte alta en un TorqueMaster por el costo de las piezas, reparación de cable de $95 a $300, puerta salida del riel de $140 a $600, una sección de $250 a $800 mientras se siga fabricando el perfil, y reparación del motor de $95 a $300. Donde ya no se consiguen piezas TorqueMaster, cotizamos por escrito la conversión a un sistema de torsión estándar antes de empezar.',
      ],
      columns: ['Lo que usted puede revisar primero', 'Lo que necesita un técnico'],
      rows: [
        {
          label: 'La puerta pesa de repente, o el motor la sube unas pulgadas y se detiene',
          values: [
            'Con la puerta cerrada, jale la cuerda de liberación e intente levantarla unas pulgadas a mano. Una puerta balanceada se siente liviana. Si se siente como peso muerto, casi seguro se rompió un resorte. En un TorqueMaster no va a ver la rotura, porque está dentro del tubo. Deténgase ahí y deje el motor apagado.',
            'Cambio de resorte, en un TorqueMaster con las piezas y el procedimiento de tensado que pide ese sistema. Donde ya no hay piezas, conversión a resortes de torsión estándar sobre un eje nuevo, cotizada por escrito antes.',
          ],
        },
        {
          label: 'La puerta sube torcida o un cable cuelga flojo',
          values: [
            'Desde el piso, mire el cable de cada lado donde llega al tambor arriba y al soporte abajo. Busque hilos sueltos u óxido en el soporte inferior. Mantenga la puerta cerrada y el motor apagado.',
            'Un cable que se salió del tambor o que el óxido cortó. La reparación de cable cuesta de $95 a $300, y de $225 a $400 cuando hay que cambiar el tambor con él.',
          ],
        },
        {
          label: 'Rodillos fuera del riel o la puerta trabada a medio camino',
          values: [
            'No vuelva a usar el motor. Revise los dos rieles por si un carro o un bote de basura los dobló, y busque un rodillo que se haya salido del canal.',
            'Volver a montar la puerta en su riel, enderezar o cambiar el riel y reemplazar rodillos gastados. La reparación de una puerta salida del riel cuesta de $140 a $600.',
          ],
        },
        {
          label: 'La sección de abajo está blanda, rajada o deja entrar agua',
          values: [
            'Mire el sello de goma del borde inferior y, por dentro, la sección más baja. Un sello roto solo es un trabajo pequeño. Óxido que atraviesa el acero, o una sección que cede al empujarla, es uno más grande.',
            'Un sello inferior nuevo, que se hace con un mantenimiento desde $85, o una sección de reemplazo de $250 a $800 mientras el perfil se siga fabricando. En una puerta certificada la sección tiene que igualar a la original para que la puerta siga siendo la que describe su aprobación.',
          ],
        },
        {
          label: 'La puerta hace ruido, va dura o chilla',
          values: [
            'Observe los rodillos y las bisagras mientras la puerta se mueve. Rodillos y bisagras secos, oxidados o flojos son la causa habitual del ruido, y en una puerta cerca de la costa el óxido aparece primero en las bisagras.',
            'Un mantenimiento de $85 a $160 cubre balance, rodillos, bisagras, cables, riel, sello y sensores. Si encontramos bisagras o rodillos oxidados, se cotizan antes de cambiarlos.',
          ],
        },
        {
          label: 'El motor no responde',
          values: [
            'Revise el tomacorriente donde se conecta el motor, el breaker y cualquier tomacorriente GFCI del garaje. Confirme que el botón de bloqueo del control de pared esté apagado y cámbiele la pila al control. Algunas puertas Wayne Dalton tienen un motor montado en el tubo encima de la puerta en lugar de un riel en el techo, y las mismas revisiones aplican.',
            'Una falla de tarjeta electrónica, engranaje o sensor, reparada por $95 a $300. Cuando el motor pasa de unos 15 años, o la pieza ya no se consigue, le ponemos al lado el precio de un motor nuevo instalado, desde $275.',
          ],
        },
      ],
      source:
        'Basado en las fallas que diagnosticamos en puertas Wayne Dalton en garajes de Florida. Wayne Dalton ha cambiado sus sistemas de resortes y el diseño de sus secciones con los años, así que la etiqueta de su puerta y las instrucciones del fabricante para su modelo son la referencia, y donde no coincidan con esta tabla, siga esas instrucciones. Somos una empresa independiente, no un distribuidor de Wayne Dalton.',
    },
    faq: [
      {
        question: '¿Cuánto cuesta reparar una puerta de garaje Wayne Dalton?',
        answer:
          'Los mismos precios publicados que cualquier puerta. Los resortes cuestan de $150 a $350 cada uno instalados, hacia la parte alta en un TorqueMaster por las piezas, y el segundo resorte en la misma visita suma de $120 a $250. La reparación de cable cuesta de $95 a $300, la de una puerta salida del riel de $140 a $600, una sección de $250 a $800 mientras se fabrique el perfil, y la reparación del motor de $95 a $300. El mantenimiento cuesta de $85 a $160. Recibe el precio por escrito antes de trabajar, y una salida de emergencia o fuera de horario suma de $150 a $300, que se le dice antes.',
      },
      {
        question: '¿Cómo sé si mi puerta Wayne Dalton tiene resortes TorqueMaster y si uno está roto?',
        answer:
          'Mire la barra encima de la puerta cerrada. Un resorte en espiral visible sobre la barra es un sistema de torsión estándar; un tubo liso sin espiral a la vista es TorqueMaster, con los resortes por dentro. Como la rotura de un resorte TorqueMaster no se ve, la prueba es el peso: con la puerta cerrada jale la cuerda de liberación y levántela unas pulgadas. Si se siente como peso muerto, o el motor la sube unas pulgadas y se detiene, trátelo como un resorte roto, déjela cerrada y llámenos. No intente tensarlo ni destensarlo.',
      },
      {
        question: '¿Se puede convertir una puerta Wayne Dalton TorqueMaster a resortes de torsión estándar?',
        answer:
          'Sí, y lo hacemos cuando ya no se consiguen piezas TorqueMaster para su puerta o cuando el sistema está tan gastado que no vale la pena repararlo. La conversión reemplaza el sistema cerrado por un eje de torsión estándar, resortes calculados para el peso de la puerta, tambores y rodamientos, y la puerta se balancea y se prueba antes de irnos. Se cotiza por escrito después de medir la puerta, para que pueda compararla primero con un simple cambio de resorte.',
      },
      {
        question: '¿Se rompió mi resorte Wayne Dalton y dos empresas no lo quisieron tocar?',
        answer:
          'Casi con seguridad es un sistema TorqueMaster, con los resortes encerrados en el tubo. Las piezas y el procedimiento de tensado son distintos a los de un resorte de torsión estándar, y muchos técnicos no están equipados para eso. Nosotros los reemplazamos dentro del rango de $150 a $350 por resorte, hacia la parte alta por el costo de las piezas, y donde ya no hay piezas convertimos a torsión estándar y lo cotizamos por escrito.',
      },
      {
        question: '¿Me pueden dar un precio por escrito para cambiar los dos resortes TorqueMaster sin ir primero?',
        answer:
          'Sí, como un rango que puede exigirnos. Cambiar los dos resortes dentro del tubo TorqueMaster que ya tiene cuesta de $150 a $350 el primero y de $120 a $250 el segundo en la misma visita, o sea de $270 a $600 el par, más cerca de la parte alta en una puerta doble de 16 pies porque sus resortes son más pesados. Mándenos una foto de la etiqueta del tubo o del soporte del extremo, la etiqueta del modelo de la puerta y los dos extremos del tubo, y le contestamos con una sola cifra por escrito, la opción estándar o de alto ciclaje y la garantía de un año en piezas y mano de obra. Mantenemos el sistema cerrado y revisamos los tambores, los soportes y cualquier pieza anticaída antes de cotizar. No agendamos nada hasta que usted lo apruebe por escrito.',
      },
      {
        question: '¿Puedo conseguir una puerta Wayne Dalton certificada para Miami-Dade?',
        answer:
          'Sí. Wayne Dalton vende puertas con NOA de Miami-Dade para la zona HVHZ y con aprobación de producto de Florida para el resto del estado. Cuál le corresponde depende de su presión de diseño y de si quiere certificada contra viento o resistente a impactos, y documentamos la aprobación en el permiso.',
      },
    ],
  },
};
