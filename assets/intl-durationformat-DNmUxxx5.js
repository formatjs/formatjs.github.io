import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Un polyfill para Intl.DurationFormat`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`conformidad-con-la-especificación-ecma-402`,children:[`Conformidad con la especificación ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#conformidad-con-la-especificación-ecma-402`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este paquete implementa `,n.jsx(r.code,{children:`Intl.DurationFormat`}),`. Consulta el `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`informe de conformidad`}),` para conocer la cobertura probada y las limitaciones conocidas.`]}),`
`,n.jsxs(r.p,{children:[`Los campos de tipo duración se someten a una única conversión a Number. Los resultados fraccionarios o no finitos
lanzan `,n.jsx(r.code,{children:`RangeError`}),`; los valores BigInt y Symbol lanzan `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Los objetos del entorno, como `,n.jsx(r.code,{children:`document.all`}),`, conservan la semántica de objeto para las opciones y los
campos de tipo duración, incluso al dar formato mediante `,n.jsx(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),`.`]}),`
`,n.jsx(r.p,{children:`Temporal se puede cargar antes o después de DurationFormat. Después de cargar una implementación
compatible de Temporal, registra su espacio de nombres para dar formato a duraciones con marca de Temporal y a
cadenas de duración ISO:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'PT1H2M3S'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`El instalador de Temporal de FormatJS lo registra automáticamente. Haz el registro antes de cambiar
los métodos públicos o los getters de Temporal; el formato usa los intrínsecos capturados.`}),`
`,n.jsxs(r.h3,{id:`detalles-de-la-especificación`,children:[`Detalles de la especificación`,n.jsx(r.a,{className:`header-link`,href:`#detalles-de-la-especificación`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Propuesta de TC39`}),`: `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Fase`}),`: fase 4 (finalizada)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Edición de ECMA-402`}),`: 12.ª edición (junio de 2025)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Páginas de la especificación`}),`: 57-62`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`-todas-las-funcionalidades-implementadas`,children:[`✅ Todas las funcionalidades implementadas`,n.jsx(r.a,{className:`header-link`,href:`#-todas-las-funcionalidades-implementadas`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`métodos-principales`,children:[`Métodos principales`,n.jsx(r.a,{className:`header-link`,href:`#métodos-principales`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(duration)`})}),` - Da formato a un objeto de duración como una cadena localizada`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(duration)`})}),` - Da formato a una duración y devuelve un array de partes`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - Devuelve las opciones de formato resueltas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`supportedLocalesOf(locales)`})}),` - Comprueba qué configuraciones regionales se admiten`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`opciones-de-estilo`,children:[`Opciones de estilo`,n.jsx(r.a,{className:`header-link`,href:`#opciones-de-estilo`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Se admiten los 4 valores de estilo:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` - Formato completo (por ejemplo, "3 horas, 25 minutos")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),` (predeterminado) - Formato abreviado (por ejemplo, "3 h, 25 min")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'narrow'`})}),` - Formato más compacto (por ejemplo, "3h 25m")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'digital'`})}),` - Formato de reloj digital (por ejemplo, "3:25:00")`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`unidades-de-duración`,children:[`Unidades de duración`,n.jsx(r.a,{className:`header-link`,href:`#unidades-de-duración`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Se admiten por completo los 10 campos de duración:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Años`}),` (`,n.jsx(r.code,{children:`years`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Meses`}),` (`,n.jsx(r.code,{children:`months`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Semanas`}),` (`,n.jsx(r.code,{children:`weeks`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Días`}),` (`,n.jsx(r.code,{children:`days`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Horas`}),` (`,n.jsx(r.code,{children:`hours`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Minutos`}),` (`,n.jsx(r.code,{children:`minutes`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Segundos`}),` (`,n.jsx(r.code,{children:`seconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Milisegundos`}),` (`,n.jsx(r.code,{children:`milliseconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Microsegundos`}),` (`,n.jsx(r.code,{children:`microseconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Nanosegundos`}),` (`,n.jsx(r.code,{children:`nanoseconds`}),`)`]}),`
`]}),`
`,n.jsx(r.p,{children:`Cada unidad admite varios estilos de formato:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),`, `,n.jsx(r.code,{children:`'short'`}),`, `,n.jsx(r.code,{children:`'narrow'`}),` - Formatos de texto`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'numeric'`}),` - Formato numérico`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'2-digit'`}),` - Formato numérico de dos dígitos (para horas, minutos y segundos)`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`control-de-la-visualización`,children:[`Control de la visualización`,n.jsx(r.a,{className:`header-link`,href:`#control-de-la-visualización`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Opciones de visualización por unidad con los valores `,n.jsx(r.code,{children:`'always'`}),` | `,n.jsx(r.code,{children:`'auto'`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`yearsDisplay`}),`, `,n.jsx(r.code,{children:`monthsDisplay`}),`, `,n.jsx(r.code,{children:`weeksDisplay`}),`, `,n.jsx(r.code,{children:`daysDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`hoursDisplay`}),`, `,n.jsx(r.code,{children:`minutesDisplay`}),`, `,n.jsx(r.code,{children:`secondsDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`millisecondsDisplay`}),`, `,n.jsx(r.code,{children:`microsecondsDisplay`}),`, `,n.jsx(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Con `,n.jsx(r.code,{children:`'auto'`}),`, los valores cero se omiten. Con `,n.jsx(r.code,{children:`'always'`}),`, los valores cero se incluyen.`]}),`
`,n.jsxs(r.h4,{id:`opciones-adicionales`,children:[`Opciones adicionales`,n.jsx(r.a,{className:`header-link`,href:`#opciones-adicionales`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`fractionalDigits`})}),` - Controla la precisión decimal (de 0 a 9 dígitos)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` - Sistemas de numeración alternativos (se admiten más de 50)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`localeMatcher`})}),` - Algoritmo de resolución de la configuración regional (`,n.jsx(r.code,{children:`'best fit'`}),` o `,n.jsx(r.code,{children:`'lookup'`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`ejemplo-de-uso`,children:[`Ejemplo de uso`,n.jsx(r.a,{className:`header-link`,href:`#ejemplo-de-uso`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`importación-global`,children:[`Importación global`,n.jsx(r.a,{className:`header-link`,href:`#importación-global`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` digital `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`digital`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`45`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` parts `,n.jsx(r.span,{className:`token operator`,children:`=`}),` formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`La importación global no incluye declaraciones de tipos de TypeScript.
Para proyectos de TypeScript, te recomendamos usar en su lugar importaciones de módulos ES.`}),n.jsx(r.p,{children:`Si decides usar la importación global, para evitar errores de tipos debes incluir manualmente en tu proyecto los archivos de declaración de tipos (.d.ts) correspondientes.`})]}),`
`,n.jsxs(r.h4,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`requisitos`,children:[`Requisitos`,n.jsx(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:n.jsx(r.code,{children:`Intl.ListFormat`})}),` o su `,n.jsx(r.a,{href:`intl-listformat`,children:`polyfill`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` o su `,n.jsx(r.a,{href:`intl-numberformat`,children:`polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Carga los polyfills de NumberFormat o ListFormat que necesites antes de crear
instancias de DurationFormat. Usa el punto de entrada `,n.jsx(r.code,{children:`polyfill`}),` o `,n.jsx(r.code,{children:`polyfill-force`}),` del paquete
para que las nuevas instancias usen el formateador instalado. Cada instancia conserva
los formateadores que seleccionó al construirse.`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`uso-sencillo`,children:[`Uso sencillo`,n.jsx(r.a,{className:`header-link`,href:`#uso-sencillo`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`importación-dinámica-y-detección-de-capacidades`,children:[`Importación dinámica y detección de capacidades`,n.jsx(r.a,{className:`header-link`,href:`#importación-dinámica-y-detección-de-capacidades`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`validación-del-sistema-de-numeración`,children:[`Validación del sistema de numeración`,n.jsx(r.a,{className:`header-link`,href:`#validación-del-sistema-de-numeración`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Una opción `,n.jsx(r.code,{children:`numberingSystem`}),` bien formada pero no admitida recurre al sistema de numeración
admitido por la configuración regional. Solo los identificadores de tipo Unicode mal formados lanzan `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h2,{id:`validación-del-registro-de-duración`,children:[`Validación del registro de duración`,n.jsx(r.a,{className:`header-link`,href:`#validación-del-registro-de-duración`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Cada campo de duración se lee una sola vez en el orden de ECMA-402. Los campos deben convertirse en
enteros finitos con el mismo signo. Los campos numéricos no válidos lanzan `,n.jsx(r.code,{children:`RangeError`}),`;
un registro vacío lanza `,n.jsx(r.code,{children:`TypeError`}),`. Los valores absolutos de años, meses y semanas deben ser
menores que `,n.jsx(r.code,{children:`2 ** 32`}),`; el valor absoluto de los segundos normalizados debe ser menor que `,n.jsx(r.code,{children:`2 ** 53`}),`.
Al comparar el valor con el límite, se tienen en cuenta las fracciones de segundo sin perder precisión.`]}),`
`,n.jsxs(r.h2,{id:`metadatos-integrados`,children:[`Metadatos integrados`,n.jsx(r.a,{className:`header-link`,href:`#metadatos-integrados`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`DurationFormat.length`}),` es `,n.jsx(r.code,{children:`0`}),`; `,n.jsx(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),` es `,n.jsx(r.code,{children:`1`}),`.
Las instancias se identifican como `,n.jsx(r.code,{children:`[object Intl.DurationFormat]`}),` mediante `,n.jsx(r.code,{children:`Symbol.toStringTag`}),`.
`,n.jsx(r.code,{children:`resolvedOptions()`}),` devuelve las propiedades en el orden de la especificación y omite `,n.jsx(r.code,{children:`fractionalDigits`}),`
cuando no se ha establecido un valor explícito.`]}),`
`,n.jsxs(r.h2,{id:`duraciones-negativas`,children:[`Duraciones negativas`,n.jsx(r.a,{className:`header-link`,href:`#duraciones-negativas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Una duración negativa tiene un solo signo menos, en su primera unidad mostrada. Esto incluye
un cero inicial: el formato digital de `,n.jsx(r.code,{children:`{seconds: -1}`}),` produce `,n.jsx(r.code,{children:`"-0:00:01"`}),` en inglés.
Las unidades posteriores omiten su signo tanto en `,n.jsx(r.code,{children:`format()`}),` como en `,n.jsx(r.code,{children:`formatToParts()`}),`.`]}),`
`,n.jsx(r.p,{children:`Los campos numéricos de duración omiten los separadores de agrupación, incluso con valores grandes.
Los separadores de reloj siguen la configuración regional resuelta al construir el formateador.
Los estilos de texto conservan la agrupación de la configuración regional. La aritmética fraccionaria conserva el valor
entero exacto de cada Number de entrada, incluidos los valores que superan el rango de enteros seguros.`}),`
`,n.jsxs(r.p,{children:[`Un estilo de hora numérico se propaga a las unidades más pequeñas. Los minutos y los segundos
se siguen mostrando de forma predeterminada; las unidades fraccionarias más pequeñas usan `,n.jsx(r.code,{children:`auto`}),`. Las unidades
fraccionarias no pueden solicitar la visualización `,n.jsx(r.code,{children:`always`}),` ni ir seguidas de un estilo de unidad de texto.`]}),`
`,n.jsxs(r.p,{children:[`Los minutos a cero se mantienen entre las horas y los segundos numéricos mostrados, incluso con
`,n.jsx(r.code,{children:`minutesDisplay: "auto"`}),`. Por ejemplo, `,n.jsx(r.code,{children:`{hours: 1, seconds: 1}`}),` se formatea como `,n.jsx(r.code,{children:`"1:00:01"`}),`.`]}),`
`,n.jsxs(r.p,{children:[`La resolución del sistema de numeración incluye los sistemas admitidos por la dependencia
`,n.jsx(r.code,{children:`Intl.NumberFormat`}),` seleccionada, manteniendo primero el predeterminado de la configuración regional. La compatibilidad
se comprueba de forma diferida en cada constructor. Los datos de separadores de hora incluyen todos los
registros de símbolos de sistemas de numeración que proporciona CLDR.`]}),`
`,n.jsxs(r.h3,{id:`integración-con-temporal`,children:[`Integración con Temporal`,n.jsx(r.a,{className:`header-link`,href:`#integración-con-temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Cuando hay una implementación de Temporal disponible antes de cargar este paquete,
`,n.jsx(r.code,{children:`format`}),` y `,n.jsx(r.code,{children:`formatToParts`}),` aceptan cadenas de duración ISO mediante `,n.jsx(r.code,{children:`Temporal.Duration.from`}),`.
Las duraciones de Temporal se leen con getters intrínsecos capturados, por lo que los cambios posteriores en
`,n.jsx(r.code,{children:`Temporal.Duration.prototype`}),` no afectan al formato. Los objetos ordinarios de tipo duración
mantienen el orden de lectura de propiedades de ECMA-402.`]}),`
`,n.jsxs(r.p,{children:[`Sin Temporal, los objetos de tipo duración siguen siendo compatibles; las cadenas de duración lanzan
`,n.jsx(r.code,{children:`RangeError`}),`. Esta integración sigue los cambios de Intl de la propuesta de Temporal.`]}),`
`,n.jsxs(r.h2,{id:`extensión-de-rust-para-hermes`,children:[`Extensión de Rust para Hermes`,n.jsx(r.a,{className:`header-link`,href:`#extensión-de-rust-para-hermes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`La versión nativa implementa en Rust la validación de duraciones, la resolución de la configuración regional y de las opciones, y
el formato. La fachada de Hermes conserva el orden de los getters, la conversión de
primitivos, las marcas del receptor y los intrínsecos de Temporal capturados. Los instaladores de código fuente y de bytecode
usan la misma factoría; ambos se comparan con este paquete de TypeScript.`}),`
`,n.jsxs(r.p,{children:[`Los metadatos de configuración regional de duración y de separadores de hora siguen siendo estáticos. Las dependencias nativas de NumberFormat y
ListFormat usan los datos de configuración regional compilados del SDK; no se necesitan callbacks públicos de
formateadores en JS. Consulta la `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guía del SDK de Hermes`}),`
para conocer la instalación, los hooks de datos, el orden de carga de Temporal y el consumidor independiente.`]}),`
`,n.jsxs(r.h2,{id:`rendimiento-medido`,children:[`Rendimiento medido`,n.jsx(r.a,{className:`header-link`,href:`#rendimiento-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-y-javascript-nativo`,children:[`TypeScript y JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-y-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Mediciones del 2026-10-31 en Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2; revisión `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de siete rondas tras el calentamiento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS con todas las funciones auxiliares, ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, long`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,664`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`31,950`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts, long`}),n.jsx(r.td,{style:{textAlign:`right`},children:`91,340`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,470`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,683`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`132,696`}),n.jsx(r.td,{style:{textAlign:`right`},children:`176,617`}),n.jsx(r.td,{style:{textAlign:`right`},children:`77,434`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts, digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`134,372`}),n.jsx(r.td,{style:{textAlign:`right`},children:`172,715`}),n.jsx(r.td,{style:{textAlign:`right`},children:`65,289`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construcción + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`184,968`}),n.jsx(r.td,{style:{textAlign:`right`},children:`175,152`}),n.jsx(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS usa las funciones auxiliares de Intl del entorno; TS con todas las funciones auxiliares instala todas las API de Intl de FormatJS.
Se excluyen la carga de módulos y el registro de datos. Las filas de construcción incluyen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Son micropruebas de rendimiento en escritorio; los datos de configuración regional nativos pueden
variar. † indica filas con alta variabilidad (máx./mín. de las rondas > 1,5). Consulta las `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabajo, los comandos y los resultados sin procesar`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-de-rust`,children:[`Núcleo de Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-de-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operación del núcleo de Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/llamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo de Rust, ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, long`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4.084`}),n.jsx(r.td,{style:{textAlign:`right`},children:`244,837`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts, long`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`250,227`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format, digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.719`}),n.jsx(r.td,{style:{textAlign:`right`},children:`581,591`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts, digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.628`}),n.jsx(r.td,{style:{textAlign:`right`},children:`614,293`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construcción + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.806`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Misma máquina y revisión del código, compilación optimizada de Rust, siete rondas tras el calentamiento.
Los tiempos del núcleo de Rust excluyen el trabajo de Hermes/JSI y la comunicación con JS; las entradas son
cadenas de Rust o UTF-16 preparadas de antemano. Las diferencias en los datos y en las interfaces de las API impiden cuantificar directamente
la mejora de velocidad respecto a TS o JS nativo. † indica una relación máx./mín. entre rondas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalles de la carga de trabajo y resultados sin procesar`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};