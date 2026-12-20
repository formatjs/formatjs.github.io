import{n as e,t}from"./index-BXiimBuq.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`navegador`,children:[`Navegador`,(0,n.jsx)(r.a,{className:`header-link`,href:`#navegador`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`info`,title:`Compatibilidad con navegadores`,children:(0,n.jsxs)(r.p,{children:[`Admitimos las `,(0,n.jsx)(r.strong,{children:`2 versiones más recientes de Edge, Chrome, Firefox y Safari`}),`.
Si necesitas compatibilidad con navegadores anteriores, consulta
`,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`, que también
usa `,(0,n.jsx)(r.code,{children:`formatjs`}),`, pero incluye otros polyfills que usamos en un bundle
precompilado.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl depende de estas API de `,(0,n.jsx)(r.code,{children:`Intl`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),`: puedes usar `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`este paquete`}),` como polyfill.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`(Opcional) `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`: necesaria si usas `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:(0,n.jsx)(r.code,{children:`formatRelativeTime`})}),`
o `,(0,n.jsx)(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:(0,n.jsx)(r.code,{children:`FormattedRelativeTime`})}),`. Puedes usar `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`este paquete`}),` como polyfill.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`(Opcional) `,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),`: necesaria si usas `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:(0,n.jsx)(r.code,{children:`formatDisplayName`})}),`
o `,(0,n.jsx)(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:(0,n.jsx)(r.code,{children:`FormattedDisplayName`})}),`. Puedes usar `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`este paquete`}),` como polyfill.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`(Opcional) `,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),`: necesaria para `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatduration`,children:(0,n.jsx)(r.code,{children:`formatDuration`})}),`,
`,(0,n.jsx)(r.code,{children:`formatDurationToParts`}),`, `,(0,n.jsx)(r.a,{href:`/docs/react-intl/components#formattedduration`,children:(0,n.jsx)(r.code,{children:`FormattedDuration`})}),` y
`,(0,n.jsx)(r.code,{children:`FormattedDurationParts`}),`. Puedes usar como polyfill
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:(0,n.jsx)(r.code,{children:`@formatjs/intl-durationformat`})}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`nodejs`,children:[`Node.js`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl requiere `,(0,n.jsx)(r.strong,{children:`Node.js 16 o posterior`}),`, que incluye compatibilidad completa con la internacionalización de forma predeterminada. Si a tu versión de Node.js le falta alguna de las API de `,(0,n.jsx)(r.code,{children:`Intl`}),` anteriores, tendrás que usar los polyfills correspondientes.`]}),`
`,(0,n.jsxs)(r.h2,{id:`react-native`,children:[`React Native`,(0,n.jsx)(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Para las aplicaciones que usan Hermes, recomendamos el `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK nativo de Hermes Intl`}),`
(los paquetes listos para usar `,(0,n.jsx)(r.code,{children:`@formatjs/react-native-hermes-intl`}),` y, de forma opcional,
`,(0,n.jsx)(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` para React Native 0.76+ con
la nueva arquitectura). Impórtalos al inicio del punto de entrada, antes de
`,(0,n.jsx)(r.code,{children:`react-intl`}),`. Usa la
`,(0,n.jsx)(r.a,{href:`/docs/guides/react-native-hermes`,children:`alternativa con polyfills de TypeScript`}),` si no puedes agregar
código nativo ni volver a compilar tu aplicación.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Para otros entornos de ejecución de React Native, asegúrate de que el tuyo admita `,(0,n.jsx)(r.code,{children:`Intl`}),` de forma nativa (como la `,(0,n.jsx)(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`variante internacional de JSC`}),`). Consulta estas incidencias para obtener más detalles:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`react-native-en-ios-sin-hermes`,children:[`React Native en iOS sin Hermes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#react-native-en-ios-sin-hermes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Si no puedes usar la variante Intl de JSC (por ejemplo, en iOS), sigue las instrucciones de `,(0,n.jsx)(r.a,{href:`/docs/polyfills`,children:`Polyfills`}),` para agregar polyfills para las siguientes API (en este orden):`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};