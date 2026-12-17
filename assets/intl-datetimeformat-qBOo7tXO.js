import{n as e,t}from"./index-DNZJRNWR.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`공식 ECMAScript 적합성 테스트 스위트`}),`로 테스트된 Intl.DateTimeFormat 폴리필입니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`npm 버전`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`번들 크기`})]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsx)(r.p,{children:`그레고리력과 ISO 8601은 기본으로 내장되어 있습니다. 다른 달력에는 선택적
모듈과 로케일 패턴이 필요하며, 로드되지 않은 달력을 요청하면 로드된 달력으로
폴백됩니다.`})}),`
`,(0,n.jsxs)(r.p,{children:[`오프셋 `,(0,n.jsx)(r.code,{children:`timeZone`}),` 문자열은 `,(0,n.jsx)(r.code,{children:`+05:30`}),`과 같은 시/분 형식을 사용합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`시간대 팩은 IANA TZif 파일의 과거 전환 기록과 반복되는 미래 규칙을 보존합니다.
DST는 고정된 릴리스의 규칙에 따라 2100년 이후에도 계속 적용되며,
해당 릴리스 이후의 법적 변경 사항을 반영하려면 업데이트된 시간대 데이터가 필요합니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`ecma-402-사양-준수`,children:[`ECMA-402 사양 준수`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ecma-402-사양-준수`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`비공개 슬롯, 로케일 및 패턴 캐시는 모듈이 로드될 때 WeakMap 메서드를
캡처합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`이 패키지는 `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`을 구현합니다. 테스트된 범위와 알려진 제한 사항은 `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`적합성 보고서`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.p,{children:[`패턴 렌더링은 인식되지 않는 필드를 `,(0,n.jsx)(r.code,{children:`unknown`}),` 부분으로 보존합니다. 두 자리
필드는 보조 평면 숫자를 포함하여 마지막 두 Unicode 코드 포인트를 유지합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`0 이하인 달력 표시 연도는
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402 §11.5.4 step 15.f.iv`}),`를 따릅니다.
즉, 표시되는 연도는 `,(0,n.jsx)(r.code,{children:`1 - year`}),`입니다. 예를 들어 불기 0년은 1로 표시되지만,
네이티브 ICU는 현재 0으로 표시합니다. 달력 연산에서는 원래 연도가 유지됩니다.
그레고리력/ISO 로컬 시간 레코드는
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12 Table 17`}),`에 따라 부호 있는 천문학적 연도를 유지하며,
포맷팅 시 0년은 기원전 1년으로, −1년은 기원전 2년으로 변환됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`내부 로케일 패턴 파싱은 캡처된 문자열 연산을 사용하여 `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),`를
따릅니다. 포매터의 완전한 적합성은 위 보고서에서 계속
추적합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatToParts`}),` 결과 할당은
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),`를 따릅니다.
반환되는 각 부분은 쓰기 가능하고 열거 가능하며 설정 가능한 고유 `,(0,n.jsx)(r.code,{children:`type`}),` 및
`,(0,n.jsx)(r.code,{children:`value`}),` 데이터 속성을 가집니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`TypeScript와 Rust는 Bazel CI에서 독립적인 ICU4J 79.1 스냅샷 비교도 실행합니다.
17개 로케일, 달력, 숫자 체계, DST, 스타일, 소수점 초, 범위 부분을 다루는
12,808개 사례입니다. 스냅샷은 ECMA-402가 요구하는 차이를 포함하여 원시 ICU4J 및 ICU4C 근거를 보존하지만,
ICU와 완전히 동일함을 의미하지는 않습니다. `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`스냅샷 커버리지`}),`를 참고하세요.
ICU4C 79는 12/24시간제와 명시적인 유연한 하루 시간대를 포함하여, 하루 시간대 경계 범위 문자열 145개를
ICU4J와 독립적으로 대조합니다. 전체
감사에서는 5,678개 범위에 대한 ICU4C 문자열과 부분도 캡처합니다. 분류되지 않은
차이가 있으면 감사가 실패하며, 끝점 필드 근거로 사양에 따른 수정 사항을 검사합니다. 생성된
범위 템플릿은 일치 검사 전에 확장되며, 패키지 크기 테스트로 로케일 데이터의 증가를 감시합니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`구현된-기능`,children:[`구현된 기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#구현된-기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`-핵심-메서드`,children:[`✅ 핵심 메서드`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-핵심-메서드`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(date)`})}),` - 단일 날짜/시간을 포맷합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(date)`})}),` - 날짜/시간을 포맷하고 각 부분을 담은 배열을 반환합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(startDate, endDate)`})}),` - 날짜 범위를 포맷합니다(`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`제안`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` - 날짜 범위를 포맷하고 각 부분과 그 출처 정보를 담은 배열을 반환합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - 확인된 포맷팅 옵션을 반환합니다.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`범위 패턴은 단일 날짜 패턴과 다른 필드 너비를 사용할 수 있습니다.
축약된 범위는 단일 날짜 출력을 재사용합니다. 공유 필드에는 범위 시작점의 값을 사용합니다.`}),`
`,(0,n.jsxs)(r.h4,{id:`temporal-입력`,children:[`Temporal 입력`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal-입력`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`이 폴리필을 import하기 전에 `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),`을 사용할 수 있으면, 네 가지
포맷팅 메서드 모두 `,(0,n.jsx)(r.code,{children:`Temporal.PlainDate`}),`, `,(0,n.jsx)(r.code,{children:`PlainDateTime`}),`, `,(0,n.jsx)(r.code,{children:`PlainTime`}),`,
`,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),`, `,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),`, `,(0,n.jsx)(r.code,{children:`Instant`}),` 값을 받습니다. Plain 값은
벽시계 필드를 사용하며, `,(0,n.jsx)(r.code,{children:`Instant`}),`는 포매터의 시간대를 사용합니다. 범위의 시작점과 종료점은
같은 Temporal 타입이어야 합니다. `,(0,n.jsx)(r.code,{children:`ZonedDateTime`}),`은
`,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`Temporal Intl 통합`}),`의 요구에 따라 거부됩니다.
포맷팅은 캡처된 Temporal 내장 객체를 읽으며 인스턴스의 재정의를 무시하고,
레거시 `,(0,n.jsx)(r.code,{children:`RegExp`}),` 상태를 변경하지 않고 입력 필드를 변환합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`네이티브 Temporal이 없는 런타임에서는
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:(0,n.jsx)(r.code,{children:`@formatjs/temporal`})}),`을 설치하고 먼저 로드하세요.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`옵션은 입력 타입과 관련된 필드만 선택합니다. 요청한 필드 중 입력 타입에 해당하는 필드가 하나도 없으면
`,(0,n.jsx)(r.code,{children:`TypeError`}),`가 발생하고, 달력이 호환되지 않으면 `,(0,n.jsx)(r.code,{children:`RangeError`}),`가 발생합니다. 지원되는 달력은 `,(0,n.jsx)(r.code,{children:`gregory`}),`, `,(0,n.jsx)(r.code,{children:`iso8601`}),`, `,(0,n.jsx)(r.code,{children:`buddhist`}),`, `,(0,n.jsx)(r.code,{children:`coptic`}),`,
`,(0,n.jsx)(r.code,{children:`ethiopic`}),`, `,(0,n.jsx)(r.code,{children:`ethioaa`}),`, `,(0,n.jsx)(r.code,{children:`roc`}),`, `,(0,n.jsx)(r.code,{children:`indian`}),`, `,(0,n.jsx)(r.code,{children:`islamic-civil`}),`, `,(0,n.jsx)(r.code,{children:`islamic-tbla`}),`, `,(0,n.jsx)(r.code,{children:`islamic-umalqura`}),`, `,(0,n.jsx)(r.code,{children:`persian`}),`,
`,(0,n.jsx)(r.code,{children:`japanese`}),`, `,(0,n.jsx)(r.code,{children:`hebrew`}),`, `,(0,n.jsx)(r.code,{children:`chinese`}),`, `,(0,n.jsx)(r.code,{children:`dangi`}),`입니다. `,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),`와 `,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),`는
`,(0,n.jsx)(r.code,{children:`iso8601`}),`을 포함하여 포매터의 달력이 정확히 일치해야 합니다.
달력 별칭은 정규화되며, `,(0,n.jsx)(r.code,{children:`calendar: 'islamicc'`}),`는 `,(0,n.jsx)(r.code,{children:`islamic-civil`}),`을 선택합니다.`]}),`
`,(0,n.jsxs)(r.h4,{id:`-datestyle-및-timestyle-옵션`,children:[`✅ dateStyle 및 timeStyle 옵션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-datestyle-및-timestyle-옵션`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`제안`}),`: `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`Intl.DateTimeFormat dateStyle & timeStyle`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`값`}),`: `,(0,n.jsx)(r.code,{children:`'full'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`, `,(0,n.jsx)(r.code,{children:`'medium'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`사용법`}),`: 빠른 날짜/시간 포맷팅을 위해 개별적으로 또는 함께 사용할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`예`}),`:`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`전역-import`,children:[`전역 import`,(0,n.jsx)(r.a,{className:`header-link`,href:`#전역-import`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`전역 import에는 TypeScript 타입 선언이 포함되어 있지 않습니다.
TypeScript 프로젝트에서는 대신 ES 모듈 import를 사용하는 것을 권장합니다.`}),(0,n.jsx)(r.p,{children:`전역 import를 사용하기로 했다면, 타입 오류를 방지하기 위해 해당 타입 선언 파일(.d.ts)을 프로젝트에 직접 포함해야 합니다.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`es-모듈`,children:[`ES 모듈`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-모듈`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`-확장된-timezonename-옵션`,children:[`✅ 확장된 timeZoneName 옵션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-확장된-timezonename-옵션`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`과거 시간대 포맷팅은 1970년 이전의 CLDR 이름을 그대로 보존하며,
현지화된 GMT 이름으로 폴백할 때는 오프셋의 초 단위까지 포함합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`6가지 `,(0,n.jsx)(r.code,{children:`timeZoneName`}),` 값을 모두 지원합니다.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),` - 짧은 표준 형식(예: "EST", "PST")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` - 긴 표준 형식(예: "Eastern Standard Time")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortOffset'`})}),` - UTC 오프셋을 포함한 짧은 형식(예: "GMT-5")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longOffset'`})}),` - UTC 오프셋을 포함한 긴 형식(예: "GMT-05:00")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortGeneric'`})}),` - 위치를 나타내지 않는 짧은 일반 형식(예: "ET", "PT")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longGeneric'`})}),` - 위치를 나타내지 않는 긴 일반 형식(예: "Eastern Time")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`-추가-기능`,children:[`✅ 추가 기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-추가-기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`dayPeriod`}),` - 하루 시간대 포맷팅(`,(0,n.jsx)(r.code,{children:`'narrow'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`fractionalSecondDigits`}),` - 초의 소수점 정밀도 제어(1~3자리)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`era`}),` - 연대 정보 포맷팅(`,(0,n.jsx)(r.code,{children:`'narrow'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`hour12`}),` 및 `,(0,n.jsx)(r.strong,{children:`hourCycle`}),` - 12/24시간제 제어`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`IANA 시간대 전체 지원`}),` - 정확한 DST 전환을 갖춘 600개 이상의 시간대`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`UTC 오프셋 시간대`}),` - 오프셋 직접 지원(예: `,(0,n.jsx)(r.code,{children:`'+01:00'`}),`, `,(0,n.jsx)(r.code,{children:`'-05:30'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`구현되지-않은-기능stage-27-제안---아직-확정되지-않음`,children:[`구현되지 않은 기능(Stage 2.7 제안 - 아직 확정되지 않음)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#구현되지-않은-기능stage-27-제안---아직-확정되지-않음`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`eraDisplay 옵션`}),` - 연대 표시 여부 제어(`,(0,n.jsx)(r.code,{children:`'always'`}),`, `,(0,n.jsx)(r.code,{children:`'never'`}),`, `,(0,n.jsx)(r.code,{children:`'auto'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`monthCode 지원`}),` - 그레고리력 이외의 달력을 위한 ISO 8601 월 코드`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`기능`,children:[`기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`설치`,children:[`설치`,(0,n.jsx)(r.a,{className:`header-link`,href:`#설치`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`요구-사항`,children:[`요구 사항`,(0,n.jsx)(r.a,{className:`header-link`,href:`#요구-사항`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`이 패키지에는 다음 기능이 필요합니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` 또는 `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`폴리필`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` 또는 `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`폴리필`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`formatToParts`}),`와 선택한 숫자 체계를 지원하는 `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` 또는 `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`NumberFormat 폴리필`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`numberingSystem`}),` 옵션과 로케일의 `,(0,n.jsx)(r.code,{children:`nu`}),` 확장은 Adlam 같은 보조 평면 숫자를 포함한
CLDR 숫자 체계를 지원합니다. 두 자리 필드는 완전한 두 자리 숫자를
유지합니다. 호스트에 요청한 숫자 체계가 없으면
NumberFormat 폴리필을 로드하세요.`]}),`
`,(0,n.jsxs)(r.h2,{id:`사용법`,children:[`사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`polyfill-fastlyio-사용`,children:[`polyfill-fastly.io 사용`,(0,n.jsx)(r.a,{className:`header-link`,href:`#polyfill-fastlyio-사용`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io URL Builder`}),`를 사용하여 `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`용 폴리필 script 태그를 만들 수 있습니다. 기본적으로 생성된 URL에는 로케일 데이터가 포함되어 있지 않습니다. 로케일 데이터를 추가하려면 기능 목록에 `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),`과 함께 필요한 다른 폴리필의 로케일 데이터도 추가하세요. 예를 들면 다음과 같습니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`간단한-사용법`,children:[`간단한 사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#간단한-사용법`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`이 폴리필은 `,(0,n.jsx)(r.code,{children:`Date.prototype.toLocaleString`}),`,
`,(0,n.jsx)(r.code,{children:`toLocaleDateString`}),`, `,(0,n.jsx)(r.code,{children:`toLocaleTimeString`}),`도 ECMA-402 동작으로 대체하며,
`,(0,n.jsx)(r.code,{children:`timeZone`}),`만 설정된 경우의 표준 날짜 및 시간 기본값도 포함됩니다. 유효하지 않은 날짜는
`,(0,n.jsx)(r.code,{children:`"Invalid Date"`}),`를 반환합니다. 유효한 날짜에 대해 유효하지 않은 로케일과 옵션을 지정하면 오류가 발생합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Object.prototype.isPrototypeOf`}),`를 대체해도 포매터 생성에는 영향을 주지 않습니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`temporal-네임스페이스`,children:[`Temporal 네임스페이스`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal-네임스페이스`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat은 별도로 번들된 네임스페이스를 포함하여 Temporal 내장 브랜드를 인식합니다.
격리된 네임스페이스를 로드하는 경우, 포맷팅 전에 한 번 등록하세요.`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsx)(r.code,{className:`language-js code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Temporal`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:`FormatJS Temporal 설치 프로그램은 이 등록을 자동으로 수행합니다. 읽기 함수는
등록 시점에 캡처되므로, 인스턴스 필드를 가려도 포맷된 값은 바뀌지 않습니다.
Temporal 로케일 메서드는 포매터가 로드한 로케일,
달력, 시간대 데이터를 재사용합니다.`}),`
`,(0,n.jsxs)(r.h3,{id:`선택적-달력`,children:[`선택적 달력`,(0,n.jsx)(r.a,{className:`header-link`,href:`#선택적-달력`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`기본 폴리필과 `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),`에는 그레고리력과 ISO 8601이 포함되어 있습니다.
ISO 8601은 `,(0,n.jsx)(r.code,{children:`2024-01-15`}),`처럼 연도가 먼저 오는 숫자 날짜를 포함하여 자체 CLDR 패턴을
사용합니다. 그레고리력 포맷팅은 로케일의 날짜 순서를 따릅니다.
ISO 패턴이 없는 레거시 팩은 그레고리력 패턴을 사용합니다.
다른 달력에는 해당 연산 모듈과 현지화된 이름 및
패턴이 모두 필요합니다. 포매터를 생성하기 전에 로드하세요.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`calendar`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`달력 모듈은 자동으로 등록되며, 폴리필 설치 전에 대기열에 들어갈 수도 있습니다.
연산 모듈과 로케일 패턴은 어떤 순서로 로드되어도 됩니다.
둘 다 로드된 달력만 달력 협상에 참여하며, 로드되지 않은
달력을 요청하면 로드된 달력으로 폴백됩니다. 기존 포매터는
생성될 때 선택된 달력을 유지합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`필요한 각 달력에 대해 `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`를
설치하세요. 위와 같이 패키지와 그 `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),` 항목을 import합니다.
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat`}),` 7.7.0 이상이 필요합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`7.7.x에서 업그레이드하는 경우 다음 import를 교체하세요.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),`를
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`로 교체합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),`를
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),`로 교체합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`add-all-calendars.js`}),`는 제거되었으므로 필요한 각 달력 패키지를 import하세요.
이 패키지들은 `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),`을 설치하지 않습니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`사용자 정의 프로바이더도 같은 등록 API를 사용할 수 있습니다. `,(0,n.jsx)(r.code,{children:`__addCalendarData`}),`는
`,(0,n.jsx)(r.code,{children:`{calendar, dateFromTime}`}),`을 받으며, 콜백은 시간대가 보정된 밀리초를 받아
`,(0,n.jsx)(r.code,{children:`{era, year, month, day}`}),`를 반환합니다(월은 0부터, 일은 1부터 시작하며, 연도는
해당 연대 안에서의 연도). `,(0,n.jsx)(r.code,{children:`__addCalendarLocaleData`}),`는 해당 달력의 CLDR 스타일 이름과 패턴을 담은
`,(0,n.jsx)(r.code,{children:`{locale, calendar, data, formats}`}),`를 받습니다. 달력을 선택하려면 두 레코드가 모두
로드되어 있어야 합니다. 이 프로바이더 API는 FormatJS 확장입니다.`]}),`
`,(0,n.jsx)(r.p,{children:`연산 모듈은 포니필로 사용할 수 있도록 등록 레코드도 export합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:`hebrew`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`동적-import--기능-감지`,children:[`동적 import + 기능 감지`,(0,n.jsx)(r.a,{className:`header-link`,href:`#동적-import--기능-감지`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`iana-시간대-데이터베이스-추가`,children:[`IANA 시간대 데이터베이스 추가`,(0,n.jsx)(r.a,{className:`header-link`,href:`#iana-시간대-데이터베이스-추가`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`시간대 데이터는 IANA tzdb 2026f를 사용합니다. 쿠바는 2027년 11월 7일까지 UTC-04를 유지합니다. 이 릴리스에서는 브라질의 1965년 및 1966년 전환도 수정되었습니다.`}),`
`,(0,n.jsx)(r.p,{children:`사전 처리된 IANA 시간대 데이터 2가지를 제공합니다.`}),`
`,(0,n.jsxs)(r.h4,{id:`full-iana-데이터베이스의-모든-시간대-포함`,children:[`Full: IANA 데이터베이스의 모든 시간대 포함`,(0,n.jsx)(r.a,{className:`header-link`,href:`#full-iana-데이터베이스의-모든-시간대-포함`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`golden-iana-데이터베이스에서-많이-사용되는-시간대-집합-포함`,children:[`Golden: IANA 데이터베이스에서 많이 사용되는 시간대 집합 포함`,(0,n.jsx)(r.a,{className:`header-link`,href:`#golden-iana-데이터베이스에서-많이-사용되는-시간대-집합-포함`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Jan 15, 2026, EST`}),`와 같은 레이블을 얻으려면 날짜 필드와 함께 `,(0,n.jsx)(r.code,{children:`timeZoneName`}),`을 사용하세요.
전환이 있는 명시적 이름의 시간대에는 해당 데이터 팩이 필요합니다.
사용할 수 없는 이름이나 별칭은 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`utc-오프셋-시간대`,children:[`UTC 오프셋 시간대`,(0,n.jsx)(r.a,{className:`header-link`,href:`#utc-오프셋-시간대`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`timeZone`}),` 옵션은 IANA 이름과 분 단위 정밀도의 UTC 오프셋을 받습니다. `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,(0,n.jsxs)(r.h4,{id:`지원되는-형식`,children:[`지원되는 형식`,(0,n.jsx)(r.a,{className:`header-link`,href:`#지원되는-형식`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`다음 UTC 오프셋 형식을 지원합니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH:MM`}),` - 예: `,(0,n.jsx)(r.code,{children:`"+01:00"`}),`, `,(0,n.jsx)(r.code,{children:`"-05:00"`}),`(권장 형식)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HHMM`}),` - 예: `,(0,n.jsx)(r.code,{children:`"+0100"`}),`, `,(0,n.jsx)(r.code,{children:`"-0500"`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH`}),` - 예: `,(0,n.jsx)(r.code,{children:`"+01"`}),`, `,(0,n.jsx)(r.code,{children:`"-05"`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),`은 오프셋을 `,(0,n.jsx)(r.code,{children:`±HH:MM`}),`으로 정규화합니다. 초가 포함된 오프셋은 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsxs)(r.h4,{id:`사용-예`,children:[`사용 예`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용-예`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  year`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  month`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  day`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dtf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZoneName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'longOffset'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`호환성`,children:[`호환성`,(0,n.jsx)(r.a,{className:`header-link`,href:`#호환성`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`UTC 오프셋과 IANA `,(0,n.jsx)(r.code,{children:`Etc/GMT±N`}),` 시간대는 시간대 데이터를 로드하지 않아도 동작합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[`React Native/Hermes 환경에서 `,(0,n.jsx)(r.code,{children:`@date-fns/tz`}),` 같은 라이브러리와 호환됩니다.`]}),`
`,(0,n.jsx)(r.li,{children:`Chrome 및 Node.js 22+ 네이티브 구현과 동일한 동작을 따릅니다.`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`기본-시간대`,children:[`기본 시간대`,(0,n.jsx)(r.a,{className:`header-link`,href:`#기본-시간대`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`폴리필은 호스트 Intl 시간대의 기본 이름을 우선 사용합니다. 팩에
호스트 별칭만 있으면 그 별칭을 사용합니다. 둘 다 없으면
`,(0,n.jsx)(r.code,{children:`UTC`}),`를 사용합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`포매터별로 시간대를 선택하려면 `,(0,n.jsx)(r.code,{children:`timeZone`}),`을 전달하고, 재정의를 설정하려면
`,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),`을 호출하세요. 교체한 팩에 재정의한
시간대가 없으면, 해당 시간대를 다시 사용할 수 있을 때까지 새 포매터는 호스트 시간대 또는 UTC를
사용합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),`은 사양에 없으므로, 호출하기 전 그리고 시간대 데이터가 로드된 후에 해당 함수가 존재하는지 확인해야 합니다. 예:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`in`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`테스트`,children:[`테스트`,(0,n.jsx)(r.a,{className:`header-link`,href:`#테스트`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Bazel `,(0,n.jsx)(r.code,{children:`:test262`}),` 타깃은 검토된 실패 베이스라인을 기준으로 업스트림 스위트를 실행합니다. 베이스라인 검사가 통과했다고 해서 모든 테스트가 통과했다는 의미는 아닙니다. `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`적합성 보고서`}),`를 참고하고, 실패가 하나도 없어야 하는 검사를 하려면 `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),`를 실행하세요.`]}),`
`,(0,n.jsxs)(r.h2,{id:`오프셋-시간대`,children:[`오프셋 시간대`,(0,n.jsx)(r.a,{className:`header-link`,href:`#오프셋-시간대`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`timeZone`}),` 옵션은 `,(0,n.jsx)(r.code,{children:`±HH`}),`, `,(0,n.jsx)(r.code,{children:`±HHMM`}),`, `,(0,n.jsx)(r.code,{children:`±HH:MM`}),` 형식의 오프셋을 받습니다.
초나 소수 구성 요소가 포함된 오프셋은 명시적인 0초 구성 요소를 포함하더라도
`,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`und`}),` 로케일 데이터를 로드해도 기존 영어 데이터는 유지됩니다. 루트 패턴은 등록 순서와
관계없이 언어별 패턴과 별도로 유지됩니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`소수-타임스탬프`,children:[`소수 타임스탬프`,(0,n.jsx)(r.a,{className:`header-link`,href:`#소수-타임스탬프`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`포맷팅은 달력 변환 전에 소수점 이하 밀리초가 있는 타임스탬프를 0 방향으로 버림합니다.
예를 들어 `,(0,n.jsx)(r.code,{children:`-0.9`}),`는 `,(0,n.jsx)(r.code,{children:`0`}),`과 마찬가지로 Unix epoch로 포맷됩니다.
같은 규칙이 범위의 두 끝점 모두에 적용됩니다. 숫자 인수는 표준
`,(0,n.jsx)(r.code,{children:`ToNumber`}),` 변환을 한 번만 거치며, BigInt와 Symbol 값은 `,(0,n.jsx)(r.code,{children:`TypeError`}),`를 발생시킵니다.
`,(0,n.jsx)(r.code,{children:`format()`}),` 또는 `,(0,n.jsx)(r.code,{children:`formatToParts()`}),`에서 날짜를 생략하면 현재 시간을 사용합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Temporal Instant 포맷팅은 초기화 후에 전역
`,(0,n.jsx)(r.code,{children:`Number`}),`나 `,(0,n.jsx)(r.code,{children:`Number.isSafeInteger`}),`가 대체되더라도 나노초 내림 처리를 유지합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`내장-메서드`,children:[`내장 메서드`,(0,n.jsx)(r.a,{className:`header-link`,href:`#내장-메서드`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`DateTimeFormat 메서드는 `,(0,n.jsx)(r.code,{children:`new`}),`로 생성할 수 없으며 고유한
`,(0,n.jsx)(r.code,{children:`prototype`}),` 속성이 없습니다. 생성자의 `,(0,n.jsx)(r.code,{children:`length`}),`는 `,(0,n.jsx)(r.code,{children:`0`}),`이고 `,(0,n.jsx)(r.code,{children:`supportedLocalesOf.length`}),`는
`,(0,n.jsx)(r.code,{children:`1`}),`로, 각각의 필수 인수 개수와 일치합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`정확히 ±8,640,000,000,000,000밀리초인 TimeClip 경계를 벗어나는 날짜는
어느 쪽 끝점이든 1밀리초만 넘어도 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다.
연도 계산에는 그레고리력 연산을 사용하므로, 로컬 시간대 오프셋 때문에
네이티브 Date 범위를 넘어서는 유효한 끝점도 포맷됩니다.`]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat 메서드는 날짜 인수를 강제 변환하기 전에 초기화된 수신자가 필요합니다.
프로토타입을 상속한다고 해서 DateTimeFormat 인스턴스가 생성되지는 않습니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`확인된 옵션은 사양의 속성 순서를 따릅니다. `,(0,n.jsx)(r.code,{children:`hour12`}),`는
`,(0,n.jsx)(r.code,{children:`hourCycle`}),` 뒤에 오고, 스타일 속성은 구성 요소 속성 뒤에 옵니다.`]}),`
`,(0,n.jsx)(r.p,{children:`그레고리력의 천문학적 0년은 기원전 1년으로 포맷됩니다. 1년부터 기원후 연대가 시작됩니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`0인 UTC 오프셋은 `,(0,n.jsx)(r.code,{children:`+00:00`}),`으로 정규화됩니다. 이름이 있는 시간대 매칭은 ASCII
문자의 대소문자만 무시하며, 비ASCII 유사 문자는 거부됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Stage 4 Temporal 시간대 동작에 따라 `,(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),`은
이름이 있는 식별자를 IANA 대소문자 표기로 보존합니다. `,(0,n.jsx)(r.code,{children:`asia/calcutta`}),`는
`,(0,n.jsx)(r.code,{children:`Asia/Calcutta`}),`가 되고, `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),`는 `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),`로 유지됩니다. 포맷팅에는 연결된 시간대의
전환 데이터와 현지화된 이름이 사용됩니다. `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),`도 이름을 보존합니다.
`,(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),`은 `,(0,n.jsx)(r.code,{children:`Etc/UTC`}),`를 `,(0,n.jsx)(r.code,{children:`UTC`}),`로 바꾸는 것을 포함하여 네이티브 별칭 정규화를
허용합니다. 숫자 오프셋과 호출 가능한 로케일, 범위, 부분 메서드를 검사합니다.
기능 탐지 중 예외가 발생해도 폴리필이 선택됩니다.
이 감지기는 Temporal 입력과 식별자 보존을 포함한
Temporal 통합 적합성을 보증하지 않습니다.`]}),`
`,(0,n.jsx)(r.p,{children:`생성자 옵션은 사양 순서에 따라 한 번만 읽힙니다. 기본 날짜 필드는
호출자의 옵션에 쓰지 않고 내부 레코드에 적용됩니다.`}),`
`,(0,n.jsx)(r.p,{children:`“at time” 연결어가 없는 레거시 로케일 팩은 표준
날짜/시간 연결어를 사용합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`모든 로케일은 옵션과 Unicode 확장을 통해 명시적인 `,(0,n.jsx)(r.code,{children:`h11`}),`, `,(0,n.jsx)(r.code,{children:`h12`}),`, `,(0,n.jsx)(r.code,{children:`h23`}),`, `,(0,n.jsx)(r.code,{children:`h24`}),` 시간 주기를
지원합니다. 기본값은 여전히 로케일 선호 설정에 따라 선택됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`hour12`}),` 옵션은 로케일별로 따로 정해진 12시간제 또는 24시간제 선호 설정을 선택합니다.
예를 들어 영어는 `,(0,n.jsx)(r.code,{children:`h12`}),` 또는 `,(0,n.jsx)(r.code,{children:`h23`}),`을, 일본어는 `,(0,n.jsx)(r.code,{children:`h11`}),` 또는 `,(0,n.jsx)(r.code,{children:`h23`}),`을 사용합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat은 로케일 등록 중에 파싱한 패턴 필드를 재사용하여,
생성자의 형식 매칭 과정에서 레거시 RegExp 정적 속성을 보존합니다.`}),`
`,(0,n.jsx)(r.p,{children:`시간 주기 선호 설정은 시가 요청된 경우에만 매칭에 영향을 줍니다.
분/초만 있는 형식은 요청된 필드를 그대로 유지합니다.`}),`
`,(0,n.jsx)(r.p,{children:`범위 포맷팅은 표시되는 정밀도에서 끝점을 비교하며, 공유된
로케일 폴백 패턴은 포매터 인스턴스 간에 변경되지 않고 유지됩니다.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`dayPeriod`}),` 옵션은 정오나 “저녁에”와 같은 가변 시간대를 포함하여 현지화된 CLDR 하루 시간대를
사용합니다. 이름은 요청한 너비를 따릅니다.`]}),`
`,(0,n.jsx)(r.p,{children:`AM/PM 앞뒤 공백은 로케일의 기본 CLDR 패턴을 따르며, 지정된 경우
좁은 줄 바꿈 없는 공백도 포함됩니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`로케일 데이터는 영어의 `,(0,n.jsx)(r.code,{children:`en-US`}),`처럼 CLDR 기본 콘텐츠 변형을 등록합니다.
지역 데이터를 로드해도 명시적으로 로드한 언어 데이터는 유지됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`는 각 부분에 `,(0,n.jsx)(r.code,{children:`startRange`}),`, `,(0,n.jsx)(r.code,{children:`endRange`}),`, `,(0,n.jsx)(r.code,{children:`shared`}),` 중 하나의 레이블을 붙입니다.
사용할 수 있는 구간 패턴이 없으면 각 끝점은 자체 리터럴을 유지하고
구분자는 공유됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`명시적인 `,(0,n.jsx)(r.code,{children:`hourCycle: "h24"`}),`는 단일 날짜와 범위 모두에서 자정을 `,(0,n.jsx)(r.code,{children:`24`}),`로
포맷합니다. 자정을 `,(0,n.jsx)(r.code,{children:`00`}),`으로 표시하려면 `,(0,n.jsx)(r.code,{children:`h23`}),`을 사용하세요. `,(0,n.jsx)(r.code,{children:`hour12: false`}),`는 `,(0,n.jsx)(r.code,{children:`h23`}),`을 선택합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`범위 포맷팅은 숨겨진 AM/PM과 유연한 하루 시간대 경계를 무시합니다.
숨겨진 저녁/밤 변경 때문에 같은 날의 24시간제 범위에서 날짜가 반복되는 일은
더 이상 없습니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`범위 필드 너비는 선택된 로케일의 구간 패턴을 따릅니다. 예를 들어
12시간제 구간은 0을 채우지 않은 시를 사용할 수 있지만, `,(0,n.jsx)(r.code,{children:`format()`}),`과 `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`는
`,(0,n.jsx)(r.code,{children:`hour: '2-digit'`}),`을 유지합니다. 날짜/시간 스타일을 함께 사용하면, 로케일 데이터에 일치하는 패턴이 있는 경우
같은 날의 시간 구간에서 날짜를 공유합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`벤치마크`,children:[`벤치마크`,(0,n.jsx)(r.a,{className:`header-link`,href:`#벤치마크`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`저장소에서 `,(0,n.jsx)(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),`를 실행하세요.
이 벤치마크는 고정된 UTC 입력과 네이티브 대조군을 사용하여 `,(0,n.jsx)(r.code,{children:`format`}),`,
`,(0,n.jsx)(r.code,{children:`formatRange`}),`, `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`를 측정하며, 같은 날짜, 다른 날짜,
축약된 범위를 포함합니다. 시간을 측정하는 각 작업은 16회 호출을 묶어 실행하며, 생성과 로케일 데이터
등록은 제외됩니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`측정된-성능`,children:[`측정된 성능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#측정된-성능`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-및-네이티브-javascript`,children:[`TypeScript 및 네이티브 JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-및-네이티브-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`2026-10-31에 Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2 환경에서 측정했으며, 소스는 `,(0,n.jsx)(r.code,{children:`56d15e997`}),`입니다. 워밍업한 7회 라운드의 중앙값입니다.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS 전체 헬퍼 ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`네이티브 JS ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`날짜 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`849,803`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`772,347`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`822,550`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`727,054`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`996,306`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`306,935`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,979`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`90,907`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`296,790`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,306`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`81,258`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`날짜 시간 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`600,028`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`507,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`소수점 초 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`673,757`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`586,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`시간대 이름 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`448,480`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`394,450`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`990,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,837`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,085`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS는 호스트 Intl 헬퍼를 사용하며, TS 전체 헬퍼는 모든 FormatJS Intl API를 설치합니다.
모듈 로딩과 데이터 등록은 제외됩니다. 생성 행에는
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`가 포함됩니다. 이 결과는 데스크톱 마이크로벤치마크이며, 네이티브 로케일 데이터는
다를 수 있습니다. †는 편차가 큰 행(라운드 최대/최소 > 1.5)을 표시합니다. `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`워크로드, 명령, 원시 결과`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-코어`,children:[`Rust 코어`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-코어`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Rust 코어 작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/호출`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust 코어 ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`날짜 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.151`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`868,526`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.153`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`867,064`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.349`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`298,607`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.245`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`308,131`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`날짜 시간 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.283`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`438,087`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`소수점 초 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.978`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`505,553`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`시간대 이름 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.599`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`384,765`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`44.814`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`동일한 머신과 소스 리비전, 최적화된 Rust 빌드, 워밍업한 7회 라운드입니다.
Rust 코어 측정 시간에는 Hermes/JSI 및 JS 경계 작업이 제외되며, 입력은 미리 준비된
Rust 문자열/UTF-16입니다. 데이터와 API 경계의 차이로 인해 TS/네이티브 JS와 직접 비교한
속도 향상 수치를 제시할 수는 없습니다. †는 라운드 최대/최소 > 1.5를 표시합니다.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`워크로드 세부 정보와 원시 결과`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};