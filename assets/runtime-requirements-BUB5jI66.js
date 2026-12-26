import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`ブラウザー`,children:[`ブラウザー`,n.jsx(r.a,{className:`header-link`,href:`#ブラウザー`,children:`#`})]}),`
`,n.jsx(i,{type:`info`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Edge、Chrome、Firefox、Safari の最新 2
バージョン`}),`に対応しています。古いブラウザーにも対応する必要がある場合は、`,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`
をご覧ください。こちらも `,n.jsx(r.code,{children:`formatjs`}),` を使用しており、FormatJS
で使う他のポリフィルもあらかじめバンドルしています。`]})}),`
`,n.jsxs(r.p,{children:[`React Intl は次の `,n.jsx(r.code,{children:`Intl`}),` API に依存しています。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),`: `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`このパッケージ`}),`でポリフィルを利用できます。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`（オプション）`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`: `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),` または `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:n.jsx(r.code,{children:`FormattedRelativeTime`})}),` を使う場合に必要です。`,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`このパッケージ`}),`でポリフィルを利用できます。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`（オプション）`,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),`: `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),` または `,n.jsx(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:n.jsx(r.code,{children:`FormattedDisplayName`})}),` を使う場合に必要です。`,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`このパッケージ`}),`でポリフィルを利用できます。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`（オプション）`,n.jsx(r.code,{children:`Intl.DurationFormat`}),`: `,n.jsx(r.a,{href:`/docs/react-intl/api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`、`,n.jsx(r.code,{children:`formatDurationToParts`}),`、`,n.jsx(r.a,{href:`/docs/react-intl/components#formattedduration`,children:n.jsx(r.code,{children:`FormattedDuration`})}),`、`,n.jsx(r.code,{children:`FormattedDurationParts`}),` に必要です。`,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:n.jsx(r.code,{children:`@formatjs/intl-durationformat`})}),` でポリフィルを利用できます。`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`nodejs`,children:[`Node.js`,n.jsx(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl には、デフォルトで完全な国際化機能を備えた `,n.jsx(r.strong,{children:`Node.js 16 以降`}),`が必要です。お使いの Node.js バージョンに上記の `,n.jsx(r.code,{children:`Intl`}),` API が不足している場合は、対応するポリフィルで補ってください。`]}),`
`,n.jsxs(r.h2,{id:`react-native`,children:[`React Native`,n.jsx(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Hermes アプリにはネイティブの `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),` を推奨します（New Architecture を使う React Native 0.76 以降では、そのまま導入できる `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-intl`}),` パッケージと、必要に応じて `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` パッケージを使います）。エントリーポイントの先頭で `,n.jsx(r.code,{children:`react-intl`}),` より前にインポートしてください。ネイティブコードを追加できない場合やアプリを再ビルドできない場合は、`,n.jsx(r.a,{href:`/docs/guides/react-native-hermes`,children:`TypeScript ポリフィルへのフォールバック`}),`を利用してください。`]}),`
`,n.jsxs(r.p,{children:[`その他の React Native ランタイムでは、`,n.jsx(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`JSC の国際化対応版`}),`のように `,n.jsx(r.code,{children:`Intl`}),` を標準でサポートしていることを確認してください。詳しくは次の Issue を参照してください。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,n.jsxs(r.h3,{id:`ios-で-hermes-を使わずに-react-native-を実行する場合`,children:[`iOS で Hermes を使わずに React Native を実行する場合`,n.jsx(r.a,{className:`header-link`,href:`#ios-で-hermes-を使わずに-react-native-を実行する場合`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`JSC の Intl 対応版を使えない場合（iOS など）は、`,n.jsx(r.a,{href:`/docs/polyfills`,children:`ポリフィル`}),`の手順に従って次の API のポリフィルを記載順に適用してください。`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};