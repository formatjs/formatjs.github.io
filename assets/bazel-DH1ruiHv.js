import{n as e,t}from"./index-BoEWNEmj.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` 向けの Bazel ルールです。Bazel のビルドに統合して Web アプリを国際化できます。`]}),`
`,n.jsxs(r.h2,{id:`機能`,children:[`機能`,n.jsx(r.a,{className:`header-link`,href:`#機能`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`ソースファイル（TypeScript、JavaScript、JSX、TSX）からメッセージを抽出`}),`
`,n.jsx(r.li,{children:`メッセージをコンパイルして実行時のパフォーマンスを最適化`}),`
`,n.jsx(r.li,{children:`翻訳の抜け漏れを検証`}),`
`,n.jsx(r.li,{children:`複数のモジュールにまたがるメッセージを集約`}),`
`,n.jsx(r.li,{children:`ネイティブの Rust CLI ツールチェーンによる高速ビルド`}),`
`,n.jsx(r.li,{children:`型安全なメッセージの抽出とコンパイル`}),`
`,n.jsx(r.li,{children:`高度な分析のためのカスタム Bazel アスペクト`}),`
`]}),`
`,n.jsxs(r.h2,{id:`インストール`,children:[`インストール`,n.jsx(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`rules_formatjs`}),` を `,n.jsx(r.code,{children:`MODULE.bazel`}),` に追加します。`]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`language-starlark code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,n.jsx(r.p,{children:`または、GitHub 上の特定のコミットを使います。`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`git_override(
`}),n.jsx(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),n.jsx(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),n.jsx(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`メッセージの抽出`,children:[`メッセージの抽出`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの抽出`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ソースコードから国際化対象のメッセージを抽出します。`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`メッセージのコンパイル`,children:[`メッセージのコンパイル`,n.jsx(r.a,{className:`header-link`,href:`#メッセージのコンパイル`,children:`#`})]}),`
`,n.jsx(r.p,{children:`抽出したメッセージをコンパイルし、実行時の処理を最適化します。`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`翻訳の検証`,children:[`翻訳の検証`,n.jsx(r.a,{className:`header-link`,href:`#翻訳の検証`,children:`#`})]}),`
`,n.jsx(r.p,{children:`翻訳に抜け漏れがなく、フォーマットが正しいことを検証します。`}),`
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
`,n.jsxs(r.h3,{id:`メッセージの集約`,children:[`メッセージの集約`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの集約`,children:`#`})]}),`
`,n.jsx(r.p,{children:`複数のモジュールのメッセージを 1 つのファイルにまとめます。`}),`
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
`,n.jsx(r.p,{children:`次に、アスペクトを指定してビルドします。`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`完全な例`,children:[`完全な例`,n.jsx(r.a,{className:`header-link`,href:`#完全な例`,children:`#`})]}),`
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
`,n.jsxs(r.h2,{id:`api-リファレンス`,children:[`API リファレンス`,n.jsx(r.a,{className:`header-link`,href:`#api-リファレンス`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ソースファイルからメッセージを抽出します。マクロではなく `,n.jsx(r.strong,{children:`Bazel のカスタムルール`}),`なので、アスペクトを適用してビルドグラフを高度に分析できます。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`属性`}),n.jsx(r.th,{children:`型`}),n.jsx(r.th,{children:`必須`}),n.jsx(r.th,{children:`説明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`はい`}),n.jsx(r.td,{children:`ターゲット名`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`srcs`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`はい`}),n.jsx(r.td,{children:`抽出元のソースファイルのリスト`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`いいえ`}),n.jsxs(r.td,{children:[`出力 JSON ファイル（デフォルトは `,n.jsx(r.code,{children:`name + ".json"`}),`）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`id_interpolation_pattern`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`いいえ`}),n.jsxs(r.td,{children:[`メッセージ ID の生成パターン（例: `,n.jsx(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`extract_from_format_message_call`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`いいえ`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`formatMessage()`}),` の呼び出しから抽出`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_component_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`いいえ`}),n.jsxs(r.td,{children:[`抽出対象に追加するコンポーネント名（`,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`自動 ID 付きラッパーコンポーネント`}),`を参照）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_function_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`いいえ`}),n.jsxs(r.td,{children:[`抽出対象に追加する関数名（`,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`自動 ID 付きラッパーコンポーネント`}),`を参照）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ignore`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`いいえ`}),n.jsx(r.td,{children:`無視する glob パターンのリスト`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロバイダー:`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`DefaultInfo`}),`: 抽出したメッセージの JSON ファイルを含みます`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`FormatjsExtractInfo`}),`: 次の項目を持つカスタムプロバイダーです。`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`messages`}),`: 抽出したメッセージを含むファイル`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`srcs`}),`: ソースファイルの depset`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id_interpolation_pattern`}),`: ID の生成に使うパターン`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`ラッパーコンポーネントを使った例:`})}),`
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
`,n.jsx(r.p,{children:`抽出したメッセージをコンパイルし、実行時の処理を最適化します。`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`属性`}),n.jsx(r.th,{children:`型`}),n.jsx(r.th,{children:`必須`}),n.jsx(r.th,{children:`説明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`はい`}),n.jsx(r.td,{children:`ターゲット名`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`src`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`はい`}),n.jsx(r.td,{children:`抽出したメッセージを含む入力 JSON ファイル`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`いいえ`}),n.jsxs(r.td,{children:[`コンパイル済みの出力 JSON ファイル（デフォルトは `,n.jsx(r.code,{children:`name + ".json"`}),`）`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ast`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`いいえ`}),n.jsx(r.td,{children:`AST 形式にコンパイルして実行時のパフォーマンスを向上（推奨）`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`format`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`いいえ`}),n.jsxs(r.td,{children:[`入力形式: `,n.jsx(r.code,{children:`simple`}),`、`,n.jsx(r.code,{children:`crowdin`}),`、`,n.jsx(r.code,{children:`smartling`}),`、`,n.jsx(r.code,{children:`transifex`}),` のいずれか`]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`    format = "simple",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,n.jsx(r.p,{children:`翻訳に抜け漏れがなく、フォーマットが正しいことを検証します。`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`属性`}),n.jsx(r.th,{children:`型`}),n.jsx(r.th,{children:`必須`}),n.jsx(r.th,{children:`説明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`はい`}),n.jsx(r.td,{children:`ターゲット名`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`reference`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`はい`}),n.jsx(r.td,{children:`基準となるメッセージファイル（通常は基準言語のもの）`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`translations`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`はい`}),n.jsx(r.td,{children:`検証対象の翻訳ファイルのリスト`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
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
`,n.jsx(r.p,{children:`複数のモジュールからメッセージを収集する集約ターゲットを作成します。`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`属性`}),n.jsx(r.th,{children:`型`}),n.jsx(r.th,{children:`必須`}),n.jsx(r.th,{children:`説明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`はい`}),n.jsx(r.td,{children:`ターゲット名`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`deps`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`はい`}),n.jsxs(r.td,{children:[`集約する `,n.jsx(r.code,{children:`formatjs_extract`}),` ターゲットのリスト`]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`集約用アスペクトを指定してビルドします。`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.p,{children:[`出力: `,n.jsx(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` にマージされたすべてのメッセージが含まれます。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`マージ方法`}),`: `,n.jsx(r.code,{children:`jq`}),` を使って JSON オブジェクトをマージします。キーが重複する場合、後のファイルが前のファイルの値を上書きします。`]}),`
`,n.jsxs(r.h2,{id:`react-との連携`,children:[`React との連携`,n.jsx(r.a,{className:`header-link`,href:`#react-との連携`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`コンパイル済みのメッセージを `,n.jsx(r.code,{children:`react-intl`}),` で使います。`]}),`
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
`,n.jsxs(r.h2,{id:`応用-アスペクトの使用`,children:[`応用: アスペクトの使用`,n.jsx(r.a,{className:`header-link`,href:`#応用-アスペクトの使用`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs_extract`}),` はカスタムルールなので、Bazel アスペクトを適用して高度な分析や変換を行えます。次のような用途に便利です。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`抽出したメッセージの統計情報の収集`}),`
`,n.jsx(r.li,{children:`メッセージの形式や抜け漏れの検証`}),`
`,n.jsx(r.li,{children:`複数のターゲットにまたがるメッセージの集約`}),`
`,n.jsx(r.li,{children:`独自のレポート作成や分析`}),`
`]}),`
`,n.jsxs(r.h3,{id:`メッセージ集約用アスペクト`,children:[`メッセージ集約用アスペクト`,n.jsx(r.a,{className:`header-link`,href:`#メッセージ集約用アスペクト`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs_aggregate_aspect`}),` は、ターゲットとそのすべての依存先から抽出されたメッセージを収集し、`,n.jsx(r.code,{children:`jq`}),` を使って 1 つの JSON ファイルにマージします。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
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
`,n.jsx(r.p,{children:`次に、アスペクトを指定してビルドします。`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`組み込みのサンプルアスペクト`,children:[`組み込みのサンプルアスペクト`,n.jsx(r.a,{className:`header-link`,href:`#組み込みのサンプルアスペクト`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ライブラリの `,n.jsx(r.code,{children:`formatjs/aspects.bzl`}),` にアスペクトの使用例が含まれています。`]}),`
`,n.jsxs(r.h4,{id:`メッセージの統計`,children:[`メッセージの統計`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの統計`,children:`#`})]}),`
`,n.jsx(r.p,{children:`抽出したメッセージの統計情報を収集します。`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,n.jsxs(r.h4,{id:`メッセージの検証`,children:[`メッセージの検証`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの検証`,children:`#`})]}),`
`,n.jsx(r.p,{children:`メッセージの形式と構造を検証します。`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,n.jsxs(r.h4,{id:`メッセージの収集`,children:[`メッセージの収集`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの収集`,children:`#`})]}),`
`,n.jsx(r.p,{children:`すべての依存先からメッセージを収集します。`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`カスタムアスペクトの作成`,children:[`カスタムアスペクトの作成`,n.jsx(r.a,{className:`header-link`,href:`#カスタムアスペクトの作成`,children:`#`})]}),`
`,n.jsx(r.p,{children:`抽出したメッセージを分析・変換するカスタムアスペクトを作成できます。`}),`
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
`,n.jsxs(r.h2,{id:`ツールチェーン`,children:[`ツールチェーン`,n.jsx(r.a,{className:`header-link`,href:`#ツールチェーン`,children:`#`})]}),`
`,n.jsx(r.p,{children:`rules_formatjs は、ご利用のプラットフォーム向けに自動でダウンロードされるネイティブの Rust CLI ツールチェーンを使います。対応プラットフォームは次のとおりです。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`macOS（Apple Silicon と Intel）`}),`
`,n.jsx(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,n.jsx(r.p,{children:`MODULE.bazel に依存関係を追加すると、ツールチェーンが自動的に登録されます。バイナリは GitHub リリースから取得され、Bazel がキャッシュします。`}),`
`,n.jsxs(r.h3,{id:`パフォーマンス上の利点`,children:[`パフォーマンス上の利点`,n.jsx(r.a,{className:`header-link`,href:`#パフォーマンス上の利点`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ネイティブの Rust CLI は、Node.js ベースのツールより大幅に高速です。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`リポジトリにある Rust CLI と TypeScript CLI の比較ベンチマークでメッセージ抽出が `,n.jsx(r.strong,{children:`20.90 倍高速`})]}),`
`,n.jsxs(r.li,{children:[`対応する抽出、コンパイル、検証のワークフローでは `,n.jsx(r.strong,{children:`Node.js ランタイムが不要`})]}),`
`,n.jsx(r.li,{children:n.jsx(r.strong,{children:`メモリ使用量を最小限に抑制`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`即時起動`}),` - JavaScript ランタイムの初期化が不要`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`CI/CD に最適`}),` - 継続的インテグレーションでの高速ビルド`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`ネイティブ CLI は Rayon でファイルごとの処理を並列化します。デフォルトでは、Rayon は利用可能な論理 CPU 数を使います。リソースに制約のある CI 実行環境では、`,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),` を設定してワーカースレッド数に上限を設けてください。`]}),`
`,n.jsxs(r.p,{children:[`これらのルールで使う Rust CLI は、ネイティブツールチェーンが対応する FormatJS ワークフローを扱えます。Vue、Svelte、Handlebars、Glimmer、GTS、GJS のフレームワークテンプレートからの抽出など、`,n.jsx(r.code,{children:`@formatjs/cli`}),` の Node.js 専用の機能は、スタンドアロンのネイティブバイナリでは使えません。コンパイル用のカスタム JavaScript フォーマッターファイルは、Node.js CLI では非推奨で、スタンドアロンのネイティブバイナリでは未対応です。`]}),`
`,n.jsxs(r.h2,{id:`一般的なワークフロー`,children:[`一般的なワークフロー`,n.jsx(r.a,{className:`header-link`,href:`#一般的なワークフロー`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`開発用ワークフロー`,children:[`開発用ワークフロー`,n.jsx(r.a,{className:`header-link`,href:`#開発用ワークフロー`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`ソースファイルからメッセージを抽出します。`}),`
`,n.jsx(r.li,{children:`開発用にコンパイルします（パフォーマンス向上のため AST を使用）。`}),`
`,n.jsx(r.li,{children:`翻訳に抜け漏れがないことを検証します。`}),`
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
`,n.jsxs(r.h3,{id:`本番用ワークフロー`,children:[`本番用ワークフロー`,n.jsx(r.a,{className:`header-link`,href:`#本番用ワークフロー`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`すべてのモジュールから抽出します。`}),`
`,n.jsx(r.li,{children:`アプリケーション全体で集約します。`}),`
`,n.jsx(r.li,{children:`AST による最適化を有効にしてコンパイルします。`}),`
`,n.jsx(r.li,{children:`すべての翻訳を検証します。`}),`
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
`,n.jsx(r.p,{children:`集約したメッセージをビルドします。`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`cicd-との連携`,children:[`CI/CD との連携`,n.jsx(r.a,{className:`header-link`,href:`#cicd-との連携`,children:`#`})]}),`
`,n.jsx(r.p,{children:`CI パイプラインに検証を追加します。`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,n.jsxs(r.h2,{id:`例`,children:[`例`,n.jsx(r.a,{className:`header-link`,href:`#例`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`実際に動作する完全な例は `,n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs リポジトリ`}),`にあります。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` - 基本的なメッセージの抽出、コンパイル、検証`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` - 複数のモジュールからのメッセージの集約`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`他のツールとの比較`,children:[`他のツールとの比較`,n.jsx(r.a,{className:`header-link`,href:`#他のツールとの比較`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`機能`}),n.jsx(r.th,{children:`Bazel ルール`}),n.jsx(r.th,{children:`CLI`}),n.jsx(r.th,{children:`Babel プラグイン`}),n.jsx(r.th,{children:`TS トランスフォーマー`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`ビルドシステムとの連携`}),n.jsx(r.td,{children:`✅ 標準対応`}),n.jsx(r.td,{children:`❌ 外部`}),n.jsx(r.td,{children:`❌ 外部`}),n.jsx(r.td,{children:`❌ 外部`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`増分ビルド`}),n.jsx(r.td,{children:`✅ 対応`}),n.jsx(r.td,{children:`❌ 未対応`}),n.jsx(r.td,{children:`⚠️ 一部対応`}),n.jsx(r.td,{children:`⚠️ 一部対応`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`キャッシュ`}),n.jsx(r.td,{children:`✅ 対応`}),n.jsx(r.td,{children:`❌ 未対応`}),n.jsx(r.td,{children:`⚠️ 制限あり`}),n.jsx(r.td,{children:`⚠️ 制限あり`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`メッセージの集約`}),n.jsx(r.td,{children:`✅ 標準対応`}),n.jsx(r.td,{children:`⚠️ 手動`}),n.jsx(r.td,{children:`❌ 未対応`}),n.jsx(r.td,{children:`❌ 未対応`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`翻訳の検証`}),n.jsx(r.td,{children:`✅ 標準対応`}),n.jsx(r.td,{children:`✅ 対応`}),n.jsx(r.td,{children:`❌ 未対応`}),n.jsx(r.td,{children:`❌ 未対応`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`AST へのコンパイル`}),n.jsx(r.td,{children:`✅ 対応`}),n.jsx(r.td,{children:`✅ 対応`}),n.jsx(r.td,{children:`✅ 対応`}),n.jsx(r.td,{children:`✅ 対応`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`パフォーマンス`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`⚠️ Node.js`}),n.jsx(r.td,{children:`⚠️ Node.js`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`複数モジュールへの対応`}),n.jsx(r.td,{children:`✅ アスペクト`}),n.jsx(r.td,{children:`⚠️ 手動`}),n.jsx(r.td,{children:`❌ 未対応`}),n.jsx(r.td,{children:`❌ 未対応`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`独自の分析`}),n.jsx(r.td,{children:`✅ アスペクト`}),n.jsx(r.td,{children:`❌ 未対応`}),n.jsx(r.td,{children:`⚠️ 制限あり`}),n.jsx(r.td,{children:`⚠️ 制限あり`})]})]})]}),`
`,n.jsxs(r.h2,{id:`トラブルシューティング`,children:[`トラブルシューティング`,n.jsx(r.a,{className:`header-link`,href:`#トラブルシューティング`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`メッセージが抽出されない`,children:[`メッセージが抽出されない`,n.jsx(r.a,{className:`header-link`,href:`#メッセージが抽出されない`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`srcs`}),` の glob パターンが対象ファイルに一致することを確認します。`]}),`
`,n.jsxs(r.li,{children:[`標準のプロパティ名を使っていることを確認します（`,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`自動 ID 付きラッパーコンポーネント`}),`を参照）。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`extract_from_format_message_call`}),` が有効になっていることを確認します（`,n.jsx(r.code,{children:`formatMessage()`}),` を使っている場合）。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`additional_component_names`}),` と `,n.jsx(r.code,{children:`additional_function_names`}),` を使って独自のコンポーネントや関数を追加します。`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`ビルドエラー`,children:[`ビルドエラー`,n.jsx(r.a,{className:`header-link`,href:`#ビルドエラー`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`rules_formatjs`}),` が MODULE.bazel に正しくインストールされていることを確認します。`]}),`
`,n.jsx(r.li,{children:`ツールチェーンが登録されていることを確認します（通常は自動で登録されます）。`}),`
`,n.jsx(r.li,{children:`Bazel のバージョンの互換性を確認します（Bazel 6.0 以降が必要）。`}),`
`]}),`
`,n.jsxs(r.h3,{id:`集約が機能しない`,children:[`集約が機能しない`,n.jsx(r.a,{className:`header-link`,href:`#集約が機能しない`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`正しいアスペクトを使っていることを確認します: `,n.jsx(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,n.jsxs(r.li,{children:[`すべての依存先が `,n.jsx(r.code,{children:`formatjs_extract`}),` ターゲットであることを確認します。`]}),`
`,n.jsxs(r.li,{children:[`システムで `,n.jsx(r.code,{children:`jq`}),` が利用できることを確認します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`--output_groups=aggregated_messages`}),` フラグを使います。`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`ビルドが遅い`,children:[`ビルドが遅い`,n.jsx(r.a,{className:`header-link`,href:`#ビルドが遅い`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`.bazelrc`}),` でリモートキャッシュを有効にします。`]}),`
`,n.jsxs(r.li,{children:[`手動でマージせず、`,n.jsx(r.code,{children:`formatjs_aggregate`}),` とアスペクトを組み合わせて使います。`]}),`
`,n.jsx(r.li,{children:`Rust ツールチェーンが使われていることを確認します（Bazel のログを確認してください）。`}),`
`,n.jsx(r.li,{children:`大量のソースファイルを複数の抽出ターゲットに分割することを検討します。`}),`
`]}),`
`,n.jsxs(r.h2,{id:`リソース`,children:[`リソース`,n.jsx(r.a,{className:`header-link`,href:`#リソース`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS ドキュメント`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/tooling/cli`,children:`FormatJS CLI`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`自動 ID 付きラッパーコンポーネント`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs の GitHub リポジトリ`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`関連項目`,children:[`関連項目`,n.jsx(r.a,{className:`header-link`,href:`#関連項目`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`CLI ドキュメント`}),` - コマンドラインツール`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`Babel プラグインのドキュメント`}),` - Babel との連携`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`TypeScript トランスフォーマーのドキュメント`}),` - TypeScript との連携`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-extraction`,children:`メッセージの抽出ガイド`}),` - 抽出の基本概念`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};