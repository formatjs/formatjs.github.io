import{n as e,t}from"./index-DNZJRNWR.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Intl.Collator`}),`의 폴리필/포니필입니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-collator`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-collator.svg?style=flat-square`,alt:`npm 버전`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-collator`,alt:`번들 크기`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Intl.Collator`}),`는 정렬과 검색을 위한 로케일 인식 문자열 비교를 제공합니다.
FormatJS 폴리필은 ECMA-402에서 정의한 API를 구현하며, 런타임 비교에는 생성된
Unicode 정렬 알고리즘(UCA) 데이터와 CLDR 정렬 데이터를
사용합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`설치`,children:[`설치`,(0,n.jsx)(r.a,{className:`header-link`,href:`#설치`,children:`#`})]}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-collator
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`사용법`,children:[`사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`전역-폴리필`,children:[`전역 폴리필`,(0,n.jsx)(r.a,{className:`header-link`,href:`#전역-폴리필`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`조건부 진입점은 호출 가능한 호스트 `,(0,n.jsx)(r.code,{children:`Intl.Collator`}),`를 유지합니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` collator `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Collator`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'sv'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` sorted `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token string`,children:`'ä'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'z'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'å'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`sort`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`collator`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`compare`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`강제-폴리필`,children:[`강제 폴리필`,(0,n.jsx)(r.a,{className:`header-link`,href:`#강제-폴리필`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill-force.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`es-모듈`,children:[`ES 모듈`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-모듈`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Collator`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-collator'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` collator `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Collator`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'zh-u-co-pinyin'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  sensitivity`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'variant'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`지원-기능`,children:[`지원 기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#지원-기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`Intl.Collator(locales, options)`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`Intl.Collator.supportedLocalesOf(locales, options)`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`Intl.Collator.prototype.compare`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`Intl.Collator.prototype.resolvedOptions()`})}),`
`,(0,n.jsxs)(r.li,{children:[`Unicode 확장 키 `,(0,n.jsx)(r.code,{children:`co`}),`, `,(0,n.jsx)(r.code,{children:`kn`}),`, `,(0,n.jsx)(r.code,{children:`kf`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`numeric`}),`, `,(0,n.jsx)(r.code,{children:`caseFirst`}),`, `,(0,n.jsx)(r.code,{children:`sensitivity`}),`, `,(0,n.jsx)(r.code,{children:`usage`}),`, `,(0,n.jsx)(r.code,{children:`ignorePunctuation`})]}),`
`,(0,n.jsx)(r.li,{children:`루트 CLDR 정렬 데이터와 생성된 로케일 정렬 메타데이터 및
테일러링`}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`fr-CA`}),`의 캐나다 프랑스어 악센트 정렬`]}),`
`,(0,n.jsx)(r.li,{children:`각 로케일에서 그리스 문자, 키릴 문자, 아랍 문자를 라틴 문자보다 앞에 두는 것을 포함한
CLDR 문자 체계 정렬`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`데이터-모델`,children:[`데이터 모델`,(0,n.jsx)(r.a,{className:`header-link`,href:`#데이터-모델`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`이 패키지는 `,(0,n.jsx)(r.code,{children:`@formatjs_generated/cldr.collation`}),`에서 생성된 CLDR 정렬 데이터를
사용합니다. 빌드 타임 스크립트가 CLDR common UCA 데이터와 LDML 정렬 XML을 파싱하므로
애플리케이션은 런타임에 XML을 파싱하지 않습니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`테스트`,children:[`테스트`,(0,n.jsx)(r.a,{className:`header-link`,href:`#테스트`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`이 패키지는 FormatJS 단위 테스트, 파서 테스트, 그리고 ICU4J와 네이티브
`,(0,n.jsx)(r.code,{children:`Intl.Collator`}),`에서 생성한 적합성 데이터로 테스트됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Bazel `,(0,n.jsx)(r.code,{children:`:test262`}),` 타깃은 검토된 실패 베이스라인을 기준으로 업스트림 스위트를
검사합니다. 알려진 제한 사항은 `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`적합성 보고서`}),`를
참고하세요. `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-collator:test262-strict`}),`는
실패가 하나도 없어야 합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`입력-유효성-검사`,children:[`입력 유효성 검사`,(0,n.jsx)(r.a,{className:`header-link`,href:`#입력-유효성-검사`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`형식이 잘못된 `,(0,n.jsx)(r.code,{children:`collation`}),` 옵션은 `,(0,n.jsx)(r.code,{children:`RangeError`}),`를 발생시키며, 형식은 올바르지만 지원되지 않는 값은
로케일 협상 중에 폴백됩니다. `,(0,n.jsx)(r.code,{children:`compare`}),`는 인수를 왼쪽에서 오른쪽 순서로 문자열로 변환하며,
Symbol은 `,(0,n.jsx)(r.code,{children:`TypeError`}),`로 거부합니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`내장-설명자`,children:[`내장 설명자`,(0,n.jsx)(r.a,{className:`header-link`,href:`#내장-설명자`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Collator()`}),`는 `,(0,n.jsx)(r.code,{children:`new`}),` 사용 여부와 관계없이 호출할 때마다 새 인스턴스를 생성합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions`}),`와 `,(0,n.jsx)(r.code,{children:`supportedLocalesOf`}),`는 쓰기 가능하고 설정 가능한 메서드이지만,
`,(0,n.jsx)(r.code,{children:`new`}),`로 생성할 수는 없습니다. 생성자의 `,(0,n.jsx)(r.code,{children:`prototype`}),` 속성은
쓰기 불가능하며, compare getter와 바인딩된 함수는 표준 이름을 노출합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`확인된 로케일과 `,(0,n.jsx)(r.code,{children:`usage`}),`에 따라 `,(0,n.jsx)(r.code,{children:`caseFirst`}),`와
`,(0,n.jsx)(r.code,{children:`ignorePunctuation`}),`의 기본값이 정해집니다. 태국어는 기본적으로 문장 부호를 무시합니다.
문장 부호를 유지하려면 `,(0,n.jsx)(r.code,{children:`ignorePunctuation: false`}),`를 설정하세요.`]}),`
`,(0,n.jsxs)(r.p,{children:[`CLDR `,(0,n.jsx)(r.code,{children:`root`}),` 데이터는 정렬 상속을 위해 계속 사용할 수 있지만, 협상 중에 사용되는
사용 가능한 로케일 식별자에서는 제외됩니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`정렬 메타데이터와 테일러링 키는 레거시 LDML 이름이 아니라 `,(0,n.jsx)(r.code,{children:`phonebk`}),`, `,(0,n.jsx)(r.code,{children:`trad`}),`, `,(0,n.jsx)(r.code,{children:`dict`}),`처럼
CLDR의 정규 BCP 47 타입을 사용합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`usage: "search"`}),`는 정렬용 키워드와 관계없이 CLDR 검색 테일러링을 선택합니다.
확인된 정렬 방식은 `,(0,n.jsx)(r.code,{children:`default`}),`이며, 검색 비교는 안정적인 정렬 순서가 아니라
일치 여부 판단을 위한 것입니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`벤치마크`,children:[`벤치마크`,(0,n.jsx)(r.a,{className:`header-link`,href:`#벤치마크`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`저장소 체크아웃에서 다음을 실행합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel run //packages/intl-collator/benchmark:run
`})})}),`
`,(0,n.jsxs)(r.p,{children:[`이 벤치마크는 라틴 문자, 악센트, 숫자, 정규화, 스웨덴어 테일러링,
CJK 사례를 네이티브 `,(0,n.jsx)(r.code,{children:`Intl.Collator`}),`와 비교합니다. 시간을 측정하는 각 작업은 32회의 비교를 수행하며,
포매터 생성과 모듈 초기화는 제외됩니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`비교-일관성`,children:[`비교 일관성`,(0,n.jsx)(r.a,{className:`header-link`,href:`#비교-일관성`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`numeric: true`}),`를 설정하면 한쪽 문자열에만 있는 연속된 숫자도 비교에 반영됩니다(`,(0,n.jsx)(r.code,{children:`x < x1 < x2`}),`).
`,(0,n.jsx)(r.code,{children:`sensitivity: 'case'`}),`는 1차 가중치와 대소문자 가중치를 사용하므로, 대소문자가 같은 전각/반각 및
합자 변형은 같은 것으로 비교됩니다.
variant 민감도에서는 명시적인 `,(0,n.jsx)(r.code,{children:`caseFirst`}),`가 원문자 같은 다른 3차 차이보다
대소문자를 먼저 정렬합니다. `,(0,n.jsx)(r.code,{children:`ignorePunctuation`}),`은 문자와
숫자를 유지하며, 무시되는 문장 부호에 붙은 악센트도 무시합니다. 정규
등가인 문자열은 같은 것으로 비교되며, 여기에는 미리 합성된 악센트 문자와 분해된 악센트 문자도
포함됩니다. 결합 문자는 축약(contraction)을 그대로 유지하면서도 자체
악센트 가중치를 더할 수 있습니다. 민감도는 로케일 테일러링 이후에 UCA 레벨을
선택합니다. 스웨덴어에서 `,(0,n.jsx)(r.code,{children:`ä`}),`와 `,(0,n.jsx)(r.code,{children:`æ`}),`는 1차 가중치가 같고
악센트 민감도에서 차이가 납니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-hermes-확장`,children:[`Rust Hermes 확장`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-hermes-확장`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`crates/intl_collator`}),`는 CLDR 정렬/검색 비교 프로필을 Rust로 포팅합니다.
정규화는 ICU4X가 제공합니다. 생성된 데이터는 이 패키지와 마찬가지로
정적으로 유지됩니다. 두 구현 모두 한자에 CLDR 부수-획수 순서를 사용하며,
할당되지 않은 코드 포인트는 후행 문자보다 앞에 정렬합니다.
일본어 표준 정렬은 라틴 문자, 가나, 한자 순서입니다.
일본어 장음 부호는 앞의 가나를 기준으로 비교됩니다.
브르타뉴어는 `,(0,n.jsx)(r.code,{children:`ch`}),`, `,(0,n.jsx)(r.code,{children:`c’h`}),`, `,(0,n.jsx)(r.code,{children:`d`}),` 순서로 정렬합니다.
검색 정렬은 태국어와 라오어 모음의 논리 순서 일치를 포함하여
CLDR 검색 규칙을 사용합니다.
덴마크어와 몰타어는 기본적으로 대문자를 먼저 정렬합니다. 태국어는 기본적으로
정렬 시에는 문장 부호를 무시하고 검색 시에는 유의미하게 유지합니다. 명시적인 옵션은
이러한 기본값보다 우선합니다.
호스트 로케일이 번들된 상위 데이터로 폴백되면, 비교에는 해당
상위 로케일의 정렬이 사용되고 `,(0,n.jsx)(r.code,{children:`resolvedOptions().locale`}),`은 호스트 로케일을 유지합니다.
ICU 결과는 Unicode 버전과 로케일 테일러링에 따라 달라질 수 있습니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`네이티브 SDK 가이드`}),`를 따르세요. `,(0,n.jsx)(r.code,{children:`:collator`}),`를
링크하고 정규화 이후에 설치하거나, `,(0,n.jsx)(r.code,{children:`js/37-IntlCollator.js`}),`를 등록하고
사전 컴파일된 설치 함수를 호출합니다. SDK에는 공개 헤더, C++ 어댑터
소스, Linux/macOS Rust 아카이브, 타입이 지정된 독립 실행형 클라이언트의 스모크 테스트 예제가 포함되어 있습니다.
SDK 가이드에서는 Android 아카이브와 React Native 예제도 다룹니다.`]}),`
`,(0,n.jsx)(r.p,{children:`테스트는 지원한다고 명시한 모든 로케일과 정렬 방식, 기존 네이티브/TS 코퍼스,
옵션 조합, 비교자 일관성, UTF-16 입력, Hermes 소스/
최적화된 바이트코드 통합을 다룹니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`측정된-성능`,children:[`측정된 성능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#측정된-성능`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-및-네이티브-javascript`,children:[`TypeScript 및 네이티브 JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-및-네이티브-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`2026-10-31에 Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2 환경에서 측정했으며, 소스는 `,(0,n.jsx)(r.code,{children:`56d15e997`}),`입니다. 워밍업한 7회 라운드의 중앙값입니다.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS 전체 헬퍼 ops/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`네이티브 JS ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`라틴 문자 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,737,941`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,730,040`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`24,294,971`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`악센트 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,518,781`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,571,911`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`15,283,545`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`숫자 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,056,659`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,087,461`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`10,675,164`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`정규화 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,225,996`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,260,143`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`11,569,382`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`스웨덴어 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`844,532`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`833,611`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`17,516,847`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CJK 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`5,823`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`5,840`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`21,267,978`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`751,190`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`623,669`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`477,774`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS는 호스트 Intl 헬퍼를 사용하며, TS 전체 헬퍼는 모든 FormatJS Intl API를 설치합니다.
모듈 로딩과 데이터 등록은 제외됩니다. 생성 행에는
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`가 포함됩니다. 이 결과는 데스크톱 마이크로벤치마크이며, 네이티브 로케일 데이터는
다를 수 있습니다. †는 편차가 큰 행(라운드 최대/최소 > 1.5)을 표시합니다. `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`워크로드, 명령, 원시 결과`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-코어`,children:[`Rust 코어`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-코어`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Rust 코어 작업`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/호출`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust 코어 ops/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`라틴 문자 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.039`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`962,836`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`악센트 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.923`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,083,543`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`숫자 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.358`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`736,517`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`정규화 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.213`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`824,714`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`스웨덴어 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.905`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`524,860`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`CJK 비교`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`124.791`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`8,013`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`생성 + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.910`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,098,627`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`동일한 머신과 소스 리비전, 최적화된 Rust 빌드, 워밍업한 7회 라운드입니다.
Rust 코어 측정 시간에는 Hermes/JSI 및 JS 경계 작업이 제외되며, 입력은 미리 준비된
Rust 문자열/UTF-16입니다. 데이터와 API 경계의 차이로 인해 TS/네이티브 JS와 직접 비교한
속도 향상 수치를 제시할 수는 없습니다. †는 라운드 최대/최소 > 1.5를 표시합니다.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`워크로드 세부 정보와 원시 결과`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};