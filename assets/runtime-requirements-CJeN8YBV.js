import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`browser`,children:[`Browser`,n.jsx(r.a,{className:`header-link`,href:`#browser`,children:`#`})]}),`
`,n.jsx(i,{type:`info`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Wir unterstützen die `,n.jsx(r.strong,{children:`2 neuesten Versionen von Edge, Chrome, Firefox &
Safari`}),`. Wenn Sie Unterstützung für ältere Browser benötigen, werfen Sie
einen Blick auf
`,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`, das ebenfalls
`,n.jsx(r.code,{children:`formatjs`}),` verwendet, aber weitere von uns genutzte Polyfills vorab bündelt.`]})}),`
`,n.jsxs(r.p,{children:[`React Intl stützt sich auf diese `,n.jsx(r.code,{children:`Intl`}),`-APIs:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),`: Kann mit `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`diesem Paket`}),` per Polyfill bereitgestellt werden.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Optional) `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`: Erforderlich, wenn Sie `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),`
oder `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:n.jsx(r.code,{children:`FormattedRelativeTime`})}),` verwenden. Kann mit `,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`diesem Paket`}),` per Polyfill bereitgestellt werden.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Optional) `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),`: Erforderlich, wenn Sie `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),`
oder `,n.jsx(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:n.jsx(r.code,{children:`FormattedDisplayName`})}),` verwenden. Kann mit `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`diesem Paket`}),` per Polyfill bereitgestellt werden.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(Optional) `,n.jsx(r.code,{children:`Intl.DurationFormat`}),`: Erforderlich für `,n.jsx(r.a,{href:`/docs/react-intl/api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`,
`,n.jsx(r.code,{children:`formatDurationToParts`}),`, `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedduration`,children:n.jsx(r.code,{children:`FormattedDuration`})}),` und
`,n.jsx(r.code,{children:`FormattedDurationParts`}),`. Kann mit
`,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:n.jsx(r.code,{children:`@formatjs/intl-durationformat`})}),` per Polyfill bereitgestellt werden.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`nodejs`,children:[`Node.js`,n.jsx(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl erfordert `,n.jsx(r.strong,{children:`Node.js 16 oder neuer`}),`, da diese Versionen standardmäßig vollständige Internationalisierungsunterstützung bieten. Falls Ihrer Node.js-Version eine der oben genannten `,n.jsx(r.code,{children:`Intl`}),`-APIs fehlt, müssen Sie diese entsprechend per Polyfill nachrüsten.`]}),`
`,n.jsxs(r.h2,{id:`react-native`,children:[`React Native`,n.jsx(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Für Hermes-Anwendungen empfehlen wir das native `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),`
(Drop-in-Pakete `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-intl`}),` und optional
`,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` für React Native 0.76+ mit der
Neuen Architektur). Importieren Sie diese ganz oben in Ihrem Einstiegspunkt vor
`,n.jsx(r.code,{children:`react-intl`}),`. Nutzen Sie den
`,n.jsx(r.a,{href:`/docs/guides/react-native-hermes`,children:`TypeScript-Polyfill-Fallback`}),`, wenn Sie keinen
nativen Code hinzufügen oder Ihre App nicht neu bauen können.`]}),`
`,n.jsxs(r.p,{children:[`Stellen Sie bei anderen React-Native-Laufzeitumgebungen sicher, dass Ihre Laufzeitumgebung über integrierte `,n.jsx(r.code,{children:`Intl`}),`-Unterstützung verfügt (ähnlich der `,n.jsx(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`JSC International-Variante`}),`). Weitere Details finden Sie in diesen Issues:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,n.jsxs(r.h3,{id:`react-native-auf-ios-ohne-hermes`,children:[`React Native auf iOS ohne Hermes`,n.jsx(r.a,{className:`header-link`,href:`#react-native-auf-ios-ohne-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Wenn Sie die Intl-Variante von JSC nicht verwenden können (z. B. unter iOS), folgen Sie den Anweisungen unter `,n.jsx(r.a,{href:`/docs/polyfills`,children:`Polyfills`}),`, um die folgenden APIs per Polyfill bereitzustellen (in dieser Reihenfolge):`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};