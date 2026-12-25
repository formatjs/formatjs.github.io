import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Un polyfill/ponyfill para `,n.jsx(r.code,{children:`Intl.Collator`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-collator`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-collator.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-collator`,alt:`size`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.Collator`}),` ofrece comparación de cadenas sensible a la configuración regional para ordenar y
buscar. El polyfill de FormatJS implementa la superficie de la API de ECMA-402 y usa
datos generados del algoritmo de intercalación de Unicode (UCA) y de intercalación de CLDR para
la comparación en tiempo de ejecución.`]}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-collator
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`polyfill-global`,children:[`Polyfill global`,n.jsx(r.a,{className:`header-link`,href:`#polyfill-global`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El punto de entrada condicional conserva un `,n.jsx(r.code,{children:`Intl.Collator`}),` del entorno que se pueda invocar.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` collator `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`Collator`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'sv'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sorted `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`'ä'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'z'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'å'`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`sort`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`collator`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`compare`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`forzar-el-polyfill`,children:[`Forzar el polyfill`,n.jsx(r.a,{className:`header-link`,href:`#forzar-el-polyfill`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill-force.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Collator`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` collator `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Collator`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'zh-u-co-pinyin'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  sensitivity`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'variant'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`funcionalidades-admitidas`,children:[`Funcionalidades admitidas`,n.jsx(r.a,{className:`header-link`,href:`#funcionalidades-admitidas`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator(locales, options)`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.supportedLocalesOf(locales, options)`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.prototype.compare`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.prototype.resolvedOptions()`})}),`
`,n.jsxs(r.li,{children:[`Claves de extensión Unicode `,n.jsx(r.code,{children:`co`}),`, `,n.jsx(r.code,{children:`kn`}),` y `,n.jsx(r.code,{children:`kf`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`numeric`}),`, `,n.jsx(r.code,{children:`caseFirst`}),`, `,n.jsx(r.code,{children:`sensitivity`}),`, `,n.jsx(r.code,{children:`usage`}),` e `,n.jsx(r.code,{children:`ignorePunctuation`})]}),`
`,n.jsx(r.li,{children:`Datos de intercalación raíz de CLDR, además de metadatos de intercalación y adaptaciones
(tailorings) generados para cada configuración regional`}),`
`,n.jsxs(r.li,{children:[`Ordenación de acentos del francés canadiense para `,n.jsx(r.code,{children:`fr-CA`})]}),`
`,n.jsx(r.li,{children:`Ordenación de escrituras de CLDR, incluidos el griego, el cirílico y el árabe antes del alfabeto latino en
sus respectivas configuraciones regionales`}),`
`]}),`
`,n.jsxs(r.h2,{id:`modelo-de-datos`,children:[`Modelo de datos`,n.jsx(r.a,{className:`header-link`,href:`#modelo-de-datos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El paquete consume los datos de intercalación de CLDR generados en
`,n.jsx(r.code,{children:`@formatjs_generated/cldr.collation`}),`. Los scripts que se ejecutan durante la compilación analizan los datos UCA comunes de CLDR
y el XML de intercalación LDML para que las aplicaciones no tengan que analizar XML en tiempo de ejecución.`]}),`
`,n.jsxs(r.h2,{id:`pruebas`,children:[`Pruebas`,n.jsx(r.a,{className:`header-link`,href:`#pruebas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este paquete se prueba con las pruebas unitarias de FormatJS, las pruebas del analizador y
datos de conformidad generados a partir de ICU4J y del `,n.jsx(r.code,{children:`Intl.Collator`}),` nativo.`]}),`
`,n.jsxs(r.p,{children:[`El destino `,n.jsx(r.code,{children:`:test262`}),` de Bazel compara los resultados de las pruebas originales con una línea base de fallos
revisada. Consulta el `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`informe de conformidad`}),`
para conocer las limitaciones conocidas; `,n.jsx(r.code,{children:`bazel test //packages/intl-collator:test262-strict`}),`
exige cero fallos.`]}),`
`,n.jsxs(r.h2,{id:`validación-de-entradas`,children:[`Validación de entradas`,n.jsx(r.a,{className:`header-link`,href:`#validación-de-entradas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Las opciones `,n.jsx(r.code,{children:`collation`}),` mal formadas lanzan `,n.jsx(r.code,{children:`RangeError`}),`; los valores bien formados pero no admitidos
recurren a una alternativa durante la negociación de la configuración regional. `,n.jsx(r.code,{children:`compare`}),` convierte los argumentos en cadenas en
orden de izquierda a derecha y rechaza los Symbols con `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.h3,{id:`descriptores-integrados`,children:[`Descriptores integrados`,n.jsx(r.a,{className:`header-link`,href:`#descriptores-integrados`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Collator()`}),` crea una instancia nueva tanto si se llama con `,n.jsx(r.code,{children:`new`}),` como sin él.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions`}),` y `,n.jsx(r.code,{children:`supportedLocalesOf`}),` son métodos modificables y configurables,
pero no se pueden construir con `,n.jsx(r.code,{children:`new`}),`. La propiedad `,n.jsx(r.code,{children:`prototype`}),` del constructor
no es modificable; el getter de compare y la función enlazada exponen los nombres estándar.`]}),`
`,n.jsxs(r.p,{children:[`La configuración regional resuelta y `,n.jsx(r.code,{children:`usage`}),` proporcionan los valores predeterminados de `,n.jsx(r.code,{children:`caseFirst`}),` e
`,n.jsx(r.code,{children:`ignorePunctuation`}),`. En tailandés, la puntuación se ignora de forma predeterminada. Establece
`,n.jsx(r.code,{children:`ignorePunctuation: false`}),` para conservarla.`]}),`
`,n.jsxs(r.p,{children:[`Los datos `,n.jsx(r.code,{children:`root`}),` de CLDR siguen disponibles para la herencia de la intercalación, pero se excluyen
de los identificadores de configuración regional disponibles que se usan durante la negociación.`]}),`
`,n.jsxs(r.p,{children:[`Los metadatos de intercalación y las claves de adaptación usan los tipos canónicos de BCP 47 de CLDR,
como `,n.jsx(r.code,{children:`phonebk`}),`, `,n.jsx(r.code,{children:`trad`}),` y `,n.jsx(r.code,{children:`dict`}),`, en lugar de los nombres heredados de LDML.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`usage: "search"`}),` selecciona la adaptación de búsqueda de CLDR con independencia de las palabras clave
de intercalación para ordenar. Su intercalación resuelta es `,n.jsx(r.code,{children:`default`}),`; las comparaciones de búsqueda están pensadas
para buscar coincidencias, no para obtener un orden estable.`]}),`
`,n.jsxs(r.h2,{id:`pruebas-de-rendimiento`,children:[`Pruebas de rendimiento`,n.jsx(r.a,{className:`header-link`,href:`#pruebas-de-rendimiento`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Desde una copia del repositorio:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel run //packages/intl-collator/benchmark:run
`})})}),`
`,n.jsxs(r.p,{children:[`La prueba de rendimiento compara casos de escritura latina, acentos, números, normalización, adaptación al sueco
y CJK con el `,n.jsx(r.code,{children:`Intl.Collator`}),` nativo. Cada tarea cronometrada realiza 32 comparaciones;
se excluyen la construcción del formateador y la inicialización de los módulos.`]}),`
`,n.jsxs(r.h2,{id:`coherencia-de-las-comparaciones`,children:[`Coherencia de las comparaciones`,n.jsx(r.a,{className:`header-link`,href:`#coherencia-de-las-comparaciones`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`numeric: true`}),` mantiene como significativas las secuencias de dígitos sin correspondencia (`,n.jsx(r.code,{children:`x < x1 < x2`}),`).
`,n.jsx(r.code,{children:`sensitivity: 'case'`}),` usa los pesos primarios y de mayúsculas/minúsculas, por lo que las variantes de anchura y de
ligadura con el mismo uso de mayúsculas se consideran iguales.
Con la sensibilidad variant, un `,n.jsx(r.code,{children:`caseFirst`}),` explícito ordena las mayúsculas/minúsculas antes que otras diferencias
terciarias, como las formas en círculo. `,n.jsx(r.code,{children:`ignorePunctuation`}),` conserva las letras y los
dígitos e ignora los acentos unidos a la puntuación ignorada. Las cadenas canónicamente
equivalentes se consideran iguales, incluidas las letras acentuadas precompuestas y descompuestas.
Una marca combinante puede dejar intacta una contracción y aportar a la vez su
propio peso de acento. La sensibilidad selecciona los niveles de UCA después de la adaptación
a la configuración regional. En sueco, `,n.jsx(r.code,{children:`ä`}),` y `,n.jsx(r.code,{children:`æ`}),` comparten un peso primario y se diferencian con
la sensibilidad accent.`]}),`
`,n.jsxs(r.h2,{id:`extensión-de-rust-para-hermes`,children:[`Extensión de Rust para Hermes`,n.jsx(r.a,{className:`header-link`,href:`#extensión-de-rust-para-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`crates/intl_collator`}),` porta a Rust el perfil de comparación de ordenación y búsqueda de CLDR.
ICU4X proporciona la normalización. Los datos generados siguen siendo
estáticos, igual que en este paquete. Ambas implementaciones usan el orden por radical y trazos de CLDR
para los caracteres han y ordenan los puntos de código no asignados antes de los caracteres finales.
La intercalación estándar del japonés ordena primero el alfabeto latino, luego el kana y después el han.
Las marcas de vocal larga del japonés se comparan usando el kana anterior.
El bretón ordena `,n.jsx(r.code,{children:`ch`}),`, `,n.jsx(r.code,{children:`c’h`}),` y luego `,n.jsx(r.code,{children:`d`}),`.
La intercalación de búsqueda usa las reglas de búsqueda de CLDR, incluida la coincidencia en orden lógico para
las vocales del tailandés y del lao.
El danés y el maltés ordenan primero las mayúsculas de forma predeterminada. El tailandés ignora la puntuación de
forma predeterminada al ordenar y la mantiene como significativa al buscar. Las opciones explícitas prevalecen sobre
estos valores predeterminados.
Cuando una configuración regional del entorno recurre a los datos de una configuración regional padre incluida en el bundle, la comparación usa la
intercalación de esa configuración regional padre y `,n.jsx(r.code,{children:`resolvedOptions().locale`}),` conserva la configuración regional del entorno.
Los resultados de ICU pueden variar según la versión de Unicode y la adaptación de la configuración regional.`]}),`
`,n.jsxs(r.p,{children:[`Sigue la `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guía del SDK nativo`}),`: enlaza
`,n.jsx(r.code,{children:`:collator`}),`, instálalo después de la canonicalización, o registra `,n.jsx(r.code,{children:`js/37-IntlCollator.js`}),`
y llama al instalador precompilado. El SDK incluye encabezados públicos, el código fuente del adaptador de C++,
archivos de Rust para Linux/macOS y un ejemplo de prueba de humo tipado para un consumidor independiente.
La guía del SDK también cubre los archivos para Android y el ejemplo de React Native.`]}),`
`,n.jsx(r.p,{children:`Las pruebas cubren todas las configuraciones regionales e intercalaciones anunciadas, el corpus nativo/TS existente,
las combinaciones de opciones, la coherencia del comparador, las entradas UTF-16 y la integración de Hermes con código fuente y
bytecode optimizado.`}),`
`,n.jsxs(r.h2,{id:`rendimiento-medido`,children:[`Rendimiento medido`,n.jsx(r.a,{className:`header-link`,href:`#rendimiento-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-y-javascript-nativo`,children:[`TypeScript y JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-y-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Mediciones del 2026-10-31 en Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2; revisión `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de siete rondas tras el calentamiento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS con todas las funciones auxiliares, ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, alfabeto latino`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,737,941`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,730,040`}),n.jsx(r.td,{style:{textAlign:`right`},children:`24,294,971`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, acentos`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,518,781`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,571,911`}),n.jsx(r.td,{style:{textAlign:`right`},children:`15,283,545`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, numérico`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,056,659`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,087,461`}),n.jsx(r.td,{style:{textAlign:`right`},children:`10,675,164`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, normalización`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,225,996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,260,143`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,569,382`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, sueco`}),n.jsx(r.td,{style:{textAlign:`right`},children:`844,532`}),n.jsx(r.td,{style:{textAlign:`right`},children:`833,611`}),n.jsx(r.td,{style:{textAlign:`right`},children:`17,516,847`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, CJK`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,823`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,840`}),n.jsx(r.td,{style:{textAlign:`right`},children:`21,267,978`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construcción + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`751,190`}),n.jsx(r.td,{style:{textAlign:`right`},children:`623,669`}),n.jsx(r.td,{style:{textAlign:`right`},children:`477,774`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS usa las funciones auxiliares de Intl del entorno; TS con todas las funciones auxiliares instala todas las API de Intl de FormatJS.
Se excluyen la carga de módulos y el registro de datos. Las filas de construcción incluyen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Son micropruebas de rendimiento en escritorio; los datos de configuración regional nativos pueden
variar. † indica filas con alta variabilidad (máx./mín. de las rondas > 1,5). Consulta las `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabajo, los comandos y los resultados sin procesar`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-de-rust`,children:[`Núcleo de Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-de-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación del núcleo de Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/llamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo de Rust, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, alfabeto latino`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.039`}),n.jsx(r.td,{style:{textAlign:`right`},children:`962,836`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, acentos`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.923`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,083,543`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, numérico`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.358`}),n.jsx(r.td,{style:{textAlign:`right`},children:`736,517`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, normalización`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.213`}),n.jsx(r.td,{style:{textAlign:`right`},children:`824,714`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, sueco`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.905`}),n.jsx(r.td,{style:{textAlign:`right`},children:`524,860`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`compare, CJK`}),n.jsx(r.td,{style:{textAlign:`right`},children:`124.791`}),n.jsx(r.td,{style:{textAlign:`right`},children:`8,013`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construcción + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.910`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,098,627`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Misma máquina y revisión del código, compilación optimizada de Rust, siete rondas tras el calentamiento.
Los tiempos del núcleo de Rust excluyen el trabajo de Hermes/JSI y la comunicación con JS; las entradas son
cadenas de Rust o UTF-16 preparadas de antemano. Las diferencias en los datos y en las interfaces de las API impiden cuantificar directamente
la mejora de velocidad respecto a TS o JS nativo. † indica una relación máx./mín. entre rondas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalles de la carga de trabajo y resultados sin procesar`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};