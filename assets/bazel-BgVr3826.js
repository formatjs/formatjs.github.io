import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`适用于 `,n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` 的 Bazel 规则——通过 Bazel 构建集成为你的 Web 应用实现国际化。`]}),`
`,n.jsxs(r.h2,{id:`功能`,children:[`功能`,n.jsx(r.a,{className:`header-link`,href:`#功能`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`从源文件（TypeScript、JavaScript、JSX、TSX）中提取消息`}),`
`,n.jsx(r.li,{children:`编译消息以优化运行时性能`}),`
`,n.jsx(r.li,{children:`校验翻译的完整性`}),`
`,n.jsx(r.li,{children:`跨多个模块聚合消息`}),`
`,n.jsx(r.li,{children:`原生 Rust CLI 工具链，构建速度快`}),`
`,n.jsx(r.li,{children:`类型安全的消息提取与编译`}),`
`,n.jsx(r.li,{children:`用于高级分析的自定义 Bazel aspect`}),`
`]}),`
`,n.jsxs(r.h2,{id:`安装`,children:[`安装`,n.jsx(r.a,{className:`header-link`,href:`#安装`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`将 `,n.jsx(r.code,{children:`rules_formatjs`}),` 添加到你的 `,n.jsx(r.code,{children:`MODULE.bazel`}),`：`]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`language-starlark code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,n.jsx(r.p,{children:`或者使用 GitHub 上的特定提交：`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`git_override(
`}),n.jsx(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),n.jsx(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),n.jsx(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`用法`,children:[`用法`,n.jsx(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`提取消息`,children:[`提取消息`,n.jsx(r.a,{className:`header-link`,href:`#提取消息`,children:`#`})]}),`
`,n.jsx(r.p,{children:`从源代码中提取需要国际化的消息：`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`编译消息`,children:[`编译消息`,n.jsx(r.a,{className:`header-link`,href:`#编译消息`,children:`#`})]}),`
`,n.jsx(r.p,{children:`编译已提取的消息，以优化运行时性能：`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`校验翻译`,children:[`校验翻译`,n.jsx(r.a,{className:`header-link`,href:`#校验翻译`,children:`#`})]}),`
`,n.jsx(r.p,{children:`校验翻译是否完整且格式正确：`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_verify")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_verify(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "verify_translations",
`}),n.jsx(r.span,{className:`code-line`,children:`    reference = ":messages_extracted",  # Base language
`}),n.jsx(r.span,{className:`code-line`,children:`    translations = [
`}),n.jsx(r.span,{className:`code-line`,children:`        "translations/es.json",
`}),n.jsx(r.span,{className:`code-line`,children:`        "translations/fr.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`聚合消息`,children:[`聚合消息`,n.jsx(r.a,{className:`header-link`,href:`#聚合消息`,children:`#`})]}),`
`,n.jsx(r.p,{children:`将多个模块的消息聚合到单个文件中：`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract", "formatjs_aggregate")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Extract from multiple modules
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "module1_msgs", srcs = ["module1/**/*.tsx"])
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "module2_msgs", srcs = ["module2/**/*.tsx"])
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "module3_msgs", srcs = ["module3/**/*.tsx"])
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Create aggregation target
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [":module1_msgs", ":module2_msgs", ":module3_msgs"],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`然后使用该 aspect 进行构建：`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`完整示例`,children:[`完整示例`,n.jsx(r.a,{className:`header-link`,href:`#完整示例`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract", "formatjs_library", "formatjs_verify")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Extract messages from source files
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob([
`}),n.jsx(r.span,{className:`code-line`,children:`        "src/**/*.ts",
`}),n.jsx(r.span,{className:`code-line`,children:`        "src/**/*.tsx",
`}),n.jsx(r.span,{className:`code-line`,children:`    ]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "lang/en.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`    extract_from_format_message_call = True,
`}),n.jsx(r.span,{className:`code-line`,children:`)
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Compile for production
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "lang/en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`)
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Compile translations
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_es",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = "translations/es.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "lang/es-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`)
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Verify translations are complete
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_verify(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "verify_es",
`}),n.jsx(r.span,{className:`code-line`,children:`    reference = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    translations = ["translations/es.json"],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`api-参考`,children:[`API 参考`,n.jsx(r.a,{className:`header-link`,href:`#api-参考`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`从源文件中提取消息。这是一个 `,n.jsx(r.strong,{children:`自定义 Bazel 规则`}),`（而不是宏），这意味着你可以为它附加 aspect，以进行高级的构建图分析。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`属性`}),n.jsx(r.th,{children:`类型`}),n.jsx(r.th,{children:`必需`}),n.jsx(r.th,{children:`说明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`是`}),n.jsx(r.td,{children:`目标名称`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`srcs`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`是`}),n.jsx(r.td,{children:`要从中提取消息的源文件列表`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`否`}),n.jsxs(r.td,{children:[`输出 JSON 文件（默认为 `,n.jsx(r.code,{children:`name + ".json"`}),`）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`id_interpolation_pattern`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`否`}),n.jsxs(r.td,{children:[`用于生成消息 ID 的模式（例如 `,n.jsx(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`extract_from_format_message_call`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`否`}),n.jsxs(r.td,{children:[`从 `,n.jsx(r.code,{children:`formatMessage()`}),` 调用中提取`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_component_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`否`}),n.jsxs(r.td,{children:[`要从中提取消息的其他组件名称（参见`,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`包装组件指南`}),`）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_function_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`否`}),n.jsxs(r.td,{children:[`要从中提取消息的其他函数名称（参见`,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`包装组件指南`}),`）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ignore`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`否`}),n.jsx(r.td,{children:`要忽略的 glob 模式列表`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Provider：`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`DefaultInfo`}),`：包含已提取消息的 JSON 文件`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`FormatjsExtractInfo`}),`：自定义 provider，包含：`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`messages`}),`：包含已提取消息的文件`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`srcs`}),`：源文件的 depset`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id_interpolation_pattern`}),`：用于生成 ID 的模式`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`使用包装组件的示例：`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "extract_with_custom_components",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "messages.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`    additional_component_names = ["CustomButton", "TranslatableText"],
`}),n.jsx(r.span,{className:`code-line`,children:`    additional_function_names = ["t", "$formatMessage"],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_library`,children:[`formatjs_library`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_library`,children:`#`})]}),`
`,n.jsx(r.p,{children:`编译已提取的消息，以优化运行时性能。`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`属性`}),n.jsx(r.th,{children:`类型`}),n.jsx(r.th,{children:`必需`}),n.jsx(r.th,{children:`说明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`是`}),n.jsx(r.td,{children:`目标名称`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`src`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`是`}),n.jsx(r.td,{children:`包含已提取消息的源 JSON 文件`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`否`}),n.jsxs(r.td,{children:[`输出的已编译 JSON 文件（默认为 `,n.jsx(r.code,{children:`name + ".json"`}),`）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ast`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`否`}),n.jsx(r.td,{children:`编译为 AST 格式，以获得更好的运行时性能（推荐）`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`format`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`否`}),n.jsxs(r.td,{children:[`输入格式：`,n.jsx(r.code,{children:`simple`}),`、`,n.jsx(r.code,{children:`crowdin`}),`、`,n.jsx(r.code,{children:`smartling`}),` 或 `,n.jsx(r.code,{children:`transifex`})]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`    format = "simple",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,n.jsx(r.p,{children:`校验翻译是否完整且格式正确。`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`属性`}),n.jsx(r.th,{children:`类型`}),n.jsx(r.th,{children:`必需`}),n.jsx(r.th,{children:`说明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`是`}),n.jsx(r.td,{children:`目标名称`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`reference`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`是`}),n.jsx(r.td,{children:`参考消息文件（通常为基础语言）`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`translations`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`是`}),n.jsx(r.td,{children:`要校验的翻译文件列表`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_verify(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "verify_translations",
`}),n.jsx(r.span,{className:`code-line`,children:`    reference = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    translations = [
`}),n.jsx(r.span,{className:`code-line`,children:`        "translations/es.json",
`}),n.jsx(r.span,{className:`code-line`,children:`        "translations/fr.json",
`}),n.jsx(r.span,{className:`code-line`,children:`        "translations/de.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_aggregate`,children:[`formatjs_aggregate`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_aggregate`,children:`#`})]}),`
`,n.jsx(r.p,{children:`创建一个聚合目标，用于收集多个模块中的消息。`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`属性`}),n.jsx(r.th,{children:`类型`}),n.jsx(r.th,{children:`必需`}),n.jsx(r.th,{children:`说明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`是`}),n.jsx(r.td,{children:`目标名称`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`deps`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`是`}),n.jsxs(r.td,{children:[`要聚合的 `,n.jsx(r.code,{children:`formatjs_extract`}),` 目标列表`]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`使用聚合 aspect 进行构建：`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.p,{children:[`输出：`,n.jsx(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),`，其中包含所有合并后的消息。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`合并策略`}),`：使用 `,n.jsx(r.code,{children:`jq`}),` 合并 JSON 对象。对于重复的键，后面的文件会覆盖前面的文件。`]}),`
`,n.jsxs(r.h2,{id:`与-react-集成`,children:[`与 React 集成`,n.jsx(r.a,{className:`header-link`,href:`#与-react-集成`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`将已编译的消息与 `,n.jsx(r.code,{children:`react-intl`}),` 搭配使用：`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`createIntl`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` createIntlCache`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`RawIntlProvider`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:`messages`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'./lang/en-compiled.json'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` cache `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntlCache`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    messages`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  cache
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`App`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token comment`,children:`/* Your app */`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`高级使用-aspect`,children:[`高级：使用 Aspect`,n.jsx(r.a,{className:`header-link`,href:`#高级使用-aspect`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`由于 `,n.jsx(r.code,{children:`formatjs_extract`}),` 是一个自定义规则，你可以为它附加 Bazel aspect，以进行高级分析和转换。这适用于：`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`收集已提取消息的统计信息`}),`
`,n.jsx(r.li,{children:`校验消息格式与完整性`}),`
`,n.jsx(r.li,{children:`跨多个目标聚合消息`}),`
`,n.jsx(r.li,{children:`自定义报告与分析`}),`
`]}),`
`,n.jsxs(r.h3,{id:`消息聚合-aspect`,children:[`消息聚合 Aspect`,n.jsx(r.a,{className:`header-link`,href:`#消息聚合-aspect`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs_aggregate_aspect`}),` 会使用 `,n.jsx(r.code,{children:`jq`}),` 收集某个目标及其所有依赖中已提取的消息，并将它们合并到单个 JSON 文件中。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract", "formatjs_aggregate")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Extract from multiple modules
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "module1_msgs", srcs = ["module1/**/*.tsx"])
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "module2_msgs", srcs = ["module2/**/*.tsx"])
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "module3_msgs", srcs = ["module3/**/*.tsx"])
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Create aggregation target
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [":module1_msgs", ":module2_msgs", ":module3_msgs"],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`然后使用该 aspect 进行构建：`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`内置示例-aspect`,children:[`内置示例 Aspect`,n.jsx(r.a,{className:`header-link`,href:`#内置示例-aspect`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`该库在 `,n.jsx(r.code,{children:`formatjs/aspects.bzl`}),` 中提供了一些演示用的 aspect：`]}),`
`,n.jsxs(r.h4,{id:`消息统计`,children:[`消息统计`,n.jsx(r.a,{className:`header-link`,href:`#消息统计`,children:`#`})]}),`
`,n.jsx(r.p,{children:`收集已提取消息的统计信息：`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,n.jsxs(r.h4,{id:`消息校验`,children:[`消息校验`,n.jsx(r.a,{className:`header-link`,href:`#消息校验`,children:`#`})]}),`
`,n.jsx(r.p,{children:`校验消息的格式和结构：`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,n.jsxs(r.h4,{id:`消息收集`,children:[`消息收集`,n.jsx(r.a,{className:`header-link`,href:`#消息收集`,children:`#`})]}),`
`,n.jsx(r.p,{children:`收集所有依赖中的消息：`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`创建自定义-aspect`,children:[`创建自定义 Aspect`,n.jsx(r.a,{className:`header-link`,href:`#创建自定义-aspect`,children:`#`})]}),`
`,n.jsx(r.p,{children:`你可以创建自定义 aspect 来分析和转换已提取的消息：`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "FormatjsExtractInfo")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`def _my_aspect_impl(target, ctx):
`}),n.jsx(r.span,{className:`code-line`,children:`    if FormatjsExtractInfo not in target:
`}),n.jsx(r.span,{className:`code-line`,children:`        return []
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`    info = target[FormatjsExtractInfo]
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`    # Access extracted message file
`}),n.jsx(r.span,{className:`code-line`,children:`    messages_file = info.messages
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`    # Access source files
`}),n.jsx(r.span,{className:`code-line`,children:`    src_files = info.srcs.to_list()
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`    # Perform custom analysis...
`}),n.jsx(r.span,{className:`code-line`,children:`    # For example:
`}),n.jsx(r.span,{className:`code-line`,children:`    # - Count messages by type
`}),n.jsx(r.span,{className:`code-line`,children:`    # - Validate message IDs
`}),n.jsx(r.span,{className:`code-line`,children:`    # - Check for missing translations
`}),n.jsx(r.span,{className:`code-line`,children:`    # - Generate reports
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`    return [OutputGroupInfo(...)]
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`my_aspect = aspect(
`}),n.jsx(r.span,{className:`code-line`,children:`    implementation = _my_aspect_impl,
`}),n.jsx(r.span,{className:`code-line`,children:`    doc = "My custom aspect for formatjs_extract",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`工具链`,children:[`工具链`,n.jsx(r.a,{className:`header-link`,href:`#工具链`,children:`#`})]}),`
`,n.jsx(r.p,{children:`rules_formatjs 使用原生 Rust CLI 工具链，该工具链会针对你的平台自动下载。工具链支持：`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`macOS（Apple Silicon 和 Intel）`}),`
`,n.jsx(r.li,{children:`Linux（x86_64）`}),`
`]}),`
`,n.jsx(r.p,{children:`添加 MODULE.bazel 依赖后，工具链会自动注册。二进制文件从 GitHub releases 获取，并由 Bazel 缓存。`}),`
`,n.jsxs(r.h3,{id:`性能优势`,children:[`性能优势`,n.jsx(r.a,{className:`header-link`,href:`#性能优势`,children:`#`})]}),`
`,n.jsx(r.p,{children:`原生 Rust CLI 比基于 Node.js 的工具快得多：`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`在仓库内置的 Rust 与 TypeScript CLI 基准测试中，消息提取 `,n.jsx(r.strong,{children:`快 20.90 倍`})]}),`
`,n.jsxs(r.li,{children:[`对于受支持的提取、编译和校验工作流，`,n.jsx(r.strong,{children:`无需 Node.js 运行时`})]}),`
`,n.jsx(r.li,{children:n.jsx(r.strong,{children:`内存占用极小`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`即时启动`}),`——无需初始化 JavaScript 运行时`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`适合 CI/CD`}),`——在持续集成中构建迅速`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`原生 CLI 使用 Rayon 并行处理每个文件的工作。默认情况下，Rayon 使用可用的逻辑 CPU 数量。在资源受限的 CI 执行器上运行时，可以设置 `,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),`
来限制工作线程数。`]}),`
`,n.jsxs(r.p,{children:[`这些规则所使用的 Rust CLI 覆盖了原生工具链所支持的
FormatJS 工作流。`,n.jsx(r.code,{children:`@formatjs/cli`}),` 中仅限 Node.js 的行为，例如
Vue、Svelte、Handlebars、Glimmer、GTS 和 GJS 的框架模板提取，在独立的原生二进制文件中不可用。用于编译的自定义 JavaScript
格式化器文件在 Node.js CLI 中已被弃用，独立的原生二进制文件也不支持它们。`]}),`
`,n.jsxs(r.h2,{id:`常见工作流`,children:[`常见工作流`,n.jsx(r.a,{className:`header-link`,href:`#常见工作流`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`开发工作流`,children:[`开发工作流`,n.jsx(r.a,{className:`header-link`,href:`#开发工作流`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`从源文件中提取消息`}),`
`,n.jsx(r.li,{children:`为开发环境编译（使用 AST 以获得更好的性能）`}),`
`,n.jsx(r.li,{children:`校验翻译是否完整`}),`
`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`# BUILD.bazel
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "extract_dev",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "messages.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_dev",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_dev",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`)
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_verify(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "verify_dev",
`}),n.jsx(r.span,{className:`code-line`,children:`    reference = ":extract_dev",
`}),n.jsx(r.span,{className:`code-line`,children:`    translations = glob(["translations/*.json"]),
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`生产工作流`,children:[`生产工作流`,n.jsx(r.a,{className:`header-link`,href:`#生产工作流`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`从所有模块中提取消息`}),`
`,n.jsx(r.li,{children:`在整个应用范围内聚合`}),`
`,n.jsx(r.li,{children:`使用 AST 优化进行编译`}),`
`,n.jsx(r.li,{children:`校验所有翻译`}),`
`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`# Multiple module extraction
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "auth_msgs", srcs = glob(["auth/**/*.tsx"]))
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "dashboard_msgs", srcs = glob(["dashboard/**/*.tsx"]))
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(name = "settings_msgs", srcs = glob(["settings/**/*.tsx"]))
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Aggregate all messages
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_app_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [":auth_msgs", ":dashboard_msgs", ":settings_msgs"],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Compile with AST
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_prod",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":all_app_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "app-messages.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`)
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`# Verify all translations
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_verify(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "verify_all",
`}),n.jsx(r.span,{className:`code-line`,children:`    reference = ":all_app_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    translations = glob(["translations/*.json"]),
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`构建聚合后的消息：`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`cicd-集成`,children:[`CI/CD 集成`,n.jsx(r.a,{className:`header-link`,href:`#cicd-集成`,children:`#`})]}),`
`,n.jsx(r.p,{children:`将校验添加到你的 CI 流水线中：`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,n.jsxs(r.h2,{id:`示例`,children:[`示例`,n.jsx(r.a,{className:`header-link`,href:`#示例`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs 仓库`}),`中提供了完整的可运行示例：`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` - 基本的消息提取、编译和校验`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` - 聚合多个模块中的消息`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`与其他工具的比较`,children:[`与其他工具的比较`,n.jsx(r.a,{className:`header-link`,href:`#与其他工具的比较`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`功能`}),n.jsx(r.th,{children:`Bazel 规则`}),n.jsx(r.th,{children:`CLI`}),n.jsx(r.th,{children:`Babel 插件`}),n.jsx(r.th,{children:`TS Transformer`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`构建系统集成`}),n.jsx(r.td,{children:`✅ 原生`}),n.jsx(r.td,{children:`❌ 外部`}),n.jsx(r.td,{children:`❌ 外部`}),n.jsx(r.td,{children:`❌ 外部`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`增量构建`}),n.jsx(r.td,{children:`✅ 是`}),n.jsx(r.td,{children:`❌ 否`}),n.jsx(r.td,{children:`⚠️ 部分`}),n.jsx(r.td,{children:`⚠️ 部分`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`缓存`}),n.jsx(r.td,{children:`✅ 是`}),n.jsx(r.td,{children:`❌ 否`}),n.jsx(r.td,{children:`⚠️ 有限`}),n.jsx(r.td,{children:`⚠️ 有限`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`消息聚合`}),n.jsx(r.td,{children:`✅ 原生`}),n.jsx(r.td,{children:`⚠️ 手动`}),n.jsx(r.td,{children:`❌ 否`}),n.jsx(r.td,{children:`❌ 否`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`翻译校验`}),n.jsx(r.td,{children:`✅ 原生`}),n.jsx(r.td,{children:`✅ 是`}),n.jsx(r.td,{children:`❌ 否`}),n.jsx(r.td,{children:`❌ 否`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`AST 编译`}),n.jsx(r.td,{children:`✅ 是`}),n.jsx(r.td,{children:`✅ 是`}),n.jsx(r.td,{children:`✅ 是`}),n.jsx(r.td,{children:`✅ 是`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`性能`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`⚠️ Node.js`}),n.jsx(r.td,{children:`⚠️ Node.js`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`多模块支持`}),n.jsx(r.td,{children:`✅ Aspect`}),n.jsx(r.td,{children:`⚠️ 手动`}),n.jsx(r.td,{children:`❌ 否`}),n.jsx(r.td,{children:`❌ 否`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`自定义分析`}),n.jsx(r.td,{children:`✅ Aspect`}),n.jsx(r.td,{children:`❌ 否`}),n.jsx(r.td,{children:`⚠️ 有限`}),n.jsx(r.td,{children:`⚠️ 有限`})]})]})]}),`
`,n.jsxs(r.h2,{id:`故障排除`,children:[`故障排除`,n.jsx(r.a,{className:`header-link`,href:`#故障排除`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`消息未被提取`,children:[`消息未被提取`,n.jsx(r.a,{className:`header-link`,href:`#消息未被提取`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`确认你的 `,n.jsx(r.code,{children:`srcs`}),` glob 模式能匹配到你的文件`]}),`
`,n.jsxs(r.li,{children:[`检查你是否使用了标准的属性名称（参见`,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`包装组件指南`}),`）`]}),`
`,n.jsxs(r.li,{children:[`如果使用了 `,n.jsx(r.code,{children:`formatMessage()`}),`，请确保已启用 `,n.jsx(r.code,{children:`extract_from_format_message_call`})]}),`
`,n.jsxs(r.li,{children:[`使用 `,n.jsx(r.code,{children:`additional_component_names`}),` 和 `,n.jsx(r.code,{children:`additional_function_names`}),` 添加自定义组件/函数`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`构建错误`,children:[`构建错误`,n.jsx(r.a,{className:`header-link`,href:`#构建错误`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`检查 `,n.jsx(r.code,{children:`rules_formatjs`}),` 是否已正确添加到 MODULE.bazel 中`]}),`
`,n.jsx(r.li,{children:`确认工具链已注册（应自动完成）`}),`
`,n.jsx(r.li,{children:`检查 Bazel 版本兼容性（需要 Bazel 6.0+）`}),`
`]}),`
`,n.jsxs(r.h3,{id:`聚合不生效`,children:[`聚合不生效`,n.jsx(r.a,{className:`header-link`,href:`#聚合不生效`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`确保使用了正确的 aspect：`,n.jsx(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,n.jsxs(r.li,{children:[`确认所有 deps 都是 `,n.jsx(r.code,{children:`formatjs_extract`}),` 目标`]}),`
`,n.jsxs(r.li,{children:[`检查你的系统中是否有 `,n.jsx(r.code,{children:`jq`})]}),`
`,n.jsxs(r.li,{children:[`使用 `,n.jsx(r.code,{children:`--output_groups=aggregated_messages`}),` 标志`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`构建缓慢`,children:[`构建缓慢`,n.jsx(r.a,{className:`header-link`,href:`#构建缓慢`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`在 `,n.jsx(r.code,{children:`.bazelrc`}),` 中启用远程缓存`]}),`
`,n.jsxs(r.li,{children:[`使用 `,n.jsx(r.code,{children:`formatjs_aggregate`}),` 搭配 aspect，而不是手动合并`]}),`
`,n.jsx(r.li,{children:`确保正在使用 Rust 工具链（查看 Bazel 日志）`}),`
`,n.jsx(r.li,{children:`考虑将大型源文件集拆分为多个提取目标`}),`
`]}),`
`,n.jsxs(r.h2,{id:`资源`,children:[`资源`,n.jsx(r.a,{className:`header-link`,href:`#资源`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS 文档`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/tooling/cli`,children:`FormatJS CLI`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`包装组件指南`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs GitHub 仓库`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`另请参阅`,children:[`另请参阅`,n.jsx(r.a,{className:`header-link`,href:`#另请参阅`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`CLI 文档`}),` - 命令行工具`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`Babel 插件文档`}),` - Babel 集成`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`TypeScript Transformer 文档`}),` - TypeScript 集成`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-extraction`,children:`消息提取指南`}),` - 提取的通用概念`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};