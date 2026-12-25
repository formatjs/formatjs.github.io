import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`브라우저`,children:[`브라우저`,n.jsx(r.a,{className:`header-link`,href:`#브라우저`,children:`#`})]}),`
`,n.jsx(i,{type:`info`,title:`브라우저 지원`,children:n.jsxs(r.p,{children:[`지원 대상은 `,n.jsx(r.strong,{children:`Edge, Chrome, Firefox, Safari의 최신 두 버전`}),`입니다. 이전
버전의 브라우저도 지원해야 한다면
`,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`를 살펴보세요.
이 라이브러리도 `,n.jsx(r.code,{children:`formatjs`}),`를 사용하며 FormatJS에서 사용하는 다른 폴리필도 미리
번들로 묶어 제공합니다.`]})}),`
`,n.jsxs(r.p,{children:[`React Intl은 다음 `,n.jsx(r.code,{children:`Intl`}),` API에 의존합니다.`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),`: `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`이 패키지`}),`로 폴리필을 적용할 수 있습니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(선택 사항) `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`: `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),` 또는 `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:n.jsx(r.code,{children:`FormattedRelativeTime`})}),`을 사용할 때 필요합니다. `,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`이 패키지`}),`로 폴리필을 적용할 수 있습니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(선택 사항) `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),`: `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),` 또는 `,n.jsx(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:n.jsx(r.code,{children:`FormattedDisplayName`})}),`을 사용할 때 필요합니다. `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`이 패키지`}),`로 폴리필을 적용할 수 있습니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`(선택 사항) `,n.jsx(r.code,{children:`Intl.DurationFormat`}),`: `,n.jsx(r.a,{href:`/docs/react-intl/api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`, `,n.jsx(r.code,{children:`formatDurationToParts`}),`, `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedduration`,children:n.jsx(r.code,{children:`FormattedDuration`})}),`, `,n.jsx(r.code,{children:`FormattedDurationParts`}),`를 사용할 때 필요합니다. `,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:n.jsx(r.code,{children:`@formatjs/intl-durationformat`})}),`으로 폴리필을 적용할 수 있습니다.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`nodejs`,children:[`Node.js`,n.jsx(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl을 사용하려면 `,n.jsx(r.strong,{children:`Node.js 16 이상`}),` 버전이 필요합니다. 이 버전에서는 모든 국제화 기능을 기본으로 지원합니다. 사용 중인 Node.js 버전에 위의 `,n.jsx(r.code,{children:`Intl`}),` API 중 일부가 없다면 해당 API에 폴리필을 적용해야 합니다.`]}),`
`,n.jsxs(r.h2,{id:`react-native`,children:[`React Native`,n.jsx(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Hermes 앱에는 네이티브 `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),`를 권장합니다(New Architecture를 사용하는 React Native 0.76+용으로 바로 적용할 수 있는 `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-intl`}),` 패키지와 선택 사항인 `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` 패키지 제공). 진입점 맨 위에서 `,n.jsx(r.code,{children:`react-intl`}),`보다 먼저 이 패키지들을 가져옵니다. 네이티브 코드를 추가하거나 앱을 다시 빌드할 수 없다면 `,n.jsx(r.a,{href:`/docs/guides/react-native-hermes`,children:`TypeScript 폴리필 폴백`}),`을 사용합니다.`]}),`
`,n.jsxs(r.p,{children:[`다른 React Native 런타임을 사용한다면 `,n.jsx(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`JSC 국제화 버전`}),`처럼 런타임에서 `,n.jsx(r.code,{children:`Intl`}),`을 기본으로 지원하는지 확인하세요. 자세한 내용은 다음 이슈를 참고하세요.`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,n.jsxs(r.h3,{id:`hermes-없이-ios에서-react-native-사용`,children:[`Hermes 없이 iOS에서 React Native 사용`,n.jsx(r.a,{className:`header-link`,href:`#hermes-없이-ios에서-react-native-사용`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`iOS 등에서 JSC의 Intl 버전을 사용할 수 없다면 `,n.jsx(r.a,{href:`/docs/polyfills`,children:`폴리필`}),` 문서의 안내에 따라 다음 API에 나열된 순서대로 폴리필을 적용합니다.`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};