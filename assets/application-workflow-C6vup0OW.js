import{n as e,t}from"./index-BYhftKF9.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/installation`,children:`설치`}),` 가이드는 시작하는 데 도움을 주며, 이 가이드는 일상적인 번역 워크플로가 어떤 모습인지 전반적으로 안내합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`번역 도구와 서비스에는 2가지 유형이 있습니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`IDE처럼 사용자의 컴퓨터에서 로컬로 동작하는 도구`}),`
`,(0,n.jsx)(r.li,{children:`번역 파일을 업로드해야 하는 클라우드 번역 서비스. 이 경우 복잡한 워크플로를 갖춘 번역 파이프라인이 필요합니다.`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`이 가이드는 두 가지 유형의 도구를 모두 어떻게 활용할 수 있는지 이해하는 데 도움을 줍니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`로컬-번역-도구를-사용하는-간단한-애플리케이션-워크플로`,children:[`로컬 번역 도구를 사용하는 간단한 애플리케이션 워크플로`,(0,n.jsx)(r.a,{className:`header-link`,href:`#로컬-번역-도구를-사용하는-간단한-애플리케이션-워크플로`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- extracted
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- de.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`추출된 번역 파일은 내부 구조가 다르기 때문에(예: 주석과 같은 추가 정보를 포함) `,(0,n.jsx)(r.code,{children:`extracted`}),` 폴더에 저장됩니다. 번역 과정에서 생성된 번역 파일은 `,(0,n.jsx)(r.code,{children:`lang`}),` 폴더에 저장됩니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`워크플로`,children:[`워크플로`,(0,n.jsx)(r.a,{className:`header-link`,href:`#워크플로`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`워크플로는 다음과 같습니다.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/simple-workflow.svg`,alt:`파이프라인`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`추출`}),`: 애플리케이션의 모든 `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`를 `,(0,n.jsx)(r.code,{children:`description`}),`과 함께 하나의 JSON 파일로 모아 번역할 준비를 합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`편집`}),`: 번역을 수정하고 완료되면 저장합니다.`]}),`
`,(0,n.jsx)(r.li,{children:`변경 사항이 빌드에 즉시 반영됩니다.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`클라우드-기반-번역-서비스를-사용하는-복잡한-애플리케이션-워크플로`,children:[`클라우드 기반 번역 서비스를 사용하는 복잡한 애플리케이션 워크플로`,(0,n.jsx)(r.a,{className:`header-link`,href:`#클라우드-기반-번역-서비스를-사용하는-복잡한-애플리케이션-워크플로`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`프로젝트-구조`,children:[`프로젝트 구조`,(0,n.jsx)(r.a,{className:`header-link`,href:`#프로젝트-구조`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`최소한의 i18n 친화적인 프로젝트는 다음과 같은 구조를 가질 수 있습니다.`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`여기서 `,(0,n.jsx)(r.code,{children:`lang`}),` 폴더는 애플리케이션에서 취합된 문자열 파일이 위치하는 곳입니다. 서드파티 번역 벤더와 연동하면 `,(0,n.jsx)(r.code,{children:`en-US.json`}),` 파일을 받아 그에 맞춰 `,(0,n.jsx)(r.code,{children:`fr.json`}),` 또는 다른 로캘 파일을 생성할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`파이프라인`,children:[`파이프라인`,(0,n.jsx)(r.a,{className:`header-link`,href:`#파이프라인`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`일반적인 번역 파이프라인은 대략 다음과 같습니다.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/workflow.svg`,alt:`파이프라인`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`추출`}),`: 애플리케이션의 모든 `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`를 `,(0,n.jsx)(r.code,{children:`description`}),`과 함께 하나의 JSON 파일로 모아 번역할 준비를 합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`메시지 업로드`}),`: JSON 파일을 번역 벤더에 업로드합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`번역 다운로드`}),`: 번역 벤더를 주기적으로 폴링하거나 벤더의 훅과 연동하여 설정한 로캘 목록에 대한 번역된 메시지를 다운로드합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`커밋`}),`: 번역된 메시지를 코드베이스에 다시 커밋합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatjs의-역할`,children:[`formatjs의 역할`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs의-역할`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`이 프로젝트의 목표는 전체 파이프라인에 대한 솔루션을 제공하는 것이 아니라, 개발자가 i18n을 자연스럽게 고려할 수 있도록 도구와 모범 사례를 통해 개발자 경험(Developer Experience)에 집중하는 것입니다. 여기에는 다음이 포함됩니다.`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`i18n 친화적인 메시지 선언`}),`
`,(0,n.jsx)(r.li,{children:`이러한 메시지 규칙을 강제하는 린터`}),`
`,(0,n.jsx)(r.li,{children:`추출 및 컴파일을 위한 CLI`}),`
`,(0,n.jsx)(r.li,{children:`안정적인 i18n 런타임 환경을 위한 폴리필`}),`
`,(0,n.jsx)(r.li,{children:`TypeScript/JavaScript 컴파일을 위한 번들러 플러그인`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};