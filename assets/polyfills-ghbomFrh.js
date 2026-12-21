import{n as e,t}from"./index-Bj1Y2kcm.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`FormatJS의 목표 중 하나는 개발자가 최신 ECMA-402 Intl API를 사용할 수 있도록 하는 것입니다. 이를 위해 FormatJS는 `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`공식 ECMAScript 적합성 테스트 모음`}),`으로 철저히 테스트한 고품질 폴리필도 다양하게 제공합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`현재 제공하는 폴리필은 다음과 같습니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),`: 날짜, 시간, 달력, 시간대 처리`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/polyfills.svg`,alt:`폴리필 계층 구조`})}),`
`,(0,n.jsxs)(r.h1,{id:`로케일-데이터`,children:[`로케일 데이터`,(0,n.jsx)(r.a,{className:`header-link`,href:`#로케일-데이터`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`폴리필 데이터는 `,(0,n.jsx)(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),`를 사용합니다. DateTimeFormat, NumberFormat, DisplayNames, ListFormat, RelativeTimeFormat은 각각 로케일 데이터 파일 657개를 제공합니다. CLDR 48.2와 비교하면 업스트림에서 로케일 5개가 추가되고 114개가 삭제되었습니다. 따라서 `,(0,n.jsx)(r.code,{children:`locale-data/aa`}),`처럼 삭제된 로케일의 데이터는 더 이상 가져올 수 없습니다. 업그레이드할 때 사용 가능한 로케일 데이터 파일을 확인하세요. CLDR 릴리스에 따라 현지화된 이름과 포맷팅 패턴도 달라질 수 있습니다.`]}),`
`,(0,n.jsx)(r.p,{children:`로케일 스크립트는 폴리필이 이미 설치되어 있으면 데이터를 즉시 등록하고, 그렇지 않으면 설치될 때까지 데이터를 대기열에 보관합니다. 각 스크립트는 데이터를 한 번만 포함하고 임시 변수의 유효 범위를 스크립트 내부로 제한하므로 여러 로케일 스크립트를 함께 불러올 수 있습니다.`}),`
`,(0,n.jsxs)(r.h1,{id:`숫자-입력`,children:[`숫자 입력`,(0,n.jsx)(r.a,{className:`header-link`,href:`#숫자-입력`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat, RelativeTimeFormat, 기간 필드, 숫자 옵션은 ECMAScript의 Number 변환을 사용하며 BigInt 입력을 허용하지 않습니다. NumberFormat과 PluralRules는 포맷할 값을 별도의 방식으로 수학적 값으로 변환하므로 BigInt를 지원합니다.`}),`
`,(0,n.jsxs)(r.h1,{id:`polyfill-fastlyio-통합`,children:[`polyfill-fastly.io 통합`,(0,n.jsx)(r.a,{className:`header-link`,href:`#polyfill-fastlyio-통합`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`기본적인 용도라면 `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` 또는 `,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`로 폴리필 번들을 생성하는 것을 권장합니다. 위의 의존 관계를 자동으로 해결해 주기 때문입니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`적합성-테스트`,children:[`적합성 테스트`,(0,n.jsx)(r.a,{className:`header-link`,href:`#적합성-테스트`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`이 저장소에서는 각 폴리필을 개별적으로 설치한 상태와 12개를 모두 함께 설치한 상태에서 각각 Test262를 실행합니다. 통합 테스트에서는 개별 테스트 시 네이티브 Intl 구현에 처리를 맡길 수 있는 상호작용까지 검증합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`통합 회귀 검사를 실행하려면 `,(0,n.jsx)(r.code,{children:`bazel test //tools/test262:combined`}),`를 사용합니다. 검토를 거친 실패 기준선을 충족하더라도 사양을 완전히 준수한다는 뜻은 아닙니다. 실패가 한 건도 없는지 확인하려면 패키지의 `,(0,n.jsx)(r.code,{children:`test262-strict`}),` 대상이나 `,(0,n.jsx)(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),`를 사용합니다. 테스트 건수와 남은 실패 항목은 `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:(0,n.jsx)(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),`에서 추적합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`통합 테스트 모음은 하네스 워커 4개를 사용하고 그에 맞춰 CPU 리소스를 예약합니다. 따라서 테스트별로 프로세스를 격리하고 테스트 항목을 하나도 제외하지 않으면서 CI 제한 시간 안에 전체 테스트를 실행할 수 있습니다.`}),`
`,(0,n.jsx)(r.p,{children:`Test262의 사전 실행 코드는 업스트림 로케일 메타데이터에 맞는 공유 로케일 픽스처를 불러옵니다. 여기에는 모든 폴리필을 함께 설치할 때 사용하는 의존성도 포함됩니다.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};