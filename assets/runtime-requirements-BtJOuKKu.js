import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`navigateur`,children:[`Navigateur`,n.jsx(r.a,{className:`header-link`,href:`#navigateur`,children:`#`})]}),`
`,n.jsx(i,{type:`info`,title:`Navigateurs pris en charge`,children:n.jsxs(r.p,{children:[`Nous prenons en charge les `,n.jsx(r.strong,{children:`2 versions les plus récentes d'Edge, Chrome,
Firefox et Safari`}),`. Si vous devez prendre en charge des navigateurs plus
anciens, consultez
`,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`, qui utilise
également `,n.jsx(r.code,{children:`formatjs`}),` mais intègre d'autres polyfills que nous utilisons.`]})}),`
`,n.jsxs(r.p,{children:[`React Intl s'appuie sur les API `,n.jsx(r.code,{children:`Intl`}),` suivantes :`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),` : peut être fourni par polyfill à l'aide de `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`ce paquet`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Facultatif) `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),` : requis si vous utilisez `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),`
ou `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:n.jsx(r.code,{children:`FormattedRelativeTime`})}),`. Peut être fourni par polyfill à l'aide de `,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`ce paquet`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Facultatif) `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),` : requis si vous utilisez `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),`
ou `,n.jsx(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:n.jsx(r.code,{children:`FormattedDisplayName`})}),`. Peut être fourni par polyfill à l'aide de `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`ce paquet`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Facultatif) `,n.jsx(r.code,{children:`Intl.DurationFormat`}),` : requis pour `,n.jsx(r.a,{href:`/docs/react-intl/api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`,
`,n.jsx(r.code,{children:`formatDurationToParts`}),`, `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedduration`,children:n.jsx(r.code,{children:`FormattedDuration`})}),` et
`,n.jsx(r.code,{children:`FormattedDurationParts`}),`. Peut être fourni par polyfill à l'aide de
`,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:n.jsx(r.code,{children:`@formatjs/intl-durationformat`})}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`nodejs`,children:[`Node.js`,n.jsx(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl nécessite `,n.jsx(r.strong,{children:`Node.js 16 ou une version ultérieure`}),`, qui inclut par défaut une prise en charge complète de l'internationalisation. S'il manque à votre version de Node.js l'une des API `,n.jsx(r.code,{children:`Intl`}),` ci-dessus, vous devrez la fournir par polyfill.`]}),`
`,n.jsxs(r.h2,{id:`react-native`,children:[`React Native`,n.jsx(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Pour les applications Hermes, nous recommandons le `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK Hermes Intl`}),` natif
(paquets prêts à l'emploi `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-intl`}),` et, en option,
`,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),`, pour React Native 0.76+ avec la
nouvelle architecture). Importez-les en haut de votre point d'entrée, avant
`,n.jsx(r.code,{children:`react-intl`}),`. Utilisez la
`,n.jsx(r.a,{href:`/docs/guides/react-native-hermes`,children:`solution de repli à base de polyfills TypeScript`}),` si vous ne pouvez pas ajouter
de code natif ni recompiler votre application.`]}),`
`,n.jsxs(r.p,{children:[`Pour les autres runtimes React Native, assurez-vous que votre runtime prend en charge `,n.jsx(r.code,{children:`Intl`}),` nativement (comme la `,n.jsx(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`variante International de JSC`}),`). Consultez ces tickets pour plus de détails :`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,n.jsxs(r.h3,{id:`react-native-sur-ios-sans-hermes`,children:[`React Native sur iOS sans Hermes`,n.jsx(r.a,{className:`header-link`,href:`#react-native-sur-ios-sans-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Si vous ne pouvez pas utiliser la variante Intl de JSC (par exemple sur iOS), suivez les instructions de la page `,n.jsx(r.a,{href:`/docs/polyfills`,children:`polyfills`}),` pour fournir par polyfill les API suivantes (dans cet ordre) :`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};