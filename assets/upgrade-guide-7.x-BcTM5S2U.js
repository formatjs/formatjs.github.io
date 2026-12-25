import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`호환성이-깨지는-api-변경-사항`,children:[`호환성이 깨지는 API 변경 사항`,n.jsx(r.a,{className:`header-link`,href:`#호환성이-깨지는-api-변경-사항`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`의존성에서-폴리필-패키지-제거`,children:[`의존성에서 폴리필 패키지 제거`,n.jsx(r.a,{className:`header-link`,href:`#의존성에서-폴리필-패키지-제거`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/intl-displaynames`}),`와 `,n.jsx(r.code,{children:`@formatjs/intl-listformat`}),`이 `,n.jsx(r.code,{children:`react-intl`}),`의 의존성에서 제거되었습니다. 패키지 크기는 줄었지만 대상 환경에서 `,n.jsx(r.code,{children:`Intl.DisplayNames`}),` 또는 `,n.jsx(r.code,{children:`Intl.ListFormat`}),`을 기본으로 지원하지 않으면 해당 폴리필을 별도로 설치해야 합니다.`]}),`
`,n.jsxs(r.h3,{id:`typescript-5-필수`,children:[`TypeScript 5 필수`,n.jsx(r.a,{className:`header-link`,href:`#typescript-5-필수`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`폴리필 패키지가 제거되면서 `,n.jsx(r.code,{children:`react-intl`}),`은 이제 TypeScript가 기본으로 제공하는 `,n.jsx(r.code,{children:`Intl.DisplayNames`}),`와 `,n.jsx(r.code,{children:`Intl.ListFormat`}),`의 타입 정의를 사용합니다. 이 타입 정의는 TypeScript 5부터 사용할 수 있습니다.`]}),`
`,n.jsx(r.p,{children:`변경 전:`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"devDependencies"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"typescript"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"^4.7"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`변경 후:`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"devDependencies"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"typescript"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"^5.0"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`직접-의존성에서-formatjsecma402-abstract-제거`,children:[`직접 의존성에서 `,n.jsx(r.code,{children:`@formatjs/ecma402-abstract`}),` 제거`,n.jsx(r.a,{className:`header-link`,href:`#직접-의존성에서-formatjsecma402-abstract-제거`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`react-intl`}),`은 더 이상 `,n.jsx(r.code,{children:`@formatjs/ecma402-abstract`}),`에 직접 의존하지 않습니다. 대신 TypeScript가 기본으로 제공하는 `,n.jsx(r.code,{children:`Intl`}),` 타입 정의를 사용합니다. `,n.jsx(r.code,{children:`@formatjs/ecma402-abstract`}),`의 타입을 `,n.jsx(r.code,{children:`react-intl`}),`을 통해 가져오고 있었다면 이제 해당 패키지에서 직접 가져오세요.`]}),`
`,n.jsxs(r.h2,{id:`새로운-기능`,children:[`새로운 기능`,n.jsx(r.a,{className:`header-link`,href:`#새로운-기능`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`react-19-지원`,children:[`React 19 지원`,n.jsx(r.a,{className:`header-link`,href:`#react-19-지원`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`7.0.2부터 `,n.jsx(r.code,{children:`react-intl`}),`은 React 19를 피어 의존성으로 지원합니다. 7.1.4에서는 React 19가 포함되도록 React 피어 의존성의 버전 제한을 완화했습니다.`]}),`
`,n.jsxs(r.h3,{id:`datetimerange-포맷-키`,children:[n.jsx(r.code,{children:`dateTimeRange`}),` 포맷 키`,n.jsx(r.a,{className:`header-link`,href:`#datetimerange-포맷-키`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`7.1.0부터 `,n.jsx(r.code,{children:`FormattedDateTimeRange`}),`에서 새로운 `,n.jsx(r.code,{children:`dateTimeRange`}),` 포맷 키를 사용할 수 있습니다.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};