import{n as e,t}from"./index-DU-aKt0e.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`국제화란-무엇이며-왜-중요할까요`,children:[`국제화란 무엇이며 왜 중요할까요?`,(0,n.jsx)(r.a,{className:`header-link`,href:`#국제화란-무엇이며-왜-중요할까요`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`국제화된 소프트웨어는 전 세계 사람들이 사용하는 언어와 각 문화권의 관습을 지원합니다. 웹은 전 세계 곳곳으로 뻗어 있습니다. 국제화된 웹 앱은 어디에 있는 사용자에게나 뛰어난 사용자 경험을 제공합니다.`}),`
`,(0,n.jsx)(r.p,{children:`현지화된 소프트웨어는 텍스트를 사용자의 언어로 번역하고 사용자가 기대하는 방식으로 데이터를 포맷하여 특정 언어와 문화에 맞게 동작합니다. 일반적으로 앱은 소수의 로케일에 맞춰 현지화합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402`,children:`ECMA-402 JavaScript 국제화 사양`}),`에 이 개념이 잘 정리되어 있습니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`로케일-언어와-지역`,children:[`로케일: 언어와 지역`,(0,n.jsx)(r.a,{className:`header-link`,href:`#로케일-언어와-지역`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`‘로케일’이란 특정 지역에서 사람들이 언어와 문화에 대해 일반적으로 기대하는 바를 가리킵니다. 로케일은 `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),`에 정의된 ‘로케일 코드’로 나타냅니다.`]}),`
`,(0,n.jsx)(r.p,{children:`이 코드는 하이픈(-)으로 구분된 여러 부분으로 구성됩니다. 첫 번째 부분은 언어를 나타내는 짧은 문자열입니다. 두 번째 부분은 지역을 나타내는 짧은 문자열로, 생략할 수 있습니다. 그 밖에도 다양한 확장 및 변형을 지정할 수 있습니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`로케일의 구성 요소를 적절히 선택하는 방법은 `,(0,n.jsx)(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`언어 태그 선택에 관한 W3C 문서`}),`를 참고하세요.`]}),`
`,(0,n.jsx)(r.p,{children:`일반적으로 웹 앱은 언어만 사용하거나 언어와 지역을 조합하여 현지화합니다. 이러한 로케일 코드의 예는 다음과 같습니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en`}),`: 영어`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-US`}),`: 미국에서 사용하는 영어`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-GB`}),`: 영국에서 사용하는 영어`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`es-AR`}),`: 아르헨티나에서 사용하는 스페인어`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-001`}),`: 전 세계에서 사용하는 아랍어`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-AE`}),`: 아랍에미리트에서 사용하는 아랍어`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`국제화된 앱도 대부분 소수의 로케일만 지원합니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`문자열-번역`,children:[`문자열 번역`,(0,n.jsx)(r.a,{className:`header-link`,href:`#문자열-번역`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`애플리케이션에는 영어, 일본어 등의 자연어로 작성된 텍스트가 있을 것입니다. 다른 로케일을 지원하려면 이러한 문자열을 번역해야 합니다.`}),`
`,(0,n.jsx)(r.p,{children:`FormatJS를 사용하면 번역마다 별도의 코드를 작성하지 않고도 애플리케이션의 핵심 ‘소프트웨어’를 작성할 수 있습니다. 각 로케일에 맞게 고려해야 할 사항은 번역된 문자열과 FormatJS 라이브러리 안에서 처리됩니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` messages `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  en`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  fr`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Bonjour {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`FormatJS는 `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 메시지 문법`}),`을 사용합니다. 이 문법은 `,(0,n.jsx)(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`, C, PHP 등 다양한 플랫폼에서도 사용됩니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`번역된-문자열-번들링`,children:[`번역된 문자열 번들링`,(0,n.jsx)(r.a,{className:`header-link`,href:`#번역된-문자열-번들링`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`사용자의 현재 로케일에 해당하는 번역만 필요하므로 일반적으로 로케일을 기준으로 번역을 정리합니다. FormatJS의 템플릿 및 컴포넌트 라이브러리 연동 기능은 한 번에 하나의 로케일에 해당하는 번역을 사용하도록 설계되었습니다. 앱이 복잡하다면 사이트의 페이지나 섹션 등을 기준으로 번역을 더 세분화할 수 있습니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`코드-구조`,children:[`코드 구조`,(0,n.jsx)(r.a,{className:`header-link`,href:`#코드-구조`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`데이터와 번역된 문자열을 실제로 포맷하고 표시하는 과정은 일반적으로 다음과 같습니다.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`런타임 환경 가이드에 설명된 대로 사용자의 로케일을 결정합니다.`}),`
`,(0,n.jsxs)(r.li,{children:[`다음 데이터를 사용하여 FormatJS 연동 기능 중 하나를 설정합니다.`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`사용자의 현재 로케일`}),`
`,(0,n.jsx)(r.li,{children:`해당 로케일로 번역된 문자열`}),`
`,(0,n.jsx)(r.li,{children:`필요한 경우 사용자 지정 형식`}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.li,{children:`포맷할 데이터를 전달하여 템플릿 엔진을 호출합니다.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`번역하기 좋은 메시지를 작성하는 실용적인 방법은 `,(0,n.jsx)(r.a,{href:`/docs/guides/best-practices`,children:`국제화 모범 사례`}),`를 참고하세요.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};