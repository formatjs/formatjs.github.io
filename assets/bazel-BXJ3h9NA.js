import{n as e,t}from"./index-DOCHo_-W.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`适用于 `,(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` 的 Bazel 规则——通过 Bazel 构建集成为你的 Web 应用实现国际化。`]}),`
`,(0,n.jsxs)(r.h2,{id:`功能`,children:[`功能`,(0,n.jsx)(r.a,{className:`header-link`,href:`#功能`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`从源文件（TypeScript、JavaScript、JSX、TSX）中提取消息`}),`
`,(0,n.jsx)(r.li,{children:`编译消息以优化运行时性能`}),`
`,(0,n.jsx)(r.li,{children:`校验翻译的完整性`}),`
`,(0,n.jsx)(r.li,{children:`跨多个模块聚合消息`}),`
`,(0,n.jsx)(r.li,{children:`原生 Rust CLI 工具链，构建速度快`}),`
`,(0,n.jsx)(r.li,{children:`类型安全的消息提取与编译`}),`
`,(0,n.jsx)(r.li,{children:`用于高级分析的自定义 Bazel aspect`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`安装`,children:[`安装`,(0,n.jsx)(r.a,{className:`header-link`,href:`#安装`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`将 `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` 添加到你的 `,(0,n.jsx)(r.code,{children:`MODULE.bazel`}),`：`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-starlark code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,(0,n.jsx)(r.p,{children:`或者使用 GitHub 上的特定提交：`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`git_override(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`用法`,children:[`用法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`提取消息`,children:[`提取消息`,(0,n.jsx)(r.a,{className:`header-link`,href:`#提取消息`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`从源代码中提取需要国际化的消息：`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`编译消息`,children:[`编译消息`,(0,n.jsx)(r.a,{className:`header-link`,href:`#编译消息`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`编译已提取的消息，以优化运行时性能：`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`校验翻译`,children:[`校验翻译`,(0,n.jsx)(r.a,{className:`header-link`,href:`#校验翻译`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`校验翻译是否完整且格式正确：`}),`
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
`,(0,n.jsxs)(r.h3,{id:`聚合消息`,children:[`聚合消息`,(0,n.jsx)(r.a,{className:`header-link`,href:`#聚合消息`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`将多个模块的消息聚合到单个文件中：`}),`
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
`,(0,n.jsx)(r.p,{children:`然后使用该 aspect 进行构建：`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`完整示例`,children:[`完整示例`,(0,n.jsx)(r.a,{className:`header-link`,href:`#完整示例`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.h2,{id:`api-参考`,children:[`API 参考`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-参考`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`从源文件中提取消息。这是一个 `,(0,n.jsx)(r.strong,{children:`自定义 Bazel 规则`}),`（而不是宏），这意味着你可以为它附加 aspect，以进行高级的构建图分析。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`属性：`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`属性`}),(0,n.jsx)(r.th,{children:`类型`}),(0,n.jsx)(r.th,{children:`必需`}),(0,n.jsx)(r.th,{children:`说明`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsx)(r.td,{children:`目标名称`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`srcs`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsx)(r.td,{children:`要从中提取消息的源文件列表`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsxs)(r.td,{children:[`输出 JSON 文件（默认为 `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`）`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`id_interpolation_pattern`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsxs)(r.td,{children:[`用于生成消息 ID 的模式（例如 `,(0,n.jsx)(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`）`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`extract_from_format_message_call`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsxs)(r.td,{children:[`从 `,(0,n.jsx)(r.code,{children:`formatMessage()`}),` 调用中提取`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_component_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsxs)(r.td,{children:[`要从中提取消息的其他组件名称（参见`,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`包装组件指南`}),`）`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_function_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsxs)(r.td,{children:[`要从中提取消息的其他函数名称（参见`,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`包装组件指南`}),`）`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ignore`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsx)(r.td,{children:`要忽略的 glob 模式列表`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Provider：`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`DefaultInfo`}),`：包含已提取消息的 JSON 文件`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`FormatjsExtractInfo`}),`：自定义 provider，包含：`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`messages`}),`：包含已提取消息的文件`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`srcs`}),`：源文件的 depset`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id_interpolation_pattern`}),`：用于生成 ID 的模式`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`使用包装组件的示例：`})}),`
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
`,(0,n.jsx)(r.p,{children:`编译已提取的消息，以优化运行时性能。`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`属性：`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`属性`}),(0,n.jsx)(r.th,{children:`类型`}),(0,n.jsx)(r.th,{children:`必需`}),(0,n.jsx)(r.th,{children:`说明`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsx)(r.td,{children:`目标名称`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`src`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsx)(r.td,{children:`包含已提取消息的源 JSON 文件`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsxs)(r.td,{children:[`输出的已编译 JSON 文件（默认为 `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`）`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ast`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsx)(r.td,{children:`编译为 AST 格式，以获得更好的运行时性能（推荐）`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`format`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`否`}),(0,n.jsxs)(r.td,{children:[`输入格式：`,(0,n.jsx)(r.code,{children:`simple`}),`、`,(0,n.jsx)(r.code,{children:`crowdin`}),`、`,(0,n.jsx)(r.code,{children:`smartling`}),` 或 `,(0,n.jsx)(r.code,{children:`transifex`})]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`示例：`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    format = "simple",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`校验翻译是否完整且格式正确。`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`属性：`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`属性`}),(0,n.jsx)(r.th,{children:`类型`}),(0,n.jsx)(r.th,{children:`必需`}),(0,n.jsx)(r.th,{children:`说明`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsx)(r.td,{children:`目标名称`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`reference`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsx)(r.td,{children:`参考消息文件（通常为基础语言）`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`translations`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsx)(r.td,{children:`要校验的翻译文件列表`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`示例：`})}),`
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
`,(0,n.jsx)(r.p,{children:`创建一个聚合目标，用于收集多个模块中的消息。`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`属性：`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`属性`}),(0,n.jsx)(r.th,{children:`类型`}),(0,n.jsx)(r.th,{children:`必需`}),(0,n.jsx)(r.th,{children:`说明`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsx)(r.td,{children:`目标名称`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`deps`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`是`}),(0,n.jsxs)(r.td,{children:[`要聚合的 `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` 目标列表`]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`示例：`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`使用聚合 aspect 进行构建：`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`输出：`,(0,n.jsx)(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),`，其中包含所有合并后的消息。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`合并策略`}),`：使用 `,(0,n.jsx)(r.code,{children:`jq`}),` 合并 JSON 对象。对于重复的键，后面的文件会覆盖前面的文件。`]}),`
`,(0,n.jsxs)(r.h2,{id:`与-react-集成`,children:[`与 React 集成`,(0,n.jsx)(r.a,{className:`header-link`,href:`#与-react-集成`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`将已编译的消息与 `,(0,n.jsx)(r.code,{children:`react-intl`}),` 搭配使用：`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`高级使用-aspect`,children:[`高级：使用 Aspect`,(0,n.jsx)(r.a,{className:`header-link`,href:`#高级使用-aspect`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`由于 `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` 是一个自定义规则，你可以为它附加 Bazel aspect，以进行高级分析和转换。这适用于：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`收集已提取消息的统计信息`}),`
`,(0,n.jsx)(r.li,{children:`校验消息格式与完整性`}),`
`,(0,n.jsx)(r.li,{children:`跨多个目标聚合消息`}),`
`,(0,n.jsx)(r.li,{children:`自定义报告与分析`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`消息聚合-aspect`,children:[`消息聚合 Aspect`,(0,n.jsx)(r.a,{className:`header-link`,href:`#消息聚合-aspect`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs_aggregate_aspect`}),` 会使用 `,(0,n.jsx)(r.code,{children:`jq`}),` 收集某个目标及其所有依赖中已提取的消息，并将它们合并到单个 JSON 文件中。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`示例：`})}),`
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
`,(0,n.jsx)(r.p,{children:`然后使用该 aspect 进行构建：`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`内置示例-aspect`,children:[`内置示例 Aspect`,(0,n.jsx)(r.a,{className:`header-link`,href:`#内置示例-aspect`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`该库在 `,(0,n.jsx)(r.code,{children:`formatjs/aspects.bzl`}),` 中提供了一些演示用的 aspect：`]}),`
`,(0,n.jsxs)(r.h4,{id:`消息统计`,children:[`消息统计`,(0,n.jsx)(r.a,{className:`header-link`,href:`#消息统计`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`收集已提取消息的统计信息：`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`消息校验`,children:[`消息校验`,(0,n.jsx)(r.a,{className:`header-link`,href:`#消息校验`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`校验消息的格式和结构：`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`消息收集`,children:[`消息收集`,(0,n.jsx)(r.a,{className:`header-link`,href:`#消息收集`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`收集所有依赖中的消息：`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`创建自定义-aspect`,children:[`创建自定义 Aspect`,(0,n.jsx)(r.a,{className:`header-link`,href:`#创建自定义-aspect`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`你可以创建自定义 aspect 来分析和转换已提取的消息：`}),`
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
`,(0,n.jsxs)(r.h2,{id:`工具链`,children:[`工具链`,(0,n.jsx)(r.a,{className:`header-link`,href:`#工具链`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`rules_formatjs 使用原生 Rust CLI 工具链，该工具链会针对你的平台自动下载。工具链支持：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`macOS（Apple Silicon 和 Intel）`}),`
`,(0,n.jsx)(r.li,{children:`Linux（x86_64）`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`添加 MODULE.bazel 依赖后，工具链会自动注册。二进制文件从 GitHub releases 获取，并由 Bazel 缓存。`}),`
`,(0,n.jsxs)(r.h3,{id:`性能优势`,children:[`性能优势`,(0,n.jsx)(r.a,{className:`header-link`,href:`#性能优势`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`原生 Rust CLI 比基于 Node.js 的工具快得多：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`在仓库内置的 Rust 与 TypeScript CLI 基准测试中，消息提取 `,(0,n.jsx)(r.strong,{children:`快 20.90 倍`})]}),`
`,(0,n.jsxs)(r.li,{children:[`对于受支持的提取、编译和校验工作流，`,(0,n.jsx)(r.strong,{children:`无需 Node.js 运行时`})]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:`内存占用极小`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`即时启动`}),`——无需初始化 JavaScript 运行时`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`适合 CI/CD`}),`——在持续集成中构建迅速`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`原生 CLI 使用 Rayon 并行处理每个文件的工作。默认情况下，Rayon 使用可用的逻辑 CPU 数量。在资源受限的 CI 执行器上运行时，可以设置 `,(0,n.jsx)(r.code,{children:`RAYON_NUM_THREADS`}),`
来限制工作线程数。`]}),`
`,(0,n.jsxs)(r.p,{children:[`这些规则所使用的 Rust CLI 覆盖了原生工具链所支持的
FormatJS 工作流。`,(0,n.jsx)(r.code,{children:`@formatjs/cli`}),` 中仅限 Node.js 的行为，例如
Vue、Svelte、Handlebars、Glimmer、GTS 和 GJS 的框架模板提取，在独立的原生二进制文件中不可用。用于编译的自定义 JavaScript
格式化器文件在 Node.js CLI 中已被弃用，独立的原生二进制文件也不支持它们。`]}),`
`,(0,n.jsxs)(r.h2,{id:`常见工作流`,children:[`常见工作流`,(0,n.jsx)(r.a,{className:`header-link`,href:`#常见工作流`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`开发工作流`,children:[`开发工作流`,(0,n.jsx)(r.a,{className:`header-link`,href:`#开发工作流`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`从源文件中提取消息`}),`
`,(0,n.jsx)(r.li,{children:`为开发环境编译（使用 AST 以获得更好的性能）`}),`
`,(0,n.jsx)(r.li,{children:`校验翻译是否完整`}),`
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
`,(0,n.jsxs)(r.h3,{id:`生产工作流`,children:[`生产工作流`,(0,n.jsx)(r.a,{className:`header-link`,href:`#生产工作流`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`从所有模块中提取消息`}),`
`,(0,n.jsx)(r.li,{children:`在整个应用范围内聚合`}),`
`,(0,n.jsx)(r.li,{children:`使用 AST 优化进行编译`}),`
`,(0,n.jsx)(r.li,{children:`校验所有翻译`}),`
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
`,(0,n.jsx)(r.p,{children:`构建聚合后的消息：`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`cicd-集成`,children:[`CI/CD 集成`,(0,n.jsx)(r.a,{className:`header-link`,href:`#cicd-集成`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`将校验添加到你的 CI 流水线中：`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`示例`,children:[`示例`,(0,n.jsx)(r.a,{className:`header-link`,href:`#示例`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs 仓库`}),`中提供了完整的可运行示例：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` - 基本的消息提取、编译和校验`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` - 聚合多个模块中的消息`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`与其他工具的比较`,children:[`与其他工具的比较`,(0,n.jsx)(r.a,{className:`header-link`,href:`#与其他工具的比较`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`功能`}),(0,n.jsx)(r.th,{children:`Bazel 规则`}),(0,n.jsx)(r.th,{children:`CLI`}),(0,n.jsx)(r.th,{children:`Babel 插件`}),(0,n.jsx)(r.th,{children:`TS Transformer`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`构建系统集成`}),(0,n.jsx)(r.td,{children:`✅ 原生`}),(0,n.jsx)(r.td,{children:`❌ 外部`}),(0,n.jsx)(r.td,{children:`❌ 外部`}),(0,n.jsx)(r.td,{children:`❌ 外部`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`增量构建`}),(0,n.jsx)(r.td,{children:`✅ 是`}),(0,n.jsx)(r.td,{children:`❌ 否`}),(0,n.jsx)(r.td,{children:`⚠️ 部分`}),(0,n.jsx)(r.td,{children:`⚠️ 部分`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`缓存`}),(0,n.jsx)(r.td,{children:`✅ 是`}),(0,n.jsx)(r.td,{children:`❌ 否`}),(0,n.jsx)(r.td,{children:`⚠️ 有限`}),(0,n.jsx)(r.td,{children:`⚠️ 有限`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`消息聚合`}),(0,n.jsx)(r.td,{children:`✅ 原生`}),(0,n.jsx)(r.td,{children:`⚠️ 手动`}),(0,n.jsx)(r.td,{children:`❌ 否`}),(0,n.jsx)(r.td,{children:`❌ 否`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`翻译校验`}),(0,n.jsx)(r.td,{children:`✅ 原生`}),(0,n.jsx)(r.td,{children:`✅ 是`}),(0,n.jsx)(r.td,{children:`❌ 否`}),(0,n.jsx)(r.td,{children:`❌ 否`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`AST 编译`}),(0,n.jsx)(r.td,{children:`✅ 是`}),(0,n.jsx)(r.td,{children:`✅ 是`}),(0,n.jsx)(r.td,{children:`✅ 是`}),(0,n.jsx)(r.td,{children:`✅ 是`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`性能`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`多模块支持`}),(0,n.jsx)(r.td,{children:`✅ Aspect`}),(0,n.jsx)(r.td,{children:`⚠️ 手动`}),(0,n.jsx)(r.td,{children:`❌ 否`}),(0,n.jsx)(r.td,{children:`❌ 否`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`自定义分析`}),(0,n.jsx)(r.td,{children:`✅ Aspect`}),(0,n.jsx)(r.td,{children:`❌ 否`}),(0,n.jsx)(r.td,{children:`⚠️ 有限`}),(0,n.jsx)(r.td,{children:`⚠️ 有限`})]})]})]}),`
`,(0,n.jsxs)(r.h2,{id:`故障排除`,children:[`故障排除`,(0,n.jsx)(r.a,{className:`header-link`,href:`#故障排除`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`消息未被提取`,children:[`消息未被提取`,(0,n.jsx)(r.a,{className:`header-link`,href:`#消息未被提取`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`确认你的 `,(0,n.jsx)(r.code,{children:`srcs`}),` glob 模式能匹配到你的文件`]}),`
`,(0,n.jsxs)(r.li,{children:[`检查你是否使用了标准的属性名称（参见`,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`包装组件指南`}),`）`]}),`
`,(0,n.jsxs)(r.li,{children:[`如果使用了 `,(0,n.jsx)(r.code,{children:`formatMessage()`}),`，请确保已启用 `,(0,n.jsx)(r.code,{children:`extract_from_format_message_call`})]}),`
`,(0,n.jsxs)(r.li,{children:[`使用 `,(0,n.jsx)(r.code,{children:`additional_component_names`}),` 和 `,(0,n.jsx)(r.code,{children:`additional_function_names`}),` 添加自定义组件/函数`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`构建错误`,children:[`构建错误`,(0,n.jsx)(r.a,{className:`header-link`,href:`#构建错误`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`检查 `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` 是否已正确添加到 MODULE.bazel 中`]}),`
`,(0,n.jsx)(r.li,{children:`确认工具链已注册（应自动完成）`}),`
`,(0,n.jsx)(r.li,{children:`检查 Bazel 版本兼容性（需要 Bazel 6.0+）`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`聚合不生效`,children:[`聚合不生效`,(0,n.jsx)(r.a,{className:`header-link`,href:`#聚合不生效`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`确保使用了正确的 aspect：`,(0,n.jsx)(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,(0,n.jsxs)(r.li,{children:[`确认所有 deps 都是 `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` 目标`]}),`
`,(0,n.jsxs)(r.li,{children:[`检查你的系统中是否有 `,(0,n.jsx)(r.code,{children:`jq`})]}),`
`,(0,n.jsxs)(r.li,{children:[`使用 `,(0,n.jsx)(r.code,{children:`--output_groups=aggregated_messages`}),` 标志`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`构建缓慢`,children:[`构建缓慢`,(0,n.jsx)(r.a,{className:`header-link`,href:`#构建缓慢`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`在 `,(0,n.jsx)(r.code,{children:`.bazelrc`}),` 中启用远程缓存`]}),`
`,(0,n.jsxs)(r.li,{children:[`使用 `,(0,n.jsx)(r.code,{children:`formatjs_aggregate`}),` 搭配 aspect，而不是手动合并`]}),`
`,(0,n.jsx)(r.li,{children:`确保正在使用 Rust 工具链（查看 Bazel 日志）`}),`
`,(0,n.jsx)(r.li,{children:`考虑将大型源文件集拆分为多个提取目标`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`资源`,children:[`资源`,(0,n.jsx)(r.a,{className:`header-link`,href:`#资源`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS 文档`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`FormatJS CLI`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`包装组件指南`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs GitHub 仓库`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`另请参阅`,children:[`另请参阅`,(0,n.jsx)(r.a,{className:`header-link`,href:`#另请参阅`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`CLI 文档`}),` - 命令行工具`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`Babel 插件文档`}),` - Babel 集成`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`TypeScript Transformer 文档`}),` - TypeScript 集成`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/message-extraction`,children:`消息提取指南`}),` - 提取的通用概念`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};