import{n as e,t}from"./index-BbIVQ1w1.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),`용 Bazel 규칙으로 Bazel 빌드에 국제화 작업을 통합하여 웹 앱을 국제화할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`기능`,children:[`기능`,(0,n.jsx)(r.a,{className:`header-link`,href:`#기능`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`소스 파일(TypeScript, JavaScript, JSX, TSX)에서 메시지 추출`}),`
`,(0,n.jsx)(r.li,{children:`런타임 성능 최적화를 위한 메시지 컴파일`}),`
`,(0,n.jsx)(r.li,{children:`번역 누락 여부 검증`}),`
`,(0,n.jsx)(r.li,{children:`여러 모듈의 메시지 취합`}),`
`,(0,n.jsx)(r.li,{children:`빠른 빌드를 위한 네이티브 Rust CLI 툴체인`}),`
`,(0,n.jsx)(r.li,{children:`타입 안전성을 보장하는 메시지 추출 및 컴파일`}),`
`,(0,n.jsx)(r.li,{children:`고급 분석을 위한 사용자 정의 Bazel 애스펙트`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`설치`,children:[`설치`,(0,n.jsx)(r.a,{className:`header-link`,href:`#설치`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`rules_formatjs`}),`를 `,(0,n.jsx)(r.code,{children:`MODULE.bazel`}),`에 추가합니다.`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-starlark code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,(0,n.jsx)(r.p,{children:`또는 GitHub의 특정 커밋을 사용합니다.`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`git_override(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`사용법`,children:[`사용법`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용법`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`메시지-추출`,children:[`메시지 추출`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-추출`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`소스 코드에서 국제화 대상 메시지를 추출합니다.`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`메시지-컴파일`,children:[`메시지 컴파일`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-컴파일`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`런타임 성능을 최적화하기 위해 추출한 메시지를 컴파일합니다.`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`번역-검증`,children:[`번역 검증`,(0,n.jsx)(r.a,{className:`header-link`,href:`#번역-검증`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`누락된 번역이 없는지, 번역 형식이 올바른지 검증합니다.`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_verify")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_verify(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "verify_translations",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    reference = ":messages_extracted",  # Base language
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    translations = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        "translations/es.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        "translations/fr.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`메시지-취합`,children:[`메시지 취합`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-취합`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`여러 모듈의 메시지를 하나의 파일로 취합합니다.`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract", "formatjs_aggregate")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Extract from multiple modules
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "module1_msgs", srcs = ["module1/**/*.tsx"])
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "module2_msgs", srcs = ["module2/**/*.tsx"])
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "module3_msgs", srcs = ["module3/**/*.tsx"])
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Create aggregation target
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [":module1_msgs", ":module2_msgs", ":module3_msgs"],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`그런 다음 애스펙트를 적용하여 빌드합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`전체-예제`,children:[`전체 예제`,(0,n.jsx)(r.a,{className:`header-link`,href:`#전체-예제`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract", "formatjs_library", "formatjs_verify")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Extract messages from source files
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob([
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        "src/**/*.ts",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        "src/**/*.tsx",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "lang/en.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    extract_from_format_message_call = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Compile for production
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "lang/en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Compile translations
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_es",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = "translations/es.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "lang/es-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Verify translations are complete
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_verify(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "verify_es",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    reference = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    translations = ["translations/es.json"],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`api-레퍼런스`,children:[`API 레퍼런스`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-레퍼런스`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`소스 파일에서 메시지를 추출합니다. 매크로가 아닌 `,(0,n.jsx)(r.strong,{children:`사용자 정의 Bazel 규칙`}),` 형태이므로 애스펙트를 연결하여 빌드 그래프를 심층 분석할 수 있습니다.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`속성:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`속성`}),(0,n.jsx)(r.th,{children:`타입`}),(0,n.jsx)(r.th,{children:`필수 여부`}),(0,n.jsx)(r.th,{children:`설명`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsx)(r.td,{children:`타깃 이름`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`srcs`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsx)(r.td,{children:`메시지를 추출할 소스 파일 목록`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsxs)(r.td,{children:[`출력 JSON 파일(기본값: `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`id_interpolation_pattern`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsxs)(r.td,{children:[`메시지 ID 생성 패턴(예: `,(0,n.jsx)(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`extract_from_format_message_call`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`formatMessage()`}),` 호출에서 메시지 추출`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_component_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsxs)(r.td,{children:[`메시지 추출 대상에 추가할 컴포넌트 이름(`,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`래퍼 컴포넌트 가이드`}),` 참고)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_function_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsxs)(r.td,{children:[`메시지 추출 대상에 추가할 함수 이름(`,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`래퍼 컴포넌트 가이드`}),` 참고)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ignore`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsx)(r.td,{children:`무시할 glob 패턴 목록`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`프로바이더:`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`DefaultInfo`}),`: 추출한 메시지가 담긴 JSON 파일을 포함합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`FormatjsExtractInfo`}),`: 다음 항목을 포함하는 사용자 정의 프로바이더입니다.`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`messages`}),`: 추출한 메시지가 담긴 파일`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`srcs`}),`: 소스 파일의 depset`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id_interpolation_pattern`}),`: ID 생성에 사용한 패턴`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`래퍼 컴포넌트 사용 예제:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "extract_with_custom_components",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "messages.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    additional_component_names = ["CustomButton", "TranslatableText"],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    additional_function_names = ["t", "$formatMessage"],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_library`,children:[`formatjs_library`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_library`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`런타임 성능을 최적화하기 위해 추출한 메시지를 컴파일합니다.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`속성:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`속성`}),(0,n.jsx)(r.th,{children:`타입`}),(0,n.jsx)(r.th,{children:`필수 여부`}),(0,n.jsx)(r.th,{children:`설명`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsx)(r.td,{children:`타깃 이름`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`src`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsx)(r.td,{children:`추출한 메시지가 담긴 소스 JSON 파일`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsxs)(r.td,{children:[`컴파일 결과를 저장할 JSON 파일(기본값: `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ast`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsx)(r.td,{children:`런타임 성능 향상을 위해 AST 형식으로 컴파일(권장)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`format`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`아니요`}),(0,n.jsxs)(r.td,{children:[`입력 형식: `,(0,n.jsx)(r.code,{children:`simple`}),`, `,(0,n.jsx)(r.code,{children:`crowdin`}),`, `,(0,n.jsx)(r.code,{children:`smartling`}),` 또는 `,(0,n.jsx)(r.code,{children:`transifex`})]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`예제:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    format = "simple",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`누락된 번역이 없는지, 번역 형식이 올바른지 검증합니다.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`속성:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`속성`}),(0,n.jsx)(r.th,{children:`타입`}),(0,n.jsx)(r.th,{children:`필수 여부`}),(0,n.jsx)(r.th,{children:`설명`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsx)(r.td,{children:`타깃 이름`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`reference`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsx)(r.td,{children:`기준 메시지 파일(일반적으로 기본 언어로 작성)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`translations`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsx)(r.td,{children:`검증할 번역 파일 목록`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`예제:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_verify(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "verify_translations",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    reference = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    translations = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        "translations/es.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        "translations/fr.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        "translations/de.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_aggregate`,children:[`formatjs_aggregate`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_aggregate`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`여러 모듈의 메시지를 수집하는 취합 타깃을 만듭니다.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`속성:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`속성`}),(0,n.jsx)(r.th,{children:`타입`}),(0,n.jsx)(r.th,{children:`필수 여부`}),(0,n.jsx)(r.th,{children:`설명`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsx)(r.td,{children:`타깃 이름`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`deps`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`예`}),(0,n.jsxs)(r.td,{children:[`취합할 `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` 타깃 목록`]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`예제:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`취합 애스펙트를 적용하여 빌드합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`출력 파일 `,(0,n.jsx)(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),`에는 모든 메시지가 병합되어 있습니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`병합 방식`}),`: `,(0,n.jsx)(r.code,{children:`jq`}),`를 사용하여 JSON 객체를 병합합니다. 키가 중복되면 뒤에 오는 파일의 값이 앞선 파일의 값을 덮어씁니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`react-통합`,children:[`React 통합`,(0,n.jsx)(r.a,{className:`header-link`,href:`#react-통합`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`컴파일한 메시지를 `,(0,n.jsx)(r.code,{children:`react-intl`}),`과 함께 사용합니다.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`createIntl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` createIntlCache`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`RawIntlProvider`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:`messages`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'./lang/en-compiled.json'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` cache `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntlCache`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    messages`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`  cache
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`App`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token comment`,children:`/* Your app */`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`고급-사용법-애스펙트-활용`,children:[`고급 사용법: 애스펙트 활용`,(0,n.jsx)(r.a,{className:`header-link`,href:`#고급-사용법-애스펙트-활용`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs_extract`}),`는 사용자 정의 규칙이므로 Bazel 애스펙트를 연결하여 고급 분석과 변환을 수행할 수 있습니다. 다음과 같은 작업에 유용합니다.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`추출한 메시지의 통계 수집`}),`
`,(0,n.jsx)(r.li,{children:`메시지 형식 및 누락 여부 검증`}),`
`,(0,n.jsx)(r.li,{children:`여러 타깃의 메시지 취합`}),`
`,(0,n.jsx)(r.li,{children:`사용자 정의 보고서 작성 및 분석`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`메시지-취합-애스펙트`,children:[`메시지 취합 애스펙트`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-취합-애스펙트`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs_aggregate_aspect`}),`는 타깃과 모든 종속 항목에서 추출한 메시지를 수집한 후 `,(0,n.jsx)(r.code,{children:`jq`}),`를 사용하여 하나의 JSON 파일로 병합합니다.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`예제:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract", "formatjs_aggregate")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Extract from multiple modules
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "module1_msgs", srcs = ["module1/**/*.tsx"])
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "module2_msgs", srcs = ["module2/**/*.tsx"])
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "module3_msgs", srcs = ["module3/**/*.tsx"])
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Create aggregation target
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [":module1_msgs", ":module2_msgs", ":module3_msgs"],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`그런 다음 애스펙트를 적용하여 빌드합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`기본-제공-애스펙트-예제`,children:[`기본 제공 애스펙트 예제`,(0,n.jsx)(r.a,{className:`header-link`,href:`#기본-제공-애스펙트-예제`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`라이브러리의 `,(0,n.jsx)(r.code,{children:`formatjs/aspects.bzl`}),`에는 다음과 같은 예제 애스펙트가 포함되어 있습니다.`]}),`
`,(0,n.jsxs)(r.h4,{id:`메시지-통계`,children:[`메시지 통계`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-통계`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`추출한 메시지의 통계를 수집합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`메시지-검증`,children:[`메시지 검증`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-검증`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`메시지 형식과 구조를 검증합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`메시지-수집`,children:[`메시지 수집`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지-수집`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`모든 종속 항목에서 메시지를 수집합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`사용자-정의-애스펙트-만들기`,children:[`사용자 정의 애스펙트 만들기`,(0,n.jsx)(r.a,{className:`header-link`,href:`#사용자-정의-애스펙트-만들기`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`사용자 정의 애스펙트를 만들어 추출한 메시지를 분석하고 변환할 수 있습니다.`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "FormatjsExtractInfo")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`def _my_aspect_impl(target, ctx):
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    if FormatjsExtractInfo not in target:
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        return []
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    info = target[FormatjsExtractInfo]
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    # Access extracted message file
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    messages_file = info.messages
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    # Access source files
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src_files = info.srcs.to_list()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    # Perform custom analysis...
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    # For example:
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    # - Count messages by type
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    # - Validate message IDs
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    # - Check for missing translations
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    # - Generate reports
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    return [OutputGroupInfo(...)]
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`my_aspect = aspect(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    implementation = _my_aspect_impl,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    doc = "My custom aspect for formatjs_extract",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`툴체인`,children:[`툴체인`,(0,n.jsx)(r.a,{className:`header-link`,href:`#툴체인`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`rules_formatjs는 플랫폼에 맞춰 자동으로 다운로드되는 네이티브 Rust CLI 툴체인을 사용합니다. 툴체인이 지원하는 플랫폼은 다음과 같습니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`macOS(Apple Silicon 및 Intel)`}),`
`,(0,n.jsx)(r.li,{children:`Linux(x86_64)`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`MODULE.bazel에 종속 항목을 추가하면 툴체인이 자동으로 등록됩니다. Bazel은 GitHub 릴리스에서 바이너리를 가져와 캐시합니다.`}),`
`,(0,n.jsxs)(r.h3,{id:`성능상-이점`,children:[`성능상 이점`,(0,n.jsx)(r.a,{className:`header-link`,href:`#성능상-이점`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`네이티브 Rust CLI는 Node.js 기반 도구보다 훨씬 빠릅니다.`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`저장소에 포함된 Rust와 TypeScript CLI 비교 벤치마크에서 `,(0,n.jsx)(r.strong,{children:`메시지 추출 속도 20.90배 향상`})]}),`
`,(0,n.jsxs)(r.li,{children:[`지원되는 추출, 컴파일 및 검증 워크플로에서 `,(0,n.jsx)(r.strong,{children:`Node.js 런타임 불필요`})]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:`최소한의 메모리 사용량`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`즉시 시작`}),` - JavaScript 런타임 초기화 불필요`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`CI/CD에 적합`}),` - 지속적 통합 환경에서 빠른 빌드 지원`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`네이티브 CLI는 Rayon으로 파일별 작업을 병렬 처리합니다. 기본적으로 Rayon은
사용 가능한 논리 CPU 수만큼 스레드를 사용합니다. 리소스가 제한된 CI 실행 환경에서는 `,(0,n.jsx)(r.code,{children:`RAYON_NUM_THREADS`}),`를
설정하여 작업 스레드 수를 제한합니다.`]}),`
`,(0,n.jsxs)(r.p,{children:[`이 규칙에서 사용하는 Rust CLI는 네이티브 툴체인에서 지원하는 FormatJS 워크플로를 처리합니다.
독립 실행형 네이티브 바이너리에서는 `,(0,n.jsx)(r.code,{children:`@formatjs/cli`}),`의 Node.js 전용 기능을 사용할 수 없습니다.
예를 들어 Vue, Svelte, Handlebars, Glimmer, GTS,
GJS의 프레임워크 템플릿에서 메시지를 추출하는 기능이 이에 해당합니다.
컴파일용 사용자 정의 JavaScript 포매터 파일은 Node.js CLI에서 지원 중단되었으며
독립 실행형 네이티브 바이너리에서도 지원하지 않습니다.`]}),`
`,(0,n.jsxs)(r.h2,{id:`일반적인-워크플로`,children:[`일반적인 워크플로`,(0,n.jsx)(r.a,{className:`header-link`,href:`#일반적인-워크플로`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`개발-워크플로`,children:[`개발 워크플로`,(0,n.jsx)(r.a,{className:`header-link`,href:`#개발-워크플로`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`소스 파일에서 메시지를 추출합니다.`}),`
`,(0,n.jsx)(r.li,{children:`개발용으로 컴파일합니다(성능 향상을 위해 AST 사용).`}),`
`,(0,n.jsx)(r.li,{children:`누락된 번역이 없는지 검증합니다.`}),`
`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`# BUILD.bazel
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "extract_dev",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "messages.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_dev",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_dev",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_verify(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "verify_dev",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    reference = ":extract_dev",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    translations = glob(["translations/*.json"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`프로덕션-워크플로`,children:[`프로덕션 워크플로`,(0,n.jsx)(r.a,{className:`header-link`,href:`#프로덕션-워크플로`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`모든 모듈에서 메시지를 추출합니다.`}),`
`,(0,n.jsx)(r.li,{children:`애플리케이션 전체의 메시지를 취합합니다.`}),`
`,(0,n.jsx)(r.li,{children:`AST 최적화를 적용하여 컴파일합니다.`}),`
`,(0,n.jsx)(r.li,{children:`모든 번역을 검증합니다.`}),`
`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`# Multiple module extraction
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "auth_msgs", srcs = glob(["auth/**/*.tsx"]))
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "dashboard_msgs", srcs = glob(["dashboard/**/*.tsx"]))
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(name = "settings_msgs", srcs = glob(["settings/**/*.tsx"]))
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Aggregate all messages
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_app_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [":auth_msgs", ":dashboard_msgs", ":settings_msgs"],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Compile with AST
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_prod",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":all_app_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "app-messages.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`# Verify all translations
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_verify(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "verify_all",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    reference = ":all_app_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    translations = glob(["translations/*.json"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`취합한 메시지를 빌드합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`cicd-통합`,children:[`CI/CD 통합`,(0,n.jsx)(r.a,{className:`header-link`,href:`#cicd-통합`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`CI 파이프라인에 검증 단계를 추가합니다.`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`예제`,children:[`예제`,(0,n.jsx)(r.a,{className:`header-link`,href:`#예제`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs 저장소`}),`에서 바로 실행할 수 있는 전체 예제를 확인할 수 있습니다.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` - 기본 메시지 추출, 컴파일 및 검증`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` - 여러 모듈의 메시지 취합`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`다른-도구와의-비교`,children:[`다른 도구와의 비교`,(0,n.jsx)(r.a,{className:`header-link`,href:`#다른-도구와의-비교`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`기능`}),(0,n.jsx)(r.th,{children:`Bazel 규칙`}),(0,n.jsx)(r.th,{children:`CLI`}),(0,n.jsx)(r.th,{children:`Babel 플러그인`}),(0,n.jsx)(r.th,{children:`TS 트랜스포머`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`빌드 시스템 통합`}),(0,n.jsx)(r.td,{children:`✅ 기본 지원`}),(0,n.jsx)(r.td,{children:`❌ 외부 도구`}),(0,n.jsx)(r.td,{children:`❌ 외부 도구`}),(0,n.jsx)(r.td,{children:`❌ 외부 도구`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`증분 빌드`}),(0,n.jsx)(r.td,{children:`✅ 지원`}),(0,n.jsx)(r.td,{children:`❌ 미지원`}),(0,n.jsx)(r.td,{children:`⚠️ 일부 지원`}),(0,n.jsx)(r.td,{children:`⚠️ 일부 지원`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`캐싱`}),(0,n.jsx)(r.td,{children:`✅ 지원`}),(0,n.jsx)(r.td,{children:`❌ 미지원`}),(0,n.jsx)(r.td,{children:`⚠️ 제한적 지원`}),(0,n.jsx)(r.td,{children:`⚠️ 제한적 지원`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`메시지 취합`}),(0,n.jsx)(r.td,{children:`✅ 기본 지원`}),(0,n.jsx)(r.td,{children:`⚠️ 수동`}),(0,n.jsx)(r.td,{children:`❌ 미지원`}),(0,n.jsx)(r.td,{children:`❌ 미지원`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`번역 검증`}),(0,n.jsx)(r.td,{children:`✅ 기본 지원`}),(0,n.jsx)(r.td,{children:`✅ 지원`}),(0,n.jsx)(r.td,{children:`❌ 미지원`}),(0,n.jsx)(r.td,{children:`❌ 미지원`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`AST 컴파일`}),(0,n.jsx)(r.td,{children:`✅ 지원`}),(0,n.jsx)(r.td,{children:`✅ 지원`}),(0,n.jsx)(r.td,{children:`✅ 지원`}),(0,n.jsx)(r.td,{children:`✅ 지원`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`성능`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`다중 모듈 지원`}),(0,n.jsx)(r.td,{children:`✅ 애스펙트`}),(0,n.jsx)(r.td,{children:`⚠️ 수동`}),(0,n.jsx)(r.td,{children:`❌ 미지원`}),(0,n.jsx)(r.td,{children:`❌ 미지원`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`사용자 정의 분석`}),(0,n.jsx)(r.td,{children:`✅ 애스펙트`}),(0,n.jsx)(r.td,{children:`❌ 미지원`}),(0,n.jsx)(r.td,{children:`⚠️ 제한적 지원`}),(0,n.jsx)(r.td,{children:`⚠️ 제한적 지원`})]})]})]}),`
`,(0,n.jsxs)(r.h2,{id:`문제-해결`,children:[`문제 해결`,(0,n.jsx)(r.a,{className:`header-link`,href:`#문제-해결`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`메시지가-추출되지-않는-경우`,children:[`메시지가 추출되지 않는 경우`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지가-추출되지-않는-경우`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`srcs`}),`의 glob 패턴이 대상 파일과 일치하는지 확인합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[`표준 prop 이름을 사용하는지 확인합니다(`,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`래퍼 컴포넌트 가이드`}),` 참고).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`extract_from_format_message_call`}),` 옵션이 활성화되어 있는지 확인합니다(`,(0,n.jsx)(r.code,{children:`formatMessage()`}),`를 사용하는 경우).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`additional_component_names`}),`와 `,(0,n.jsx)(r.code,{children:`additional_function_names`}),`로 사용자 정의 컴포넌트와 함수를 추가합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`빌드-오류`,children:[`빌드 오류`,(0,n.jsx)(r.a,{className:`header-link`,href:`#빌드-오류`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`MODULE.bazel에 `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),`가 올바르게 설치되어 있는지 확인합니다.`]}),`
`,(0,n.jsx)(r.li,{children:`툴체인이 등록되어 있는지 확인합니다(일반적으로 자동 등록됩니다).`}),`
`,(0,n.jsx)(r.li,{children:`Bazel 버전 호환성을 확인합니다(Bazel 6.0+ 필요).`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`메시지가-취합되지-않는-경우`,children:[`메시지가 취합되지 않는 경우`,(0,n.jsx)(r.a,{className:`header-link`,href:`#메시지가-취합되지-않는-경우`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`올바른 애스펙트를 사용하는지 확인합니다: `,(0,n.jsx)(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,(0,n.jsxs)(r.li,{children:[`모든 종속 항목이 `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` 타깃인지 확인합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[`시스템에서 `,(0,n.jsx)(r.code,{children:`jq`}),`를 사용할 수 있는지 확인합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`--output_groups=aggregated_messages`}),` 플래그를 사용합니다.`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`빌드가-느린-경우`,children:[`빌드가 느린 경우`,(0,n.jsx)(r.a,{className:`header-link`,href:`#빌드가-느린-경우`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`.bazelrc`}),`에서 원격 캐싱을 활성화합니다.`]}),`
`,(0,n.jsxs)(r.li,{children:[`수동으로 병합하는 대신 `,(0,n.jsx)(r.code,{children:`formatjs_aggregate`}),`와 애스펙트를 함께 사용합니다.`]}),`
`,(0,n.jsx)(r.li,{children:`Bazel 로그에서 Rust 툴체인을 사용하는지 확인합니다.`}),`
`,(0,n.jsx)(r.li,{children:`소스 파일이 많다면 여러 추출 타깃으로 나누는 방안을 고려합니다.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`참고-자료`,children:[`참고 자료`,(0,n.jsx)(r.a,{className:`header-link`,href:`#참고-자료`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS 문서`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`FormatJS CLI`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`래퍼 컴포넌트 가이드`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs GitHub 저장소`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`관련-문서`,children:[`관련 문서`,(0,n.jsx)(r.a,{className:`header-link`,href:`#관련-문서`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`CLI 문서`}),` - 명령줄 도구`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`Babel 플러그인 문서`}),` - Babel 통합`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`TypeScript 트랜스포머 문서`}),` - TypeScript 통합`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/message-extraction`,children:`메시지 추출 가이드`}),` - 추출의 기본 개념`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};