import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,IcuEditor:o}=r;return i||a(`Admonition`,!0),o||a(`IcuEditor`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`텍스트를 번역하려면 번역가가 각 언어 고유의 철자법, 문법, 용언 활용에 담긴 미묘한 차이를 표현할 수 있어야 합니다. FormatJS는 Java와 PHP에서도 사용하는 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 메시지 문법`}),`을 사용합니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` 라이브러리는 메시지와 입력 데이터를 받아 적절한 형식으로 포맷한 문자열을 생성합니다. FormatJS가 제공하는 모든 통합 라이브러리에 이 기능이 포함되어 있습니다.`]}),`
`,n.jsx(r.p,{children:`다음 섹션에서는 ICU 메시지 문법을 설명하고 FormatJS 라이브러리에서 제공하는 기능을 사용하는 방법을 소개합니다.`}),`
`,n.jsxs(r.h2,{id:`기본-원칙`,children:[`기본 원칙`,n.jsx(r.a,{className:`header-link`,href:`#기본-원칙`,children:`#`})]}),`
`,n.jsx(r.p,{children:`가장 간단한 메시지 변환은 문자열 리터럴을 그대로 사용하는 것입니다.`}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello everyone
`})})}),`
`,n.jsxs(r.p,{children:[`그 밖의 모든 변환은 “인수”라고 하는 부분을 값으로 대체하는 방식으로 이루어집니다. 인수는 중괄호(`,n.jsx(r.code,{children:`{`}),` 및 `,n.jsx(r.code,{children:`}`}),`)로 감싸며 입력 데이터의 값을 참조합니다.`]}),`
`,n.jsxs(r.h2,{id:`단순-인수`,children:[`단순 인수`,n.jsx(r.a,{className:`header-link`,href:`#단순-인수`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key}`}),` 인수를 사용하여 메시지에 값을 넣을 수 있습니다. 입력 데이터에서 키를 찾아 문자열의 해당 위치에 그 값을 삽입합니다.`]}),`
`,n.jsx(o,{defaultMessage:`Hello {who}`,defaultValues:`{"who": "Minh"}`}),`
`,n.jsxs(r.h2,{id:`포맷을-지정한-인수`,children:[`포맷을 지정한 인수`,n.jsx(r.a,{className:`header-link`,href:`#포맷을-지정한-인수`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`값의 타입에 따라 값을 포맷할 수도 있습니다. 이때는 `,n.jsx(r.code,{children:`{key, type, format}`}),` 인수를 사용합니다.`]}),`
`,n.jsx(r.p,{children:`인수의 구성 요소는 다음과 같습니다.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`key`}),`는 입력 데이터에서 값을 찾을 위치를 지정합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`type`}),`은 선택 사항으로, 값을 해석하는 방법을 지정합니다(아래 설명 참고).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`format`}),`은 선택 사항으로, 해당 타입의 데이터를 표시하는 방법을 더 구체적으로 지정합니다.`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsxs(r.h3,{id:`number-타입`,children:[n.jsx(r.code,{children:`number`}),` 타입`,n.jsx(r.a,{className:`header-link`,href:`#number-타입`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`이 타입은 로케일에 맞게 숫자를 포맷합니다. 인수의 선택적 구성 요소인 `,n.jsx(r.code,{children:`format`}),`에는 다음과 같은 값을 지정할 수 있습니다.`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsx(o,{defaultMessage:`Almost {pctBlack, number, ::percent} of them are black.`,defaultValues:`{"pctBlack": 0.33}`}),`
`,n.jsxs(r.p,{children:[`내부적으로 Intl.NumberFormat API를 사용합니다. `,n.jsx(r.code,{children:`format`}),`에 사용자 정의 값을 지정할 수 있으며, 이 값은 Intl.NumberFormat 생성자에 전달됩니다.`]}),`
`,n.jsx(r.p,{children:`숫자를 포맷하는 방법을 메시지에 직접 명시하면 번역가가 문맥을 파악하는 데 큰 도움이 되기도 합니다. 같은 문법으로 ICU 숫자 스켈레톤도 사용할 수 있습니다.`}),`
`,n.jsxs(r.p,{children:[`단위를 지정할 때 `,n.jsx(r.code,{children:`unit/fluid-ounce`}),`와 `,n.jsx(r.code,{children:`unit/kilometer-per-hour`}),`는 단위 식별자 전체를 그대로 사용합니다. 반면 기존 표기법인 `,n.jsx(r.code,{children:`measure-unit/volume-fluid-ounce`}),`에는 타입을 나타내는 접두사가 포함됩니다.`]}),`
`,n.jsx(o,{defaultMessage:`The price of this bagel is {num, number, ::sign-always compact-short currency/GBP}`,defaultValues:`{"num": 10}`}),`
`,n.jsxs(r.p,{children:[`자세한 내용은 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`ICU 숫자 스켈레톤 문서`}),`를 참고하세요.`]}),`
`,n.jsxs(r.p,{children:[`소수부 정밀도를 세밀하게 조정하려면 표시할 소수 자릿수를 지정하는 소수부 정밀도 기호 `,n.jsx(r.code,{children:`#`}),`과 `,n.jsx(r.code,{children:`0`}),`을 사용합니다.`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123.456789}`}),`
`,n.jsxs(r.p,{children:[`다음 예제에서 볼 수 있듯이 `,n.jsx(r.code,{children:`#`}),` 기호를 사용하면 소수부 끝의 0은 표시되지 않습니다.`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123}`}),`
`,n.jsxs(r.p,{children:[`소수부 끝의 0까지 표시하려면 `,n.jsx(r.code,{children:`0`}),` 기호를 사용합니다.`]}),`
`,n.jsx(o,{defaultMessage:`The very precise number is {num, number, ::.00}`,defaultValues:`{"num": 123.4}`}),`
`,n.jsxs(r.p,{children:[`자세한 내용은 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#fraction-precision`,children:`소수부 정밀도`}),`를 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`date-타입`,children:[n.jsx(r.code,{children:`date`}),` 타입`,n.jsx(r.a,{className:`header-link`,href:`#date-타입`,children:`#`})]}),`
`,n.jsx(r.p,{children:`이 타입은 로케일에 맞게 날짜를 포맷합니다. 인수에서 형식을 지정하는 선택적 구성 요소에는 다음 값을 사용할 수 있습니다.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),`는 날짜를 최대한 짧게 포맷합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),`은 월 이름을 약칭으로 표시하도록 날짜를 포맷합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),`은 월 이름을 정식 명칭으로 표시하도록 날짜를 포맷합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),`은 날짜를 가장 자세하게 포맷합니다.`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Sale begins {start, date, medium}`,defaultValues:`{"start": 1705024329653}`}),`
`,n.jsxs(r.p,{children:[`내부적으로 `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` API를 사용합니다. 형식을 지정하는 구성 요소에 사용자 정의 값을 지정할 수 있으며, 이 값은 `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` 생성자에 전달됩니다.`]}),`
`,n.jsxs(r.h3,{id:`time-타입`,children:[n.jsx(r.code,{children:`time`}),` 타입`,n.jsx(r.a,{className:`header-link`,href:`#time-타입`,children:`#`})]}),`
`,n.jsx(r.p,{children:`이 타입은 로케일에 맞게 시간을 포맷합니다. 인수에서 형식을 지정하는 선택적 구성 요소에는 다음 값을 사용할 수 있습니다.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),`는 시와 분을 표시하도록 시간을 포맷합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),`은 시, 분, 초를 표시하도록 시간을 포맷합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),`은 시, 분, 초, 시간대를 표시하도록 시간을 포맷합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),`은 long과 같습니다.`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Coupon expires at {expire, time, short}`,defaultValues:`{"expire": 1662684029921}`}),`
`,n.jsxs(r.p,{children:[`내부적으로 `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` API를 사용합니다. 형식을 지정하는 구성 요소에 사용자 정의 값을 지정할 수 있으며, 이 값은 `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` 생성자에 전달됩니다.`]}),`
`,n.jsxs(r.h3,{id:`지원하는-날짜-및-시간-스켈레톤`,children:[`지원하는 날짜 및 시간 스켈레톤`,n.jsx(r.a,{className:`header-link`,href:`#지원하는-날짜-및-시간-스켈레톤`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`number`}),` 타입과 마찬가지로 ICU 날짜 및 시간 스켈레톤도 지원합니다. ICU는 날짜와 시간 형식을 사용자 지정할 수 있도록 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/datetime/#date-field-symbol-table`,children:`다양한 패턴`}),`을 제공합니다. 하지만 ECMA402의 Intl API로는 이 패턴을 모두 사용할 수 없습니다. 따라서 다음 패턴만 지원합니다.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`기호`}),n.jsx(r.th,{children:`의미`}),n.jsx(r.th,{children:`참고`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`연호`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`연도`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`월`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`독립형 월`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`일`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`요일`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`로케일별 요일`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),`는 지원하지 않음`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`독립형 로케일별 요일`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),`는 지원하지 않음`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`오전/오후 표시`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`시 [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`시 [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`시 [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`시 [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`분`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`초`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`시간대`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.h3,{id:`select-형식`,children:[n.jsx(r.code,{children:`{select}`}),` 형식`,n.jsx(r.a,{className:`header-link`,href:`#select-형식`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, select, matches}`}),`는 여러 선택지 중 값과 일치하는 항목을 찾아 출력을 선택합니다. (일부 프로그래밍 언어의 `,n.jsx(r.code,{children:`switch`}),` 문과 비슷합니다.) 입력 데이터에서 `,n.jsx(r.code,{children:`key`}),`를 조회합니다. 해당 값과 일치하는 항목을 `,n.jsx(r.code,{children:`matches`}),`에서 찾아 그 항목의 `,n.jsx(r.code,{children:`output`}),`을 반환합니다. `,n.jsx(r.code,{children:`key`}),` 인수는 `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr31/#Pattern_Syntax`,children:`Unicode Pattern_Syntax`}),`를 따라야 합니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`matches`}),`는 개별 분기를 공백으로 구분한 목록이며, 각 분기는 `,n.jsx(r.code,{children:`match {output}`}),` 형식으로 작성합니다. (각 분기는 일부 프로그래밍 언어에서 switch 문에 사용하는 `,n.jsx(r.code,{children:`case`}),` 문과 비슷합니다.) `,n.jsx(r.code,{children:`match`}),`는 리터럴 값입니다. 이 값이 `,n.jsx(r.code,{children:`key`}),`에 해당하는 값과 같으면 해당 분기의 `,n.jsx(r.code,{children:`output`}),`을 사용합니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`output`}),` 자체도 메시지이므로 문자열 리터럴을 사용하거나 그 안에 다른 인수를 중첩할 수 있습니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),`는 일치하는 다른 분기가 없을 때 사용하는 특수한 분기입니다. (일부 프로그래밍 언어에서 switch 문의 `,n.jsx(r.code,{children:`default`}),` 분기와 비슷합니다.) 일치 여부를 판단하는 패턴에서 `,n.jsx(r.code,{children:`other`}),`는 조회할 변수 이름이 아니라 예약어로 취급합니다. 따라서 입력 데이터에 `,n.jsx(r.code,{children:`other`}),`라는 필드가 있어도 이 분기는 항상 폴백으로 동작합니다.`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),`는 `,n.jsx(r.code,{children:`icu4j`}),` 구현에 따라 필수입니다. `,n.jsx(r.code,{children:`select`}),`를 사용할 때 `,n.jsx(r.code,{children:`other`}),`를
생략하면 오류가 발생합니다.`]})}),`
`,n.jsx(o,{defaultMessage:`{gender, select,
  male {He will respond shortly.}
  female {She will respond shortly.}
  other {They will respond shortly.}
}`,defaultValues:`{"gender": "male"}`}),`
`,n.jsx(r.p,{children:`다음은 인수를 중첩한 예제입니다.`}),`
`,n.jsx(o,{defaultMessage:`{isTaxed, select,
  yes {An additional {tax, number, percent} tax will be collected.}
  other {No taxes apply.}
}`,defaultValues:`{"isTaxed": "yes", "tax": 0.4}`}),`
`,n.jsxs(r.h3,{id:`plural-형식`,children:[n.jsx(r.code,{children:`{plural}`}),` 형식`,n.jsx(r.a,{className:`header-link`,href:`#plural-형식`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, plural, matches}`}),`는 현재 로케일의 복수형 규칙에 따라 출력을 선택합니다. 위의 `,n.jsx(r.code,{children:`{select}`}),` 형식과 매우 비슷하지만, 입력값이 숫자여야 하며 이 값을 복수형 범주에 매핑한다는 점이 다릅니다.`]}),`
`,n.jsx(r.p,{children:`각 분기의 일치 조건은 다음 복수형 범주 중 하나에 대응하는 리터럴 값입니다. 모든 언어가 복수형 범주를 전부 사용하는 것은 아닙니다.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: 항목이 0개일 때만 적용하는 별도의 문법이 있는 언어에서 사용하는 범주입니다. (예: 아랍어, 라트비아어)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: 항목이 1개(단수)일 때 별도의 문법을 적용하는 언어에서 사용하는 범주입니다. 많은 언어에서 이 복수형 범주를 사용하지만 모든 언어가 그런 것은 아닙니다. (중국어와 일본어를 비롯해 아시아에서 널리 쓰이는 여러 언어에서는 이 범주를 사용하지 않습니다.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: 항목이 2개(쌍수)일 때 별도의 문법을 적용하는 언어에서 사용하는 범주입니다. (예: 아랍어, 웨일스어)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: 항목 수가 적을 때(소수형) 별도의 문법을 적용하는 언어에서 사용하는 범주입니다. 언어에 따라 항목이 2–4개일 때 사용하기도 하고 3–10개일 때 사용하기도 하며, 규칙이 더 복잡한 언어도 있습니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: 항목 수가 많을 때 별도의 문법을 적용하는 언어에서 사용하는 범주입니다. (예: 아랍어, 폴란드어, 러시아어)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: 값이 다른 복수형 범주에 해당하지 않을 때 사용하는 범주입니다. 영어처럼 “단수”와 “복수”만 구분하는 언어에서는 이 범주가 “복수”에 해당합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: 현재 로케일의 복수형 범주와 관계없이 특정 값과 정확히 일치하는지 확인할 때 사용합니다.`]}),`
`]}),`
`,n.jsx(i,{type:`info`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`=1`}),`을 `,n.jsx(r.code,{children:`one`}),` 대신 사용하지 마세요. `,n.jsx(r.code,{children:`one`}),`은 항상 `,n.jsx(r.code,{children:`1`}),`을 뜻하는 것이 아니라
단수(`,n.jsx(r.code,{children:`singular`}),`)를 뜻하므로 일부 로케일에서는 `,n.jsx(r.code,{children:`1`}),` 이외의 숫자도 이 범주에
해당합니다. 일부 로케일에서는 `,n.jsx(r.code,{children:`1`}),`로 끝나는 모든 숫자(예: 1, 11, 111)를
단수(`,n.jsx(r.code,{children:`singular`}),`)로 간주합니다.`]})}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),`는 `,n.jsx(r.code,{children:`icu4j`}),` 구현에 따라 필수입니다. `,n.jsx(r.code,{children:`plural`}),`을 사용할 때 `,n.jsx(r.code,{children:`other`}),`를
생략하면 오류가 발생합니다.`]})}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  one {Cart: {itemCount, number} item}
  other {Cart: {itemCount, number} items}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have {itemCount, number} item.}
  other {You have {itemCount, number} items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.p,{children:[`일치하는 분기의 `,n.jsx(r.code,{children:`output`}),`에서 특수 토큰 `,n.jsx(r.code,{children:`#`}),`을 숫자 값의 플레이스홀더로 사용하면 해당 값을 `,n.jsx(r.code,{children:`{key, number}`}),`와 같은 방식으로 포맷합니다. FormatJS에서는 이 방식을 권장합니다.`]}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have # item.}
  other {You have # items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.h3,{id:`selectordinal-형식`,children:[n.jsx(r.code,{children:`{selectordinal}`}),` 형식`,n.jsx(r.a,{className:`header-link`,href:`#selectordinal-형식`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, selectordinal, matches}`}),`는 현재 로케일의 서수 복수형 규칙(1st, 2nd, 3rd 등)에 따라 출력을 선택합니다. 위의 {plural} 형식과 매우 비슷하지만, 값을 서수 복수형 범주에 매핑한다는 점이 다릅니다.`]}),`
`,n.jsx(r.p,{children:`각 분기의 일치 조건은 다음 복수형 범주 중 하나에 대응하는 리터럴 값입니다. 모든 언어가 복수형 범주를 전부 사용하는 것은 아닙니다.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: 항목이 0개일 때만 적용하는 별도의 문법이 있는 언어에서 사용하는 범주입니다. (예: 아랍어, 라트비아어)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: 항목이 1개일 때 별도의 문법을 적용하는 언어에서 사용하는 범주입니다. 많은 언어에서 이 복수형 범주를 사용하지만 모든 언어가 그런 것은 아닙니다. (중국어와 일본어를 비롯해 아시아에서 널리 쓰이는 여러 언어에서는 이 범주를 사용하지 않습니다.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: 항목이 2개일 때 별도의 문법을 적용하는 언어에서 사용하는 범주입니다. (예: 아랍어, 웨일스어)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: 항목 수가 적을 때 별도의 문법을 적용하는 언어에서 사용하는 범주입니다. 언어에 따라 항목이 2–4개일 때 사용하기도 하고 3–10개일 때 사용하기도 하며, 규칙이 더 복잡한 언어도 있습니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: 항목 수가 많을 때 별도의 문법을 적용하는 언어에서 사용하는 범주입니다. (예: 아랍어, 폴란드어, 러시아어)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: 값이 다른 복수형 범주에 해당하지 않을 때 사용하는 범주입니다. 영어처럼 “단수”와 “복수”만 구분하는 언어에서는 이 범주가 “복수”에 해당합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: 현재 로케일의 복수형 범주와 관계없이 특정 값과 정확히 일치하는지 확인할 때 사용합니다.`]}),`
`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),`는 `,n.jsx(r.code,{children:`icu4j`}),` 구현에 따라 필수입니다. `,n.jsx(r.code,{children:`selectordinal`}),`을 사용할 때
`,n.jsx(r.code,{children:`other`}),`를 생략하면 오류가 발생합니다.`]})}),`
`,n.jsxs(r.p,{children:[`일치하는 분기의 `,n.jsx(r.code,{children:`output`}),`에서 특수 토큰 `,n.jsx(r.code,{children:`#`}),`을 숫자 값의 플레이스홀더로 사용하면 해당 값을 `,n.jsx(r.code,{children:`{key, number}`}),`와 같은 방식으로 포맷합니다.`]}),`
`,n.jsx(o,{defaultMessage:`It's my cat's {year, selectordinal,
  one {#st}
  two {#nd}
  few {#rd}
  other {#th}
} birthday!`,defaultValues:`{"year": 2}`}),`
`,n.jsxs(r.h2,{id:`리치-텍스트-포맷팅`,children:[`리치 텍스트 포맷팅`,n.jsx(r.a,{className:`header-link`,href:`#리치-텍스트-포맷팅`,children:`#`})]}),`
`,n.jsx(r.p,{children:`태그를 사용해 메시지에 리치 텍스트 포맷팅을 직접 적용할 수도 있습니다. 이렇게 하면 개발자가 문장을 여러 조각으로 나눌 필요 없이 하나의 메시지에 최대한 많은 텍스트를 담을 수 있습니다.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`참고: 이 태그는 XML/HTML 태그가 아닙니다.`})}),`
`,n.jsxs(r.h3,{id:`메시지-형식`,children:[`메시지 형식`,n.jsx(r.a,{className:`header-link`,href:`#메시지-형식`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis>
`}),n.jsx(r.span,{className:`code-line`,children:`with <link>{pct, number, ::percent} discount</link>
`})]})}),`
`,n.jsxs(r.h3,{id:`javascript-사용법`,children:[`JavaScript 사용법`,n.jsx(r.a,{className:`header-link`,href:`#javascript-사용법`,children:`#`})]}),`
`,n.jsx(r.p,{children:`각 태그를 어떻게 렌더링할지 지정하려면 태그마다 핸들러 함수를 제공해야 합니다.`}),`
`,n.jsx(r.pre,{className:`language-javascript`,children:n.jsxs(r.code,{className:`language-javascript code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'en'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`price`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`pct`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Handler functions for rich text tags`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`boldThis`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token parameter`,children:`chunks`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`<b>`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`join`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`''`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`</b>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`link`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token parameter`,children:`chunks`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`<a href="https://example.com">`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`join`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`''`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`</a>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`output`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "<b>$2</b> with <a href="https://example.com">20% discount</a>"`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`react-예제`,children:[`React 예제`,n.jsx(r.a,{className:`header-link`,href:`#react-예제`,children:`#`})]}),`
`,n.jsx(r.p,{children:`React 애플리케이션에서는 핸들러 함수가 React 엘리먼트를 반환하도록 할 수 있습니다.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`PriceDisplay`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`id`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`price.message`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`defaultMessage`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`values`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]})]})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        price`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        pct`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        `,n.jsx(r.span,{className:`token function-variable function`,children:`boldThis`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        `,n.jsx(r.span,{className:`token function-variable function`,children:`link`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`a`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`href`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://example.com`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`a`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token script language-javascript`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Renders: Our price is <b>$2</b> with <a href="https://example.com">20% discount</a>`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,title:`동작 사용자 지정`,children:[n.jsxs(r.p,{children:[`리치 텍스트 포맷팅에는 태그를 처리할 핸들러 함수가 필요합니다.
태그 이름(예: `,n.jsx(r.code,{children:`boldThis`}),`, `,n.jsx(r.code,{children:`link`}),`)은 자유롭게 정할 수 있습니다.
메시지에서 태그 이름을 정의하고 `,n.jsx(r.code,{children:`values`}),` 객체에 해당 핸들러 함수를 제공합니다.`]}),n.jsxs(r.p,{children:[`기본 핸들러를 전역으로 설정하면 메시지마다 핸들러를 전달할 필요가 없습니다.
`,n.jsx(r.a,{href:`/docs/intl#defaultrichtextelements`,children:`defaultRichTextElements`}),` 설정을
`,n.jsx(r.code,{children:`IntlProvider`}),`에 지정하면 됩니다.`]})]}),`
`,n.jsxs(r.h2,{id:`인용-및-이스케이프`,children:[`인용 및 이스케이프`,n.jsx(r.a,{className:`header-link`,href:`#인용-및-이스케이프`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`메시지의 텍스트 부분에서 ASCII 아포스트로피 `,n.jsx(r.code,{children:`'`}),`(U+0027)를 사용하여 문법상 특별한 의미를 지닌 문자를 이스케이프할 수 있습니다. 이는 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages/#quotingescaping`,children:`ICU의 인용 및 이스케이프 동작`}),`을 따릅니다.`]}),`
`,n.jsx(o,{defaultMessage:`This is not an interpolation: '{word}`}),`
`,n.jsx(o,{defaultMessage:`These are not interpolations: '{word1} {word2}'`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>hello</notATag>'`}),`
`,n.jsxs(r.p,{children:[`ASCII 아포스트로피를 두 번 연속으로 쓰면 ASCII 아포스트로피 하나를 나타냅니다. 이는 `,n.jsx(r.code,{children:`%%`}),`가 `,n.jsx(r.code,{children:`printf`}),`에서 `,n.jsx(r.code,{children:`%`}),` 하나를 나타내는 것과 비슷합니다.
다만 사람이 읽는 문자열에는 곡선형 아포스트로피 `,n.jsx(r.code,{children:`’`}),`(U+2019)를 사용하고 ASCII 아포스트로피 `,n.jsx(r.code,{children:`'`}),`(U+0027)는
ICU 메시지 문법에서만 사용하는 것을 권장합니다.`]}),`
`,n.jsx(o,{defaultMessage:`This '{isn''t}' obvious.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};