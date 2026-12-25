import{n as e,t}from"./index-CWQP8DLn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`react-intl`}),`은 런타임 렌더링과 컴파일 타임 렌더링 모두에 최적화되어 있습니다. 성능 예산이 엄격하다면 아래 가이드라인을 참고하세요.`]}),`
`,n.jsxs(r.h2,{id:`메시지-사전-컴파일`,children:[`메시지 사전 컴파일`,n.jsx(r.a,{className:`header-link`,href:`#메시지-사전-컴파일`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:n.jsx(r.code,{children:`@formatjs/cli`})}),`의 `,n.jsx(r.code,{children:`compile`}),` 명령으로 모든 메시지를 `,n.jsx(r.code,{children:`AST`}),`로 미리 컴파일한 뒤 `,n.jsx(r.code,{children:`IntlProvider`}),`에 전달할 수도 있습니다. `,n.jsx(r.code,{children:`string`}),`을 `,n.jsx(r.code,{children:`AST`}),`로 파싱하는 시간을 절약할 수 있으므로 특히 더 빠릅니다. 이 기능은 다음과 같은 경우에 유용합니다.`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`AST를 캐시해 두고 컴파일 비용을 여러 번 치르지 않아도 되는 서버 사이드 렌더링 또는 사전 컴파일 환경`}),`
`,n.jsx(r.li,{children:`런타임 이전에 미리 로드하거나 사전 컴파일할 수 있는 Electron 또는 CEF 기반 데스크톱 앱`}),`
`]}),`
`,n.jsx(i,{type:`caution`,title:`캐싱`,children:n.jsxs(r.p,{children:[`이 방식은 `,n.jsx(r.code,{children:`AST`}),`를 데이터 소스로 사용하므로
`,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),`의 `,n.jsx(r.code,{children:`AST`}),`가 변경되면 캐시를 무효화해야
합니다.`]})}),`
`,n.jsx(i,{type:`caution`,title:`에셋 크기`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`AST`}),`는 일반 `,n.jsx(r.code,{children:`string`}),` 메시지보다 크기가 약간 더 크지만 효율적으로 압축할 수
있습니다.`]})}),`
`,n.jsxs(r.h2,{id:`파서-없이-react-intl-사용하기`,children:[`파서 없이 `,n.jsx(r.code,{children:`react-intl`}),` 사용하기`,n.jsx(r.a,{className:`header-link`,href:`#파서-없이-react-intl-사용하기`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`사전 컴파일하면 런타임 파싱을 건너뛰지만 번들에서 파서가 제거되지는 않습니다. 모든 메시지와 `,n.jsx(r.code,{children:`defaultMessage`}),`를 사전 컴파일한 후 `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),`를 `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),`의 별칭으로 지정하세요. 이렇게 하면 AST 포맷팅은 그대로 유지되며, 파싱이 필요한 경우에는 오류가 발생합니다.`]}),`
`,n.jsxs(r.h3,{id:`viteconfigjs`,children:[`vite.config.js`,n.jsx(r.a,{className:`header-link`,href:`#viteconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`default`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`resolve`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token literal-property property`,children:`alias`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`webpackconfigjs`,children:[`webpack.config.js`,n.jsx(r.a,{className:`header-link`,href:`#webpackconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`module`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`exports`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`//...`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`resolve`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token literal-property property`,children:`alias`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`rollupconfigjs`,children:[`rollup.config.js`,n.jsx(r.a,{className:`header-link`,href:`#rollupconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`module`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`exports`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`//...`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`plugins`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function`,children:`alias`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token literal-property property`,children:`entries`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`향후 이 방식을 기본 동작으로 채택하는 것을 목표로 합니다.`}),`
`,n.jsxs(r.h2,{id:`명령형-api`,children:[`명령형 API`,n.jsx(r.a,{className:`header-link`,href:`#명령형-api`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`명령형 API(예: `,n.jsx(r.code,{children:`formatMessage`}),`...)는 추가 `,n.jsx(r.code,{children:`ReactElement`}),` 노드를 생성하지 않으므로 일반적으로 `,n.jsx(r.code,{children:`Formatted`}),` 컴포넌트보다 빠릅니다. 기능은 `,n.jsx(r.code,{children:`Formatted`}),` 컴포넌트와 완전히 동일합니다.`]}),`
`,n.jsxs(r.h2,{id:`더-많은-예제`,children:[`더 많은 예제`,n.jsx(r.a,{className:`header-link`,href:`#더-많은-예제`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`라이브러리 사용 방법에 대한 더 많은 예제는 `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/packages/react-intl/examples`,children:`https://github.com/formatjs/formatjs/tree/main/packages/react-intl/examples`}),` 에서 확인하세요.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};