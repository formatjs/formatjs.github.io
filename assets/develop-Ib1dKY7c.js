import{n as e,t}from"./index-DwAXQXSD.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs`}),`는 i18n 프로덕션 파이프라인을 원활하게 하는 데 중점을 둘 뿐만 아니라, `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`를 통해 i18n 개발자 경험(DevEx)을 개선하는 것도 목표로 합니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`린터-설치`,children:[`린터 설치`,(0,n.jsx)(r.a,{className:`header-link`,href:`#린터-설치`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,(0,n.jsx)(r.p,{children:`그런 다음 eslint 설정에 아래 내용을 추가합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-json`,children:(0,n.jsxs)(r.code,{className:`language-json code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"plugins"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token string`,children:`"formatjs"`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"rules"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"error"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`규칙에 대한 자세한 내용은 `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`를 참고하세요.`]}),`
`,(0,n.jsxs)(r.h2,{id:`소스-맵`,children:[`소스 맵`,(0,n.jsx)(r.a,{className:`header-link`,href:`#소스-맵`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`배포되는 JavaScript 번들에는 소스 콘텐츠가 내장된 소스 맵이 포함되어 있습니다.
`,(0,n.jsx)(r.code,{children:`sources/`}),` 아래의 경로는 원본 워크스페이스 파일과 의존성 파일을 가리키므로 별도의
TypeScript 소스 파일은 필요하지 않습니다. 번들러는 설치된 패키지 바깥의 경로를
해석하지 않고도 이 소스 맵들을 연결할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`오류-코드`,children:[`오류 코드`,(0,n.jsx)(r.a,{className:`header-link`,href:`#오류-코드`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`react-intl`}),`은 설정에 문제가 있을 때는 즉시 실패하고, 번역에 문제가 있을 때는 `,(0,n.jsx)(r.code,{children:`defaultLocale`}),`로 폴백하도록 설계되었습니다. 다음은 테스트 중에 포착할 수 있도록 내보내는 오류 목록입니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`format_error`,children:[(0,n.jsx)(r.code,{children:`FORMAT_ERROR`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`문장을 포맷하려 할 때 일부 플레이스홀더 값의 형식이 잘못된 경우(예: `,(0,n.jsx)(r.code,{children:`Date`}),` 자리에 `,(0,n.jsx)(r.code,{children:`string`}),`을 전달하는 경우 등)에 발생하는 문제입니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`unsupported_formatter`,children:[(0,n.jsx)(r.code,{children:`UNSUPPORTED_FORMATTER`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`사용자 정의 형식이 선언되었지만 그에 대응하는 포매터가 없을 때 이 오류가 발생합니다. 예를 들어 다음과 같이 선언했는데`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`customCurrency`}),`에 대한 포매터가 없는 경우입니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`invalid_config`,children:[(0,n.jsx)(r.code,{children:`INVALID_CONFIG`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`locale`}),`이 누락되는 등 일부 설정 값이 잘못 구성된 경우입니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`missing_data`,children:[(0,n.jsx)(r.code,{children:`MISSING_DATA`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`일부 네이티브 Intl API가 특정 로케일을 지원하지 않거나, 폴리필을 설정했는데 `,(0,n.jsx)(r.code,{children:`locale-data`}),`가 누락된 경우입니다. 일반적으로 오래된 브라우저/Node에서 실행하거나, 최신 API를 아직 지원하지 않는 브라우저에서 사용하려 할 때 발생합니다.`]}),`
`,(0,n.jsxs)(r.h3,{id:`missing_translation`,children:[(0,n.jsx)(r.code,{children:`MISSING_TRANSLATION`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`주어진 `,(0,n.jsx)(r.code,{children:`id`}),`에 해당하는 번역된 메시지를 `,(0,n.jsx)(r.code,{children:`messages`}),`에서 찾으려 했지만 존재하지 않고, 해당 `,(0,n.jsx)(r.code,{children:`id`}),`에 대한 폴백 `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`도 없을 때마다 발생합니다.`]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`빈도`,children:(0,n.jsx)(r.p,{children:`이 오류는 번역이 없는 모든 메시지에서 발생하므로 매우 자주 발생합니다. 따라서
원격으로 로그를 남긴다면 스로틀링을 적용해야 합니다.`})}),`
`,(0,n.jsxs)(r.h3,{id:`missing_other_clause`,children:[(0,n.jsx)(r.code,{children:`MISSING_OTHER_CLAUSE`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`이 오류는 메시지 컴파일 중에 `,(0,n.jsx)(r.code,{children:`plural`}),` 또는 `,(0,n.jsx)(r.code,{children:`select`}),` 인수에 필수인 `,(0,n.jsx)(r.code,{children:`other`}),` 절이 없을 때 발생합니다. ICU MessageFormat 사양에 따르면 plural 및 select 인수는 폴백으로 항상 `,(0,n.jsx)(r.code,{children:`other`}),` 옵션을 포함해야 합니다.`]}),`
`,(0,n.jsx)(r.p,{children:`예를 들어, 다음 메시지는 이 오류를 발생시킵니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`이를 해결하려면 `,(0,n.jsx)(r.code,{children:`other`}),` 절을 추가합니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`test262-폴리필-커버리지`,children:[`Test262 폴리필 커버리지`,(0,n.jsx)(r.a,{className:`header-link`,href:`#test262-폴리필-커버리지`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`각 Intl 폴리필에는 세 가지 Bazel 타깃이 있습니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262`}),`는 검토된 실패 베이스라인을 기준으로, 고정된 버전의 전체 테스트 스위트를 실행합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262-strict`}),`는 모든 실행이 통과해야 합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262-native`}),`는 폴리필 없이 고정된 버전의 Node 런타임에서 동일한 스위트를 실행합니다.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`베이스라인 검사는 실패를 별도로 보고하며, 새로운 실패, 변경된
진단, 누락된 실행, 예상치 못한 통과를 거부합니다. 베이스라인 검사가 통과했다고 해서
사양을 완전히 준수한다는 의미는 아닙니다. 자식 realm에도 폴리필이 적용되며,
모든 하니스 모드는 안정적인 Temporal 지원이 포함된 고정 버전 Node 26.8.1을 사용합니다. 빌드 도구는
Node 24.14.0을 유지합니다. 여러 폴리필을 함께 설치하는 경우의 커버리지는 별도의 작업으로 남아 있습니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`Test262 strict/native 타깃은 rules_js가 생성한 하니스 테스트 규칙을 사용합니다.
베이스라인 테스트는 생성된 하니스 바이너리를 호출하고, 같은 테스트 안에서 그 JSON 출력과
종료 코드를 검증합니다. 보고서는 테스트 출력물이며, 하니스를 다시 실행하려면
`,(0,n.jsx)(r.code,{children:`--nocache_test_results`}),`를 사용하세요. Realm 초기화 스크립트는 계속해서
자동 생성된 입력으로 사용됩니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`npm-릴리스-복구`,children:[`npm 릴리스 복구`,(0,n.jsx)(r.a,{className:`header-link`,href:`#npm-릴리스-복구`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Release Please는 실행 후 현재의 모든 공개 패키지 버전을 npm과 대조하여
조정합니다. 이전에 실패한 릴리스에서 누락된 버전은 최신 커밋에서 변경되지 않았더라도
포함됩니다. 복구 과정에서는 레지스트리 메타데이터를 다시 검증하며, 존재하지 않는 버전은 재시도하고
레지스트리 오류가 발생하면 복구를 중단합니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`릴리스 워크플로는 선택된 패키지 아티팩트만 빌드하고, 워크스페이스
의존성을 먼저 배포한 뒤, 의존하는 패키지를 배포하기 전에 해당 의존성의
버전이 npm에 있는지 확인합니다. 이미 존재하는 버전은 건너뛰므로,
메인테이너는 배포 실패를 해결한 후 영향을 받은 `,(0,n.jsx)(r.code,{children:`npm_paths`}),`를 지정하여 `,(0,n.jsx)(r.code,{children:`release.yml`}),`을
다시 실행할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-릴리스-복구`,children:[`Rust 릴리스 복구`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-릴리스-복구`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`크레이트 릴리스 이벤트는 누락된 로컬 의존성을 그에 의존하는 크레이트보다 먼저 배포합니다.
이미 배포된 버전은 건너뛰며, 각 업로드가 crates.io 인덱스에 나타난 후에야
배포가 계속됩니다. 레지스트리 오류가 발생하면 실행이 중단됩니다.`}),`
`,(0,n.jsxs)(r.p,{children:[`실패한 릴리스는 영향을 받은 크레이트를 선택하여 `,(0,n.jsx)(r.code,{children:`crates-release.yml`}),`로
재시도하세요. 업로드하지 않고 누락된 크레이트를 검증하려면 `,(0,n.jsx)(r.code,{children:`dry_run`}),`을 활성화한 상태로 두고,
배포하려면 비활성화하세요. 생성되는 데이터는 여전히 Bazel 패키지 어셈블리에서 만들어집니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-build-유지-관리`,children:[`Rust BUILD 유지 관리`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-build-유지-관리`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Rust 모듈이나 import를 변경한 후에는 다음 명령으로 BUILD 파일을 다시 생성하세요.`}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsxs)(r.code,{className:`language-sh code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-strict`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-mode`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`diff
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Rust 크레이트 루트(`,(0,n.jsx)(r.code,{children:`lib.rs`}),`, `,(0,n.jsx)(r.code,{children:`main.rs`}),`)는 BUILD 파일과 같은 위치에 두세요. 테스트는
독립된 `,(0,n.jsx)(r.code,{children:`*.test.rs`}),` 파일에 작성하고 공개 라이브러리 API를 import하세요. Gazelle이
이 파일들을 찾아내며, 테스트 매크로는 타깃마다 하나의 통합 main을 생성합니다. 테스트
헬퍼는 테스트 전용 공개 API를 추가하지 말고 형제 테스트 모듈에 두세요.`]}),`
`,(0,n.jsx)(r.p,{children:`내부 import는 크레이트 이름으로 해석됩니다. 외부 축약 별칭은 루트 Cargo 의존성 선언과
lockfile에 의해 결정됩니다. 기능 플래그, 네이티브 링커
설정, 릴리스 타깃, 테스트 데이터는 BUILD 파일에 두세요. Cargo 매니페스트는 여전히
배포되는 크레이트를 기술하며, 저장소의 빌드와 테스트는 Bazel이 담당합니다.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};