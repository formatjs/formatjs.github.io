import{n as e,t}from"./index-BoEWNEmj.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Un polyfill/ponyfill para `,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-supportedvaluesof`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-supportedvaluesof.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-supportedvaluesof`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-supportedvaluesof
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`requisitos`,children:[`Requisitos`,n.jsx(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator`,children:n.jsx(r.code,{children:`Intl.Collator`})})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` o `,n.jsx(r.a,{href:`intl-datetimeformat`,children:`polyfill`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` o `,n.jsx(r.a,{href:`intl-numberformat`,children:`polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`La enumeración de zonas horarias usa los ID principales fijados de IANA/CLDR, incluidos los ID
específicos de cada país, como `,n.jsx(r.code,{children:`Africa/Accra`}),`. Omite los alias, como `,n.jsx(r.code,{children:`America/Yellowknife`}),`.
La lista siempre incluye `,n.jsx(r.code,{children:`UTC`}),`. Con el DateTimeFormat de FormatJS, también refleja
el paquete de zonas horarias cargado y las zonas fijas de IANA integradas. La enumeración de zonas horarias
funciona antes de cargar los datos de configuración regional. Los entornos más antiguos pueden resolver un ID principal con una grafía
más antigua.`]}),`
`,n.jsxs(r.h3,{id:`uso-sencillo`,children:[`Uso sencillo`,n.jsx(r.a,{className:`header-link`,href:`#uso-sencillo`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`importación-dinámica-y-detección-de-capacidades`,children:[`Importación dinámica y detección de capacidades`,n.jsx(r.a,{className:`header-link`,href:`#importación-dinámica-y-detección-de-capacidades`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`sdk-nativo-de-hermes`,children:[`SDK nativo de Hermes`,n.jsx(r.a,{className:`header-link`,href:`#sdk-nativo-de-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El `,n.jsx(r.a,{href:`intl-getcanonicallocales#sdk-nativo-de-hermes`,children:`SDK compartido de Hermes`}),` también proporciona
`,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),`. Compílalo y extráelo en Linux y, después, enlaza
`,n.jsx(r.code,{children:`@formatjs_intl_getcanonicallocales_hermes//:supported_values`}),` en el consumidor.
Contiene un archivo de Rust precompilado; los consumidores necesitan Hermes y una cadena de herramientas de C++,
no un compilador de Rust. Consulta la `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guía del SDK`}),` para conocer los paquetes
para escritorio y Android y la instalación de las doce API.`]}),`
`,n.jsxs(r.p,{children:[`Instala primero implementaciones de confianza de `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`, `,n.jsx(r.code,{children:`Intl.NumberFormat`}),` e `,n.jsx(r.code,{children:`Intl.Collator`}),`.
Rust filtra los candidatos de CLDR/IANA según las capacidades reales de esos
formateadores. El instalador proporciona `,n.jsx(r.code,{children:`UTC`}),`, `,n.jsx(r.code,{children:`iso8601`}),`
y las unidades y los sistemas de numeración necesarios sin depender de formateadores.`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/supported_values.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Para iniciar la extensión solo con bytecode, compila el archivo `,n.jsx(r.code,{children:`js/extensions.js`}),` del SDK con
el `,n.jsx(r.code,{children:`hermesc`}),` correspondiente, evalúalo para obtener `,n.jsx(r.code,{children:`extensions`}),` y, después, llama a:`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsx(r.code,{className:`language-cpp code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` extensions`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`Para el registro en el núcleo/contrib de Hermes, añade `,n.jsx(r.code,{children:`js/31-IntlSupportedValuesOf.js`}),` a
la lista de fuentes de extensiones y llama al mismo instalador de dos argumentos desde su
despachador de C++. Consulta las `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`instrucciones del SDK`}),`
y el `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`consumidor independiente`}),`.`]}),`
`,n.jsxs(r.h2,{id:`pruebas`,children:[`Pruebas`,n.jsx(r.a,{className:`header-link`,href:`#pruebas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El destino `,n.jsx(r.code,{children:`:test262`}),` de Bazel ejecuta las pruebas originales y compara los resultados con una línea base de fallos revisada. Superar esta comprobación no significa que todas las pruebas hayan pasado. Consulta el `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`informe de conformidad`}),`; ejecuta `,n.jsx(r.code,{children:`bazel test //packages/intl-supportedvaluesof:test262-strict`}),` para exigir que no haya fallos.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`//packages/intl-supportedvaluesof:rust_conformance_test`}),` compara cada lista de salida de Rust
con TypeScript usando observaciones reales de los formateadores del entorno.
`,n.jsx(r.code,{children:`//native/hermes/tests:supported_values_conformance_test`}),` repite la comparación
dentro de Hermes con formateadores reales de TS y comprueba la conversión, la identidad de las excepciones,
los descriptores de funciones y los arrays de resultados nuevos. BuildBuddy en Linux compila y prueba
el SDK y hace la compilación cruzada del consumidor independiente; macOS solo ejecuta su
ejecutable y su bytecode descargados.`]}),`
`,n.jsxs(r.h2,{id:`conversión-de-la-clave`,children:[`Conversión de la clave`,n.jsx(r.a,{className:`header-link`,href:`#conversión-de-la-clave`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` convierte su clave en una cadena antes de validar la
categoría. Se aceptan los objetos envoltorio de String; los Symbol lanzan `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` se puede invocar, pero no se puede usar como constructor.`]}),`
`,n.jsx(r.p,{children:`Con el DateTimeFormat de FormatJS, los resultados de calendarios reflejan los datos de calendario cargados
en todas las configuraciones regionales y usan identificadores canónicos.`}),`
`,n.jsxs(r.p,{children:[`La categoría `,n.jsx(r.code,{children:`unit`}),` devuelve todas las unidades autorizadas, independientemente de la compatibilidad
del formateador. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalunits`,children:`ECMA-402 §6.6.3`})]}),`
`,n.jsxs(r.p,{children:[`La categoría `,n.jsx(r.code,{children:`numberingSystem`}),` incluye todos los sistemas de la tabla 30. Los sistemas
adicionales requieren compatibilidad en NumberFormat, DateTimeFormat y RelativeTimeFormat.
El polyfill comprueba el inglés y las configuraciones regionales asociadas al sistema en CLDR.
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalnumberingsystems`,children:`ECMA-402 §6.7.1`})]}),`
`,n.jsxs(r.p,{children:[`Los códigos de moneda se comprueban con NumberFormat y, si está instalado, con
DisplayNames. El polyfill prueba otras configuraciones regionales de CLDR cuando CLDR no tiene un nombre
en inglés. FormatJS también proporciona el nombre registrado en inglés de `,n.jsx(r.code,{children:`XAD`}),`.
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalcurrencies`,children:`ECMA-402 §6.4`}),`
`,n.jsx(r.a,{href:`https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/amendments/dl-currency-iso-amendment-179.pdf`,children:`Enmienda 179 de ISO 4217`})]}),`
`,n.jsxs(r.p,{children:[`El DateTimeFormat de FormatJS proporciona directamente su lista de calendarios cargados. Con otros
formateadores, las comprobaciones de calendarios prueban el inglés y las configuraciones regionales asociadas a cada
calendario en CLDR. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecalendars`,children:`ECMA-402 §6.9.1`})]}),`
`,n.jsxs(r.p,{children:[`Los candidatos de zonas horarias incluyen los registros Zone `,n.jsx(r.code,{children:`etcetera`}),` fijados de IANA y `,n.jsx(r.code,{children:`UTC`}),`,
además de las zonas de transición continentales. El filtrado en tiempo de ejecución conserva los identificadores
principales y omite los alias, como `,n.jsx(r.code,{children:`Etc/UTC`}),`.`]}),`
`,n.jsxs(r.p,{children:[`La enumeración de intercalaciones prueba las configuraciones regionales candidatas derivadas de CLDR para cada tipo,
incluidas las intercalaciones específicas de una configuración regional, como `,n.jsx(r.code,{children:`phonebk`}),` del alemán y `,n.jsx(r.code,{children:`trad`}),` del español.
Solo se devuelven las intercalaciones que acepta el Collator instalado.`]}),`
`,n.jsxs(r.h2,{id:`rendimiento-medido`,children:[`Rendimiento medido`,n.jsx(r.a,{className:`header-link`,href:`#rendimiento-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-y-javascript-nativo`,children:[`TypeScript y JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-y-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Mediciones del 2026-10-31 en Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2; revisión `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de siete rondas tras el calentamiento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS con todas las funciones auxiliares, ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`calendar`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,875`}),n.jsx(r.td,{style:{textAlign:`right`},children:`45,964`}),n.jsx(r.td,{style:{textAlign:`right`},children:`319,540†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`timeZone`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,193`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,702`}),n.jsx(r.td,{style:{textAlign:`right`},children:`16,757`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`10,122`}),n.jsx(r.td,{style:{textAlign:`right`},children:`39,207`}),n.jsx(r.td,{style:{textAlign:`right`},children:`519,946`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS usa las funciones auxiliares de Intl del entorno; TS con todas las funciones auxiliares instala todas las API de Intl de FormatJS.
Se excluyen la carga de módulos y el registro de datos. Las filas de construcción incluyen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Son micropruebas de rendimiento en escritorio; los datos de configuración regional nativos pueden
variar. † indica filas con alta variabilidad (máx./mín. de las rondas > 1,5). Consulta las `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabajo, los comandos y los resultados sin procesar`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-de-rust`,children:[`Núcleo de Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-de-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación del núcleo de Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/llamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo de Rust, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`calendar`}),n.jsx(r.td,{style:{textAlign:`right`},children:`878.891`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,138`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`timeZone`}),n.jsx(r.td,{style:{textAlign:`right`},children:`20653.490`}),n.jsx(r.td,{style:{textAlign:`right`},children:`48`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`60.491`}),n.jsx(r.td,{style:{textAlign:`right`},children:`16,531`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Misma máquina y revisión del código, compilación optimizada de Rust, siete rondas tras el calentamiento.
Los tiempos del núcleo de Rust excluyen el trabajo de Hermes/JSI y la comunicación con JS; las entradas son
cadenas de Rust o UTF-16 preparadas de antemano. Las diferencias en los datos y en las interfaces de las API impiden cuantificar directamente
la mejora de velocidad respecto a TS o JS nativo. † indica una relación máx./mín. entre rondas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalles de la carga de trabajo y resultados sin procesar`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};