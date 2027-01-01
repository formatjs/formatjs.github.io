import{n as e,t}from"./index-C0meO3Bl.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`설치`,children:[`설치`,n.jsx(r.a,{className:`header-link`,href:`#설치`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` @formatjs/cli
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` @formatjs/cli
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` @formatjs/cli
`]})})})})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`package.json`}),`의 `,n.jsx(r.code,{children:`scripts`}),`에 다음 명령을 추가하세요.`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"scripts"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"extract"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"formatjs extract"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"compile"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"formatjs compile"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`npm-cli의-rust-바인딩`,children:[`npm CLI의 Rust 바인딩`,n.jsx(r.a,{className:`header-link`,href:`#npm-cli의-rust-바인딩`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/cli`}),`와 `,n.jsx(r.code,{children:`@formatjs/cli-lib`}),`는 메시지
추출, 컴파일, 리소스 검증에 Rust 바인딩을 사용합니다. 두 패키지 모두
현재 OS와 CPU에 맞는 선택적 네이티브 바인딩을 우선 사용하며, 이를 로드할 수 없으면
번들된 WASI 바인딩으로 폴백합니다. WASI에는 Node.js 20.19, 22.12 또는
그 이후의 지원 릴리스가 필요합니다. 네이티브 바인딩이 있는 플랫폼에서 폴백을 테스트하려면
`,n.jsx(r.code,{children:`FORMATJS_FORCE_WASI=1`}),`을 설정하세요. Windows에서 WASI 컴파일은 바인딩이 처음 로드된
드라이브 또는 UNC 공유에서 파일을 읽습니다.
CI는 NetBSD와 OpenBSD에서 자동 WASI 폴백을 스모크 테스트합니다.`]}),`
`,n.jsx(r.p,{children:`현재 npm 패키지는 다음 플랫폼용 네이티브 바인딩을 제공합니다.`}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`플랫폼`}),n.jsx(r.th,{children:`패키지`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`macOS Apple Silicon`}),n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/cli-native-darwin-arm64`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`macOS Intel`}),n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/cli-native-darwin-x64`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Linux arm64 (glibc)`}),n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/cli-native-linux-arm64`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Linux arm64 (musl)`}),n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/cli-native-linux-arm64-musl`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Linux x64 (glibc)`}),n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/cli-native-linux-x64`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Linux x64 (musl)`}),n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/cli-native-linux-x64-musl`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Windows x64`}),n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/cli-native-win32-x64`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Windows arm64`}),n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/cli-native-win32-arm64`})})]})]})]}),`
`,n.jsx(r.p,{children:`Vite 플러그인도 리터럴이 아닌 메시지
필드를 평가하는 데 이 바인딩을 사용합니다. Oxc 네이티브 바인딩이 없는 플랫폼에서는 Oxc의 해당
WASI 바인딩을 별도로 설치하세요.`}),`
`,n.jsxs(r.h2,{id:`네이티브-cli-rust`,children:[`네이티브 CLI (Rust)`,n.jsx(r.a,{className:`header-link`,href:`#네이티브-cli-rust`,children:`#`})]}),`
`,n.jsxs(i,{type:`tip`,title:`20배 빠른 추출`,children:[n.jsxs(r.p,{children:[`저장소에 포함된 추출 벤치마크에서 Node.js 버전보다 `,n.jsx(r.strong,{children:`20.90배 빠른`}),` 고성능 네이티브 Rust CLI를 제공합니다. CI/CD 파이프라인과 Node.js 전용 CLI 기능이 필요하지 않은 대규모 JavaScript/TypeScript 코드베이스에 유용합니다.`]}),n.jsxs(r.p,{children:[n.jsx(r.code,{children:`cargo install formatjs_cli`}),`로 Cargo에서 설치하거나 `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/releases`,children:`GitHub Releases`}),`에서 사전 빌드된 바이너리를 다운로드하세요. 소스에서 빌드하려면 Rust 1.100 이상이 필요합니다.`]})]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[`네이티브 CLI가 모든 `,n.jsx(r.code,{children:`@formatjs/cli`}),` 기능을 그대로 대체하지는 않습니다. 현재는
`,n.jsx(r.strong,{children:`JSX/TSX를 포함한 JavaScript/TypeScript`}),`에 중점을 두고 있으며, 내장 포매터만
지원하고 사용자 지정 JavaScript 포매터 파일은 로드하지 않습니다. Vue, Svelte,
Glimmer, Handlebars, GTS/GJS 또는 사용자 지정 포매터 지원이 필요하다면 위의
npm CLI를 사용하세요.`]})}),`
`,n.jsxs(r.h3,{id:`설치-1`,children:[`설치`,n.jsx(r.a,{className:`header-link`,href:`#설치-1`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Cargo에서 설치합니다.`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`cargo`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` formatjs_cli
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs `,n.jsx(r.span,{className:`token parameter variable`,children:`--version`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Cargo는 `,n.jsx(r.code,{children:`formatjs`}),` 명령을 `,n.jsx(r.code,{children:`~/.cargo/bin`}),`에 설치합니다. 셸에서 명령을
찾을 수 없다면 Cargo의 bin 디렉터리를 `,n.jsx(r.code,{children:`PATH`}),`에 추가하세요.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token builtin class-name`,children:`export`}),` `,n.jsx(r.span,{className:`token assign-left variable`,children:n.jsx(r.span,{className:`token environment constant`,children:`PATH`})}),n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsxs(r.span,{className:`token string`,children:[`"`,n.jsx(r.span,{className:`token environment constant`,children:`$HOME`}),`/.cargo/bin:`,n.jsx(r.span,{className:`token environment constant`,children:`$PATH`}),`"`]}),`
`]})})}),`
`,n.jsx(r.p,{children:`사용 중인 플랫폼용 사전 빌드된 바이너리를 다운로드할 수도 있습니다.`}),`
`,n.jsxs(s,{groupId:`platform`,defaultValue:`macos`,values:[{label:`macOS (Apple Silicon)`,value:`macos`},{label:`Linux x64`,value:`linux`},{label:`Windows x64`,value:`windows`}],children:[n.jsx(o,{value:`macos`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Download and install`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`curl`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-L`}),` https://github.com/formatjs/formatjs/releases/download/`,n.jsx(r.span,{className:`token operator`,children:`<`}),`version`,n.jsx(r.span,{className:`token operator`,children:`>`}),`/formatjs_cli-darwin-arm64 `,n.jsx(r.span,{className:`token parameter variable`,children:`-o`}),` formatjs
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`chmod`}),` +x formatjs
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`sudo`}),` `,n.jsx(r.span,{className:`token function`,children:`mv`}),` formatjs /usr/local/bin/
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Verify`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs `,n.jsx(r.span,{className:`token parameter variable`,children:`--version`}),`
`]})]})})}),n.jsx(o,{value:`linux`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Download and install`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`curl`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-L`}),` https://github.com/formatjs/formatjs/releases/download/`,n.jsx(r.span,{className:`token operator`,children:`<`}),`version`,n.jsx(r.span,{className:`token operator`,children:`>`}),`/formatjs_cli-linux-x64 `,n.jsx(r.span,{className:`token parameter variable`,children:`-o`}),` formatjs
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`chmod`}),` +x formatjs
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`sudo`}),` `,n.jsx(r.span,{className:`token function`,children:`mv`}),` formatjs /usr/local/bin/
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Verify`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs `,n.jsx(r.span,{className:`token parameter variable`,children:`--version`}),`
`]})]})})}),n.jsx(o,{value:`windows`,children:n.jsx(r.pre,{className:`language-powershell`,children:n.jsxs(r.code,{className:`language-powershell code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Download and verify`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`curl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`exe `,n.jsx(r.span,{className:`token operator`,children:`-`}),`L https:`,n.jsx(r.span,{className:`token operator`,children:`/`}),n.jsx(r.span,{className:`token operator`,children:`/`}),`github`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`com/formatjs/formatjs/releases/download/<version>`,n.jsx(r.span,{className:`token operator`,children:`/`}),`formatjs_cli-win32-x64`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`exe `,n.jsx(r.span,{className:`token operator`,children:`-`}),`o formatjs`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`exe
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`.`}),`\\formatjs`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`exe `,n.jsx(r.span,{className:`token operator`,children:`--`}),`version
`]})]})})})]}),`
`,n.jsxs(r.h3,{id:`장점`,children:[`장점`,n.jsx(r.a,{className:`header-link`,href:`#장점`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`20.90배 빠른 추출`}),`: 저장소에 포함된 Rust 대 TypeScript CLI 벤치마크에서 훨씬 빠른 추출 속도`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`지원 기능에 Node.js 런타임 불필요`}),`: 단일 바이너리, Node.js 런타임 필요 없음`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`낮은 메모리 사용량`}),`: 최소한의 메모리 사용량`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`즉시 시작`}),`: Node.js 초기화 오버헤드 없음`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`CI/CD 친화적`}),`: 빌드 파이프라인과 자동화에 유용`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`사용법`,children:[`사용법`,n.jsx(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`네이티브 CLI는 지원되는 워크플로에 동일한 `,n.jsx(r.code,{children:`formatjs`}),` 명령 이름을 사용합니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract messages`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx}"`}),` --out-file messages.json
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Compile translations`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs compile `,n.jsx(r.span,{className:`token string`,children:`"lang/*.json"`}),` --out-file compiled.json `,n.jsx(r.span,{className:`token parameter variable`,children:`--ast`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Verify translations`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs verify `,n.jsx(r.span,{className:`token string`,children:`"lang/*.json"`}),` --source-locale en --missing-keys
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Lint source files (native Rust linter)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs lint `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx}"`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`--fix`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`JavaScript 및 TypeScript 추출은 괄호, `,n.jsx(r.code,{children:`as`}),`, `,n.jsx(r.code,{children:`satisfies`}),`, non-null 단언, 꺾쇠괄호
단언으로 감싼 인라인 메시지 설명자를 허용합니다. 여기에는 `,n.jsx(r.code,{children:`defineMessages`}),` 맵과 그 항목도 포함됩니다. `,n.jsx(r.code,{children:`defaultMessage`}),`, `,n.jsx(r.code,{children:`description`}),`, `,n.jsx(r.code,{children:`id`}),` 같은 설명자
키는 따옴표로 묶은 문자열이어도 됩니다.`]}),`
`,n.jsxs(r.p,{children:[`네이티브 CLI는 Rust 소스에서 `,n.jsx(r.code,{children:`formatjs_intl::message_descriptor!`}),` 호출도
추출합니다.`]}),`
`,n.jsx(r.pre,{className:`language-rust`,children:n.jsxs(r.code,{className:`language-rust code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsxs(r.span,{className:`token namespace`,children:[`formatjs_intl`,n.jsx(r.span,{className:`token punctuation`,children:`::`})]}),n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token namespace`,children:[`formatjs_intl`,n.jsx(r.span,{className:`token punctuation`,children:`::`})]}),n.jsx(r.span,{className:`token macro property`,children:`message_descriptor!`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        default_message`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        description`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Greeting shown after sign-in"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.rs"`}),` --out-file messages.json
`]})})}),`
`,n.jsxs(r.p,{children:[`ID가 없는 Rust 설명자는 컴파일 타임에 `,n.jsx(r.code,{children:`message_descriptor!`}),`가 생성하는 ID와 일치하도록
`,n.jsx(r.code,{children:`[sha512:contenthash:base64:10]`}),`을 사용합니다.`]}),`
`,n.jsxs(r.p,{children:[`네이티브 CLI는 Rayon으로 파일별 작업을 병렬화합니다. 기본적으로 Rayon은
사용 가능한 논리 CPU 수를 사용합니다. CPU가 제한된 환경에서 워커 스레드 수를 제한하려면
`,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),`를 설정하세요.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token assign-left variable`,children:`RAYON_NUM_THREADS`}),n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token number`,children:`4`}),` formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx}"`}),` --out-file messages.json
`]})})}),`
`,n.jsx(r.p,{children:`대부분의 일반적인 추출, 컴파일, 검증 옵션은 네이티브 CLI에서 동작합니다. Node.js CLI와의 주요 차이점은 다음과 같습니다.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`--format`}),`은 내장 포매터 이름(`,n.jsx(r.code,{children:`default`}),`, `,n.jsx(r.code,{children:`simple`}),`, `,n.jsx(r.code,{children:`transifex`}),`, `,n.jsx(r.code,{children:`smartling`}),`, `,n.jsx(r.code,{children:`lokalise`}),`, `,n.jsx(r.code,{children:`crowdin`}),`)만 허용합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`compile`}),` 및 `,n.jsx(r.code,{children:`compile-folder`}),`용 사용자 지정 JavaScript 포매터 파일은 Node.js CLI에서 지원 중단되었으며, 독립 실행형 네이티브 CLI에서는 지원되지 않습니다.`]}),`
`,n.jsx(r.li,{children:`Vue, Svelte, Handlebars, Glimmer, GTS, GJS의 프레임워크 템플릿 추출은 Node.js CLI에서만 지원됩니다.`}),`
`]}),`
`,n.jsx(r.hr,{}),`
`,n.jsxs(r.p,{children:[`파일 목록에서 메시지를 추출하는 데 도움이 되는 이 `,n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/cli`,children:`CLI`}),`를 만들었습니다. 내부적으로 `,n.jsx(r.a,{href:`ts-transformer`,children:n.jsx(r.code,{children:`@formatjs/ts-transformer`})}),`를 사용하며, 아래 방식 중 하나로 메시지를 선언하면 메시지를 추출할 수 있습니다.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessages`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  foo`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'foo'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'foo'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    description`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'bar'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'single'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'single message'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  description`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'header'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`id`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`foo`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`defaultMessage`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`foo`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`description`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`bar`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]})})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`Comp`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`props`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` props
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token comment`,children:"// The whole `intl.formatMessage` is required so we can extract"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'foo'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'foo'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    description`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'bar'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`추출`,children:[`추출`,n.jsx(r.a,{className:`header-link`,href:`#추출`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsxs(o,{value:`npm`,children:[n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` run extract -- `,n.jsx(r.span,{className:`token parameter variable`,children:`--help`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Usage: formatjs extract [options] [files...]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract string messages from React components that use react-intl.`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# The input language is expected to be TypeScript or ES2017 with JSX.`}),`
`]})]})}),n.jsx(r.p,{children:`예:`}),n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` run extract -- `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx,vue,svelte}"`}),` --out-file lang.json
`]})})})]}),n.jsxs(o,{value:`yarn`,children:[n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` extract `,n.jsx(r.span,{className:`token parameter variable`,children:`--help`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Usage: formatjs extract [options] [files...]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract string messages from React components that use react-intl.`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# The input language is expected to be TypeScript or ES2017 with JSX.`}),`
`]})]})}),n.jsx(r.p,{children:`예:`}),n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx,vue,svelte}"`}),` --out-file lang.json
`]})})})]})]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[`셸마다(`,n.jsx(r.code,{children:`zsh`}),`, `,n.jsx(r.code,{children:`fish`}),`, `,n.jsx(r.code,{children:`bash`}),` 등) glob 패턴을 자동으로 확장하는 방식이
다릅니다. 자동 확장을 피하려면 glob 패턴(예: `,n.jsx(r.code,{children:`"src/**/*"`}),`)을 항상 따옴표(`,n.jsx(r.code,{children:`"`}),`
또는 `,n.jsx(r.code,{children:`'`}),`)로 묶어야 합니다.`]})}),`
`,n.jsxs(r.h3,{id:`--format-path`,children:[n.jsx(r.code,{children:`--format [path]`}),n.jsx(r.a,{className:`header-link`,href:`#--format-path`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`--out-file`}),`로 출력되는 JSON 파일의 형태를 제어하는 포매터 파일의 경로입니다.
포매터 파일은 다음 시그니처를 가진 `,n.jsx(r.code,{children:`format`}),`이라는 함수를 export해야 합니다.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`FormatFn`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token constant`,children:`T`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Record`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token operator`,children:`>>`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  msgs`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Record`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token constant`,children:`T`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`추출된 포맷을 TMS 전용 포맷으로 변환할 때 특히 유용합니다.`}),`
`,n.jsxs(r.p,{children:[`예제는 `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/packages/cli-lib/formatters`,children:`내장 포매터`}),`를 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`--in-file-path`,children:[n.jsx(r.code,{children:`--in-file [path]`}),n.jsx(r.a,{className:`header-link`,href:`#--in-file-path`,children:`#`})]}),`
`,n.jsx(r.p,{children:`추출할 파일 경로 목록이 담긴 파일입니다. bash 명령줄 길이 제한을 우회할 때 유용합니다.`}),`
`,n.jsxs(r.h3,{id:`--out-file-path`,children:[n.jsx(r.code,{children:`--out-file [path]`}),n.jsx(r.a,{className:`header-link`,href:`#--out-file-path`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`플러그인이 제공된 `,n.jsx(r.code,{children:`files`}),`의 모든 번역을 모은 `,n.jsx(r.code,{children:`.json`}),` 파일을 출력할 대상 파일 경로입니다. 이 플래그를 사용하면 `,n.jsx(r.code,{children:`--messages-dir`}),`은 무시됩니다.`]}),`
`,n.jsxs(r.h3,{id:`--id-interpolation-pattern-pattern`,children:[n.jsx(r.code,{children:`--id-interpolation-pattern [pattern]`}),n.jsx(r.a,{className:`header-link`,href:`#--id-interpolation-pattern-pattern`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`일부 메시지 설명자에 id가 없으면 이 `,n.jsx(r.code,{children:`pattern`}),`을 사용하여 ID를 자동으로 생성합니다. 기본값은 `,n.jsx(r.code,{children:`[sha512:contenthash:base64:6]`}),`입니다. 해시 알고리즘은 `,n.jsx(r.a,{href:`https://nodejs.org/api/crypto.html#crypto_crypto_createhash_algorithm_options`,children:`nodejs crypto createHash`}),`를, 다이제스트 인코딩은 `,n.jsx(r.a,{href:`https://nodejs.org/api/buffer.html#buffer_buffers_and_character_encodings`,children:`nodejs buffer 문서`}),`를 참고하세요.`]}),`
`,n.jsxs(r.p,{children:[`빈 문자열 설명은 설명을 생략한 경우와 같은 ID를 생성합니다. 추출된 카탈로그에는 여전히 `,n.jsx(r.code,{children:`description: ""`}),`이 유지됩니다.`]}),`
`,n.jsxs(r.p,{children:[`해시 대신 해시되지 않은 내용을 넣으려면 `,n.jsx(r.code,{children:`[content]`}),`를 사용하세요. 내용은 기본 메시지이며, 설명이 있으면 그 뒤에 `,n.jsx(r.code,{children:`#`}),`와 설명이 붙습니다. 예를 들어 `,n.jsx(r.code,{children:`--id-interpolation-pattern '[content]'`}),`는 각 기본 메시지를 그대로 ID로 사용합니다. 플레이스홀더는 한 번에 확장되므로 메시지나 파일 경로 안의 대괄호 텍스트는 그대로 유지됩니다.`]}),`
`,n.jsxs(r.h3,{id:`--extract-source-location`,children:[n.jsx(r.code,{children:`--extract-source-location`}),n.jsx(r.a,{className:`header-link`,href:`#--extract-source-location`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`소스 파일에서 메시지 위치에 대한 메타데이터를 추출할지 여부입니다. `,n.jsx(r.code,{children:`true`}),`이면 추출된 각 메시지 설명자에 `,n.jsx(r.code,{children:`file`}),`, `,n.jsx(r.code,{children:`start`}),`, `,n.jsx(r.code,{children:`end`}),` 필드가 포함됩니다. (기본값: `,n.jsx(r.code,{children:`false`}),`)`]}),`
`,n.jsxs(r.h3,{id:`--additional-component-names-comma-separated-names`,children:[n.jsx(r.code,{children:`--additional-component-names [comma-separated-names]`}),n.jsx(r.a,{className:`header-link`,href:`#--additional-component-names-comma-separated-names`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`메시지를 추출할 추가 컴포넌트 이름입니다. 예: `,n.jsx(r.code,{children:`CustomButton,TranslatableText`}),`.`]}),`
`,n.jsxs(r.p,{children:[`이 옵션은 react-intl 기능이 내장된 래퍼 컴포넌트를 만들 때 유용합니다. 예를 들어 내부적으로 `,n.jsx(r.code,{children:`formatMessage`}),`를 사용하는 사용자 지정 버튼 컴포넌트가 있다면 다음과 같습니다.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Your wrapper component - must accept same props as FormattedMessage`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`CustomButton`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` description`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` values`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` onClick`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`useIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`button`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`onClick`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`onClick`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` description`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`button`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Usage - this will be extracted when using --additional-component-names`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`;`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`CustomButton`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`  `,n.jsx(r.span,{className:`token attr-name`,children:`defaultMessage`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`Click me`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`  `,n.jsx(r.span,{className:`token attr-name`,children:`description`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`Button text`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`  `,n.jsx(r.span,{className:`token attr-name`,children:`onClick`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`handleClick`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token tag`,children:n.jsx(r.span,{className:`token punctuation`,children:`/>`})}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`사용법:`})}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx}"`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  --out-file messages.json `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  --additional-component-names CustomButton,TranslatableText
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`참고`}),`: 기본적으로 변수 별칭이 동작하도록 `,n.jsx(r.code,{children:`FormattedMessage`}),`가 `,n.jsx(r.code,{children:`moduleSourceName`}),`에서 import되었는지 확인합니다. 이 옵션은 그런 확인을 하지 않으므로 덜 안전합니다. 지정된 이름을 가진 컴포넌트는 어디에서 import되었는지와 관계없이 모두 처리됩니다.`]}),`
`,n.jsxs(r.p,{children:[`자동 ID 생성 기능을 갖춘 래퍼 컴포넌트 작성에 대한 전체 가이드는 `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`래퍼 컴포넌트 가이드`}),`를 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`--additional-function-names-comma-separated-names`,children:[n.jsx(r.code,{children:`--additional-function-names [comma-separated-names]`}),n.jsx(r.a,{className:`header-link`,href:`#--additional-function-names-comma-separated-names`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`메시지를 추출할 추가 함수 이름입니다. 예: `,n.jsx(r.code,{children:`t,$formatMessage`}),`.`]}),`
`,n.jsxs(r.p,{children:[`이 옵션은 `,n.jsx(r.code,{children:`formatMessage`}),`를 감싸는 사용자 지정 함수 래퍼를 만들거나 더 짧은 별칭을 사용하려는 경우에 유용합니다. 예:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Custom translation hook - wrapper must match formatMessage signature`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`useTranslation`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`useIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`t`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`descriptor`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`descriptor`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`t`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Usage - this will be extracted when using --additional-function-names`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`MyComponent`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`t`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`useTranslation`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token function`,children:`t`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello world'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` description`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Greeting'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`사용법:`})}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx}"`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  --out-file messages.json `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  --additional-function-names t,`,n.jsx(r.span,{className:`token variable`,children:`$formatMessage`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`자동 ID 생성 기능을 갖춘 함수 래퍼 작성에 대한 전체 가이드는 `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`래퍼 컴포넌트 가이드`}),`를 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`--ignore-files`,children:[n.jsx(r.code,{children:`--ignore [files]`}),n.jsx(r.a,{className:`header-link`,href:`#--ignore-files`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`번역을 추출하지 `,n.jsx(r.strong,{children:`않을`}),` glob 경로 목록입니다.`]}),`
`,n.jsxs(r.h3,{id:`--throws`,children:[n.jsx(r.code,{children:`--throws`}),n.jsx(r.a,{className:`header-link`,href:`#--throws`,children:`#`})]}),`
`,n.jsx(r.p,{children:`배치에 포함된 파일을 확인, 순회 또는 처리하지 못했을 때 예외를 발생시킬지 여부입니다.`}),`
`,n.jsxs(r.p,{children:[`두 CLI 모두 `,n.jsx(r.code,{children:`EMFILE`}),`을 포함한 입력 읽기 오류가 발생하면 항상 실패하며,
기존 출력 카탈로그를 변경하지 않습니다. `,n.jsx(r.code,{children:`--throws`}),`를 사용하면 메시지 처리
오류도 치명적 오류가 됩니다. 이 옵션이 없으면 읽을 수 있는 파일의 유효한 메시지는 유지됩니다.`]}),`
`,n.jsxs(r.p,{children:[`Node.js 추출은 Rayon의 기본값과 마찬가지로 동시 파일 읽기 수를 사용 가능한 CPU 수로
제한합니다. 이 제한을 재정의하려면 `,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),`를 양의 정수로 설정하세요.
0이나 유효하지 않은 값은 기본값을 사용합니다.`]}),`
`,n.jsxs(r.h3,{id:`--pragma-pragma`,children:[n.jsx(r.code,{children:`--pragma [pragma]`}),n.jsx(r.a,{className:`header-link`,href:`#--pragma-pragma`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`특정 사용자 지정 pragma를 추가로 파싱합니다. 이를 통해 특정 파일에 `,n.jsx(r.code,{children:`project`}),` 같은 메타데이터를 태그로 지정할 수 있습니다. 예를 들어 다음 파일에서`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// @intl-meta project:my-custom-project`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`defaultMessage`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`foo`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`id`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`bar`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{pragma: "intl-meta"}`}),` 옵션을 사용하면 `,n.jsx(r.code,{children:`// @intl-meta project:my-custom-project`}),`를 파싱하여 결과 파일에 `,n.jsx(r.code,{children:`{project: 'my-custom-project'}`}),`를 기록합니다.`]}),`
`,n.jsxs(r.h3,{id:`--preserve-whitespace`,children:[n.jsx(r.code,{children:`--preserve-whitespace`}),n.jsx(r.a,{className:`header-link`,href:`#--preserve-whitespace`,children:`#`})]}),`
`,n.jsx(r.p,{children:`출력에서 공백과 줄바꿈을 유지할지 여부입니다. 연속된 공백과 줄바꿈은 스타일링 목적으로 남용되는 경우가 많아 일반적으로 제거합니다.`}),`
`,n.jsxs(r.h3,{id:`--flatten`,children:[n.jsx(r.code,{children:`--flatten`}),n.jsx(r.a,{className:`header-link`,href:`#--flatten`,children:`#`})]}),`
`,n.jsx(r.p,{children:`선택자를 끌어올리고 문장을 최대한 평탄화할지 여부입니다. 예:`}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`I have {count, plural, one{a dog} other{many dogs}}
`})})}),`
`,n.jsx(r.p,{children:`위 메시지는 다음과 같이 변환됩니다.`}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`{count, plural, one{I have a dog} other{I have many dogs}}
`})})}),`
`,n.jsxs(r.p,{children:[`복수형 `,n.jsx(r.code,{children:`#`}),` 범위와 오프셋은 유지됩니다. 선택자를 끌어올리면 `,n.jsx(r.code,{children:`#`}),`이 출력하는 숫자가 바뀌는 경우에는
일부 선택자가 중첩된 상태로 남습니다.`]}),`
`,n.jsx(r.p,{children:`조각난 문장은 번역가가 다루기 어렵기 때문에 가능한 한 많은 완전한
문장을 제공하는 것이 목표입니다.`}),`
`,n.jsxs(r.h2,{id:`검증`,children:[`검증`,n.jsx(r.a,{className:`header-link`,href:`#검증`,children:`#`})]}),`
`,n.jsx(r.p,{children:`번역 파일을 검증하여 키가 번역되었는지, 메시지가 원본 로케일과 구조적으로 호환되는지 확인합니다.`}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` run formatjs verify `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`options`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),`translationFiles`,n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` formatjs verify `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`options`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),`translationFiles`,n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]})})})})]}),`
`,n.jsxs(r.h3,{id:`--source-locale-sourcelocale`,children:[n.jsx(r.code,{children:`--source-locale <sourceLocale>`}),n.jsx(r.a,{className:`header-link`,href:`#--source-locale-sourcelocale`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`비교에 사용할 원본 로케일입니다. 로케일별 JSON에는 일치하는
`,n.jsx(r.code,{children:`<sourceLocale>.json`}),` 파일이 필요합니다. Apple 모드는 각 카탈로그의
`,n.jsx(r.code,{children:`sourceLanguage`}),`에서 원본 로케일을 추론하며, 명시적으로 지정한 값은 이와 일치해야 합니다.`]}),`
`,n.jsxs(r.h3,{id:`--missing-keys`,children:[n.jsx(r.code,{children:`--missing-keys`}),n.jsx(r.a,{className:`header-link`,href:`#--missing-keys`,children:`#`})]}),`
`,n.jsx(r.p,{children:`알려진 대상 로케일에서 누락된 키를 검사합니다. 번역 상태를 검사하거나
텍스트가 번역되었는지 판단하지는 않습니다.`}),`
`,n.jsxs(r.h3,{id:`--structural-equality`,children:[n.jsx(r.code,{children:`--structural-equality`}),n.jsx(r.a,{className:`header-link`,href:`#--structural-equality`,children:`#`})]}),`
`,n.jsx(r.p,{children:`원본 로케일과 대상 로케일 간 메시지의 구조적 동등성을 검사할지 여부입니다. 번역을 포맷할 수 있고 누락된 토큰이 없는지 확인합니다.`}),`
`,n.jsxs(r.h3,{id:`--message-syntax-syntax`,children:[n.jsx(r.code,{children:`--message-syntax <syntax>`}),n.jsx(r.a,{className:`header-link`,href:`#--message-syntax-syntax`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`--structural-equality`}),`에 사용할 문법으로 `,n.jsx(r.code,{children:`icu`}),`(기본값), `,n.jsx(r.code,{children:`java-printf`}),`, `,n.jsx(r.code,{children:`apple-printf`}),`, `,n.jsx(r.code,{children:`android`}),` 중 하나를
선택합니다. npm CLI와 Rust 바이너리는 모두 동일한 Rust printf
검증기를 사용합니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`formatjs verify `,n.jsx(r.span,{className:`token string`,children:`"lang/*.json"`}),` --source-locale en `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  --message-syntax java-printf --structural-equality --missing-keys --extra-keys
`})]})}),`
`,n.jsxs(r.p,{children:[`Java printf 검증은 원본 또는 대상 메시지의 잘못된 문법,
확인된 인수 인덱스의 누락/초과, 변경된 인수 요구 사항을 거부합니다.
예를 들어 `,n.jsx(r.code,{children:`%s %d`}),`와 `,n.jsx(r.code,{children:`%2$d %1$s %<s`}),`는 일치하지만, `,n.jsx(r.code,{children:`%1$d`}),`는 첫 번째 인수가
호환되지 않고 두 번째 인수가 누락되어 실패합니다. 진단에는
로케일과 메시지 ID가 포함됩니다.`]}),`
`,n.jsxs(r.p,{children:[`각 인수의 변환 요구 사항 집합은 일치해야 합니다. 순서 변경,
반복 참조, 대문자 변형, 호환되는 숫자/날짜 표시
변경은 허용됩니다. 문자열, 불리언, 해시, 문자, 정수, 부동 소수점,
날짜/시간 용도는 서로 구분됩니다. `,n.jsx(r.code,{children:`%#s`}),`, 부호 있는 8진수/16진수 플래그,
16진수 부동 소수점은 더 좁은 요구 사항을 가집니다. 런타임 Java 타입/값과
날짜 필드는 추론하지 않습니다.`]}),`
`,n.jsxs(r.p,{children:[`입력은 문자열 리프로 이루어진 JSON이며, 선택적으로 중첩될 수 있습니다. 이 모드는
Android XML을 읽지 않습니다. 검증 전에 리소스 XML을 디코딩하고, `,n.jsx(r.code,{children:`formatted="false"`}),`를 건너뛰고, 각 복수형
또는 배열 항목을 독립적으로 포맷되는 메시지로 내보내세요.`]}),`
`,n.jsxs(r.p,{children:[`Apple 모드는 Xcode `,n.jsx(r.code,{children:`.xcstrings`}),` 카탈로그와 네이티브 `,n.jsx(r.code,{children:`.strings`}),` / `,n.jsx(r.code,{children:`.stringsdict`}),` 리소스를 허용합니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`formatjs verify `,n.jsx(r.span,{className:`token string`,children:`"Resources/**/*.xcstrings"`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  --message-syntax apple-printf --structural-equality --missing-keys
`})]})}),`
`,n.jsxs(r.p,{children:[`각 파일에는 자체 로케일이 포함되어 있습니다. 원본 언어는 `,n.jsx(r.code,{children:`sourceLanguage`}),`에서 가져오며,
선택적인 `,n.jsx(r.code,{children:`--source-locale`}),`은 이와 일치해야 합니다. 원본 값은 명시적인 원본
현지화가 있으면 이를 사용하고, 없으면 문자열 키를 사용합니다. 카탈로그 경로는 별도의 문자열 테이블에 있는
키를 서로 독립적으로 유지합니다.`]}),`
`,n.jsxs(r.p,{children:[`검증은 중첩된 기기/복수형 변형과 이름 있는 치환을 다룹니다.
`,n.jsx(r.code,{children:`%#@name@`}),`은 해당 치환의 `,n.jsx(r.code,{children:`argNum`}),`과 `,n.jsx(r.code,{children:`formatSpecifier`}),`를 통해 확인되며,
분기 안의 `,n.jsx(r.code,{children:`%arg`}),`는 해당 인수를 사용합니다. 로케일의 복수형 범주는 다를 수 있으며,
선택자 플레이스홀더는 생략할 수 있습니다. 다른 플레이스홀더는
해당되는 각 분기 또는 이를 둘러싼 텍스트에 남아 있어야 합니다.`]}),`
`,n.jsxs(r.p,{children:[`객체(`,n.jsx(r.code,{children:`%@`}),`), 바이트 문자열(`,n.jsx(r.code,{children:`%s`}),`), UTF-16(`,n.jsx(r.code,{children:`%C`}),`, `,n.jsx(r.code,{children:`%S`}),`), 포인터, 정수
부호/길이, 부동 소수점, 동적 너비/정밀도 요구 사항은 서로
구분됩니다. 순서 변경과 재사용은 동작하지만, `,n.jsx(r.code,{children:`%ld`}),`가 `,n.jsx(r.code,{children:`%d`}),`로 바뀌거나 `,n.jsx(r.code,{children:`%@`}),`가 `,n.jsx(r.code,{children:`%s`}),`로 바뀌면
실패합니다. ABI 크기가 같다고 해서 선언된 타입이 서로 다른 경우 상호 교환할 수 있는 것은 아닙니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`--missing-keys`}),`는 `,n.jsx(r.code,{children:`shouldTranslate: false`}),`를 건너뛰고, 제공된 모든 카탈로그에서
알려진 대상 로케일을 검사합니다. 대상 로케일은 카탈로그
현지화에서 추론됩니다. 카탈로그는 이미 모든 로케일에서 하나의
키 집합을 공유하므로 `,n.jsx(r.code,{children:`--extra-keys`}),`는 검사를 추가하지 않습니다. 번역 상태 메타데이터는 완전성 검사가 아닙니다.`]}),`
`,n.jsx(r.p,{children:`카탈로그에는 명시적인 포맷팅 플래그가 없습니다. 원본 인수 형식 지정자나
치환 메타데이터로 포맷된 메시지를 식별하며, 일반 퍼센트 기호는
리터럴로 유지됩니다. 퍼센트 뒤에 공백이 오는 것만으로는 포맷팅 의도가 성립하지 않습니다.
이 추론으로 모든 리터럴과 포맷 문자열을 구분할 수는 없습니다.`}),`
`,n.jsxs(r.p,{children:[`버전 `,n.jsx(r.code,{children:`1.0`}),`과 `,n.jsx(r.code,{children:`1.1`}),`을 허용합니다. 포맷된 메시지에서는 여러
숫자 인수가 있는 모호한 루트 복수형 선택자, 중첩된 이름 있는 치환, 알 수 없는 변형 축, `,n.jsx(r.code,{children:`%n`}),`,
로깅 개인정보 보호 문법을 거부합니다. Apple 모드에서는 플랫 JSON을
지원하지 않습니다. 검증은 메타데이터나 번역 상태를 변경하지 않고 카탈로그를 읽습니다.
네이티브 리소스 파일의 경우:`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`formatjs verify `,n.jsx(r.span,{className:`token string`,children:`'Resources/**/*.strings*'`}),` --source-locale en `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  --message-syntax apple-printf --structural-equality --missing-keys --extra-keys
`})]})}),`
`,n.jsxs(r.p,{children:[`네이티브 파일은 `,n.jsx(r.code,{children:`<locale>.lproj`}),` 디렉터리를 사용하며 `,n.jsx(r.code,{children:`--source-locale`}),`이 필요합니다.
키의 범위는 리소스 디렉터리와 테이블 이름으로 정해지며, 하나의 테이블에 대한 `,n.jsx(r.code,{children:`.strings`}),`와 `,n.jsx(r.code,{children:`.stringsdict`}),`는
함께 검증됩니다. Foundation과 마찬가지로 복수형 항목은 일치하는 일반 폴백보다 우선합니다.
한 파일 안의 중복 키는 오류입니다.
빈 로케일 파일도 포함해 해당 테이블의 원본 로케일을 기준으로 누락된 키와 추가된 키를 검사합니다.
다른 테이블에만 있는 로케일은 이 테이블의 누락 키 검사 대상이 아닙니다.`]}),`
`,n.jsxs(r.p,{children:[`텍스트 리소스는 선택적 BOM이 있는 UTF-8과 BOM이 표시된 UTF-16, 따옴표로 묶은
문자열과 묶지 않은 문자열, 주석, Unicode/8진수 이스케이프, XML plist 딕셔너리를 지원합니다.
파서는 설명을 보존하며 중복 필드와 잘못된 입력을 거부합니다.
복수형 규칙에는 `,n.jsx(r.code,{children:`NSStringPluralRuleType`}),`, 인수 타입, 이름 있는 포맷
참조, `,n.jsx(r.code,{children:`other`}),`가 필요합니다. 인수 소유권은 기존 Apple
printf 검증기로 검사합니다. 바이너리 plist와 복수형이 아닌 stringsdict 규칙은 지원되지 않습니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/tooling/rust-apple-printf-parser`,children:`Apple printf 파서`}),`를 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`--extra-keys`,children:[n.jsx(r.code,{children:`--extra-keys`}),n.jsx(r.a,{className:`header-link`,href:`#--extra-keys`,children:`#`})]}),`
`,n.jsx(r.p,{children:`원본 로케일에는 없지만 대상 로케일에는 있는 키를 검사할지 여부입니다. 번역 파일에 오래되었거나 사용되지 않는 키가 포함되지 않도록 보장합니다.`}),`
`,n.jsxs(r.h2,{id:`린팅`,children:[`린팅`,n.jsx(r.a,{className:`header-link`,href:`#린팅`,children:`#`})]}),`
`,n.jsx(i,{type:`info`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs lint`}),`는 `,n.jsx(r.a,{href:`/docs/rust/linter`,children:n.jsx(r.code,{children:`formatjs_linter`})}),` 크레이트로 구동되는
`,n.jsx(r.a,{href:`#%EB%84%A4%EC%9D%B4%ED%8B%B0%EB%B8%8C-cli-rust`,children:`네이티브 Rust CLI`}),`(`,n.jsx(r.code,{children:`formatjs_cli`}),`)에서 사용할 수
있습니다.`]})}),`
`,n.jsxs(r.p,{children:[`Rayon으로 병렬화하여, `,n.jsx(r.a,{href:`/docs/tooling/linter#%EC%82%AC%EC%9A%A9-%EA%B0%80%EB%8A%A5%ED%95%9C-%EA%B7%9C%EC%B9%99`,children:n.jsx(r.code,{children:`eslint-plugin-formatjs`})}),`의 26개 규칙 전체에 걸쳐
JavaScript 및 TypeScript(`,n.jsx(r.code,{children:`js`}),`, `,n.jsx(r.code,{children:`jsx`}),`, `,n.jsx(r.code,{children:`ts`}),`, `,n.jsx(r.code,{children:`tsx`}),`, `,n.jsx(r.code,{children:`mjs`}),`, `,n.jsx(r.code,{children:`cjs`}),`, `,n.jsx(r.code,{children:`mts`}),`,
`,n.jsx(r.code,{children:`cts`}),`) 소스 파일의 FormatJS 및 ICU MessageFormat 문제를 린트합니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Lint with the recommended preset (default)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs lint `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx}"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Lint with the strict preset and apply autofixes in place`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs lint `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,tsx}"`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`--preset`}),` strict `,n.jsx(r.span,{className:`token parameter variable`,children:`--fix`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Lint using an ESLint / .oxlintrc.json-style JSON config`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs lint src `,n.jsx(r.span,{className:`token parameter variable`,children:`--config`}),` .formatjsrc.json `,n.jsx(r.span,{className:`token parameter variable`,children:`--fix`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# List all supported rule names`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`formatjs lint --list-rules
`})]})}),`
`,n.jsxs(r.h3,{id:`옵션`,children:[`옵션`,n.jsx(r.a,{className:`header-link`,href:`#옵션`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`옵션`}),n.jsx(r.th,{children:`설명`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--preset <recommended|strict>`})}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`--config`}),`를 생략했을 때 사용할 내장 규칙 프리셋입니다(기본값: `,n.jsx(r.code,{children:`recommended`}),`).`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--config <PATH>`})}),n.jsxs(r.td,{children:[`JSON lint 설정 파일(`,n.jsx(r.code,{children:`rules`}),`, `,n.jsx(r.code,{children:`settings.formatjs`}),`, `,n.jsx(r.code,{children:`ignorePatterns`}),`, `,n.jsx(r.code,{children:`overrides`}),`)의 경로입니다.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--tsconfig <PATH>`})}),n.jsxs(r.td,{children:[`타입 기반 린팅에 사용할 `,n.jsx(r.code,{children:`tsconfig.json`}),`의 명시적 경로입니다(지정하지 않으면 자동 탐색).`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--no-type-aware`})}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`tsrs`}),` 타입 기반 린팅을 비활성화하고 구문 검사만 실행합니다.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--fix`})}),n.jsx(r.td,{children:`자동 수정이 가능한 문제를 원본 파일에서 직접 수정합니다(문제가 없어질 때까지 최대 10회 반복 실행).`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--format <text|json>`})}),n.jsxs(r.td,{children:[`진단의 출력 형식입니다(기본값: `,n.jsx(r.code,{children:`text`}),`).`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--ignore <GLOB>`})}),n.jsx(r.td,{children:`제외할 glob 패턴입니다(반복 지정 가능).`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--additional-component-names`})}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`FormattedMessage`}),` 외에 추가로 린트할 컴포넌트 이름(쉼표로 구분)입니다.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--additional-function-names`})}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`formatMessage`}),`, `,n.jsx(r.code,{children:`$formatMessage`}),`, `,n.jsx(r.code,{children:`$t`}),` 외에 추가로 린트할 함수 이름(쉼표로 구분)입니다.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--ignore-tag`})}),n.jsx(r.td,{children:`ICU 메시지를 파싱할 때 HTML/XML 태그를 문자열 리터럴로 취급합니다.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`--list-rules`})}),n.jsxs(r.td,{children:[`지원되는 26개 규칙 이름을 모두 출력하고(`,n.jsx(r.code,{children:`--format`}),` 적용) 종료합니다.`]})]})]})]}),`
`,n.jsxs(r.h3,{id:`타입-기반-린팅`,children:[`타입 기반 린팅`,n.jsx(r.a,{className:`header-link`,href:`#타입-기반-린팅`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs lint`}),`는 Rust에서 `,n.jsx(r.code,{children:`tsrs`}),`를 직접 실행하는 타입 기반 린팅이 `,n.jsx(r.strong,{children:`기본으로 활성화`}),`되어 있습니다(Node.js나 `,n.jsx(r.code,{children:`tsc`}),` 하위 프로세스 불필요). 입력 파일에서 상위 디렉터리로 올라가 가장 가까운 `,n.jsx(r.code,{children:`tsconfig.json`}),`을 자동 탐색하거나 `,n.jsx(r.code,{children:`--tsconfig <PATH>`}),`로 지정한 경로를 사용합니다. `,n.jsx(r.code,{children:`tsconfig.json`}),`을 찾지 못하거나 `,n.jsx(r.code,{children:`--no-type-aware`}),`를 전달하면 구문 검사 전용 모드로 안전하게 폴백합니다.`]}),`
`,n.jsx(r.p,{children:`해석된 TypeScript 타입 정보를 활용하는 규칙:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`enforce-message-types`})}),`: ICU 플레이스홀더에 전달된 값 표현식이 예상 런타임 타입(`,n.jsx(r.code,{children:`number`}),`, `,n.jsx(r.code,{children:`Date`}),`, `,n.jsx(r.code,{children:`string`}),` 등)과 일치하는지 검증합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`enforce-placeholders`})}),`: 타입이 지정된 `,n.jsx(r.code,{children:`values`}),` 객체와 스프레드를 해석해 필수 ICU 플레이스홀더가 제공되었는지 확인합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`no-literal-string-in-jsx`})}),`: 해석된 TypeScript 타입이 비어 있지 않은 문자열 리터럴인 표현식을 보고합니다.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`no-literal-string-in-object`})}),`: 해석된 TypeScript 타입이 비어 있지 않은 문자열 리터럴인 객체 속성 값을 보고합니다.`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`설정-파일`,children:[`설정 파일`,n.jsx(r.a,{className:`header-link`,href:`#설정-파일`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`--config`}),`는 `,n.jsx(r.code,{children:`formatjs/*`}),` 규칙 키, `,n.jsx(r.code,{children:`settings.formatjs`}),`, `,n.jsx(r.code,{children:`ignorePatterns`}),`, 경로별 `,n.jsx(r.code,{children:`overrides`}),`를 포함하는
ESLint / `,n.jsx(r.code,{children:`.oxlintrc.json`}),` 호환 JSON을 받습니다.`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"settings"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token property`,children:`"additionalComponentNames"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"CustomFormattedMessage"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token property`,children:`"additionalFunctionNames"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"t"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"ignorePatterns"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"**/__generated__/**"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"rules"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/enforce-default-message"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"error"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`"literal"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/enforce-description"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"error"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/enforce-id"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token string`,children:`"error"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token property`,children:`"idInterpolationPattern"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"[sha512:contenthash:base64:10]"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"error"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"overrides"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token property`,children:`"files"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"**/*.test.{ts,tsx}"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token property`,children:`"rules"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token property`,children:`"formatjs/no-literal-string-in-jsx"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"off"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`인라인-억제-주석`,children:[`인라인 억제 주석`,n.jsx(r.a,{className:`header-link`,href:`#인라인-억제-주석`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs-disable*`}),` 지시문으로 개별 규칙이나 모든 규칙을 인라인으로 억제할 수 있습니다
(마이그레이션을 위해 `,n.jsx(r.code,{children:`formatjs/*`}),` 규칙을 대상으로 하는 `,n.jsx(r.code,{children:`oxlint-disable*`}),` 및 `,n.jsx(r.code,{children:`eslint-disable*`}),` 주석도
지원됩니다).`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// formatjs-disable-next-line formatjs/no-literal-string-in-jsx`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`;`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`BrandName`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* formatjs-disable formatjs/enforce-description */`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Temporary string'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`/* formatjs-enable formatjs/enforce-description */`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`전체 규칙 설명과 옵션은
`,n.jsx(r.a,{href:`/docs/tooling/linter#%EC%82%AC%EC%9A%A9-%EA%B0%80%EB%8A%A5%ED%95%9C-%EA%B7%9C%EC%B9%99`,children:`lint 규칙 레퍼런스`}),`를 참고하세요. Rust 도구나 OXC 기반 린터에
린터를 내장하려면
`,n.jsx(r.a,{href:`/docs/rust/linter`,children:n.jsx(r.code,{children:`formatjs_linter`})}),`를 참고하세요.`]}),`
`,n.jsxs(r.h2,{id:`컴파일`,children:[`컴파일`,n.jsx(r.a,{className:`header-link`,href:`#컴파일`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs extract`}),`로 추출한 파일을 `,n.jsx(r.a,{href:`/docs/react-intl`,children:`react-intl`}),`에서 사용할 수 있는
JSON 파일로 컴파일합니다. 이 과정에서 ICU 메시지 검증도 수행합니다. 자세한 내용은 `,n.jsx(r.a,{href:`/docs/getting-started/message-distribution`,children:`메시지 배포`}),`를 참고하세요.`]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` run compile -- `,n.jsx(r.span,{className:`token parameter variable`,children:`--help`}),`
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` compile `,n.jsx(r.span,{className:`token parameter variable`,children:`--help`}),`
`]})})})})]}),`
`,n.jsxs(r.h3,{id:`--format-name-or-path`,children:[n.jsx(r.code,{children:`--format <name-or-path>`}),n.jsx(r.a,{className:`header-link`,href:`#--format-name-or-path`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`컴파일할 수 있도록 `,n.jsx(r.code,{children:`<translation_file>`}),`을 `,n.jsx(r.code,{children:`Record<string, string>`}),`으로 변환하는 내장 포매터 이름입니다. 내장 포매터 이름은 `,n.jsx(r.code,{children:`default`}),`, `,n.jsx(r.code,{children:`simple`}),`, `,n.jsx(r.code,{children:`transifex`}),`, `,n.jsx(r.code,{children:`smartling`}),`, `,n.jsx(r.code,{children:`lokalise`}),`, `,n.jsx(r.code,{children:`crowdin`}),`입니다.`]}),`
`,n.jsxs(r.p,{children:[`사용자 지정 포매터 파일 경로를 전달하는 방식은 지원 중단되었으며 경고가 출력됩니다. 이 파일은 다음 시그니처를 가진 `,n.jsx(r.code,{children:`compile`}),`이라는 함수를 export해야 합니다.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`CompileFn`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token constant`,children:`T`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Record`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token operator`,children:`>>`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  msgs`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token constant`,children:`T`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Record`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`이 방식은 예전에 TMS 전용 포맷을 react-intl 포맷으로 다시 변환할 때 유용했습니다. `,n.jsx(r.code,{children:`formatjs compile`}),`을 실행하기 전에 내장 포매터 이름을 사용하거나 번역 파일을 전처리하는 것을 권장합니다.`]}),`
`,n.jsxs(r.p,{children:[`예제는 `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/packages/cli-lib/formatters`,children:`내장 포매터`}),`를 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`--out-file-output`,children:[n.jsx(r.code,{children:`--out-file <output>`}),n.jsx(r.a,{className:`header-link`,href:`#--out-file-output`,children:`#`})]}),`
`,n.jsx(r.p,{children:`컴파일된 메시지가 담길 대상 파일입니다.`}),`
`,n.jsxs(r.h3,{id:`--out-folder-path`,children:[n.jsx(r.code,{children:`--out-folder <path>`}),n.jsx(r.a,{className:`header-link`,href:`#--out-folder-path`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`번역 파일을 하나의 출력으로 병합하지 않고, 파일 이름을 유지한 채 각각 이 폴더에 컴파일합니다. 파일 이름은 고유해야 합니다. 내장 포매터가 필요하며 `,n.jsx(r.code,{children:`--out-file`}),`과 함께 사용할 수 없습니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`formatjs compile lang/fr.json lang/de.json --out-folder dist/lang --source-catalog lang/en.json
`})})}),`
`,n.jsxs(r.h3,{id:`--source-catalog-path`,children:[n.jsx(r.code,{children:`--source-catalog <path>`}),n.jsx(r.a,{className:`header-link`,href:`#--source-catalog-path`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs extract`}),`의 출력과 같은 소스 카탈로그의 경로입니다. 이 파일에 ID가 없는 메시지는 컴파일 전에 제외되므로, 오래된 번역이 배포되거나 빌드를 실패하게 만들지 않습니다. 최상위 키만 읽으므로 소스 카탈로그는 번역 파일과 다른 포맷을 사용할 수 있습니다.`]}),`
`,n.jsxs(r.h3,{id:`--ast`,children:[n.jsx(r.code,{children:`--ast`}),n.jsx(r.a,{className:`header-link`,href:`#--ast`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`메시지를 단순 문자열 대신 AST로 컴파일할지 여부입니다. `,n.jsx(r.a,{href:`/docs/guides/advanced-usage`,children:`고급 사용법`}),`을 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`--pseudo-locale-pseudolocale`,children:[n.jsx(r.code,{children:`--pseudo-locale <pseudoLocale>`}),n.jsx(r.a,{className:`header-link`,href:`#--pseudo-locale-pseudolocale`,children:`#`})]}),`
`,n.jsx(r.p,{children:`메시지를 대신 의사 로케일로 컴파일할지 여부입니다. 사용 가능한 의사 로케일은 다음과 같습니다.`}),`
`,n.jsxs(r.p,{children:[`영어 메시지 `,n.jsx(r.code,{children:`my name is {name}`}),`이 주어졌을 때`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`로케일`}),n.jsx(r.th,{children:`메시지`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`xx-LS`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`my name is {name}SSSSSSSSSSSSSSSSSSSSSSSSS`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`xx-AC`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`MY NAME IS {name}`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`xx-HA`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`[javascript]my name is {name}`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`en-XA`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`[ḿẏ ƞȧȧḿḗḗ īş {name}]`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`en-XB`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`‮ɯʎ uɐɯǝ ıs {name}‬`})})]})]})]}),`
`,n.jsxs(i,{type:`caution`,children:[n.jsx(r.code,{children:`--ast`}),`가 필요합니다`]}),`
`,n.jsxs(r.h2,{id:`단일-스크립트로-추출-및-컴파일`,children:[`단일 스크립트로 추출 및 컴파일`,n.jsx(r.a,{className:`header-link`,href:`#단일-스크립트로-추출-및-컴파일`,children:`#`})]}),`
`,n.jsx(r.p,{children:`환경에 따라서는 중간 단계의 추출 메시지 파일 포맷을 사용하지 않고, react-intl에서 바로 사용할 수 있는 파일로 메시지를 추출하고 싶을 수 있습니다. 이는 기본 메시지를 사용하는 원본 언어용 파일을 빠르고 쉽게 만들 때 유용합니다. 또한 컴파일된 파일을 다루는 데 가장 적합한 번역 관리 시스템(TMS)을 사용하는 경우에도 유용합니다. 컴파일된 파일에는 메시지 설명이 포함되지 않으므로 번역가가 작업하기 더 어렵다는 점에 유의하세요. 이상적으로는 TMS에 맞는 파일 포맷으로 메시지를 추출하는 데 사용할 수 있는 사용자 지정 포매터를 찾거나 작성하는 것이 좋습니다.`}),`
`,n.jsxs(r.p,{children:[`단일 스크립트로 추출과 컴파일을 수행하려면 다음 예제처럼 `,n.jsx(r.code,{children:`package.json`}),`에 스크립트를 설정하면 됩니다.`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token property`,children:`"scripts"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"extract"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"formatjs extract"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"compile"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"formatjs compile"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"extract-compile"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"formatjs extract 'src/**/*.ts*' --out-file temp.json --flatten --id-interpolation-pattern '[sha512:contenthash:base64:6]' && formatjs compile 'temp.json' --out-file lang/en.json && rm temp.json"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`스크립트-분석`,children:[`스크립트 분석`,n.jsx(r.a,{className:`header-link`,href:`#스크립트-분석`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`extract-compile`}),` 예제 스크립트는 차례로 수행되는 세 가지 작업으로 구성됩니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`'src/**/*.ts*'`}),` --out-file temp.json `,n.jsx(r.span,{className:`token parameter variable`,children:`--flatten`}),` --id-interpolation-pattern `,n.jsx(r.span,{className:`token string`,children:`'[sha512:contenthash:base64:6]'`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`첫 번째 스크립트는 `,n.jsx(r.code,{children:`src`}),`의 하위 폴더에 있는 모든 TypeScript 파일에서 메시지를 추출합니다. `,n.jsx(r.code,{children:`--ignore myFolder/myFile.ts`}),`처럼 스크립트에서 오류나 경고를 일으킬 수 있는 특정 파일은 무시해야 할 수도 있습니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs compile `,n.jsx(r.span,{className:`token string`,children:`'temp.json'`}),` --out-file lang/en.json
`]})})}),`
`,n.jsxs(r.p,{children:[`두 번째 스크립트는 `,n.jsx(r.code,{children:`temp.json`}),`의 메시지를 `,n.jsx(r.code,{children:`lang/en.json`}),` 파일로 컴파일합니다. 이 파일은 react-intl에서 바로 사용할 수 있습니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`rm`}),` temp.json
`]})})}),`
`,n.jsxs(r.p,{children:[`마지막 스크립트는 추출된 `,n.jsx(r.code,{children:`temp.json`}),` 파일을 삭제합니다. 이 파일을 유지하고 싶다면 스크립트에서 이 부분을 제거해도 됩니다.`]}),`
`,n.jsxs(r.h3,{id:`결과-파일`,children:[`결과 파일`,n.jsx(r.a,{className:`header-link`,href:`#결과-파일`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`다음은 추출된 파일 포맷(기본 포매터 사용)과 컴파일된 파일 포맷의 차이를 보여 줍니다. 위 스크립트에서 `,n.jsx(r.code,{children:`temp.json`}),`은 추출된 파일이고 `,n.jsx(r.code,{children:`en.json`}),`은 컴파일된 파일입니다.`]}),`
`,n.jsxs(s,{groupId:`json`,defaultValue:`extracted`,values:[{label:`추출된 메시지`,value:`extracted`},{label:`컴파일된 메시지`,value:`compiled`}],children:[n.jsx(o,{value:`extracted`,children:n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"hak27d"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"defaultMessage"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Control Panel"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"description"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"title of control panel section"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"haqsd"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"defaultMessage"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Delete user {name}"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"description"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"delete button"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"19hjs"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"defaultMessage"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"New Password"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"description"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"placeholder text"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"explicit-id"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"defaultMessage"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Confirm Password"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"description"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"placeholder text"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})})}),n.jsx(o,{value:`compiled`,children:n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"hak27d"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Control Panel"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"haqsd"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Delete user {name}"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"19hjs"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"New Password"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"explicit-id"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Confirm Password"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})})})]}),`
`,n.jsxs(r.h2,{id:`폴더-컴파일`,children:[`폴더 컴파일`,n.jsx(r.a,{className:`header-link`,href:`#폴더-컴파일`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs extract`}),`로 추출한 파일이 있는 폴더를 react-intl에서 사용할 수 있는 JSON 파일이 담긴 폴더로 일괄 컴파일합니다. 이 과정에서 ICU 메시지 검증도 수행합니다. 자세한 내용은 `,n.jsx(r.a,{href:`/docs/getting-started/message-distribution`,children:`메시지 배포`}),`를 참고하세요.`]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` run formatjs compile-folder `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`options`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),`folder`,n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),`outFolder`,n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` formatjs compile-folder `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`options`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),`folder`,n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),`outFolder`,n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]})})})})]}),`
`,n.jsxs(r.p,{children:[`폴더 구조는 `,n.jsx(r.code,{children:`<folder>/<locale>.json`}),` 형태여야 하며, 출력은 `,n.jsx(r.code,{children:`<outFolder>/<locale>.json`}),`이 됩니다.`]}),`
`,n.jsxs(r.h3,{id:`--format-name-or-path-1`,children:[n.jsx(r.code,{children:`--format <name-or-path>`}),n.jsx(r.a,{className:`header-link`,href:`#--format-name-or-path-1`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`컴파일할 수 있도록 `,n.jsx(r.code,{children:`<folder>`}),`의 JSON 파일을 `,n.jsx(r.code,{children:`Record<string, string>`}),`으로 변환하는 내장 포매터 이름입니다. 내장 포매터 이름은 `,n.jsx(r.code,{children:`default`}),`, `,n.jsx(r.code,{children:`simple`}),`, `,n.jsx(r.code,{children:`transifex`}),`, `,n.jsx(r.code,{children:`smartling`}),`, `,n.jsx(r.code,{children:`lokalise`}),`, `,n.jsx(r.code,{children:`crowdin`}),`입니다.`]}),`
`,n.jsxs(r.p,{children:[`사용자 지정 포매터 파일 경로를 전달하는 방식은 지원 중단되었으며 경고가 출력됩니다. 이 파일은 다음 시그니처를 가진 `,n.jsx(r.code,{children:`compile`}),`이라는 함수를 export해야 합니다.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`CompileFn`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token constant`,children:`T`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Record`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token operator`,children:`>>`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  msgs`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token constant`,children:`T`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Record`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`이 방식은 예전에 TMS 전용 포맷을 react-intl 포맷으로 다시 변환할 때 유용했습니다. `,n.jsx(r.code,{children:`formatjs compile-folder`}),`를 실행하기 전에 내장 포매터 이름을 사용하거나 번역 파일을 전처리하는 것을 권장합니다.`]}),`
`,n.jsxs(r.h3,{id:`--source-catalog-path-1`,children:[n.jsx(r.code,{children:`--source-catalog <path>`}),n.jsx(r.a,{className:`header-link`,href:`#--source-catalog-path-1`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs extract`}),`의 출력과 같은 소스 카탈로그의 경로입니다. 이 파일에 ID가 없는 메시지는 컴파일 전에 제외되므로, 오래된 번역이 배포되거나 빌드를 실패하게 만들지 않습니다. 최상위 키만 읽으므로 소스 카탈로그는 번역 파일과 다른 포맷을 사용할 수 있습니다.`]}),`
`,n.jsxs(r.h3,{id:`--ast-1`,children:[n.jsx(r.code,{children:`--ast`}),n.jsx(r.a,{className:`header-link`,href:`#--ast-1`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`메시지를 단순 문자열 대신 AST로 컴파일할지 여부입니다. `,n.jsx(r.a,{href:`/docs/guides/advanced-usage`,children:`고급 사용법`}),`을 참고하세요.`]}),`
`,n.jsxs(r.h3,{id:`--skip-errors`,children:[n.jsx(r.code,{children:`--skip-errors`}),n.jsx(r.a,{className:`header-link`,href:`#--skip-errors`,children:`#`})]}),`
`,n.jsx(r.p,{children:`메시지 중 하나를 파싱하다 오류가 발생한 후에도 메시지 컴파일을 계속할지 여부입니다. 오류가 있는 키는 출력 파일에 포함되지 않습니다.`}),`
`,n.jsxs(r.h2,{id:`내장-포매터`,children:[`내장 포매터`,n.jsx(r.a,{className:`header-link`,href:`#내장-포매터`,children:`#`})]}),`
`,n.jsx(r.p,{children:`서드파티 TMS와 통합할 수 있도록 다음 내장 포매터를 제공합니다.`}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`TMS`}),n.jsx(r.th,{children:n.jsx(r.code,{children:`--format`})})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://www.codeandweb.com/babeledit/format-js`,children:`BabelEdit`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`simple`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://support.crowdin.com/file-formats/chrome-json/`,children:`Crowdin Chrome JSON`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`crowdin`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://lingohub.com/developers/resource-files/json-localization/`,children:`Lingohub`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`simple`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://developers.localizejs.com/docs/simple-json-import-export`,children:`Localize의 Simple JSON`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`simple`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://localizely.com/flat-json-file/?tab=react-intl`,children:`Localizely`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`simple`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://docs.locize.com/integration/supported-formats#json-nested`,children:`locize`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`simple`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://docs.lokalise.com/en/articles/3229161-structured-json`,children:`Lokalise Structured JSON`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`lokalise`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://support.phrase.com/hc/en-us/articles/6111390065948--JSON-React-Intl-Simple-Strings-`,children:`Phrase`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`simple`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://poeditor.com/localization/files/key-value-json`,children:`POEditor Key-Value JSON`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`simple`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://simplelocalize.io/docs/integrations/format-js-cli/`,children:`SimpleLocalize`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`simple`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://help.smartling.com/hc/en-us/articles/360008000733-JSON`,children:`Smartling ICU JSON`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`smartling`})})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://docs.transifex.com/formats/json/structured-json`,children:`Transifex의 Structured JSON`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`transifex`})})]})]})]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`extract`}),`와 `,n.jsx(r.code,{children:`compile`}),`의 `,n.jsx(r.code,{children:`format`}),`은 같아야 합니다. 즉, `,n.jsx(r.code,{children:`extract --format   smartling`}),`을 사용했다면 `,n.jsx(r.code,{children:`compile --format smartling`}),`도 사용해야 하며 그 반대도
마찬가지입니다.`]})}),`
`,n.jsxs(r.h2,{id:`사용자-지정-포매터`,children:[`사용자 지정 포매터`,n.jsx(r.a,{className:`header-link`,href:`#사용자-지정-포매터`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`컴파일용 사용자 지정 포매터 파일은 지원 중단되었으며 향후
릴리스에서 제거될 예정입니다. 현재는 Node.js CLI에서 계속 동작하지만, `,n.jsx(r.code,{children:`--format`}),`에 포매터 파일
경로를 전달하면 `,n.jsx(r.code,{children:`formatjs compile`}),`과 `,n.jsx(r.code,{children:`formatjs compile-folder`}),`가 경고를 출력합니다. 위의 내장 포매터 이름을 사용하거나
컴파일 전에 번역 파일을 전처리하는 것을 권장합니다.`]}),`
`,n.jsx(r.p,{children:`제공되는 인터페이스로 추출용 포매터를 직접 작성할 수 있습니다.
컴파일용 포매터 파일은 지원 중단되었지만, 기능이 제거되기 전까지는 같은 방식으로 작성할 수 있습니다.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`VendorJson`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [Optional] Format @formatjs/cli structure to vendor's structure`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`FormatFn`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`VendorJson`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [Optional] Format vendor's structure to @formatjs/cli structure`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` compile`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`CompileFn`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`VendorJson`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [Optional] Sort the messages in a specific order during serialization`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` compareMessages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`Comparator`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`몇 가지 예제는 `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/packages/cli-lib/formatters`,children:`내장 포매터 코드`}),`를 참고하세요.`]}),`
`,n.jsxs(r.h2,{id:`node-api`,children:[`Node API`,n.jsx(r.a,{className:`header-link`,href:`#node-api`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`프로그래밍 방식으로 사용하려면 대신 `,n.jsx(r.code,{children:`@formatjs/cli-lib`}),`를 설치하세요.`]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`compile`}),` 및 `,n.jsx(r.code,{children:`compileAndWrite`}),` API에는 `,n.jsx(r.code,{children:`formatjs compile`}),`과 동일한 네이티브
바인딩이 필요합니다. `,n.jsx(r.code,{children:`extract`}),` 및 `,n.jsx(r.code,{children:`extractAndWrite`}),` API에는 네이티브 바인딩이
필요하지 않습니다.`]})}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` @formatjs/cli-lib
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` @formatjs/cli-lib
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` @formatjs/cli-lib
`]})})})})]}),`
`,n.jsxs(r.h3,{id:`추출-1`,children:[`추출`,n.jsx(r.a,{className:`header-link`,href:`#추출-1`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` resultAsString`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`extract`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`files`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  idInterpolationPattern`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'[sha512:contenthash:base64:6]'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`컴파일-1`,children:[`컴파일`,n.jsx(r.a,{className:`header-link`,href:`#컴파일-1`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` resultAsString`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`compile`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`files`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  ast`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`사용자-지정-포매터-1`,children:[`사용자 지정 포매터`,n.jsx(r.a,{className:`header-link`,href:`#사용자-지정-포매터-1`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`FormatFn`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msgs `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` msgs
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Sort key reverse alphabetically`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`compareMessages`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`el1`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` el2`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` el1`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`key`}),` `,n.jsx(r.span,{className:`token operator`,children:`<`}),` el2`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`key`}),` `,n.jsx(r.span,{className:`token operator`,children:`?`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),` `,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`1`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` compile`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`CompileFn`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msgs `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` results`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Record`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`for`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`const`}),` k `,n.jsx(r.span,{className:`token keyword`,children:`in`}),` msgs`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    results`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`k`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msgs`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`k`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`defaultMessage`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` results
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`android-리소스-검증`,children:[`Android 리소스 검증`,n.jsx(r.a,{className:`header-link`,href:`#android-리소스-검증`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`formatjs verify `,n.jsx(r.span,{className:`token string`,children:`'app/src/main/res/**/*.xml'`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  --message-syntax android --source-locale en `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  --structural-equality --missing-keys --extra-keys
`})]})}),`
`,n.jsxs(r.p,{children:[`Rust CLI와 npm CLI는 모두 동일한 Rust Android 리소스 파서를 사용합니다. 이 파서는 문자열, 문자열 배열, 복수형을 포함하는 UTF-8
`,n.jsx(r.code,{children:`<resources>`}),` XML을 읽습니다. 리소스는 XML 파일 이름과 관계없이
`,n.jsx(r.code,{children:`res`}),` 디렉터리별로 그룹화됩니다. `,n.jsx(r.code,{children:`values`}),`는
`,n.jsx(r.code,{children:`--source-locale`}),`을 제공하며, 현지화된 폴더는 `,n.jsx(r.code,{children:`values-fr`}),`, `,n.jsx(r.code,{children:`values-pt-rBR`}),`,
`,n.jsx(r.code,{children:`values-b+sr+Latn`}),`을 지원합니다. 레거시 `,n.jsx(r.code,{children:`iw`}),`, `,n.jsx(r.code,{children:`in`}),`, `,n.jsx(r.code,{children:`ji`}),`는 각각 `,n.jsx(r.code,{children:`he`}),`, `,n.jsx(r.code,{children:`id`}),`, `,n.jsx(r.code,{children:`yi`}),`로 정규화됩니다.
`,n.jsx(r.code,{children:`values-fr-night`}),` 같은 추가 구성 한정자는 거부되므로,
별도의 구성은 독립적으로 검증하세요. 서로 다른 소스 세트의 파일은
Android 오버레이 해석 없이 별도의 카탈로그로 취급됩니다.`]}),`
`,n.jsxs(r.p,{children:[`XML 엔터티(선언된 내부 엔터티 포함)는 Android 따옴표,
백슬래시 이스케이프, 공백 처리 전에 디코딩됩니다. 따옴표로 묶은 아포스트로피, `,n.jsx(r.code,{children:`\\'`}),`, U+2019,
숫자 참조 형식의 줄바꿈 없는 공백은 허용됩니다. 선언되지 않은 엔터티, 잘못된 XML,
이스케이프되지 않은 아포스트로피, 유효하지 않은 Unicode 이스케이프는 실패합니다. 외부 엔터티는
절대 가져오지 않습니다. 검증은 XML을 다시 쓰거나 타이포그래피, 브랜드 표기, CDATA
표기를 강제하지 않습니다. 구조적 동등성 검사는 사용자 지정 엔터티 참조도 보존합니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`--structural-equality`}),`는 디코딩된 항목
텍스트에 Java printf 인수 호환성 검사를 사용하고, 배열 길이와 포맷팅 모드 변경을 검사하며, 원본과
대상의 printf 문법을 검증합니다. `,n.jsx(r.code,{children:`formatted="false"`}),`는 printf 검사를 건너뛰며, 항목 속성은
해당 리소스의 속성보다 우선합니다. 복수형 항목에는 지원되는 복수형 범주를 중복 없이 지정해야 하며,
`,n.jsx(r.code,{children:`other`}),`가 반드시 포함되어야 합니다. 대상에만 있는 범주는 원본의 `,n.jsx(r.code,{children:`other`}),` 항목과 비교합니다.
로케일별 범주가 동일할 필요는 없습니다. `,n.jsx(r.code,{children:`translatable="false"`}),`
리소스는 제외되며, 관련 없는 Android 리소스 타입은 무시됩니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`--structural-equality`}),`는 또한 복수형 항목이 해당
로케일의 CLDR 기수 규칙이 선택하는 복수형 범주를 사용하도록 요구하므로, `,n.jsx(r.code,{children:`values-ja`}),`의 `,n.jsx(r.code,{children:`one`}),`이나
`,n.jsx(r.code,{children:`values-es`}),`의 `,n.jsx(r.code,{children:`few`}),`는 실패합니다. Android는 이러한 항목을 조회하지 않으며, lint는 이를
`,n.jsx(r.code,{children:`UnusedQuantity`}),`로 보고합니다. 원본 로케일과 대상 로케일을 모두 검사합니다. 조회 시 뒤쪽 하위 태그를 제거하며(`,n.jsx(r.code,{children:`b+sr+Latn`}),`은 `,n.jsx(r.code,{children:`sr`}),` 사용),
CLDR에 규칙이 없는 언어는 건너뜁니다. 데이터는 번들된
`,n.jsx(r.code,{children:`cldr-core`}),`에서 가져옵니다. 현재
Android lint는 여전히 CLDR 42를 사용하고 이 버전에는 해당 범주가 없으므로 `,n.jsx(r.code,{children:`vi`}),`의 `,n.jsx(r.code,{children:`one`}),`과 `,n.jsx(r.code,{children:`gl`}),`의 `,n.jsx(r.code,{children:`many`}),`도 거부됩니다.`]}),`
`,n.jsxs(r.p,{children:[`이는 문자열 리소스 검증기이며 AAPT2 리소스 링크를 대체하지 않습니다.
`,n.jsx(r.a,{href:`https://developer.android.com/guide/topics/resources/string-resource#FormattingAndStyling`,children:`Android 문자열 리소스 규칙`}),`을 참고하세요.`]}),`
`,n.jsxs(r.h4,{id:`사용자-지정-엔터티-참조-보존`,children:[`사용자 지정 엔터티 참조 보존`,n.jsx(r.a,{className:`header-link`,href:`#사용자-지정-엔터티-참조-보존`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Android 모드에서 `,n.jsx(r.code,{children:`--structural-equality`}),`는 대응하는 각 문자열, 배열 항목, 복수형 항목에서
사용자 지정 XML 엔터티 이름과 출현 횟수를 비교합니다.`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`formatjs verify `,n.jsx(r.span,{className:`token string`,children:`'app/src/main/res/**/*.xml'`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  --message-syntax android --source-locale en `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  --structural-equality --missing-keys
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`&brand;`}),`는 리터럴 텍스트나 다른 엔터티로 바뀔 수 없으며, 반복된 참조를
삭제하거나 중복할 수 없습니다. 항목 안에서의 순서 변경은 허용되지만, 배열/복수형 항목 간에
참조를 옮기면 실패합니다. 대상에만 있는 복수형 범주는
원본의 `,n.jsx(r.code,{children:`other`}),` 항목을 사용합니다. 검사에는 인라인 속성이 포함되며, printf 검사만 건너뛰는
`,n.jsx(r.code,{children:`formatted="false"`}),`에서도 적용됩니다. 누락된 리소스를 검사하려면 여전히
`,n.jsx(r.code,{children:`--missing-keys`}),`가 필요합니다.`]}),`
`,n.jsxs(r.p,{children:[`미리 정의된 XML 엔터티(`,n.jsx(r.code,{children:`amp`}),`, `,n.jsx(r.code,{children:`lt`}),`, `,n.jsx(r.code,{children:`gt`}),`, `,n.jsx(r.code,{children:`apos`}),`, `,n.jsx(r.code,{children:`quot`}),`), 숫자 참조,
주석, 처리 명령, CDATA 내용은 제외됩니다. 예를 들어
`,n.jsx(r.code,{children:`&amp;brand;`}),`와 `,n.jsx(r.code,{children:`<![CDATA[&brand;]]>`}),`는 `,n.jsx(r.code,{children:`brand`}),`에 대한 참조가 아니라 리터럴 텍스트입니다.
엔터티 정의는 여전히 XML로 검증되지만, 그 대체 값은
비교하지 않습니다. `,n.jsx(r.code,{children:`--structural-equality`}),` 없이 수행하는 기본 XML 검증은 여전히
동등하게 확장된 텍스트를 허용합니다.`]}),`
`,n.jsxs(r.h4,{id:`네이티브-마크업과-리소스-참조-보존`,children:[`네이티브 마크업과 리소스 참조 보존`,n.jsx(r.a,{className:`header-link`,href:`#네이티브-마크업과-리소스-참조-보존`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Android `,n.jsx(r.code,{children:`--structural-equality`}),`는 대응하는 각 항목에서 인라인 요소 이름, 속성,
개수, 중첩도 비교합니다. 형제 요소의 순서 변경은 허용되며,
XLIFF 래퍼는 메타데이터이므로 이 비교에 영향을 주지 않습니다. XML 네임스페이스
접두사 표기와 속성 순서는 중요하지 않습니다. 이스케이프된 HTML과 CDATA는
텍스트로 유지되며, 그 HTML 내용은 파싱하지 않습니다. 텍스트와 span의 위치는 비교하지 않습니다.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@string/name`}),`, `,n.jsx(r.code,{children:`@android:string/ok`}),`,
`,n.jsx(r.code,{children:`?attr/name`}),` 같은 값 전체 리소스 참조는 대상을 유지해야 합니다. `,n.jsx(r.code,{children:`@null`}),`과 `,n.jsx(r.code,{children:`@empty`}),`도 보존됩니다.
테마 축약형 `,n.jsx(r.code,{children:`?name`}),`은 `,n.jsx(r.code,{children:`?attr/name`}),`과 동등하며, 패키지 접두사는
Android 리소스 네임스페이스 선언을 통해 확인됩니다. 감지는 Android 언이스케이프 전의
XML 디코딩된 텍스트를 사용합니다. `,n.jsx(r.code,{children:`\\@string/name`}),`과 `,n.jsx(r.code,{children:`"@string/name"`}),`은 리터럴
텍스트이므로 실제 참조를 대체할 수 없습니다. AAPT2와 마찬가지로 네이티브 스타일 span도
텍스트로 해석되도록 강제합니다. 리소스 조회와 링크는 여전히 AAPT2의 역할입니다.`]}),`
`,n.jsxs(r.p,{children:[`이 검사는 `,n.jsx(r.code,{children:`formatted="false"`}),`를 포함하여 문자열, 배열 항목, 복수형 항목에
적용됩니다. 대상에만 있는 복수형 범주는 원본의 `,n.jsx(r.code,{children:`other`}),`와 비교됩니다.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};