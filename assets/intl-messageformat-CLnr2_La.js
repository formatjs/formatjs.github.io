import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`숫자, 날짜, 복수형, select 플레이스홀더가 포함된 ICU 메시지 문자열을 포맷하여 현지화된 메시지를 만듭니다.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm 버전`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat 최소화 및 gzip 압축 후 크기`})]}),`
`,n.jsxs(r.h2,{id:`개요`,children:[`개요`,n.jsx(r.a,{className:`header-link`,href:`#개요`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`목표`,children:[`목표`,n.jsx(r.a,{className:`header-link`,href:`#목표`,children:`#`})]}),`
`,n.jsx(r.p,{children:`이 패키지는 JavaScript 앱의 문자열 메시지를 관리하고, 앱 사용자에게 맞게 현지화된 문자열로 포맷하는 방법을 제공하는 것을 목표로 합니다. 이 패키지는 브라우저에서도, Node.js를 통해 서버에서도 사용할 수 있습니다.`}),`
`,n.jsxs(r.p,{children:[`이 구현은 `,n.jsx(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`Strawman 제안`}),`을 기반으로 하지만, 몇 가지 부분에서는 제안과 다르게 구현되어 있습니다.`]}),`
`,n.jsx(i,{type:`info`,title:`향후 변경 사항`,children:n.jsxs(r.p,{children:[`이 `,n.jsx(r.code,{children:`IntlMessageFormat`}),` API는 ECMA-402와의 일관성을 유지하기 위해 변경될 수
있지만, 이 패키지는 `,n.jsx(r.a,{href:`http://semver.org/`,children:`semver`}),`를 따릅니다.`]})}),`
`,n.jsxs(r.h3,{id:`동작-방식`,children:[`동작 방식`,n.jsx(r.a,{className:`header-link`,href:`#동작-방식`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`메시지는 `,n.jsx(r.code,{children:`String`}),` 메시지 또는 `,n.jsx(r.a,{href:`/docs/icu-messageformat-parser`,children:`미리 파싱된 AST`}),` 객체로 생성자에 전달됩니다.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` locales`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`formats`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`opts`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`문자열 `,n.jsx(r.code,{children:`message`}),`는 파싱된 후, `,n.jsx(r.code,{children:`format()`}),` 메서드가 사용자에게 표시할 포맷된 문자열을 생성하는 데 최적화된 컴파일 형태로 내부에 저장됩니다.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msg`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`일반적인-사용-예`,children:[`일반적인 사용 예`,n.jsx(r.a,{className:`header-link`,href:`#일반적인-사용-예`,children:`#`})]}),`
`,n.jsx(r.p,{children:`아주 흔한 예는 복수형 레이블이 붙는 숫자가 포함된 메시지를 포맷하는 것입니다. 이 패키지를 사용하면 문자열이 사용자의 로케일에 맞게 올바르게 포맷되도록 할 수 있습니다. 예를 들면 다음과 같습니다.`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,n.jsxs(r.h3,{id:`메시지-문법`,children:[`메시지 문법`,n.jsx(r.a,{className:`header-link`,href:`#메시지-문법`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`이 패키지가 사용하는 메시지 문법은 독자적인 것이 아닙니다. 실제로 여러 프로그래밍 언어에서 통용되며 전문 번역가에게도 익숙한 일반적인 표준 메시지 문법입니다. 이 패키지는 `,n.jsxs(r.strong,{children:[n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 메시지 문법`}),`을`]}),` 사용하며, 복수형 규칙이 정의된 모든 `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR 언어`}),`에서 동작합니다.`]}),`
`,n.jsxs(r.h3,{id:`기능`,children:[`기능`,n.jsx(r.a,{className:`header-link`,href:`#기능`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`업계 표준인 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 메시지 문법`}),`과 `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR 로케일 데이터`}),`를 사용합니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`plural`}),`, `,n.jsx(r.strong,{children:`select`}),`, `,n.jsx(r.strong,{children:`selectordinal`}),` 메시지 인수를 지원합니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`메시지 안의 숫자와 날짜/시간을 각각 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),`과 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),`으로 포맷합니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`IntlMessageFormat`}),` 인스턴스의 `,n.jsx(r.code,{children:`format()`}),` 메서드를 반복 호출하는 경우에 최적화되어 있습니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:`사용자 정의 형식 스타일/옵션 정의를 지원합니다.`}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`메시지 문법 문자에 대한 이스케이프 시퀀스를 지원합니다. 예를 들어 `,n.jsx(r.code,{children:`"'{foo}'"`}),`는 `,n.jsx(r.code,{children:`foo`}),` 인수로 해석되지 않고 포맷된 출력에 `,n.jsx(r.code,{children:`"{foo}"`}),`로 출력됩니다.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`사용법`,children:[`사용법`,n.jsx(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`최신-intl-의존성`,children:[`최신 `,n.jsx(r.code,{children:`Intl`}),` 의존성`,n.jsx(r.a,{className:`header-link`,href:`#최신-intl-의존성`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`이 패키지는 런타임에 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:n.jsx(r.code,{children:`Intl`})}),` 전역 객체가 존재한다고 가정합니다. `,n.jsx(r.code,{children:`Intl`}),`은 모든 최신 브라우저와 Node(full ICU 포함)에 존재합니다. 이 패키지가 사용하는 `,n.jsx(r.code,{children:`Intl`}),` 메서드는 다음과 같습니다.`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`숫자 포맷팅을 위한 `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`(`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`으로 폴리필 가능)`]}),`
`,n.jsxs(r.li,{children:[`날짜/시간 포맷팅을 위한 `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`(`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`으로 폴리필 가능)`]}),`
`,n.jsxs(r.li,{children:[`복수형/서수 포맷팅을 위한 `,n.jsx(r.code,{children:`Intl.PluralRules`}),`(`,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`로 폴리필 가능)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`브라우저에서-intl-messageformat-로드하기`,children:[`브라우저에서 Intl MessageFormat 로드하기`,n.jsx(r.a,{className:`header-link`,href:`#브라우저에서-intl-messageformat-로드하기`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`이 스크립트는 패키지의 export를 담은 `,n.jsx(r.code,{children:`IntlMessageFormat`}),` 전역 변수를 정의하므로, 생성자는 `,n.jsx(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),`입니다.`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`,children:`
`})})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`name`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Ada'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`})}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`nodejs에서-intl-messageformat-로드하기`,children:[`Node.js에서 Intl MessageFormat 로드하기`,n.jsx(r.a,{className:`header-link`,href:`#nodejs에서-intl-messageformat-로드하기`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`참고: Node에 `,n.jsx(r.a,{href:`https://nodejs.org/api/intl.html`,children:`full ICU`}),`가 포함되어 있어야 합니다`]})}),`
`,n.jsxs(r.h2,{id:`공개-api`,children:[`공개 API`,n.jsx(r.a,{className:`header-link`,href:`#공개-api`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`intlmessageformat-생성자`,children:[n.jsx(r.code,{children:`IntlMessageFormat`}),` 생성자`,n.jsx(r.a,{className:`header-link`,href:`#intlmessageformat-생성자`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`포맷할 메시지를 만들려면 `,n.jsx(r.code,{children:`IntlMessageFormat`}),` 생성자를 사용합니다. 생성자는 네 개의 매개변수를 받습니다.`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`message: string | AST`})}),` - 포맷 패턴 역할을 하는 문자열 메시지(또는 미리 파싱된 AST)입니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`locales: string | string[]`})}),` - BCP 47 언어 태그 문자열 또는 그러한 문자열의 배열입니다. 로케일을 제공하지 않으면 기본 로케일이 사용됩니다. 로케일 배열을 제공하면 각 항목과 그 상위 로케일을 확인하여 로케일 데이터가 등록된 첫 번째 로케일을 반환합니다. `,n.jsxs(r.strong,{children:[`자세한 내용은 `,n.jsx(r.a,{href:`#%EB%A1%9C%EC%BC%80%EC%9D%BC-%EA%B2%B0%EC%A0%95`,children:`로케일 결정`}),`을 참고하세요.`]})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formats?: object`})}),` - 형식 스타일에 대한 사용자 정의 옵션을 담은 선택적 객체입니다.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - 선택적 옵션입니다.`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`formatters`}),`: 성능을 위해 메모이제이션된 포매터를 담은 맵입니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ignoreTag`}),`: HTML/XML 태그를 태그 토큰으로 파싱하지 않고 문자열 리터럴로 취급할지 여부입니다. 이 값이 `,n.jsx(r.code,{children:`false`}),`이면 속성이 없는 단순한 태그만 허용됩니다.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'My name is {name}.'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`로케일-결정`,children:[`로케일 결정`,n.jsx(r.a,{className:`header-link`,href:`#로케일-결정`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`IntlMessageFormat`}),`은 `,n.jsx(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),`를 사용하여, 생성자에 전달된 `,n.jsx(r.code,{children:`locales`}),` 값을 바탕으로 어떤 로케일 데이터를 사용할지 결정합니다. 이 결정 과정의 결과는 `,n.jsx(r.code,{children:`resolvedOptions()`}),` 프로토타입 메서드를 호출하여 확인할 수 있습니다.`]}),`
`,n.jsxs(r.h3,{id:`resolvedoptions-메서드`,children:[n.jsx(r.code,{children:`resolvedOptions()`}),` 메서드`,n.jsx(r.a,{className:`header-link`,href:`#resolvedoptions-메서드`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`이 메서드는 인스턴스 생성 중에 확인된 옵션 값을 담은 객체를 반환합니다. 현재는 `,n.jsx(r.code,{children:`locale`}),` 속성만 포함되어 있으며, 예는 다음과 같습니다.`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,n.jsxs(r.p,{children:[`지정한 로케일은 모두 소문자인 `,n.jsx(r.code,{children:`"en-us"`}),`였지만, 결정 과정을 거쳐 `,n.jsx(r.code,{children:`"en-US"`}),`로 정규화되었다는 점에 주목하세요.`]}),`
`,n.jsxs(r.h3,{id:`formatvalues-메서드`,children:[n.jsx(r.code,{children:`format(values)`}),` 메서드`,n.jsx(r.a,{className:`header-link`,href:`#formatvalues-메서드`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`메시지를 생성한 후에는 인스턴스의 `,n.jsx(r.code,{children:`format()`}),` 메서드를 호출하고 `,n.jsx(r.code,{children:`values`}),` 컬렉션을 전달하여 메시지를 포맷합니다.`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,n.jsx(i,{type:`danger`,title:`플레이스홀더`,children:n.jsxs(r.p,{children:[`인스턴스를 생성할 때 사용한 메시지 패턴의 모든 인수에 대해 `,n.jsx(r.strong,{children:`반드시`}),` 값을
제공해야 합니다.`]})}),`
`,n.jsxs(r.h4,{id:`리치-텍스트-지원`,children:[`리치 텍스트 지원`,n.jsx(r.a,{className:`header-link`,href:`#리치-텍스트-지원`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,n.jsxs(r.p,{children:[`메시지에 `,n.jsx(r.code,{children:`this is a <b>strong</b> tag`}),`처럼 XML 태그를 포함할 수 있습니다. 이는 HTML을 완전하게 포함하기 위한 방법이 아니라, 특정 텍스트 조각에 태그를 지정하여 번역이 맥락을 더 잘 반영할 수 있도록 하기 위한 것입니다. 따라서 다음과 같은 제한 사항이 적용됩니다.`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`HTML 태그의 모든 속성도 무시됩니다.`}),`
`,n.jsxs(r.li,{children:[`자체 닫힘 태그는 문자열 리터럴로 취급되며 지원되지 않습니다. `,n.jsx(r.code,{children:`{placeholder}`}),`와 같은 일반 ICU 플레이스홀더를 사용하세요.`]}),`
`,n.jsx(r.li,{children:`지정된 모든 태그에는 대응하는 값이 있어야 하며, 값이 없으면
오류가 발생합니다. 예:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,n.jsxs(r.ol,{start:`4`,children:[`
`,n.jsx(r.li,{children:`XML/HTML 태그는 다른 ICU 구문과 마찬가지로 아포스트로피로 이스케이프합니다. 이스케이프하려면 다음과 같이 할 수 있습니다.`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,n.jsxs(r.ol,{start:`5`,children:[`
`,n.jsx(r.li,{children:`유효한 HTML 태그를 포함하는 것은 현재 다소 애매한 영역입니다. HTML/XHTML/XML 사양 전체를 지원하지는 않기 때문입니다.`}),`
`]}),`
`,n.jsxs(r.h3,{id:`getast-메서드`,children:[n.jsx(r.code,{children:`getAst`}),` 메서드`,n.jsx(r.a,{className:`header-link`,href:`#getast-메서드`,children:`#`})]}),`
`,n.jsx(r.p,{children:`컴파일된 메시지의 기반 AST를 반환합니다.`}),`
`,n.jsxs(r.h3,{id:`날짜시간숫자-스켈레톤`,children:[`날짜/시간/숫자 스켈레톤`,n.jsx(r.a,{className:`header-link`,href:`#날짜시간숫자-스켈레톤`,children:`#`})]}),`
`,n.jsx(r.p,{children:`형식을 더 세밀하게 사용자 정의할 수 있도록 ICU 숫자 스켈레톤과 날짜/시간 스켈레톤의 일부를 지원합니다.`}),`
`,n.jsxs(r.h4,{id:`숫자-스켈레톤`,children:[`숫자 스켈레톤`,n.jsx(r.a,{className:`header-link`,href:`#숫자-스켈레톤`,children:`#`})]}),`
`,n.jsx(r.p,{children:`예:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,n.jsxs(r.p,{children:[`전체 옵션과 문법은 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`여기`}),`에서 확인할 수 있습니다.`]}),`
`,n.jsxs(r.h4,{id:`날짜시간-스켈레톤`,children:[`날짜/시간 스켈레톤`,n.jsx(r.a,{className:`header-link`,href:`#날짜시간-스켈레톤`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ICU는 날짜/시간 형식을 사용자 정의할 수 있는 `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`다양한 패턴`}),`을 제공합니다. 하지만 이 모든 패턴을 ECMA402의 Intl API로 사용할 수 있는 것은 아닙니다. 따라서 이 파서는 다음 패턴만 지원합니다.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`기호`}),n.jsx(r.th,{children:`의미`}),n.jsx(r.th,{children:`비고`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`연호 지정자`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`연도`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`월`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`독립형 월`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`일`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`요일`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`지역 요일`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),`는 지원되지 않음`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`독립형 지역 요일`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),`는 지원되지 않음`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`오전/오후 표시`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`시 [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`시 [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`시 [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`시 [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`분`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`초`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`시간대`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsx(r.p,{children:`예:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,n.jsxs(r.h2,{id:`고급-사용법`,children:[`고급 사용법`,n.jsx(r.a,{className:`header-link`,href:`#고급-사용법`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`ast-전달하기`,children:[`AST 전달하기`,n.jsx(r.a,{className:`header-link`,href:`#ast-전달하기`,children:`#`})]}),`
`,n.jsx(r.p,{children:`다음과 같이 미리 파싱된 AST를 IntlMessageFormat에 전달할 수 있습니다.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`AST`}),`를 캐시할 수 있으므로 SSR이나 사전 로드/사전 컴파일을 지원하는 플랫폼 같은 경우에 성능이 향상됩니다.`]}),`
`,n.jsxs(r.p,{children:[`모든 메시지가 AST라면 `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),`를 `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),`의 별칭으로 지정하여 파서를 제외하세요. `,n.jsx(r.a,{href:`/docs/guides/advanced-usage#%ED%8C%8C%EC%84%9C-%EC%97%86%EC%9D%B4-react-intl-%EC%82%AC%EC%9A%A9%ED%95%98%EA%B8%B0`,children:`번들러 설정`}),`을 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`포매터`,children:[`포매터`,n.jsx(r.a,{className:`header-link`,href:`#포매터`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`복잡한 메시지의 경우 `,n.jsx(r.code,{children:`Intl.*`}),` 생성자를 초기화하는 비용이 클 수 있습니다. 따라서 사용자가 `,n.jsx(r.code,{children:`formatters`}),`를 전달하여 이러한 `,n.jsx(r.code,{children:`Intl`}),` 객체의 메모이제이션된 인스턴스를 제공할 수 있도록 했습니다. 이 옵션을 `,n.jsx(r.a,{href:`#ast-%EC%A0%84%EB%8B%AC%ED%95%98%EA%B8%B0`,children:`AST 전달하기`}),` 및 `,n.jsx(r.code,{children:`fast-memoize`}),`와 함께 사용하면, 아래 벤치마크에 따르면 속도가 30배까지 빨라질 수 있습니다.`]}),`
`,n.jsx(r.p,{children:`예:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatters `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getNumberFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getPluralRules`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`PluralRules`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello {number, number}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`undefined`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formatters`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`벤치마크`,children:[`벤치마크`,n.jsx(r.a,{className:`header-link`,href:`#벤치마크`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,n.jsxs(r.h2,{id:`타입이-지정된-인수-계약`,children:[`타입이 지정된 인수 계약`,n.jsx(r.a,{className:`header-link`,href:`#타입이-지정된-인수-계약`,children:`#`})]}),`
`,n.jsx(r.p,{children:`타입이 지정된 API를 사용하려면 TypeScript 5.4 이상이 필요합니다.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`format`}),`과 `,n.jsx(r.code,{children:`formatToParts`}),`를 검사하려면 인수 계약을 클래스 제네릭으로 전달하세요.
제네릭을 생략하면 기존의 관대한 API가 유지됩니다. 즉, TypeScript는 메시지 리터럴에서
필수 인수나 그 타입을 추론하지 않습니다. 값이 누락되면
여전히 런타임 포맷팅 오류가 발생할 수 있습니다.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` bigint`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'en'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// OK`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'two'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`이 계약은 메시지 문자열과 파싱된 AST 모두에서 동작합니다. 선택적으로 활성화하는
`,n.jsx(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:n.jsx(r.code,{children:`formatjs/enforce-message-types`})}),`
규칙은 ICU 파서를 사용해 정적 문자열에 대한 제네릭을 생성하고 갱신합니다.
TypeScript 자체는 직접 작성한 계약이 메시지와 일치하는지 검증하지 않습니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`MessageValue`}),`는 포맷되지 않은 인수를 나타냅니다. `,n.jsx(r.code,{children:`MessageTag`}),`는
리치 텍스트 콜백을 나타냅니다. 리치 객체의 경우 `,n.jsx(r.code,{children:`format<T>`}),` 또는
`,n.jsx(r.code,{children:`formatToParts<T>`}),`에 출력 타입을 지정하세요.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rich `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` result `,n.jsx(r.span,{className:`token operator`,children:`=`}),` rich`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`format`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`이 계약은 `,n.jsx(r.code,{children:`@formatjs/intl`}),`과 React Intl의 타입이 지정된 설명자의 기반이기도 합니다.
프레임워크 통합은 자체 리치 값 타입을 제공하며, 공유 계약은
React나 메시지 설명자에 의존하지 않습니다.`]}),`
`,n.jsxs(r.p,{children:[`프레임워크 메서드와 달리 이 클래스는 `,n.jsx(r.code,{children:`Values`}),`를
`,n.jsx(r.code,{children:`IntlMessageFormat<Values>`}),`에서, 리치 출력을 `,n.jsx(r.code,{children:`format<RichOutput>`}),` 또는
`,n.jsx(r.code,{children:`formatToParts<RichOutput>`}),`에서 받습니다.
`,n.jsx(r.code,{children:`formatMessage<Values, RichOutput>`}),`와 `,n.jsx(r.code,{children:`$t<Values, RichOutput>`}),`에 대해서는
`,n.jsx(r.a,{href:`/docs/intl#%ED%83%80%EC%9E%85%EC%9D%B4-%EC%A7%80%EC%A0%95%EB%90%9C-%EB%A9%94%EC%8B%9C%EC%A7%80-%EC%9D%B8%EC%88%98`,children:`핵심 Intl API`}),` 및
`,n.jsx(r.a,{href:`/docs/react-intl/api#%ED%83%80%EC%9E%85%EC%9D%B4-%EC%A7%80%EC%A0%95%EB%90%9C-%EB%A9%94%EC%8B%9C%EC%A7%80-%EC%9D%B8%EC%88%98`,children:`React Intl`}),` 가이드를 참고하세요.`]}),`
`,n.jsxs(r.p,{children:[`계약 속성은 `,n.jsx(r.code,{children:`{count?: number}`}),`나 `,n.jsx(r.code,{children:`{b?: MessageTag}`}),`처럼
선택적일 수 있습니다. 이러한 속성의 타입은 값이 제공될 때 검사됩니다. 모든 속성이
선택적이면 values 인수를 생략할 수 있지만, 런타임 ICU 요구 사항은 여전히 적용됩니다.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};