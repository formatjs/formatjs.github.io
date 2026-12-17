import{n as e,t}from"./index-BbIVQ1w1.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`JavaScript로 `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 메시지 문자열`}),`을 AST로 파싱합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm 버전`})}),`
`,(0,n.jsx)(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`번들 크기`})})]}),`
`,(0,n.jsxs)(r.h2,{id:`개요`,children:[`개요`,(0,n.jsx)(r.a,{className:`header-link`,href:`#개요`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`이 패키지는 국제화에 사용되는 업계 표준 `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 메시지 문자열`}),`을 AST로 파싱하는 JavaScript 파서를 구현합니다. 생성된 AST를 `,(0,n.jsx)(r.a,{href:`/docs/intl-messageformat`,children:(0,n.jsx)(r.code,{children:`intl-messageformat`})}),` 같은 컴파일러에 전달하면 사용자에게 표시할 문자열을 로케일에 맞게 포맷할 수 있습니다.`]}),`
`,(0,n.jsx)(r.p,{children:`파서는 시작 시 Unicode 속성 이스케이프 지원 여부를 감지하고, 지원되지 않으면
생성된 문자 범위로 폴백합니다. 식별자 파싱에는 정규식 폴리필이
필요하지 않습니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`리치 텍스트 태그와 ICU 인수는 MicrosoftAjax가 `,(0,n.jsx)(r.code,{children:`String.prototype.startsWith`}),`를
재정의하는 ASP.NET ScriptManager 페이지에서도 동작합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`사용법`,children:[`사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  one{# dog}
`})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token string`,children:`}`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`이스케이프-보존`,children:[`이스케이프 보존`,(0,n.jsx)(r.a,{className:`header-link`,href:`#이스케이프-보존`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`출력하거나 변환할 메시지를 파싱할 때는 `,(0,n.jsx)(r.code,{children:`captureEscapes: true`}),`를 사용하세요.
리터럴 노드는 디코딩된 `,(0,n.jsx)(r.code,{children:`value`}),`를 유지하면서, 원래의 ICU 표기를 담은 `,(0,n.jsx)(r.code,{children:`rawValue`}),`
문자열을 추가로 가집니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parse`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`printAST`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`printAST`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`ast`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`rawValue`}),`는 JSON 직렬화 후에도 유지됩니다. 포맷팅에는 여전히 디코딩된 값이 사용됩니다.
프린터는 `,(0,n.jsx)(r.code,{children:`rawValue`}),`를 재사용하기 전에 현재 값과 컨텍스트에 대해 검증합니다.
오래되었거나 적합하지 않은 표기는 다시 이스케이프됩니다. 리터럴을 다른 컨텍스트로 옮기면
다른 인용 방식이 필요할 수 있으며, 선택자 순서와 인수 포맷팅은 정규화된 상태로 유지됩니다.
`,(0,n.jsx)(r.code,{children:`rawValue`}),`가 없으면 프린터는 소스 표기를 보존하지 않고 동등한 정규 이스케이프를
출력합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`런타임 AST를 간결하게 유지하기 위해 캡처는 기본적으로 비활성화되어 있습니다. Babel 플러그인,
TypeScript 트랜스포머, unplugin, Rust CLI는 메시지를 평탄화할 때 이 기능을 활성화합니다.
Rust에서 호출할 때는 `,(0,n.jsx)(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`를 사용합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`선택자 호이스팅은 plural의 `,(0,n.jsx)(r.code,{children:`#`}),` 범위와 offset을 보존합니다. offset이 적용된
`,(0,n.jsx)(r.code,{children:`#`}),`을 옮기면 의미가 바뀌는 경우, 평탄화 과정에서 메시지의 해당 부분은
원래의 plural 범위에 그대로 유지됩니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`예제`,children:[`예제`,(0,n.jsx)(r.a,{className:`header-link`,href:`#예제`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<pre>
  {JSON.stringify(
    IcuMessageFormatParser.parse(
      \`On {takenDate, date, short} <bold>{name}</bold> took {numPhotos, plural,
          =0 {no photos.}
          =1 {one photo.}
          other {# photos.}
        }\`
    ),
    undefined,
    2
  )}
</pre>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`지원되는-datetime-스켈레톤`,children:[`지원되는 DateTime 스켈레톤`,(0,n.jsx)(r.a,{className:`header-link`,href:`#지원되는-datetime-스켈레톤`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ICU는 날짜/시간 형식을 사용자 정의할 수 있는 `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`다양한 패턴`}),`을 제공합니다. 하지만 이 모든 패턴을 ECMA402의 Intl API로 사용할 수 있는 것은 아닙니다. 따라서 이 파서는 다음 패턴만 지원합니다.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`기호`}),(0,n.jsx)(r.th,{children:`의미`}),(0,n.jsx)(r.th,{children:`비고`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`연호 지정자`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`연도`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`월`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`독립형 월`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`일`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`요일`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`지역 요일`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`e..eee`}),`는 지원되지 않음`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`독립형 지역 요일`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`c..ccc`}),`는 지원되지 않음`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`오전/오후 표시`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`시 [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`시 [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`시 [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`시 [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`분`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`초`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`시간대`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`locale`}),` 파싱 옵션을 지정하면 `,(0,n.jsx)(r.code,{children:`j`}),`는 해당 로케일이 선호하는 시간 주기를 사용합니다. 명시적인 `,(0,n.jsx)(r.code,{children:`hourCycle`}),` 옵션과 `,(0,n.jsx)(r.code,{children:`u-hc`}),` 확장이 우선합니다. 파서는 `,(0,n.jsx)(r.code,{children:`Intl.Locale.getHourCycles()`}),`와 레거시 `,(0,n.jsx)(r.code,{children:`hourCycles`}),` 속성을 모두 지원합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`구조-비교`,children:[`구조 비교`,(0,n.jsx)(r.a,{className:`header-link`,href:`#구조-비교`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),`의 `,(0,n.jsx)(r.code,{children:`isStructurallySame`}),`은
`,(0,n.jsx)(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),`처럼
날짜/시간 인수를 공유하는 메시지를 허용합니다.
번역에서는 이 형식들의 순서를 바꿀 수 있지만 두 역할을 모두 유지해야 합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`벤치마크`,children:[`벤치마크`,(0,n.jsx)(r.a,{className:`header-link`,href:`#벤치마크`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};