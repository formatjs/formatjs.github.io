import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`navegador`,children:[`Navegador`,n.jsx(r.a,{className:`header-link`,href:`#navegador`,children:`#`})]}),`
`,n.jsx(i,{type:`info`,title:`Suporte a navegadores`,children:n.jsxs(r.p,{children:[`Oferecemos suporte às `,n.jsx(r.strong,{children:`2 versões mais recentes de Edge, Chrome, Firefox e
Safari`}),`. Se você precisar de suporte a navegadores mais antigos, confira o
`,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`, que também
usa `,n.jsx(r.code,{children:`formatjs`}),`, mas já pré-empacota outros polyfills que utilizamos.`]})}),`
`,n.jsxs(r.p,{children:[`O React Intl depende destas APIs `,n.jsx(r.code,{children:`Intl`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),`: Para essa API, use o polyfill de `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`este pacote`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Opcional) `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`: Necessário se você usar `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),`
ou `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:n.jsx(r.code,{children:`FormattedRelativeTime`})}),`. Para essa API, use o polyfill de `,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`este pacote`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Opcional) `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),`: Necessário se você usar `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),`
ou `,n.jsx(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:n.jsx(r.code,{children:`FormattedDisplayName`})}),`. Para essa API, use o polyfill de `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`este pacote`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Opcional) `,n.jsx(r.code,{children:`Intl.DurationFormat`}),`: Necessário para `,n.jsx(r.a,{href:`/docs/react-intl/api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`,
`,n.jsx(r.code,{children:`formatDurationToParts`}),`, `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedduration`,children:n.jsx(r.code,{children:`FormattedDuration`})}),` e
`,n.jsx(r.code,{children:`FormattedDurationParts`}),`. Para essa API, use o polyfill de
`,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:n.jsx(r.code,{children:`@formatjs/intl-durationformat`})}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`nodejs`,children:[`Node.js`,n.jsx(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O React Intl requer `,n.jsx(r.strong,{children:`Node.js 16 ou posterior`}),`, que inclui suporte completo à internacionalização por padrão. Se a sua versão do Node.js não possuir alguma das APIs `,n.jsx(r.code,{children:`Intl`}),` acima, você precisará aplicar os polyfills correspondentes.`]}),`
`,n.jsxs(r.h2,{id:`react-native`,children:[`React Native`,n.jsx(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Para aplicações Hermes, recomendamos o `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK Hermes Intl`}),` nativo
(pacotes prontos para uso `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-intl`}),` e, opcionalmente,
`,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` para React Native 0.76+ com a
Nova Arquitetura). Importe-os no topo do seu ponto de entrada antes do
`,n.jsx(r.code,{children:`react-intl`}),`. Use a
`,n.jsx(r.a,{href:`/docs/guides/react-native-hermes`,children:`alternativa com polyfills em TypeScript`}),` caso não possa adicionar
código nativo ou recompilar sua aplicação.`]}),`
`,n.jsxs(r.p,{children:[`Para outros runtimes do React Native, certifique-se de que seu runtime tenha suporte integrado a `,n.jsx(r.code,{children:`Intl`}),` (semelhante à `,n.jsx(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`variante International do JSC`}),`). Consulte estas issues para mais detalhes:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,n.jsxs(r.h3,{id:`react-native-no-ios-sem-hermes`,children:[`React Native no iOS sem Hermes`,n.jsx(r.a,{className:`header-link`,href:`#react-native-no-ios-sem-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Se você não puder usar a variante Intl do JSC (por exemplo, no iOS), siga as instruções em `,n.jsx(r.a,{href:`/docs/polyfills`,children:`polyfills`}),` para aplicar polyfills às seguintes APIs (nesta ordem):`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};