import{n as e,t}from"./index-B_1AdvS_.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`ESNext `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` 및 `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString`,children:(0,n.jsx)(r.code,{children:`Number.prototype.toLocaleString`})}),`의 폴리필입니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-numberformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-numberformat.svg?style=flat-square`,alt:`npm 버전`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-numberformat`,alt:`번들 크기`})]}),`
`,(0,n.jsxs)(r.h2,{id:`ecma-402-사양-준수`,children:[`ECMA-402 사양 준수`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ecma-402-사양-준수`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`비공개 슬롯 접근과 표준 숫자 패턴 캐시는 모듈이 로드될 때 캡처된 WeakMap 연산을
사용합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`이 패키지는 `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`을 구현합니다. 테스트된 범위와 알려진 제한 사항은 `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`적합성 보고서`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.p,{children:[`단일 값 `,(0,n.jsx)(r.code,{children:`formatToParts`}),` 결과에는 쓰기 가능하고 열거 가능하며 설정 가능한 고유 `,(0,n.jsx)(r.code,{children:`type`}),` 및
`,(0,n.jsx)(r.code,{children:`value`}),` 데이터 속성을 가진 새 객체가 포함됩니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`-모든-기능-구현됨`,children:[`✅ 모든 기능 구현됨`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-모든-기능-구현됨`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`핵심-메서드`,children:[`핵심 메서드`,(0,n.jsx)(r.a,{className:`header-link`,href:`#핵심-메서드`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(number)`})}),` - 단일 숫자를 포맷합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(number)`})}),` - 숫자를 포맷하고 각 부분을 담은 배열을 반환합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(start, end)`})}),` - 숫자 범위를 포맷합니다(`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`NumberFormat v3`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(start, end)`})}),` - 숫자 범위를 포맷하고 각 부분과 그 출처 정보를 담은 배열을 반환합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - 확인된 포맷팅 옵션을 반환합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`레거시-생성자-호출`,children:[`레거시 생성자 호출`,(0,n.jsx)(r.a,{className:`header-link`,href:`#레거시-생성자-호출`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`NumberFormat.prototype`}),`을 상속하는 수신자로 `,(0,n.jsx)(r.code,{children:`NumberFormat.call(receiver, locales, options)`}),`를 호출하면
숨겨진 포매터를 가진 해당 수신자가 반환됩니다.
이 수신자의 `,(0,n.jsx)(r.code,{children:`format`}),` 및 `,(0,n.jsx)(r.code,{children:`resolvedOptions`}),` 메서드는 숨겨진 포매터를 사용합니다.
`,(0,n.jsx)(r.code,{children:`formatToParts`}),`, `,(0,n.jsx)(r.code,{children:`formatRange`}),`, `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`는 초기화된
포매터가 필요하므로 이러한 래퍼에서는 오류를 발생시킵니다. 레거시 초기화를 반복하면 오류가 발생합니다.
이미 초기화된 포매터를 호출하면 원래 옵션이 유지됩니다.`]}),`
`,(0,n.jsx)(r.p,{children:`설치된 Number 및 BigInt 로케일 메서드는 각각 해당 타입의 원시 값과
이를 감싼 래퍼 객체를 받습니다. 유효하지 않은 수신자는 옵션을 읽기 전에 오류를 발생시킵니다.`}),`
`,(0,n.jsxs)(r.h4,{id:`포맷팅-스타일`,children:[`포맷팅 스타일`,(0,n.jsx)(r.a,{className:`header-link`,href:`#포맷팅-스타일`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'decimal'`})}),` - 일반 숫자 형식(기본값)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'currency'`})}),` - 통화 포맷팅(예: "$1,234.56")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'percent'`})}),` - 백분율 포맷팅(예: "12.34%")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'unit'`})}),` - 단위 포맷팅(예: "12.34 meters")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`numberformat-v3-기능`,children:[`NumberFormat v3 기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#numberformat-v3-기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`Intl.NumberFormat v3 제안`}),`의 모든 기능이 구현되어 있습니다.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`1. formatRange 및 formatRangeToParts`})}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` nf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`200`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "$100.00 – $200.00"`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`2. 향상된 useGrouping`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'always'`}),` - 항상 그룹 구분자를 사용합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),`(기본값) - 로케일에 따라 그룹 구분을 사용합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'min2'`}),` - 최소 2자리가 있을 때만 그룹화합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`false`}),` - 그룹 구분을 사용하지 않습니다.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`3. 포괄적인 반올림 옵션`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingIncrement`}),` - 특정 증분(1, 2, 5, 10, 20, 25, 50, 100, ...) 단위로 반올림`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingMode`}),` - 9가지 반올림 모드:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'ceil'`}),`, `,(0,n.jsx)(r.code,{children:`'floor'`}),`, `,(0,n.jsx)(r.code,{children:`'expand'`}),`, `,(0,n.jsx)(r.code,{children:`'trunc'`}),`, `,(0,n.jsx)(r.code,{children:`'halfCeil'`}),`, `,(0,n.jsx)(r.code,{children:`'halfFloor'`}),`, `,(0,n.jsx)(r.code,{children:`'halfExpand'`}),`, `,(0,n.jsx)(r.code,{children:`'halfTrunc'`}),`, `,(0,n.jsx)(r.code,{children:`'halfEven'`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingPriority`}),` - 유효 자릿수와 소수 자릿수 중 반올림 기준 제어`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),`, `,(0,n.jsx)(r.code,{children:`'morePrecision'`}),`, `,(0,n.jsx)(r.code,{children:`'lessPrecision'`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`trailingZeroDisplay`}),` - 후행 0 제어`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),`(기본값), `,(0,n.jsx)(r.code,{children:`'stripIfInteger'`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`4. 문자열 십진수 지원`})}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Preserve precision for very large/small numbers`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'12345678901234567890'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`5. 향상된 signDisplay`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),`(기본값), `,(0,n.jsx)(r.code,{children:`'always'`}),`, `,(0,n.jsx)(r.code,{children:`'never'`}),`, `,(0,n.jsx)(r.code,{children:`'exceptZero'`}),`, `,(0,n.jsx)(r.code,{children:`'negative'`})]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`후행-0-유지stage-3`,children:[`후행 0 유지(Stage 3)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#후행-0-유지stage-3`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-keep-trailing-zeros/`,children:`Keep trailing zeros 초안`}),`을 구현합니다.
숫자 문자열은 설정된 자릿수 한도 안에서 정밀도를 유지합니다.
과학적 표기법과 공학적 표기법은 정확한 십진수 값을 사용하여 지수를 선택합니다.
Number 및 BigInt 입력은 기존 동작을 유지합니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` nf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.00"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.0000'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.000" (default maximumFractionDigits: 3)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.0'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.0–1.00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`trailingZeroDisplay`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'stripToMinimum'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`stripToMinimum`}),`은 설정된 최소 소수/유효 자릿수를 넘는 원본의 후행 0을
제거합니다. `,(0,n.jsx)(r.code,{children:`stripIfInteger`}),`는 반올림 결과가 정수인 경우에만 소수 부분을
제거합니다. 입력 문자열의 지수 표기도 원본 정밀도를 유지합니다.
즉, `,(0,n.jsx)(r.code,{children:`nf.format('1.20e1')`}),`은 `,(0,n.jsx)(r.code,{children:`"12.0"`}),`을 반환합니다.
이는 Stage 3 제안이므로 `,(0,n.jsx)(r.code,{children:`shouldPolyfill(locale)`}),`은 기본적으로 이 기능을 요구하지
않습니다. 네이티브 지원이 없는지 감지하려면 `,(0,n.jsx)(r.code,{children:`shouldPolyfill(locale, {stage3: true})`}),`를 전달하거나
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-numberformat/polyfill-force.js`}),`를 import하세요.`]}),`
`,(0,n.jsxs)(r.h4,{id:`표기법-스타일`,children:[`표기법 스타일`,(0,n.jsx)(r.a,{className:`header-link`,href:`#표기법-스타일`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'standard'`})}),` - 일반 표기법(기본값)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'scientific'`})}),` - 과학적 표기법(예: "1.234E3")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'engineering'`})}),` - 공학적 표기법(예: "1.234E3")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'compact'`})}),` - 축약 표기(예: "1.2K", "1.2M")`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`compactDisplay`}),`: `,(0,n.jsx)(r.code,{children:`'short'`}),` 또는 `,(0,n.jsx)(r.code,{children:`'long'`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`축약 표기는 백분율 기호와 통화/회계 포맷팅을 유지합니다.
`,(0,n.jsx)(r.code,{children:`useGrouping`}),`도 계속 적용됩니다. 백분율 부분은 `,(0,n.jsx)(r.code,{children:`percentSign`}),`으로 유지됩니다. 일부 네이티브 ICU 레이아웃은
ECMA-402의 현재 모델과 다릅니다. `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402/pull/1117`,children:`사양 PR #1117`}),`을 참고하세요.`]}),`
`,(0,n.jsxs)(r.h4,{id:`통화-옵션`,children:[`통화 옵션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#통화-옵션`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`currencyDisplay`}),`: `,(0,n.jsx)(r.code,{children:`'symbol'`}),`, `,(0,n.jsx)(r.code,{children:`'narrowSymbol'`}),`, `,(0,n.jsx)(r.code,{children:`'code'`}),`, `,(0,n.jsx)(r.code,{children:`'name'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`currencySign`}),`: `,(0,n.jsx)(r.code,{children:`'standard'`}),`, `,(0,n.jsx)(r.code,{children:`'accounting'`})]}),`
`,(0,n.jsx)(r.li,{children:`모든 ISO 4217 통화 코드 지원(150개 이상의 통화)`}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`단위-지원`,children:[`단위 지원`,(0,n.jsx)(r.a,{className:`header-link`,href:`#단위-지원`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`ECMA-402에서 승인된 45개 단위`}),`를 모두 완벽하게 지원합니다.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`디지털(11개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`bit`}),`, `,(0,n.jsx)(r.code,{children:`byte`}),`, `,(0,n.jsx)(r.code,{children:`kilobit`}),`, `,(0,n.jsx)(r.code,{children:`kilobyte`}),`, `,(0,n.jsx)(r.code,{children:`megabit`}),`, `,(0,n.jsx)(r.code,{children:`megabyte`}),`, `,(0,n.jsx)(r.code,{children:`gigabit`}),`, `,(0,n.jsx)(r.code,{children:`gigabyte`}),`, `,(0,n.jsx)(r.code,{children:`terabit`}),`, `,(0,n.jsx)(r.code,{children:`terabyte`}),`, `,(0,n.jsx)(r.code,{children:`petabyte`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`기간(10개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`year`}),`, `,(0,n.jsx)(r.code,{children:`month`}),`, `,(0,n.jsx)(r.code,{children:`week`}),`, `,(0,n.jsx)(r.code,{children:`day`}),`, `,(0,n.jsx)(r.code,{children:`hour`}),`, `,(0,n.jsx)(r.code,{children:`minute`}),`, `,(0,n.jsx)(r.code,{children:`second`}),`, `,(0,n.jsx)(r.code,{children:`millisecond`}),`, `,(0,n.jsx)(r.code,{children:`microsecond`}),`, `,(0,n.jsx)(r.code,{children:`nanosecond`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`길이(9개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`centimeter`}),`, `,(0,n.jsx)(r.code,{children:`meter`}),`, `,(0,n.jsx)(r.code,{children:`kilometer`}),`, `,(0,n.jsx)(r.code,{children:`millimeter`}),`, `,(0,n.jsx)(r.code,{children:`foot`}),`, `,(0,n.jsx)(r.code,{children:`inch`}),`, `,(0,n.jsx)(r.code,{children:`yard`}),`, `,(0,n.jsx)(r.code,{children:`mile`}),`, `,(0,n.jsx)(r.code,{children:`mile-scandinavian`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`질량(5개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`gram`}),`, `,(0,n.jsx)(r.code,{children:`kilogram`}),`, `,(0,n.jsx)(r.code,{children:`ounce`}),`, `,(0,n.jsx)(r.code,{children:`pound`}),`, `,(0,n.jsx)(r.code,{children:`stone`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`부피(4개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`liter`}),`, `,(0,n.jsx)(r.code,{children:`milliliter`}),`, `,(0,n.jsx)(r.code,{children:`gallon`}),`, `,(0,n.jsx)(r.code,{children:`fluid-ounce`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`면적(2개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`acre`}),`, `,(0,n.jsx)(r.code,{children:`hectare`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`온도(2개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`celsius`}),`, `,(0,n.jsx)(r.code,{children:`fahrenheit`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`각도(1개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`degree`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`농도(1개 단위)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`percent`})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`복합 단위`}),`도 지원됩니다(예: `,(0,n.jsx)(r.code,{children:`'meter-per-second'`}),`, `,(0,n.jsx)(r.code,{children:`'kilogram-per-square-meter'`}),`).`]}),`
`,(0,n.jsxs)(r.h4,{id:`단위-표시-옵션`,children:[`단위 표시 옵션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#단위-표시-옵션`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'long'`}),` - 전체 단위 이름(예: "12.34 meters")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'short'`}),` - 축약된 단위(예: "12.34 m")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'narrow'`}),` - 가장 간결한 형식(예: "12.34m")`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`사용-예`,children:[`사용 예`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용-예`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`전역-import`,children:[`전역 import`,(0,n.jsx)(r.a,{className:`header-link`,href:`#전역-import`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` currency `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currencySign`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'accounting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`currency`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`-`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Unit formatting`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unit `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'unit'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`unit`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilometer-per-hour'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`unitDisplay`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`unit`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "100 kilometers per hour"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Rounding with increment`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rounded `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`roundingIncrement`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`5`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minimumFractionDigits`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`maximumFractionDigits`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`rounded`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`10.03`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "$10.05" (rounded to nearest 0.05)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Format range`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` range `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'percent'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`range`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`20`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "20%–30%"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`전역 import에는 TypeScript 타입 선언이 포함되어 있지 않습니다.
TypeScript 프로젝트에서는 대신 ES 모듈 import를 사용하는 것을 권장합니다.`}),(0,n.jsx)(r.p,{children:`전역 import를 사용하기로 했다면, 타입 오류를 방지하기 위해 해당 타입 선언 파일(.d.ts)을 프로젝트에 직접 포함해야 합니다.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`es-모듈`,children:[`ES 모듈`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-모듈`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` currency `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currencySign`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'accounting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`currency`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`-`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`설치`,children:[`설치`,(0,n.jsx)(r.a,{className:`header-link`,href:`#설치`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-numberformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`요구-사항`,children:[`요구 사항`,(0,n.jsx)(r.a,{className:`header-link`,href:`#요구-사항`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`이 패키지에는 다음 기능이 필요합니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`생성자 동작을 위한 네이티브 `,(0,n.jsx)(r.code,{children:`Proxy`}),` 지원`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` 또는 `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`폴리필`})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` 또는 `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`폴리필`})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:(0,n.jsx)(r.code,{children:`Intl.PluralRules`})}),` 또는 `,(0,n.jsx)(r.a,{href:`intl-pluralrules`,children:`폴리필`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`기능`,children:[`기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ES2020 국제화 API 사양의 모든 기능을 지원합니다(`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402`,children:`https://tc39.es/ecma402`}),`).`]}),`
`,(0,n.jsxs)(r.p,{children:[`CLDR의 숫자 체계는 `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` 옵션이나 로케일의 `,(0,n.jsx)(r.code,{children:`nu`}),` 확장을 통해
지원됩니다. 포맷팅에는 Adlam 같은 보조 평면 숫자를 포함하여 각 체계의 숫자,
기호, 로케일 패턴이 사용됩니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`numberingSystem`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'adlm'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`12345.67`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '𞥑𞥒,𞥓𞥔𞥕.𞥖𞥗'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`사용법`,children:[`사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`polyfill-fastlyio-사용`,children:[`polyfill-fastly.io 사용`,(0,n.jsx)(r.a,{className:`header-link`,href:`#polyfill-fastlyio-사용`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io URL Builder`}),`를 사용하여 `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`용 폴리필 script 태그를 만들 수 있습니다. 기본적으로 생성된 URL에는 로케일 데이터가 포함되어 있지 않습니다. 로케일 데이터를 추가하려면 기능 목록에 `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.~locale.<locale>`}),`과 함께 필요한 다른 폴리필의 로케일 데이터도 추가하세요. 예를 들면 다음과 같습니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),`도 폴리필해야 하는 경우에는 다음과 같습니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en,Intl.PluralRules.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`간단한-사용법`,children:[`간단한 사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#간단한-사용법`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`동적-import--기능-감지`,children:[`동적 import + 기능 감지`,(0,n.jsx)(r.a,{className:`header-link`,href:`#동적-import--기능-감지`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),`은 로케일 조회, 범위 포맷팅, 부분 포맷팅에 대한
네이티브 지원을 검사합니다. 호스트 탐지 중 예외가 발생해도 폴리필이 선택됩니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-numberformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`지원되는-단위`,children:[`지원되는 단위`,(0,n.jsx)(r.a,{className:`header-link`,href:`#지원되는-단위`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`단순-단위`,children:[`단순 단위`,(0,n.jsx)(r.a,{className:`header-link`,href:`#단순-단위`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`현재 `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-issanctionedsimpleunitidentifier`,children:`사양`}),`은 승인된 단위 목록을 다음과 같이 정의합니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Unit`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'acre'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'bit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'byte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'celsius'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'centimeter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'day'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'degree'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fahrenheit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fluid-ounce'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'foot'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gallon'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gigabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gigabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gram'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hectare'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hour'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'inch'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilobit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilobyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilogram'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilometer'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'liter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'megabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'megabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'meter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'microsecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'mile'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'mile-scandinavian'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'millimeter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'milliliter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'millisecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'minute'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'month'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'nanosecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'ounce'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'percent'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'petabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'pound'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'second'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'stone'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'terabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'terabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'week'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'yard'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'year'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`복합-단위`,children:[`복합 단위`,(0,n.jsx)(r.a,{className:`header-link`,href:`#복합-단위`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`X`}),`와 `,(0,n.jsx)(r.code,{children:`Y`}),`가 승인된 단순 단위인 `,(0,n.jsx)(r.code,{children:`X-per-Y`}),` 단위(예: `,(0,n.jsx)(r.code,{children:`kilometer-per-hour`}),`)를 지정할 수 있습니다.
라이브러리는 이 복합 단위를 포맷하기 위해 가장 적합한 현지화 패턴을 선택합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`숫자-체계-유효성-검사`,children:[`숫자 체계 유효성 검사`,(0,n.jsx)(r.a,{className:`header-link`,href:`#숫자-체계-유효성-검사`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`형식은 올바르지만 지원되지 않는 `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` 옵션은 로케일이 지원하는
숫자 체계로 폴백됩니다. 형식이 잘못된 Unicode 타입 식별자만 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`호출-가능한-옵션`,children:[`호출 가능한 옵션`,(0,n.jsx)(r.a,{className:`header-link`,href:`#호출-가능한-옵션`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`옵션은 포맷팅 속성을 가진 함수 객체일 수 있습니다. 생성자는
함수를 호출하지 않고 해당 속성을 읽습니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` options `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Object`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`assign`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`maximumFractionDigits`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`NumberFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` options`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1.234`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// '1.23'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`적합성-테스트`,children:[`적합성 테스트`,(0,n.jsx)(r.a,{className:`header-link`,href:`#적합성-테스트`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`저장소의 `,(0,n.jsx)(r.code,{children:`:test262`}),` 타깃은 업스트림 테스트를 실행하고 그 결과를
알려진 실패 목록이 명시된 베이스라인과 대조합니다. 베이스라인 검사가 통과했다고 해서 모든 테스트가 통과했다는 의미는 아닙니다.
실패가 하나도 없어야 하는 검사를 하려면 `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-numberformat:test262-strict`}),`를
실행하세요. 두 모드 모두 통과한 실행 수와 실패한 실행 수를 따로 보고합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`signDisplay: "exceptZero"`}),`에서 NaN에는 부호가 붙지 않습니다(영어에서 `,(0,n.jsx)(r.code,{children:`"NaN"`}),`).
`,(0,n.jsx)(r.code,{children:`signDisplay: "always"`}),`에서는 여전히 플러스 기호가 포함됩니다(`,(0,n.jsx)(r.code,{children:`"+NaN"`}),`).`]}),`
`,(0,n.jsxs)(r.h3,{id:`범위-인수`,children:[`범위 인수`,(0,n.jsx)(r.a,{className:`header-link`,href:`#범위-인수`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatRange(start, end)`}),`와 `,(0,n.jsx)(r.code,{children:`formatRangeToParts(start, end)`}),`에는 두
끝점이 모두 필요합니다. 끝점이 없거나 `,(0,n.jsx)(r.code,{children:`undefined`}),`이면 어느 값도
변환하기 전에 `,(0,n.jsx)(r.code,{children:`TypeError`}),`가 발생합니다. NaN 끝점은 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`포맷팅 메서드는 Symbol로 변환되는 객체를 포함하여 Symbol 값에 대해
`,(0,n.jsx)(r.code,{children:`TypeError`}),`를 발생시킵니다. 유효하지 않은 숫자 문자열은 여전히 NaN으로 포맷됩니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`옵션-유효성-검사`,children:[`옵션 유효성 검사`,(0,n.jsx)(r.a,{className:`header-link`,href:`#옵션-유효성-검사`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`단위 식별자는 대소문자를 구분합니다. `,(0,n.jsx)(r.code,{children:`mile`}),`은 유효하지만 `,(0,n.jsx)(r.code,{children:`MILE`}),`은 선택한 스타일이
단위를 표시하지 않더라도 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다. 지원되지 않는 반올림
증분도 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시킵니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`microsecond`}),`와 `,(0,n.jsx)(r.code,{children:`nanosecond`}),`는 복합 단위와
`,(0,n.jsx)(r.code,{children:`Intl.supportedValuesOf("unit")`}),` 목록을 포함하여 지원되는 단위입니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`und`}),` 로케일 데이터를 로드해도 기존 영어 데이터는 유지됩니다. 루트 패턴은 등록 순서와
관계없이 언어별 패턴과 별도로 유지됩니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`내장-메서드`,children:[`내장 메서드`,(0,n.jsx)(r.a,{className:`header-link`,href:`#내장-메서드`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`NumberFormat 메서드는 호출할 수 있지만 `,(0,n.jsx)(r.code,{children:`new`}),`로 생성할 수는 없습니다.
고유한 `,(0,n.jsx)(r.code,{children:`prototype`}),` 속성이 없습니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`반올림-우선순위`,children:[`반올림 우선순위`,(0,n.jsx)(r.a,{className:`header-link`,href:`#반올림-우선순위`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`roundingPriority`}),`는 후행 0을 제거하기 전에 반올림 정밀도를 비교합니다.
`,(0,n.jsx)(r.code,{children:`minimumSignificantDigits: 2`}),`와 `,(0,n.jsx)(r.code,{children:`minimumFractionDigits: 2`}),`로 `,(0,n.jsx)(r.code,{children:`1`}),`을 포맷하면
`,(0,n.jsx)(r.code,{children:`"morePrecision"`}),`에서는 `,(0,n.jsx)(r.code,{children:`"1.0"`}),`, `,(0,n.jsx)(r.code,{children:`"lessPrecision"`}),`에서는 `,(0,n.jsx)(r.code,{children:`"1.00"`}),`이 됩니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`수신자-유효성-검사`,children:[`수신자 유효성 검사`,(0,n.jsx)(r.a,{className:`header-link`,href:`#수신자-유효성-검사`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`포맷팅 메서드에는 초기화된 NumberFormat 수신자가 필요합니다. 일반 객체,
NumberFormat.prototype을 상속하는 객체, 인스턴스를 감싼 프록시는 인수를 변환하기 전에
`,(0,n.jsx)(r.code,{children:`TypeError`}),`를 발생시킵니다. 실제 인스턴스의 프로토타입을 변경해도
내부 브랜드는 제거되지 않습니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`는 `,(0,n.jsx)(r.code,{children:`trailingZeroDisplay`}),` 앞에 `,(0,n.jsx)(r.code,{children:`roundingPriority`}),`가 오는 것을 포함하여
사양 순서대로 속성을 반환합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`내부 복수형 선택에는 null 프로토타입을 가진 옵션이 사용되므로, 상속된
옵션 getter가 NumberFormat이나 이를 사용하는 RelativeTimeFormat에 영향을 주지 않습니다.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`useGrouping: "auto"`}),`는 CLDR 최소 그룹화 자릿수를 따릅니다. 폴란드어의 네 자리
숫자는 그룹화되지 않으며, `,(0,n.jsx)(r.code,{children:`"always"`}),`는 여전히 그룹화를 요청합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`로케일 데이터는 영어의 `,(0,n.jsx)(r.code,{children:`en-US`}),`처럼 CLDR 기본 콘텐츠 변형을 등록합니다.
지역 데이터를 로드해도 명시적으로 로드한 언어 데이터는 유지됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`숫자 범위는 로케일별 구분자를 보존합니다. 공유 접사는 `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`에서
`,(0,n.jsx)(r.code,{children:`shared`}),`로 레이블이 지정되며, 서로 다른 끝점 부호는 별도로 유지됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`끝점이 동일하게 포맷되는 범위에는 로케일을 고려한 근삿값 기호가 사용됩니다.
예를 들어 영어에서는 `,(0,n.jsx)(r.code,{children:`~$3`}),`입니다. 그 위치는 로케일의 부호 패턴을 따릅니다.`]}),`
`,(0,n.jsx)(r.p,{children:`부호가 같으면 범위 전체에서 통화나 단위 접사를 공유할 수 있으며, 부호가 섞이면
별도로 유지됩니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`로케일-패턴-전처리`,children:[`로케일 패턴 전처리`,(0,n.jsx)(r.a,{className:`header-link`,href:`#로케일-패턴-전처리`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`생성된 로케일 번들에는 Rust SDK와 공유하는 사전 준비된 숫자 패턴이 포함되어 있습니다.
사전 준비된 패턴이 없는 기존 로케일 페이로드도
`,(0,n.jsx)(r.code,{children:`NumberFormat.__addLocaleData()`}),`에서 계속 지원됩니다. 로케일별 import는 계속 트리 셰이킹할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-hermes-확장`,children:[`Rust Hermes 확장`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-hermes-확장`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`실험적인 `,(0,n.jsx)(r.code,{children:`formatjs_intl_numberformat`}),` 크레이트는 TypeScript 폴리필과 같은 생성된 CLDR 데이터로
포맷팅, 부분, 범위, 확인된 옵션을 구현합니다. 축약, 과학적, 공학적 표기법을 포함하여
decimal, percent, currency, unit 스타일을 지원합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),`는 선택한 로케일 데이터를
Rust로 컴파일합니다. 사용자 정의 Rust 프로바이더의 경우 `,(0,n.jsx)(r.code,{children:`//crates/intl_numberformat:locale_data`}),`를 빌드하고
`,(0,n.jsx)(r.code,{children:`Registry::add_locale_data`}),`를 사용하세요. 컴파일되지 않은 레지스트리는 비어 있는 상태로 시작합니다. 기존
포매터는 대체 팩이 등록되어도 자신의 로케일 레코드를 유지합니다.
`,(0,n.jsx)(r.code,{children:`add_unit_data`}),`는 공유 단위 패턴을 명시적으로 업데이트합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Registry::create`}),`는 로케일 태그와 타입이 지정된 옵션을 받습니다. 포맷팅 메서드는
호스트가 정규화한 ToIntlMathematicalValue 문자열을 받으며, BigInt 정수를 정확하게
보존합니다. 관찰 가능한 JavaScript 강제 변환과 옵션 getter 순서는 Hermes 퍼사드가 처리합니다.
소유형 C ABI는 로케일 결정을 이후의 포맷팅 옵션과 분리하여 캡처하므로,
레지스트리가 교체되거나 소멸되어도 기존 인스턴스가 유지됩니다.
SDK 타깃 `,(0,n.jsx)(r.code,{children:`:numberformat`}),`을 링크하고 정규화 이후에 `,(0,n.jsx)(r.code,{children:`formatjs::installNumberFormat`}),`을
호출하세요. 사전 컴파일 설정에는 `,(0,n.jsx)(r.code,{children:`js/38-IntlNumberFormat.js`}),`와
설정 객체를 받는 설치 함수 오버로드를 사용하세요. 런타임에서 명시적으로 재정의하려면
`,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.__addLocaleData(jsonText)`}),`를 사용하세요. 이 데이터는 자체 복수형 규칙을 가지므로
JS PluralRules를 설치할 필요가 없습니다. SDK에는 Linux/macOS 아카이브, 공개
헤더, 어댑터 소스, 타입이 지정된 독립 실행형 클라이언트의 스모크 테스트가 포함되어 있습니다.
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes SDK 가이드`}),`를 참고하세요.`]}),`
`,(0,n.jsx)(r.p,{children:`과학적 표기법의 지수는 가수의 반올림 증분과 관계없이 현지화된 숫자를 사용합니다.
통화 이름 번역이 없으면 통화 코드로 폴백합니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`측정된-성능`,children:[`측정된 성능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#측정된-성능`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-및-네이티브-javascript`,children:[`TypeScript 및 네이티브 JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-및-네이티브-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`2026-10-31에 Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2 환경에서 측정했으며, 소스는 `,(0,n.jsx)(r.code,{children:`56d15e997`}),`입니다. 워밍업한 7회 라운드의 중앙값입니다.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS 전체 헬퍼 ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`네이티브 JS ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`십진수 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,599,170`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,587,734`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,831,639`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,485,792`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,448,501`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`830,322`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`585,925`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`584,530`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`63,138`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`621,251`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`627,891`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`55,439`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`시간 값 x60`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`79,629`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`80,705`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`98,065`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`통화 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,212,590`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,200,218`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,460,517`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`단위 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`847,284`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`510,565`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,103,808`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`백분율 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,484,939`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,473,882`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,439,826`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`과학적 표기법 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`821,324`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`831,359`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,729,988`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`축약 표기 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`320,403`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`271,129`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,385,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`유효 자릿수 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`728,792`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`760,763`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,430,845`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`414,271`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`388,558`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`212,664`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS는 호스트 Intl 헬퍼를 사용하며, TS 전체 헬퍼는 모든 FormatJS Intl API를 설치합니다.
모듈 로딩과 데이터 등록은 제외됩니다. 생성 행에는
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`가 포함됩니다. 이 결과는 데스크톱 마이크로벤치마크이며, 네이티브 로케일 데이터는
다를 수 있습니다. †는 편차가 큰 행(라운드 최대/최소 > 1.5)을 표시합니다. `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`워크로드, 명령, 원시 결과`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-코어`,children:[`Rust 코어`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-코어`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Rust 코어 작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/호출`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust 코어 ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`십진수 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.430`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,326,815`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.409`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,442,026`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.035`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`966,362`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.950`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,052,147`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`시간 값 x60`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`14.991`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`66,706`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`통화 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.675`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,480,993`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`단위 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.022`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`978,777`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`백분율 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.549`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,820,686`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`과학적 표기법 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.565`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,770,631`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`축약 표기 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.717`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,394,030`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`유효 자릿수 포맷`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.483`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,068,331`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.057`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`945,655`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`동일한 머신과 소스 리비전, 최적화된 Rust 빌드, 워밍업한 7회 라운드입니다.
Rust 코어 측정 시간에는 Hermes/JSI 및 JS 경계 작업이 제외되며, 입력은 미리 준비된
Rust 문자열/UTF-16입니다. 데이터와 API 경계의 차이로 인해 TS/네이티브 JS와 직접 비교한
속도 향상 수치를 제시할 수는 없습니다. †는 라운드 최대/최소 > 1.5를 표시합니다.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`워크로드 세부 정보와 원시 결과`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};