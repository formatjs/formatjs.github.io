import{n as e,t}from"./index-awfBsjAX.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`FormatJS는 메시지 포맷팅, 로케일 협상,
메시지 추출, 린팅, ICU 파서, Java Formatter 파싱, Temporal 날짜/시간 연산을 위한 Rust 크레이트를 제공합니다.`}),`
`,(0,n.jsxs)(r.h2,{id:`크레이트-선택`,children:[`크레이트 선택`,(0,n.jsx)(r.a,{className:`header-link`,href:`#크레이트-선택`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`크레이트`}),(0,n.jsx)(r.th,{children:`용도`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`/docs/rust/temporal`,children:(0,n.jsx)(r.code,{children:`formatjs_temporal`})})}),(0,n.jsxs)(r.td,{children:[`할당 없는 `,(0,n.jsx)(r.code,{children:`no_std`}),` 코어를 갖춘 타입 지정 Temporal 값, 달력 연산, IANA 시간대`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`https://crates.io/crates/formatjs_intl`,children:(0,n.jsx)(r.code,{children:`formatjs_intl`})})}),(0,n.jsx)(r.td,{children:`애플리케이션 수준의 설명자, 번역 카탈로그, 로케일 협상, 공유 메시지 캐싱`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat`,children:(0,n.jsx)(r.code,{children:`formatjs_icu_messageformat`})})}),(0,n.jsx)(r.td,{children:`호출마다 로케일을 전달하는 저수준 ICU MessageFormat 포맷팅`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`https://crates.io/crates/formatjs_intl_macros`,children:(0,n.jsx)(r.code,{children:`formatjs_intl_macros`})})}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`formatjs_intl::message_descriptor!`}),`에서 사용하는 절차적 매크로. 애플리케이션은 보통 이 크레이트 대신 `,(0,n.jsx)(r.code,{children:`formatjs_intl`}),`에 의존합니다`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat_parser`,children:(0,n.jsx)(r.code,{children:`formatjs_icu_messageformat_parser`})})}),(0,n.jsx)(r.td,{children:`ICU MessageFormat을 강력한 타입의 AST로 파싱`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`https://crates.io/crates/formatjs_icu_skeleton_parser`,children:(0,n.jsx)(r.code,{children:`formatjs_icu_skeleton_parser`})})}),(0,n.jsx)(r.td,{children:`ICU 숫자 및 날짜/시간 스켈레톤 파싱`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`/docs/rust/linter`,children:(0,n.jsx)(r.code,{children:`formatjs_linter`})})}),(0,n.jsx)(r.td,{children:`26개 FormatJS 규칙 전체와 자동 수정을 갖춘 OXC 기반 네이티브 Rust 린터`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`https://crates.io/crates/formatjs_cli`,children:(0,n.jsx)(r.code,{children:`formatjs_cli`})})}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`formatjs`}),` 명령으로 메시지 추출, 컴파일, 검증, 린팅`]})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`번역 카탈로그가 있는 Rust 백엔드에는 `,(0,n.jsx)(r.a,{href:`/docs/rust/intl`,children:(0,n.jsx)(r.code,{children:`formatjs_intl`})}),`을
사용하세요. 메시지
선택, 로케일 협상, 카탈로그 로딩을 이미 다른 곳에서 처리한다면
`,(0,n.jsx)(r.a,{href:`/docs/rust/icu-messageformat`,children:(0,n.jsx)(r.code,{children:`formatjs_icu_messageformat`})}),`을 사용하세요.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Android 스타일 printf 문법에는
`,(0,n.jsx)(r.a,{href:`/docs/tooling/rust-java-printf-parser`,children:(0,n.jsx)(r.code,{children:`formatjs_java_printf_parser`})}),`를 사용하세요. 이 크레이트는
ICU에 의존하거나 런타임 값을 포맷하지 않고 Java Formatter 문법을 파싱합니다.
iOS/macOS Foundation 포맷에는 객체 플레이스홀더, 길이 수정자, 동적 너비/정밀도 인수까지 지원하는
`,(0,n.jsx)(r.a,{href:`/docs/tooling/rust-apple-printf-parser`,children:(0,n.jsx)(r.code,{children:`formatjs_apple_printf_parser`})}),`를 사용하세요.`]}),`
`,(0,n.jsxs)(r.h2,{id:`런타임-계층`,children:[`런타임 계층`,(0,n.jsx)(r.a,{className:`header-link`,href:`#런타임-계층`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-text`,children:(0,n.jsxs)(r.code,{className:`language-text code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_intl
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`├── message_descriptor! and stable message IDs
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`├── MessageCatalog and ICU4X locale negotiation
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`├── IntlCache shared across requests
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`└── formatjs_icu_messageformat
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ├── ICU MessageFormat parser
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ├── ICU skeleton parser
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    └── ICU4X number, date/time, and plural formatting
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`rust-메시지-워크플로`,children:[`Rust 메시지 워크플로`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-메시지-워크플로`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`메시지를 사용하는 곳 옆에 선언합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-rust`,children:(0,n.jsxs)(r.code,{className:`language-rust code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`use`}),` `,(0,n.jsxs)(r.span,{className:`token namespace`,children:[`formatjs_intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`::`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageDescriptor`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` message_descriptor`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`;`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token macro property`,children:`message_descriptor!`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    default_message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"Hello, {name}!"`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    description`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"Greeting shown after sign-in"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`네이티브 CLI로 설명자를 추출합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsxs)(r.code,{className:`language-sh code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`cargo`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`install`}),` formatjs_cli
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatjs extract `,(0,n.jsx)(r.span,{className:`token string`,children:`"src/**/*.rs"`}),` --out-file messages.json
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`id`}),`를 생략하면 매크로와 추출기가
`,(0,n.jsx)(r.code,{children:`[sha512:contenthash:base64:10]`}),`으로 동일한 ID를 생성합니다. 애플리케이션에서
의미 있는 ID를 사용한다면 `,(0,n.jsx)(r.code,{children:`id: "greeting"`}),`을 추가하세요.`]}),`
`,(0,n.jsxs)(r.h2,{id:`api-문서`,children:[`API 문서`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-문서`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://docs.rs/formatjs_temporal`,children:(0,n.jsx)(r.code,{children:`formatjs_temporal`})})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://docs.rs/formatjs_intl`,children:(0,n.jsx)(r.code,{children:`formatjs_intl`})})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://docs.rs/formatjs_icu_messageformat`,children:(0,n.jsx)(r.code,{children:`formatjs_icu_messageformat`})})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://docs.rs/formatjs_icu_messageformat_parser`,children:(0,n.jsx)(r.code,{children:`formatjs_icu_messageformat_parser`})})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://docs.rs/formatjs_icu_skeleton_parser`,children:(0,n.jsx)(r.code,{children:`formatjs_icu_skeleton_parser`})})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://docs.rs/formatjs_linter`,children:(0,n.jsx)(r.code,{children:`formatjs_linter`})})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://docs.rs/formatjs_cli`,children:(0,n.jsx)(r.code,{children:`formatjs_cli`})})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};