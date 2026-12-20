import{n as e,t}from"./index-BhHSN4Wq.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`Intl.DurationFormat 폴리필입니다.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`npm 버전`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`번들 크기`})]}),`
`,(0,n.jsxs)(r.h2,{id:`ecma-402-사양-준수`,children:[`ECMA-402 사양 준수`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ecma-402-사양-준수`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`이 패키지는 `,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),`을 구현합니다. 테스트된 범위와 알려진 제한 사항은 `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`적합성 보고서`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.p,{children:[`기간 형태의 필드는 Number 변환을 한 번만 거칩니다. 결과가 소수이거나 유한하지 않으면
`,(0,n.jsx)(r.code,{children:`RangeError`}),`가 발생하며, BigInt와 Symbol 값은 `,(0,n.jsx)(r.code,{children:`TypeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`document.all`}),` 같은 호스트 객체는 `,(0,n.jsx)(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),`을 통해 포맷팅하는 경우를 포함하여,
옵션과 기간 형태의 필드에서 객체 의미를 유지합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`Temporal은 DurationFormat보다 먼저 또는 나중에 로드할 수 있습니다. 호환되는
Temporal 구현을 로드한 후, 해당 네임스페이스를 등록하면 내부 브랜드로 식별되는 Temporal 기간 객체와
ISO 기간 문자열을 포맷할 수 있습니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`DurationFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`style`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'PT1H2M3S'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`FormatJS의 Temporal 설치 프로그램은 자동으로 등록합니다. Temporal의 공개 메서드나 getter를
변경하기 전에 등록하세요. 포맷팅에는 캡처된 내장 객체가 사용됩니다.`}),`
`,(0,n.jsxs)(r.h3,{id:`사양-세부-정보`,children:[`사양 세부 정보`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사양-세부-정보`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`TC39 제안`}),`: `,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`단계`}),`: Stage 4(확정)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`ECMA-402 판`}),`: 제12판(2025년 6월)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`사양 페이지`}),`: 57-62`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`-모든-기능-구현됨`,children:[`✅ 모든 기능 구현됨`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-모든-기능-구현됨`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`핵심-메서드`,children:[`핵심 메서드`,(0,n.jsx)(r.a,{className:`header-link`,href:`#핵심-메서드`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(duration)`})}),` - 기간 객체를 현지화된 문자열로 포맷합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(duration)`})}),` - 기간을 포맷하고 각 부분을 담은 배열을 반환합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - 확인된 포맷팅 옵션을 반환합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`supportedLocalesOf(locales)`})}),` - 어떤 로케일이 지원되는지 확인합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`스타일-옵션`,children:[`스타일 옵션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#스타일-옵션`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`4가지 스타일 값을 모두 지원합니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` - 전체 형식(예: "3 hours, 25 minutes")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),`(기본값) - 축약 형식(예: "3 hr, 25 min")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'narrow'`})}),` - 가장 간결한 형식(예: "3h 25m")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'digital'`})}),` - 디지털 시계 형식(예: "3:25:00")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`기간-단위`,children:[`기간 단위`,(0,n.jsx)(r.a,{className:`header-link`,href:`#기간-단위`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`10가지 기간 필드를 모두 완벽하게 지원합니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`년`}),`(`,(0,n.jsx)(r.code,{children:`years`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`개월`}),`(`,(0,n.jsx)(r.code,{children:`months`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`주`}),`(`,(0,n.jsx)(r.code,{children:`weeks`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`일`}),`(`,(0,n.jsx)(r.code,{children:`days`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`시간`}),`(`,(0,n.jsx)(r.code,{children:`hours`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`분`}),`(`,(0,n.jsx)(r.code,{children:`minutes`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`초`}),`(`,(0,n.jsx)(r.code,{children:`seconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`밀리초`}),`(`,(0,n.jsx)(r.code,{children:`milliseconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`마이크로초`}),`(`,(0,n.jsx)(r.code,{children:`microseconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`나노초`}),`(`,(0,n.jsx)(r.code,{children:`nanoseconds`}),`)`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`각 단위는 여러 형식 스타일을 지원합니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'long'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'narrow'`}),` - 텍스트 기반 형식`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'numeric'`}),` - 숫자 형식`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'2-digit'`}),` - 두 자리 숫자 형식(시간, 분, 초에 사용)`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`표시-제어`,children:[`표시 제어`,(0,n.jsx)(r.a,{className:`header-link`,href:`#표시-제어`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`단위별 표시 옵션으로, 값은 `,(0,n.jsx)(r.code,{children:`'always'`}),` | `,(0,n.jsx)(r.code,{children:`'auto'`}),`입니다.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`yearsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`monthsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`weeksDisplay`}),`, `,(0,n.jsx)(r.code,{children:`daysDisplay`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`hoursDisplay`}),`, `,(0,n.jsx)(r.code,{children:`minutesDisplay`}),`, `,(0,n.jsx)(r.code,{children:`secondsDisplay`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`millisecondsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`microsecondsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),`로 설정하면 0인 값은 생략됩니다. `,(0,n.jsx)(r.code,{children:`'always'`}),`로 설정하면 0인 값도 포함됩니다.`]}),`
`,(0,n.jsxs)(r.h4,{id:`추가-옵션`,children:[`추가 옵션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#추가-옵션`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`fractionalDigits`})}),` - 소수점 정밀도 제어(0~9자리)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`numberingSystem`})}),` - 대체 숫자 체계(50개 이상 지원)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`localeMatcher`})}),` - 로케일 결정 알고리즘(`,(0,n.jsx)(r.code,{children:`'best fit'`}),` 또는 `,(0,n.jsx)(r.code,{children:`'lookup'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`사용-예`,children:[`사용 예`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용-예`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`전역-import`,children:[`전역 import`,(0,n.jsx)(r.a,{className:`header-link`,href:`#전역-import`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`25`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` digital `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`digital`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`45`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` parts `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`전역 import에는 TypeScript 타입 선언이 포함되어 있지 않습니다.
TypeScript 프로젝트에서는 대신 ES 모듈 import를 사용하는 것을 권장합니다.`}),(0,n.jsx)(r.p,{children:`전역 import를 사용하기로 했다면, 타입 오류를 방지하기 위해 해당 타입 선언 파일(.d.ts)을 프로젝트에 직접 포함해야 합니다.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`es-모듈`,children:[`ES 모듈`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-모듈`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`25`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`설치`,children:[`설치`,(0,n.jsx)(r.a,{className:`header-link`,href:`#설치`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`요구-사항`,children:[`요구 사항`,(0,n.jsx)(r.a,{className:`header-link`,href:`#요구-사항`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:(0,n.jsx)(r.code,{children:`Intl.ListFormat`})}),` 또는 `,(0,n.jsx)(r.a,{href:`intl-listformat`,children:`폴리필`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` 또는 `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`폴리필`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`DurationFormat 인스턴스를 생성하기 전에 필요한 NumberFormat 또는 ListFormat 폴리필을
로드하세요. 새 인스턴스가 설치된 포매터를 사용하도록 패키지의 `,(0,n.jsx)(r.code,{children:`polyfill`}),` 또는 `,(0,n.jsx)(r.code,{children:`polyfill-force`}),` 진입점을
사용하세요. 각 인스턴스는 생성 시 선택한
포매터를 계속 유지합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`사용법`,children:[`사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`간단한-사용법`,children:[`간단한 사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#간단한-사용법`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`동적-import--기능-감지`,children:[`동적 import + 기능 감지`,(0,n.jsx)(r.a,{className:`header-link`,href:`#동적-import--기능-감지`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`숫자-체계-유효성-검사`,children:[`숫자 체계 유효성 검사`,(0,n.jsx)(r.a,{className:`header-link`,href:`#숫자-체계-유효성-검사`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`형식은 올바르지만 지원되지 않는 `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` 옵션은 로케일이 지원하는
숫자 체계로 폴백됩니다. 형식이 잘못된 Unicode 타입 식별자만 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`기간-레코드-유효성-검사`,children:[`기간 레코드 유효성 검사`,(0,n.jsx)(r.a,{className:`header-link`,href:`#기간-레코드-유효성-검사`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`각 기간 필드는 ECMA-402 순서에 따라 한 번만 읽힙니다. 필드는 부호가 같은
유한한 정수로 변환되어야 합니다. 유효하지 않은 숫자 필드는 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시키며,
빈 레코드는 `,(0,n.jsx)(r.code,{children:`TypeError`}),`를 발생시킵니다. 년, 개월, 주 단위 값의 절댓값은
`,(0,n.jsx)(r.code,{children:`2 ** 32`}),`보다 작아야 하며, 정규화된 초의 절댓값은 `,(0,n.jsx)(r.code,{children:`2 ** 53`}),`보다 작아야 합니다.
1초 미만 값도 경계 비교에 정확하게 반영됩니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`내장-메타데이터`,children:[`내장 메타데이터`,(0,n.jsx)(r.a,{className:`header-link`,href:`#내장-메타데이터`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`DurationFormat.length`}),`는 `,(0,n.jsx)(r.code,{children:`0`}),`이고 `,(0,n.jsx)(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),`는 `,(0,n.jsx)(r.code,{children:`1`}),`입니다.
인스턴스는 `,(0,n.jsx)(r.code,{children:`Symbol.toStringTag`}),`를 통해 `,(0,n.jsx)(r.code,{children:`[object Intl.DurationFormat]`}),`으로 식별됩니다.
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`는 사양 순서대로 속성을 반환하며, 명시적인 값이 설정되지 않은 경우
`,(0,n.jsx)(r.code,{children:`fractionalDigits`}),`를 생략합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`음수-기간`,children:[`음수 기간`,(0,n.jsx)(r.a,{className:`header-link`,href:`#음수-기간`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`음수 기간에는 마이너스 기호가 하나만 붙으며, 표시되는 첫 번째 단위에 붙습니다. 이는
앞에 오는 0에도 해당합니다. 영어에서 `,(0,n.jsx)(r.code,{children:`{seconds: -1}`}),`을 디지털 형식으로 포맷하면 `,(0,n.jsx)(r.code,{children:`"-0:00:01"`}),`이 됩니다.
이후 단위는 `,(0,n.jsx)(r.code,{children:`format()`}),`과 `,(0,n.jsx)(r.code,{children:`formatToParts()`}),` 모두에서 부호를 생략합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`숫자 기간 필드는 값이 크더라도 그룹 구분자를 생략합니다.
시계 구분자는 포매터 생성 시 확인된 로케일을 따릅니다.
텍스트 스타일은 로케일의 그룹 구분을 유지합니다. 소수 연산은 안전한 정수 범위를 넘는 값을 포함하여
각 입력 Number의 정확한 정수 값을 보존합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`숫자 시간 스타일은 더 작은 단위로 전파됩니다. 분과 초는
기본적으로 계속 표시되며, 더 작은 소수 단위는 `,(0,n.jsx)(r.code,{children:`auto`}),`를 사용합니다. 소수
단위에는 `,(0,n.jsx)(r.code,{children:`always`}),`를 지정할 수 없으며, 그 뒤에 텍스트 스타일의 단위가 올 수도 없습니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`시간과 초를 숫자로 표시할 때는 `,(0,n.jsx)(r.code,{children:`minutesDisplay: "auto"`}),`로 설정해도 그 사이의 0분이
유지됩니다. 예를 들어 `,(0,n.jsx)(r.code,{children:`{hours: 1, seconds: 1}`}),`은 `,(0,n.jsx)(r.code,{children:`"1:00:01"`}),`로 포맷됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`숫자 체계 결정에는 선택된
`,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` 의존성이 지원하는 체계가 포함되며, 로케일 기본값이 맨 앞에 유지됩니다. 지원 여부는
생성자마다 지연 확인됩니다. 시간 구분자 데이터에는 CLDR이 제공하는
모든 숫자 체계 기호 레코드가 포함됩니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`temporal-통합`,children:[`Temporal 통합`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal-통합`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`이 패키지를 로드하기 전에 Temporal 구현을 사용할 수 있으면,
`,(0,n.jsx)(r.code,{children:`format`}),`과 `,(0,n.jsx)(r.code,{children:`formatToParts`}),`는 `,(0,n.jsx)(r.code,{children:`Temporal.Duration.from`}),`을 통해 ISO 기간 문자열을 받습니다.
Temporal 기간은 캡처된 내장 getter로 읽기 때문에 이후
`,(0,n.jsx)(r.code,{children:`Temporal.Duration.prototype`}),`을 변경해도 포맷팅에 영향을 주지 않습니다. 일반적인 기간 형태의
객체는 ECMA-402의 속성 읽기 순서를 유지합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Temporal이 없어도 기간 형태의 객체는 계속 지원되지만, 기간 문자열은
`,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다. 이 통합은 Temporal 제안의 Intl 변경 사항을 따릅니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-hermes-확장`,children:[`Rust Hermes 확장`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-hermes-확장`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`네이티브 포트는 기간 유효성 검사, 로케일/옵션 결정, 포맷팅을
Rust로 구현합니다. Hermes 퍼사드는 getter 호출 순서, 원시 값
강제 변환, 수신자 브랜드, 캡처된 Temporal 내장 객체를 보존합니다. 소스 및 바이트코드
설치 함수는 같은 팩토리를 사용하며, 둘 다 이 TypeScript 패키지와 비교됩니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`기간 로케일과 시간 구분자 메타데이터는 정적으로 유지됩니다. 네이티브 NumberFormat 및
ListFormat 의존성은 컴파일된 SDK 로케일 데이터를 사용하므로 공개 JS
포매터 콜백이 필요하지 않습니다. 설치, 데이터 훅, Temporal 타이밍, 독립 실행형 클라이언트에 대해서는
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes SDK 가이드`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.h2,{id:`측정된-성능`,children:[`측정된 성능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#측정된-성능`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-및-네이티브-javascript`,children:[`TypeScript 및 네이티브 JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-및-네이티브-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`2026-10-31에 Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2 환경에서 측정했으며, 소스는 `,(0,n.jsx)(r.code,{children:`56d15e997`}),`입니다. 워밍업한 7회 라운드의 중앙값입니다.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS 전체 헬퍼 ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`네이티브 JS ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`long 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,664`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,675`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`31,950`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`long formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`91,340`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,470`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`29,683`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`digital 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`132,696`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`176,617`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`77,434`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`digital formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`134,372`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`172,715`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`65,289`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`184,968`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`175,152`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS는 호스트 Intl 헬퍼를 사용하며, TS 전체 헬퍼는 모든 FormatJS Intl API를 설치합니다.
모듈 로딩과 데이터 등록은 제외됩니다. 생성 행에는
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`가 포함됩니다. 이 결과는 데스크톱 마이크로벤치마크이며, 네이티브 로케일 데이터는
다를 수 있습니다. †는 편차가 큰 행(라운드 최대/최소 > 1.5)을 표시합니다. `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`워크로드, 명령, 원시 결과`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-코어`,children:[`Rust 코어`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-코어`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Rust 코어 작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/호출`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust 코어 ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`long 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`4.084`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`244,837`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`long formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.996`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`250,227`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`digital 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.719`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`581,591`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`digital formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.628`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`614,293`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.806`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`동일한 머신과 소스 리비전, 최적화된 Rust 빌드, 워밍업한 7회 라운드입니다.
Rust 코어 측정 시간에는 Hermes/JSI 및 JS 경계 작업이 제외되며, 입력은 미리 준비된
Rust 문자열/UTF-16입니다. 데이터와 API 경계의 차이로 인해 TS/네이티브 JS와 직접 비교한
속도 향상 수치를 제시할 수는 없습니다. †는 라운드 최대/최소 > 1.5를 표시합니다.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`워크로드 세부 정보와 원시 결과`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};