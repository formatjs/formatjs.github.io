import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`navegador`,children:[`Navegador`,n.jsx(r.a,{className:`header-link`,href:`#navegador`,children:`#`})]}),`
`,n.jsx(i,{type:`info`,title:`Compatibilidad con navegadores`,children:n.jsxs(r.p,{children:[`Admitimos las `,n.jsx(r.strong,{children:`2 versiones más recientes de Edge, Chrome, Firefox y Safari`}),`.
Si necesitas compatibilidad con navegadores anteriores, consulta
`,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`, que también
usa `,n.jsx(r.code,{children:`formatjs`}),`, pero incluye otros polyfills que usamos en un bundle
precompilado.`]})}),`
`,n.jsxs(r.p,{children:[`React Intl depende de estas API de `,n.jsx(r.code,{children:`Intl`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),`: puedes usar `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`este paquete`}),` como polyfill.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Opcional) `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`: necesaria si usas `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),`
o `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:n.jsx(r.code,{children:`FormattedRelativeTime`})}),`. Puedes usar `,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`este paquete`}),` como polyfill.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Opcional) `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),`: necesaria si usas `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),`
o `,n.jsx(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:n.jsx(r.code,{children:`FormattedDisplayName`})}),`. Puedes usar `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`este paquete`}),` como polyfill.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Opcional) `,n.jsx(r.code,{children:`Intl.DurationFormat`}),`: necesaria para `,n.jsx(r.a,{href:`/docs/react-intl/api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`,
`,n.jsx(r.code,{children:`formatDurationToParts`}),`, `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedduration`,children:n.jsx(r.code,{children:`FormattedDuration`})}),` y
`,n.jsx(r.code,{children:`FormattedDurationParts`}),`. Puedes usar como polyfill
`,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:n.jsx(r.code,{children:`@formatjs/intl-durationformat`})}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`nodejs`,children:[`Node.js`,n.jsx(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl requiere `,n.jsx(r.strong,{children:`Node.js 16 o posterior`}),`, que incluye compatibilidad completa con la internacionalización de forma predeterminada. Si a tu versión de Node.js le falta alguna de las API de `,n.jsx(r.code,{children:`Intl`}),` anteriores, tendrás que usar los polyfills correspondientes.`]}),`
`,n.jsxs(r.h2,{id:`react-native`,children:[`React Native`,n.jsx(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Para las aplicaciones que usan Hermes, recomendamos el `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK nativo de Hermes Intl`}),`
(los paquetes listos para usar `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-intl`}),` y, de forma opcional,
`,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` para React Native 0.76+ con
la nueva arquitectura). Impórtalos al inicio del punto de entrada, antes de
`,n.jsx(r.code,{children:`react-intl`}),`. Usa la
`,n.jsx(r.a,{href:`/docs/guides/react-native-hermes`,children:`alternativa con polyfills de TypeScript`}),` si no puedes agregar
código nativo ni volver a compilar tu aplicación.`]}),`
`,n.jsxs(r.p,{children:[`Para otros entornos de ejecución de React Native, asegúrate de que el tuyo admita `,n.jsx(r.code,{children:`Intl`}),` de forma nativa (como la `,n.jsx(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`variante internacional de JSC`}),`). Consulta estas incidencias para obtener más detalles:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,n.jsxs(r.h3,{id:`react-native-en-ios-sin-hermes`,children:[`React Native en iOS sin Hermes`,n.jsx(r.a,{className:`header-link`,href:`#react-native-en-ios-sin-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Si no puedes usar la variante Intl de JSC (por ejemplo, en iOS), sigue las instrucciones de `,n.jsx(r.a,{href:`/docs/polyfills`,children:`Polyfills`}),` para agregar polyfills para las siguientes API (en este orden):`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};