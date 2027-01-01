import{n as e,t}from"./index-sfqAyFaO.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Un polyfill para `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` y `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString`,children:n.jsx(r.code,{children:`Number.prototype.toLocaleString`})}),` de ESNext.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-numberformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-numberformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-numberformat`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`conformidad-con-la-especificación-ecma-402`,children:[`Conformidad con la especificación ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#conformidad-con-la-especificación-ecma-402`,children:`#`})]}),`
`,n.jsx(r.p,{children:`El acceso a las ranuras privadas y las cachés de patrones numéricos estándar usan operaciones de WeakMap
capturadas al cargar los módulos.`}),`
`,n.jsxs(r.p,{children:[`Este paquete implementa `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`. Consulta el `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`informe de conformidad`}),` para conocer la cobertura probada y las limitaciones conocidas.`]}),`
`,n.jsxs(r.p,{children:[`Los resultados de `,n.jsx(r.code,{children:`formatToParts`}),` de un solo valor contienen objetos nuevos con propiedades de datos propias `,n.jsx(r.code,{children:`type`}),` y `,n.jsx(r.code,{children:`value`}),`
que son modificables, enumerables y configurables.`]}),`
`,n.jsxs(r.h3,{id:`-todas-las-funcionalidades-implementadas`,children:[`✅ Todas las funcionalidades implementadas`,n.jsx(r.a,{className:`header-link`,href:`#-todas-las-funcionalidades-implementadas`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`métodos-principales`,children:[`Métodos principales`,n.jsx(r.a,{className:`header-link`,href:`#métodos-principales`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(number)`})}),` - Da formato a un único número`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(number)`})}),` - Da formato a un número y devuelve un array de partes`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRange(start, end)`})}),` - Da formato a un intervalo de números (`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`NumberFormat v3`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRangeToParts(start, end)`})}),` - Da formato a un intervalo de números y devuelve un array de partes que indica el origen de cada una`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - Devuelve las opciones de formato resueltas`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`llamadas-heredadas-al-constructor`,children:[`Llamadas heredadas al constructor`,n.jsx(r.a,{className:`header-link`,href:`#llamadas-heredadas-al-constructor`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Llamar a `,n.jsx(r.code,{children:`NumberFormat.call(receiver, locales, options)`}),` con un receptor que hereda
de `,n.jsx(r.code,{children:`NumberFormat.prototype`}),` devuelve ese receptor con un formateador oculto.
Sus métodos `,n.jsx(r.code,{children:`format`}),` y `,n.jsx(r.code,{children:`resolvedOptions`}),` usan el formateador oculto.
`,n.jsx(r.code,{children:`formatToParts`}),`, `,n.jsx(r.code,{children:`formatRange`}),` y `,n.jsx(r.code,{children:`formatRangeToParts`}),` requieren un formateador
inicializado y lanzan una excepción con estos envoltorios. Repetir la inicialización heredada lanza una excepción.
Llamar a un formateador ya inicializado conserva sus opciones originales.`]}),`
`,n.jsx(r.p,{children:`Los métodos de configuración regional de Number y BigInt instalados aceptan primitivos y valores
envueltos de su propio tipo. Los receptores no válidos lanzan una excepción antes de leer las opciones.`}),`
`,n.jsxs(r.h4,{id:`estilos-de-formato`,children:[`Estilos de formato`,n.jsx(r.a,{className:`header-link`,href:`#estilos-de-formato`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'decimal'`})}),` - Formato numérico simple (predeterminado)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'currency'`})}),` - Formato de moneda (por ejemplo, "$1,234.56")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'percent'`})}),` - Formato de porcentaje (por ejemplo, "12.34%")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'unit'`})}),` - Formato de unidades (por ejemplo, "12.34 meters")`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`funcionalidades-de-numberformat-v3`,children:[`Funcionalidades de NumberFormat v3`,n.jsx(r.a,{className:`header-link`,href:`#funcionalidades-de-numberformat-v3`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Todas las funcionalidades de la `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`propuesta Intl.NumberFormat v3`}),` están implementadas:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`1. formatRange & formatRangeToParts`})}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` nf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`200`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "$100.00 – $200.00"`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`2. useGrouping mejorado`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'always'`}),` - Usa siempre separadores de agrupación`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (predeterminado) - Usa la agrupación según la configuración regional`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'min2'`}),` - Agrupa solo si hay al menos 2 dígitos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`false`}),` - No usa nunca la agrupación`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`3. Opciones de redondeo completas`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingIncrement`}),` - Redondea a incrementos concretos (1, 2, 5, 10, 20, 25, 50, 100, ...)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingMode`}),` - Nueve modos de redondeo:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'ceil'`}),`, `,n.jsx(r.code,{children:`'floor'`}),`, `,n.jsx(r.code,{children:`'expand'`}),`, `,n.jsx(r.code,{children:`'trunc'`}),`, `,n.jsx(r.code,{children:`'halfCeil'`}),`, `,n.jsx(r.code,{children:`'halfFloor'`}),`, `,n.jsx(r.code,{children:`'halfExpand'`}),`, `,n.jsx(r.code,{children:`'halfTrunc'`}),`, `,n.jsx(r.code,{children:`'halfEven'`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingPriority`}),` - Controla el redondeo con dígitos significativos frente a dígitos fraccionarios`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),`, `,n.jsx(r.code,{children:`'morePrecision'`}),`, `,n.jsx(r.code,{children:`'lessPrecision'`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`trailingZeroDisplay`}),` - Controla los ceros finales`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (predeterminado), `,n.jsx(r.code,{children:`'stripIfInteger'`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`4. Compatibilidad con decimales en cadenas`})}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Preserve precision for very large/small numbers`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'12345678901234567890'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`5. signDisplay mejorado`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (predeterminado), `,n.jsx(r.code,{children:`'always'`}),`, `,n.jsx(r.code,{children:`'never'`}),`, `,n.jsx(r.code,{children:`'exceptZero'`}),`, `,n.jsx(r.code,{children:`'negative'`})]}),`
`]}),`
`,n.jsxs(r.h4,{id:`conservación-de-ceros-finales-etapa-3`,children:[`Conservación de ceros finales (etapa 3)`,n.jsx(r.a,{className:`header-link`,href:`#conservación-de-ceros-finales-etapa-3`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Implementa el `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-keep-trailing-zeros/`,children:`borrador Keep trailing zeros`}),`.
Las cadenas numéricas conservan su precisión dentro de los límites de dígitos configurados.
Las notaciones científica y de ingeniería usan el valor decimal exacto para seleccionar el exponente.
Las entradas Number y BigInt mantienen su comportamiento actual.`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` nf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.00'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.00"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.0000'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.000" (default maximumFractionDigits: 3)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.0'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'1.00'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.0–1.00"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`trailingZeroDisplay`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'stripToMinimum'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'1.00'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`stripToMinimum`}),` elimina los ceros finales de la entrada que superan el mínimo configurado
de dígitos fraccionarios/significativos. `,n.jsx(r.code,{children:`stripIfInteger`}),` elimina la parte fraccionaria solo cuando el
resultado redondeado es un entero. La notación exponencial en las cadenas de entrada también conserva la
precisión original: `,n.jsx(r.code,{children:`nf.format('1.20e1')`}),` devuelve `,n.jsx(r.code,{children:`"12.0"`}),`.
Como se trata de una propuesta en etapa 3, `,n.jsx(r.code,{children:`shouldPolyfill(locale)`}),` no la exige de forma
predeterminada; pasa `,n.jsx(r.code,{children:`shouldPolyfill(locale, {stage3: true})`}),` para detectar si falta la compatibilidad
nativa o importa `,n.jsx(r.code,{children:`@formatjs/intl-numberformat/polyfill-force.js`}),`.`]}),`
`,n.jsxs(r.h4,{id:`estilos-de-notación`,children:[`Estilos de notación`,n.jsx(r.a,{className:`header-link`,href:`#estilos-de-notación`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'standard'`})}),` - Notación simple (predeterminada)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'scientific'`})}),` - Notación científica (por ejemplo, "1.234E3")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'engineering'`})}),` - Notación de ingeniería (por ejemplo, "1.234E3")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'compact'`})}),` - Notación compacta (por ejemplo, "1.2K", "1.2M")`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`compactDisplay`}),`: `,n.jsx(r.code,{children:`'short'`}),` o `,n.jsx(r.code,{children:`'long'`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`La notación compacta conserva los signos de porcentaje y el formato de moneda/contable.
`,n.jsx(r.code,{children:`useGrouping`}),` sigue aplicándose. Las partes de porcentaje siguen siendo `,n.jsx(r.code,{children:`percentSign`}),`. Algunas disposiciones nativas de ICU difieren
del modelo actual de ECMA-402; consulta el `,n.jsx(r.a,{href:`https://github.com/tc39/ecma402/pull/1117`,children:`PR #1117 de la especificación`}),`.`]}),`
`,n.jsxs(r.h4,{id:`opciones-de-moneda`,children:[`Opciones de moneda`,n.jsx(r.a,{className:`header-link`,href:`#opciones-de-moneda`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`currencyDisplay`}),`: `,n.jsx(r.code,{children:`'symbol'`}),`, `,n.jsx(r.code,{children:`'narrowSymbol'`}),`, `,n.jsx(r.code,{children:`'code'`}),`, `,n.jsx(r.code,{children:`'name'`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`currencySign`}),`: `,n.jsx(r.code,{children:`'standard'`}),`, `,n.jsx(r.code,{children:`'accounting'`})]}),`
`,n.jsx(r.li,{children:`Se admiten todos los códigos de moneda ISO 4217 (más de 150 monedas)`}),`
`]}),`
`,n.jsxs(r.h4,{id:`compatibilidad-con-unidades`,children:[`Compatibilidad con unidades`,n.jsx(r.a,{className:`header-link`,href:`#compatibilidad-con-unidades`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Se admiten por completo las `,n.jsx(r.strong,{children:`45 unidades autorizadas por ECMA-402`}),`:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Digitales (11 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`bit`}),`, `,n.jsx(r.code,{children:`byte`}),`, `,n.jsx(r.code,{children:`kilobit`}),`, `,n.jsx(r.code,{children:`kilobyte`}),`, `,n.jsx(r.code,{children:`megabit`}),`, `,n.jsx(r.code,{children:`megabyte`}),`, `,n.jsx(r.code,{children:`gigabit`}),`, `,n.jsx(r.code,{children:`gigabyte`}),`, `,n.jsx(r.code,{children:`terabit`}),`, `,n.jsx(r.code,{children:`terabyte`}),`, `,n.jsx(r.code,{children:`petabyte`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Duración (10 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`year`}),`, `,n.jsx(r.code,{children:`month`}),`, `,n.jsx(r.code,{children:`week`}),`, `,n.jsx(r.code,{children:`day`}),`, `,n.jsx(r.code,{children:`hour`}),`, `,n.jsx(r.code,{children:`minute`}),`, `,n.jsx(r.code,{children:`second`}),`, `,n.jsx(r.code,{children:`millisecond`}),`, `,n.jsx(r.code,{children:`microsecond`}),`, `,n.jsx(r.code,{children:`nanosecond`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Longitud (9 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`centimeter`}),`, `,n.jsx(r.code,{children:`meter`}),`, `,n.jsx(r.code,{children:`kilometer`}),`, `,n.jsx(r.code,{children:`millimeter`}),`, `,n.jsx(r.code,{children:`foot`}),`, `,n.jsx(r.code,{children:`inch`}),`, `,n.jsx(r.code,{children:`yard`}),`, `,n.jsx(r.code,{children:`mile`}),`, `,n.jsx(r.code,{children:`mile-scandinavian`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Masa (5 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`gram`}),`, `,n.jsx(r.code,{children:`kilogram`}),`, `,n.jsx(r.code,{children:`ounce`}),`, `,n.jsx(r.code,{children:`pound`}),`, `,n.jsx(r.code,{children:`stone`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Volumen (4 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`liter`}),`, `,n.jsx(r.code,{children:`milliliter`}),`, `,n.jsx(r.code,{children:`gallon`}),`, `,n.jsx(r.code,{children:`fluid-ounce`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Superficie (2 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`acre`}),`, `,n.jsx(r.code,{children:`hectare`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Temperatura (2 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`celsius`}),`, `,n.jsx(r.code,{children:`fahrenheit`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Ángulo (1 unidad)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`degree`})}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Concentración (1 unidad)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`percent`})}),`
`]}),`
`,n.jsxs(r.p,{children:[`También se admiten `,n.jsx(r.strong,{children:`unidades compuestas`}),` (por ejemplo, `,n.jsx(r.code,{children:`'meter-per-second'`}),`, `,n.jsx(r.code,{children:`'kilogram-per-square-meter'`}),`)`]}),`
`,n.jsxs(r.h4,{id:`opciones-de-visualización-de-unidades`,children:[`Opciones de visualización de unidades`,n.jsx(r.a,{className:`header-link`,href:`#opciones-de-visualización-de-unidades`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),` - Nombre completo de la unidad (por ejemplo, "12.34 meters")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'short'`}),` - Unidad abreviada (por ejemplo, "12.34 m")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'narrow'`}),` - La forma más compacta (por ejemplo, "12.34m")`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`ejemplo-de-uso`,children:[`Ejemplo de uso`,n.jsx(r.a,{className:`header-link`,href:`#ejemplo-de-uso`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`importación-global`,children:[`Importación global`,n.jsx(r.a,{className:`header-link`,href:`#importación-global`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` currency `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currencySign`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'accounting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`currency`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Unit formatting`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` unit `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'unit'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`unit`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilometer-per-hour'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`unitDisplay`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`unit`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "100 kilometers per hour"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Rounding with increment`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rounded `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`roundingIncrement`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`5`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minimumFractionDigits`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`maximumFractionDigits`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`rounded`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`10.03`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "$10.05" (rounded to nearest 0.05)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Format range`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` range `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'percent'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`range`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`0.3`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "20% – 30%"`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`La importación global no incluye declaraciones de tipos de TypeScript.
Para proyectos de TypeScript, te recomendamos usar en su lugar importaciones de módulos ES.`}),n.jsx(r.p,{children:`Si decides usar la importación global, para evitar errores de tipos debes incluir manualmente en tu proyecto los archivos de declaración de tipos (.d.ts) correspondientes.`})]}),`
`,n.jsxs(r.h4,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` currency `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currencySign`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'accounting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`currency`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-numberformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`requisitos`,children:[`Requisitos`,n.jsx(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Este paquete requiere las siguientes capacidades:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Compatibilidad nativa con `,n.jsx(r.code,{children:`Proxy`}),` para el comportamiento del constructor.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` o `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`polyfill`})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:n.jsx(r.code,{children:`Intl.Locale`})}),` o `,n.jsx(r.a,{href:`intl-locale`,children:`polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),` o `,n.jsx(r.a,{href:`intl-pluralrules`,children:`polyfill`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`funcionalidades`,children:[`Funcionalidades`,n.jsx(r.a,{className:`header-link`,href:`#funcionalidades`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Todo lo incluido en la especificación de la API de internacionalización de ES2020 (`,n.jsx(r.a,{href:`https://tc39.es/ecma402`,children:`https://tc39.es/ecma402`}),`).`]}),`
`,n.jsxs(r.p,{children:[`Se admiten los sistemas de numeración basados en dígitos de CLDR mediante la opción `,n.jsx(r.code,{children:`numberingSystem`}),`
o la extensión `,n.jsx(r.code,{children:`nu`}),` de la configuración regional. El formato usa los dígitos, los símbolos
y los patrones de la configuración regional de cada sistema, incluidos los dígitos del plano suplementario, como los de Adlam:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`numberingSystem`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'adlm'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`12345.67`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '𞥑𞥒,𞥓𞥔𞥕.𞥖𞥗'`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`mediante-polyfill-fastlyio`,children:[`Mediante polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#mediante-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Puedes usar el `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`generador de URL de polyfill-fastly.io`}),` para crear una etiqueta de script de polyfill para `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`. De forma predeterminada, la URL generada no incluye datos de configuración regional. Para añadirlos, agrega `,n.jsx(r.code,{children:`Intl.NumberFormat.~locale.<locale>`}),`, así como los datos de configuración regional de los polyfills necesarios, a tu lista de funcionalidades. Por ejemplo:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`O, si también necesitas un polyfill para `,n.jsx(r.code,{children:`Intl.PluralRules`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en,Intl.PluralRules.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`uso-sencillo`,children:[`Uso sencillo`,n.jsx(r.a,{className:`header-link`,href:`#uso-sencillo`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`importación-dinámica-y-detección-de-capacidades`,children:[`Importación dinámica y detección de capacidades`,n.jsx(r.a,{className:`header-link`,href:`#importación-dinámica-y-detección-de-capacidades`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`shouldPolyfill()`}),` comprueba la compatibilidad nativa con las consultas de configuración regional, el formato de intervalos
y el formato por partes. Si la comprobación del entorno lanza una excepción, también se selecciona el polyfill.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`@formatjs/intl-numberformat/locale-data/`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`.js`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`unidades-admitidas`,children:[`Unidades admitidas`,n.jsx(r.a,{className:`header-link`,href:`#unidades-admitidas`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`unidades-simples`,children:[`Unidades simples`,n.jsx(r.a,{className:`header-link`,href:`#unidades-simples`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Actualmente, `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-issanctionedsimpleunitidentifier`,children:`la especificación`}),` define la siguiente lista de unidades autorizadas.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Unit`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'acre'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'bit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'byte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'celsius'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'centimeter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'day'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'degree'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'fahrenheit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'fluid-ounce'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'foot'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gallon'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gigabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gigabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gram'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'hectare'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'hour'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'inch'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilobit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilobyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilogram'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilometer'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'liter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'megabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'megabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'meter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'microsecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'mile'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'mile-scandinavian'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'millimeter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'milliliter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'millisecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'minute'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'month'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'nanosecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'ounce'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'percent'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'petabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'pound'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'second'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'stone'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'terabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'terabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'week'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'yard'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'year'`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`unidades-compuestas`,children:[`Unidades compuestas`,n.jsx(r.a,{className:`header-link`,href:`#unidades-compuestas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Puedes especificar una unidad `,n.jsx(r.code,{children:`X-per-Y`}),`, donde `,n.jsx(r.code,{children:`X`}),` e `,n.jsx(r.code,{children:`Y`}),` son unidades simples autorizadas (por ejemplo, `,n.jsx(r.code,{children:`kilometer-per-hour`}),`).
La biblioteca elegirá el patrón localizado más adecuado para dar formato a esta unidad compuesta.`]}),`
`,n.jsxs(r.h2,{id:`validación-del-sistema-de-numeración`,children:[`Validación del sistema de numeración`,n.jsx(r.a,{className:`header-link`,href:`#validación-del-sistema-de-numeración`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Una opción `,n.jsx(r.code,{children:`numberingSystem`}),` bien formada pero no admitida recurre al sistema de numeración
admitido por la configuración regional. Solo los identificadores de tipo Unicode mal formados lanzan `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h2,{id:`opciones-invocables`,children:[`Opciones invocables`,n.jsx(r.a,{className:`header-link`,href:`#opciones-invocables`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Las opciones pueden ser objetos de función con propiedades de formato. El constructor
lee esas propiedades sin llamar a la función.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` options `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Object`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`assign`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`maximumFractionDigits`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`NumberFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` options`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1.234`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1.23'`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`pruebas-de-conformidad`,children:[`Pruebas de conformidad`,n.jsx(r.a,{className:`header-link`,href:`#pruebas-de-conformidad`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El destino `,n.jsx(r.code,{children:`:test262`}),` del repositorio ejecuta las pruebas originales y las compara con una línea base
explícita de fallos conocidos. Superar esta comprobación no significa que todas las pruebas hayan pasado.
Ejecuta `,n.jsx(r.code,{children:`bazel test //packages/intl-numberformat:test262-strict`}),` para exigir que no haya
fallos. Ambos modos informan por separado del número de ejecuciones correctas y fallidas.`]}),`
`,n.jsxs(r.p,{children:[`Con `,n.jsx(r.code,{children:`signDisplay: "exceptZero"`}),`, NaN no tiene signo (`,n.jsx(r.code,{children:`"NaN"`}),` en inglés).
`,n.jsx(r.code,{children:`signDisplay: "always"`}),` sigue incluyendo el signo más (`,n.jsx(r.code,{children:`"+NaN"`}),`).`]}),`
`,n.jsxs(r.h3,{id:`argumentos-de-intervalo`,children:[`Argumentos de intervalo`,n.jsx(r.a,{className:`header-link`,href:`#argumentos-de-intervalo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatRange(start, end)`}),` y `,n.jsx(r.code,{children:`formatRangeToParts(start, end)`}),` requieren ambos
extremos. Los extremos ausentes o `,n.jsx(r.code,{children:`undefined`}),` lanzan `,n.jsx(r.code,{children:`TypeError`}),` antes de convertir
cualquiera de los valores. Los extremos NaN lanzan `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Los métodos de formato lanzan `,n.jsx(r.code,{children:`TypeError`}),` con valores Symbol, incluidos los objetos que
se convierten en un Symbol. Las cadenas numéricas no válidas siguen formateándose como NaN.`]}),`
`,n.jsxs(r.h3,{id:`validación-de-opciones`,children:[`Validación de opciones`,n.jsx(r.a,{className:`header-link`,href:`#validación-de-opciones`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Los identificadores de unidad distinguen mayúsculas de minúsculas: `,n.jsx(r.code,{children:`mile`}),` es válido y `,n.jsx(r.code,{children:`MILE`}),` lanza `,n.jsx(r.code,{children:`RangeError`}),`,
incluso cuando el estilo seleccionado no muestra unidades. Los incrementos de redondeo
no admitidos también lanzan `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`microsecond`}),` y `,n.jsx(r.code,{children:`nanosecond`}),` son unidades admitidas, también en unidades compuestas
y en la lista de `,n.jsx(r.code,{children:`Intl.supportedValuesOf("unit")`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Cargar los datos de configuración regional `,n.jsx(r.code,{children:`und`}),` conserva los datos de inglés existentes. Los patrones raíz se mantienen
separados de los patrones específicos de cada idioma, independientemente del orden de registro.`]}),`
`,n.jsxs(r.h3,{id:`métodos-integrados`,children:[`Métodos integrados`,n.jsx(r.a,{className:`header-link`,href:`#métodos-integrados`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Los métodos de NumberFormat se pueden invocar, pero no se pueden construir con `,n.jsx(r.code,{children:`new`}),`.
No tienen una propiedad `,n.jsx(r.code,{children:`prototype`}),` propia.`]}),`
`,n.jsxs(r.h3,{id:`prioridad-de-redondeo`,children:[`Prioridad de redondeo`,n.jsx(r.a,{className:`header-link`,href:`#prioridad-de-redondeo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`roundingPriority`}),` compara la precisión del redondeo antes de eliminar los ceros finales.
Con `,n.jsx(r.code,{children:`minimumSignificantDigits: 2`}),` y `,n.jsx(r.code,{children:`minimumFractionDigits: 2`}),`, dar formato a `,n.jsx(r.code,{children:`1`}),`
produce `,n.jsx(r.code,{children:`"1.0"`}),` con `,n.jsx(r.code,{children:`"morePrecision"`}),` y `,n.jsx(r.code,{children:`"1.00"`}),` con `,n.jsx(r.code,{children:`"lessPrecision"`}),`.`]}),`
`,n.jsxs(r.h3,{id:`validación-del-receptor`,children:[`Validación del receptor`,n.jsx(r.a,{className:`header-link`,href:`#validación-del-receptor`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Los métodos de formato requieren un receptor NumberFormat inicializado. Los objetos simples,
los objetos que heredan de NumberFormat.prototype y los proxies que envuelven instancias lanzan
`,n.jsx(r.code,{children:`TypeError`}),` antes de convertir los argumentos. Cambiar el prototipo de una instancia real no
elimina su marca interna.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions()`}),` devuelve las propiedades en el orden de la especificación, incluido
`,n.jsx(r.code,{children:`roundingPriority`}),` antes de `,n.jsx(r.code,{children:`trailingZeroDisplay`}),`.`]}),`
`,n.jsx(r.p,{children:`La selección interna de plurales usa opciones con un prototipo nulo, lo que impide que los getters
de opciones heredados afecten a NumberFormat o a sus consumidores de RelativeTimeFormat.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`useGrouping: "auto"`}),` respeta el mínimo de dígitos de agrupación de CLDR. Los números polacos de cuatro
dígitos siguen sin agruparse; `,n.jsx(r.code,{children:`"always"`}),` sigue solicitando la agrupación.`]}),`
`,n.jsxs(r.p,{children:[`Los datos de configuración regional registran las variantes de contenido predeterminado de CLDR, como `,n.jsx(r.code,{children:`en-US`}),` para inglés.
Cargar datos regionales conserva los datos de idioma cargados explícitamente.`]}),`
`,n.jsxs(r.p,{children:[`Los intervalos de números conservan los separadores específicos de la configuración regional. `,n.jsx(r.code,{children:`formatRangeToParts`}),` etiqueta los afijos compartidos
como `,n.jsx(r.code,{children:`shared`}),`; los signos distintos de los extremos se mantienen separados.`]}),`
`,n.jsxs(r.p,{children:[`Los intervalos cuyos extremos producen el mismo texto al darles formato usan un signo de aproximación adaptado a la configuración regional,
por ejemplo `,n.jsx(r.code,{children:`~$3`}),` en inglés. Su posición sigue el patrón de signos de la configuración regional.`]}),`
`,n.jsx(r.p,{children:`Los signos coincidentes pueden compartir un afijo de moneda o de unidad en todo el intervalo; los signos mixtos
se mantienen separados.`}),`
`,n.jsxs(r.h2,{id:`preprocesamiento-de-patrones-de-configuración-regional`,children:[`Preprocesamiento de patrones de configuración regional`,n.jsx(r.a,{className:`header-link`,href:`#preprocesamiento-de-patrones-de-configuración-regional`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Los bundles de configuración regional generados incluyen patrones numéricos preparados que se comparten con el SDK de Rust.
`,n.jsx(r.code,{children:`NumberFormat.__addLocaleData()`}),` sigue admitiendo las cargas de configuración regional existentes sin patrones preparados.
Las importaciones por configuración regional siguen admitiendo tree shaking.`]}),`
`,n.jsxs(r.h2,{id:`extensión-de-rust-para-hermes`,children:[`Extensión de Rust para Hermes`,n.jsx(r.a,{className:`header-link`,href:`#extensión-de-rust-para-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El crate experimental `,n.jsx(r.code,{children:`formatjs_intl_numberformat`}),` implementa el formato,
las partes, los intervalos y las opciones resueltas con los mismos datos de CLDR generados que el
polyfill de TypeScript. Admite los estilos decimal, de porcentaje, de moneda y de unidad,
incluidas las notaciones compacta, científica y de ingeniería.`]}),`
`,n.jsxs(r.p,{children:[`El `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK de Hermes Intl`}),` compila en Rust los datos de configuración regional
seleccionados. Para proveedores de Rust personalizados, compila `,n.jsx(r.code,{children:`//crates/intl_numberformat:locale_data`}),`
y usa `,n.jsx(r.code,{children:`Registry::add_locale_data`}),`; el registro sin compilar empieza vacío. Los formateadores
existentes conservan sus registros de configuración regional cuando se registra un paquete de sustitución.
`,n.jsx(r.code,{children:`add_unit_data`}),` actualiza explícitamente los patrones de unidades compartidos.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Registry::create`}),` acepta etiquetas de configuración regional y opciones tipadas. Los métodos de formato
aceptan las cadenas ToIntlMathematicalValue normalizadas por el entorno, y conservan los enteros
BigInt exactos. La fachada de Hermes gestiona la conversión observable de JavaScript y el orden de los getters de opciones.
La ABI de C, que gestiona sus propios datos, captura la resolución de la configuración regional por separado de las opciones de formato
posteriores, y conserva las instancias existentes aunque el registro se sustituya o se destruya.
Enlaza el destino `,n.jsx(r.code,{children:`:numberformat`}),` del SDK y llama a `,n.jsx(r.code,{children:`formatjs::installNumberFormat`}),` después de
la canonicalización. Para una configuración precompilada, usa `,n.jsx(r.code,{children:`js/38-IntlNumberFormat.js`}),` y la
sobrecarga del instalador que recibe el objeto de configuración. Para sobrescrituras explícitas en tiempo de ejecución, usa
`,n.jsx(r.code,{children:`Intl.NumberFormat.__addLocaleData(jsonText)`}),`; sus reglas de plural propias no requieren
instalar PluralRules de JS. El SDK incluye archivos para Linux/macOS, cabeceras
públicas, el código fuente del adaptador y una prueba de humo de un consumidor independiente tipado.
Consulta la `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guía del SDK de Hermes`}),`.`]}),`
`,n.jsx(r.p,{children:`Los exponentes científicos usan dígitos localizados, independientemente de los incrementos de redondeo
de la mantisa. Si falta la traducción del nombre de una moneda, se usa el código de la moneda como alternativa.`}),`
`,n.jsxs(r.h2,{id:`rendimiento-medido`,children:[`Rendimiento medido`,n.jsx(r.a,{className:`header-link`,href:`#rendimiento-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-y-javascript-nativo`,children:[`TypeScript y JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-y-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Mediciones del 2026-10-31 en Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2; revisión `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de siete rondas tras el calentamiento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS con todas las funciones auxiliares, ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, decimal`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,599,170`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,587,734`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,831,639`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,485,792`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,448,501`}),n.jsx(r.td,{style:{textAlign:`right`},children:`830,322`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`585,925`}),n.jsx(r.td,{style:{textAlign:`right`},children:`584,530`}),n.jsx(r.td,{style:{textAlign:`right`},children:`63,138`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`621,251`}),n.jsx(r.td,{style:{textAlign:`right`},children:`627,891`}),n.jsx(r.td,{style:{textAlign:`right`},children:`55,439`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`valores de tiempo x60`}),n.jsx(r.td,{style:{textAlign:`right`},children:`79,629`}),n.jsx(r.td,{style:{textAlign:`right`},children:`80,705`}),n.jsx(r.td,{style:{textAlign:`right`},children:`98,065`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, moneda`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,212,590`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,200,218`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,460,517`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, unidad`}),n.jsx(r.td,{style:{textAlign:`right`},children:`847,284`}),n.jsx(r.td,{style:{textAlign:`right`},children:`510,565`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,103,808`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, porcentaje`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,484,939`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,473,882`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,439,826`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, científica`}),n.jsx(r.td,{style:{textAlign:`right`},children:`821,324`}),n.jsx(r.td,{style:{textAlign:`right`},children:`831,359`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,729,988`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, compacta`}),n.jsx(r.td,{style:{textAlign:`right`},children:`320,403`}),n.jsx(r.td,{style:{textAlign:`right`},children:`271,129`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,385,488`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, dígitos significativos`}),n.jsx(r.td,{style:{textAlign:`right`},children:`728,792`}),n.jsx(r.td,{style:{textAlign:`right`},children:`760,763`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,430,845`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construcción + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`414,271`}),n.jsx(r.td,{style:{textAlign:`right`},children:`388,558`}),n.jsx(r.td,{style:{textAlign:`right`},children:`212,664`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS usa las funciones auxiliares de Intl del entorno; TS con todas las funciones auxiliares instala todas las API de Intl de FormatJS.
Se excluyen la carga de módulos y el registro de datos. Las filas de construcción incluyen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Son micropruebas de rendimiento en escritorio; los datos de configuración regional nativos pueden
variar. † indica filas con alta variabilidad (máx./mín. de las rondas > 1,5). Consulta las `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabajo, los comandos y los resultados sin procesar`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-de-rust`,children:[`Núcleo de Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-de-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación del núcleo de Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/llamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo de Rust, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, decimal`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.430`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,326,815`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.409`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,442,026`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.035`}),n.jsx(r.td,{style:{textAlign:`right`},children:`966,362`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.950`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,052,147`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`valores de tiempo x60`}),n.jsx(r.td,{style:{textAlign:`right`},children:`14.991`}),n.jsx(r.td,{style:{textAlign:`right`},children:`66,706`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, moneda`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,480,993`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, unidad`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.022`}),n.jsx(r.td,{style:{textAlign:`right`},children:`978,777`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, porcentaje`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.549`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,820,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, científica`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.565`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,770,631`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, compacta`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.717`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,394,030`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, dígitos significativos`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.483`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,068,331`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construcción + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.057`}),n.jsx(r.td,{style:{textAlign:`right`},children:`945,655`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Misma máquina y revisión del código, compilación optimizada de Rust, siete rondas tras el calentamiento.
Los tiempos del núcleo de Rust excluyen el trabajo de Hermes/JSI y la comunicación con JS; las entradas son
cadenas de Rust o UTF-16 preparadas de antemano. Las diferencias en los datos y en las interfaces de las API impiden cuantificar directamente
la mejora de velocidad respecto a TS o JS nativo. † indica una relación máx./mín. entre rondas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalles de la carga de trabajo y resultados sin procesar`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};