import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h1,{id:`temporal`,children:[`Temporal`,n.jsx(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/temporal`}),` ofrece los ocho tipos de valores de Temporal, `,n.jsx(r.code,{children:`Now`}),` y 16
calendarios en JavaScript.`]}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` @formatjs/temporal
`]})})}),`
`,n.jsxs(r.p,{children:[`En las aplicaciones de React Native con Hermes (0.76+ con la nueva arquitectura), usa en su lugar el paquete envolvente nativo
`,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` basado en Rust; consulta la
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`guía de Hermes Intl y Temporal`}),`.`]}),`
`,n.jsx(r.p,{children:`Importa el espacio de nombres sin modificar los objetos globales:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` meeting `,n.jsx(r.span,{className:`token operator`,children:`=`}),` Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ZonedDateTime`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'2020-03-07T12:00-05:00[America/New_York]'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`meeting`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`add`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`days`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '2020-03-08T12:00:00-04:00[America/New_York]'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`meeting`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`add`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`24`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '2020-03-08T13:00:00-04:00[America/New_York]'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Un día del calendario puede durar más o menos de 24 horas cuando cambia el desfase horario.`}),`
`,n.jsxs(r.h2,{id:`elección-de-un-punto-de-entrada`,children:[`Elección de un punto de entrada`,n.jsx(r.a,{className:`header-link`,href:`#elección-de-un-punto-de-entrada`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Punto de entrada`}),n.jsx(r.th,{children:`Uso`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal`})}),n.jsx(r.td,{children:`Espacio de nombres aislado que usa los datos de Intl instalados`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill.js`})}),n.jsx(r.td,{children:`Instalación global cuando la API Temporal del entorno no existe o está incompleta`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill-force.js`})}),n.jsx(r.td,{children:`Instalación global incondicional`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/standalone.js`})}),n.jsx(r.td,{children:`Espacio de nombres aislado con datos de calendarios y zonas horarias incluidos`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Los puntos de entrada de instalación también proporcionan `,n.jsx(r.code,{children:`Date.prototype.toTemporalInstant`}),`.`]}),`
`,n.jsxs(r.h2,{id:`calendarios-y-datos-de-zonas-horarias`,children:[`Calendarios y datos de zonas horarias`,n.jsx(r.a,{className:`header-link`,href:`#calendarios-y-datos-de-zonas-horarias`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Carga los polyfills de Intl y sus datos `,n.jsx(r.strong,{children:`antes de importar Temporal`}),`. El punto de entrada
predeterminado captura la implementación instalada de DateTimeFormat para las zonas horarias con nombre y los
datos de Umm al-Qura. UTC y los desfases numéricos funcionan sin Intl.`]}),`
`,n.jsx(r.p,{children:`La implementación nativa de Intl proporciona los desfases, por lo que el punto de entrada predeterminado toma muestras para detectar
transiciones. Los cambios muy próximos entre sí pueden pasar inadvertidos si los desfases en ambos
extremos de un intervalo de muestreo coinciden. Usa el punto de entrada standalone para incluir el historial de IANA y
las reglas recurrentes posteriores a 2100. Actualiza el paquete cuando cambien esas reglas.`}),`
`,n.jsx(r.p,{children:`Los calendarios chino y Dangi usan datos compactos de ICU4X para 1900–2102 y una aproximación
aritmética fuera de ese intervalo. El punto de entrada predeterminado usa los datos de Umm al-Qura del entorno
para los años 1300–1600 de la Hégira y la aritmética del calendario civil fuera de ese intervalo.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Temporal.Now`}),` usa la zona horaria del sistema. Sin DateTimeFormat, usa
el desfase actual de `,n.jsx(r.code,{children:`Date`}),`. Si la búsqueda falla o el identificador no se puede usar,
se recurre a UTC. Si un reloj configurado lanza una excepción, Now usa el reloj de tiempo real del entorno de ejecución.
Los argumentos explícitos de zona no válidos siguen generando excepciones.`]}),`
`,n.jsxs(r.p,{children:[`Los totales de Duration en unidades de calendario validan ambos extremos de la interpolación. Cerca de los límites
de fecha, incluso un resultado exacto o un total de cero con zona horaria pueden generar un `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h2,{id:`formato-según-la-configuración-regional`,children:[`Formato según la configuración regional`,n.jsx(r.a,{className:`header-link`,href:`#formato-según-la-configuración-regional`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`PlainDate`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2026-11-17'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toLocaleString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  dateStyle`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// 'November 17, 2026'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Los valores de fecha y hora usan `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`DateTimeFormat`}),`.
Duration usa `,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`DurationFormat`}),`. Si el
formateador no está disponible, `,n.jsx(r.code,{children:`toLocaleString()`}),` devuelve una representación ISO.`]}),`
`,n.jsxs(r.p,{children:[`Crea los formateadores después de instalar Temporal de forma global. Para usar un espacio de nombres
aislado con los formateadores de FormatJS, regístralo con
`,n.jsx(r.code,{children:`DateTimeFormat.__addTemporalNamespace(Temporal)`}),` o
`,n.jsx(r.code,{children:`DurationFormat.__addTemporalNamespace(Temporal)`}),` en la clase de FormatJS que uses.`]}),`
`,n.jsxs(r.h2,{id:`hermes-y-rust`,children:[`Hermes y Rust`,n.jsx(r.a,{className:`header-link`,href:`#hermes-y-rust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Usa TypeScript en Hermes o vuelve a compilar tu aplicación con el
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`SDK nativo de Hermes`}),` para usar Temporal con una implementación en Rust.
Para aplicaciones nativas en Rust, consulta `,n.jsx(r.a,{href:`/docs/rust/temporal`,children:`Temporal para Rust`}),`.`]}),`
`,n.jsxs(r.h2,{id:`conformidad-y-verificación`,children:[`Conformidad y verificación`,n.jsx(r.a,{className:`header-link`,href:`#conformidad-y-verificación`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Test262 cubre el comportamiento de JavaScript en Node.js y Hermes. Los datos de prueba independientes de ICU
cubren la aritmética de calendarios, los desfases, las transiciones, el redondeo y el
formato. Los datos de prueba de calendarios verifican los intervalos específicos de cada autoridad.
La `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/015-temporal.md`,children:`guía de implementación`}),`
incluye enlaces a los perfiles de prueba, las exclusiones documentadas por versión de los datos y los límites de los proveedores.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};