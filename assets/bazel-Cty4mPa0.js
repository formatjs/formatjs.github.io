import{n as e,t}from"./index-ZhhymIh6.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`قواعد Bazel لـ `,n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),`، لتدويل تطبيقات الويب لديك من خلال التكامل مع عملية البناء في Bazel.`]}),`
`,n.jsxs(r.h2,{id:`الميزات`,children:[`الميزات`,n.jsx(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`استخراج الرسائل من ملفات المصدر (TypeScript وJavaScript وJSX وTSX)`}),`
`,n.jsx(r.li,{children:`تصريف الرسائل لتحسين الأداء في بيئة التشغيل`}),`
`,n.jsx(r.li,{children:`التحقق من اكتمال الترجمات`}),`
`,n.jsx(r.li,{children:`تجميع الرسائل عبر وحدات متعددة`}),`
`,n.jsx(r.li,{children:`سلسلة أدوات CLI أصلية مكتوبة بـ Rust لعمليات بناء سريعة`}),`
`,n.jsx(r.li,{children:`استخراج الرسائل وتصريفها بأمان الأنواع`}),`
`,n.jsx(r.li,{children:`جوانب (aspects) مخصّصة في Bazel للتحليل المتقدم`}),`
`]}),`
`,n.jsxs(r.h2,{id:`التثبيت`,children:[`التثبيت`,n.jsx(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`أضف `,n.jsx(r.code,{children:`rules_formatjs`}),` إلى الملف `,n.jsx(r.code,{children:`MODULE.bazel`}),`:`]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`language-starlark code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,n.jsx(r.p,{children:`أو استخدم إيداعًا (commit) محددًا من GitHub:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`git_override(
`}),n.jsx(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),n.jsx(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),n.jsx(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,n.jsx(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`استخراج-الرسائل`,children:[`استخراج الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#استخراج-الرسائل`,children:`#`})]}),`
`,n.jsx(r.p,{children:`استخرج الرسائل المدوَّلة من شيفرتك المصدرية:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`تصريف-الرسائل`,children:[`تصريف الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#تصريف-الرسائل`,children:`#`})]}),`
`,n.jsx(r.p,{children:`صرّف الرسائل المستخرجة لتحسين الأداء في بيئة التشغيل:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`التحقق-من-الترجمات`,children:[`التحقق من الترجمات`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-الترجمات`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تحقّق من أن الترجمات مكتملة ومنسّقة بشكل صحيح:`}),`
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
`,n.jsxs(r.h3,{id:`تجميع-الرسائل`,children:[`تجميع الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#تجميع-الرسائل`,children:`#`})]}),`
`,n.jsx(r.p,{children:`اجمع الرسائل من وحدات متعددة في ملف واحد:`}),`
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
`,n.jsx(r.p,{children:`ثم ابنِ باستخدام الجانب (aspect):`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`مثال-كامل`,children:[`مثال كامل`,n.jsx(r.a,{className:`header-link`,href:`#مثال-كامل`,children:`#`})]}),`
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
`,n.jsxs(r.h2,{id:`مرجع-واجهة-البرمجة`,children:[`مرجع واجهة البرمجة`,n.jsx(r.a,{className:`header-link`,href:`#مرجع-واجهة-البرمجة`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يستخرج الرسائل من ملفات المصدر. وهذه `,n.jsx(r.strong,{children:`قاعدة Bazel مخصّصة`}),` (وليست ماكرو)، مما يعني أنه يمكنك إرفاق جوانب (aspects) بها لإجراء تحليل متقدم لرسم البناء البياني (build graph).`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`السمات:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`السمة`}),n.jsx(r.th,{children:`النوع`}),n.jsx(r.th,{children:`إلزامية`}),n.jsx(r.th,{children:`الوصف`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`نعم`}),n.jsx(r.td,{children:`اسم الهدف`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`srcs`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`نعم`}),n.jsx(r.td,{children:`قائمة ملفات المصدر التي يُستخرَج منها`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`لا`}),n.jsxs(r.td,{children:[`ملف JSON الناتج (القيمة الافتراضية `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`id_interpolation_pattern`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`لا`}),n.jsxs(r.td,{children:[`نمط توليد معرّفات الرسائل (مثل `,n.jsx(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`extract_from_format_message_call`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`لا`}),n.jsxs(r.td,{children:[`الاستخراج من استدعاءات `,n.jsx(r.code,{children:`formatMessage()`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_component_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`لا`}),n.jsxs(r.td,{children:[`أسماء مكوّنات إضافية يُستخرَج منها (راجع `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`دليل مكوّنات التغليف`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_function_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`لا`}),n.jsxs(r.td,{children:[`أسماء دوال إضافية يُستخرَج منها (راجع `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`دليل مكوّنات التغليف`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ignore`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`لا`}),n.jsx(r.td,{children:`قائمة أنماط glob المراد تجاهلها`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`المزوّدون (Providers):`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`DefaultInfo`}),`: يحتوي على ملف JSON للرسائل المستخرجة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`FormatjsExtractInfo`}),`: مزوّد مخصّص يحتوي على:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`messages`}),`: ملف يحتوي على الرسائل المستخرجة`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`srcs`}),`: مجموعة Depset من ملفات المصدر`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id_interpolation_pattern`}),`: النمط المستخدم لتوليد المعرّفات`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال مع مكوّنات التغليف:`})}),`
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
`,n.jsx(r.p,{children:`يصرّف الرسائل المستخرجة لتحسين الأداء في بيئة التشغيل.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`السمات:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`السمة`}),n.jsx(r.th,{children:`النوع`}),n.jsx(r.th,{children:`إلزامية`}),n.jsx(r.th,{children:`الوصف`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`نعم`}),n.jsx(r.td,{children:`اسم الهدف`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`src`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`نعم`}),n.jsx(r.td,{children:`ملف JSON المصدر الذي يحتوي على الرسائل المستخرجة`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`لا`}),n.jsxs(r.td,{children:[`ملف JSON المصرَّف الناتج (القيمة الافتراضية `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ast`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`لا`}),n.jsx(r.td,{children:`التصريف إلى صيغة AST لأداء أفضل في بيئة التشغيل (موصى به)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`format`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`لا`}),n.jsxs(r.td,{children:[`صيغة الإدخال: `,n.jsx(r.code,{children:`simple`}),` أو `,n.jsx(r.code,{children:`crowdin`}),` أو `,n.jsx(r.code,{children:`smartling`}),` أو `,n.jsx(r.code,{children:`transifex`})]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`    format = "simple",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يتحقق من أن الترجمات مكتملة ومنسّقة بشكل صحيح.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`السمات:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`السمة`}),n.jsx(r.th,{children:`النوع`}),n.jsx(r.th,{children:`إلزامية`}),n.jsx(r.th,{children:`الوصف`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`نعم`}),n.jsx(r.td,{children:`اسم الهدف`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`reference`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`نعم`}),n.jsx(r.td,{children:`ملف الرسائل المرجعي (عادةً اللغة الأساسية)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`translations`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`نعم`}),n.jsx(r.td,{children:`قائمة ملفات الترجمة المراد التحقق منها`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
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
`,n.jsx(r.p,{children:`ينشئ هدف تجميع لجمع الرسائل من وحدات متعددة.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`السمات:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`السمة`}),n.jsx(r.th,{children:`النوع`}),n.jsx(r.th,{children:`إلزامية`}),n.jsx(r.th,{children:`الوصف`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`نعم`}),n.jsx(r.td,{children:`اسم الهدف`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`deps`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`نعم`}),n.jsxs(r.td,{children:[`قائمة أهداف `,n.jsx(r.code,{children:`formatjs_extract`}),` المراد تجميعها`]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`ابنِ باستخدام جانب التجميع:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.p,{children:[`الناتج: `,n.jsx(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` الذي يحتوي على جميع الرسائل المدمجة.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`استراتيجية الدمج`}),`: تستخدم `,n.jsx(r.code,{children:`jq`}),` لدمج كائنات JSON. وتستبدل الملفات اللاحقة الملفات السابقة عند تكرار المفاتيح.`]}),`
`,n.jsxs(r.h2,{id:`التكامل-مع-react`,children:[`التكامل مع React`,n.jsx(r.a,{className:`header-link`,href:`#التكامل-مع-react`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`استخدم الرسائل المصرَّفة مع `,n.jsx(r.code,{children:`react-intl`}),`:`]}),`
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
`,n.jsxs(r.h2,{id:`متقدم-استخدام-الجوانب-aspects`,children:[`متقدم: استخدام الجوانب (Aspects)`,n.jsx(r.a,{className:`header-link`,href:`#متقدم-استخدام-الجوانب-aspects`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`بما أن `,n.jsx(r.code,{children:`formatjs_extract`}),` قاعدة مخصّصة، يمكنك إرفاق جوانب Bazel بها لإجراء تحليلات وتحويلات متقدمة. ويفيد ذلك في:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`جمع إحصاءات عن الرسائل المستخرجة`}),`
`,n.jsx(r.li,{children:`التحقق من صيغة الرسائل واكتمالها`}),`
`,n.jsx(r.li,{children:`تجميع الرسائل عبر أهداف متعددة`}),`
`,n.jsx(r.li,{children:`إعداد التقارير والتحليلات المخصّصة`}),`
`]}),`
`,n.jsxs(r.h3,{id:`جانب-تجميع-الرسائل`,children:[`جانب تجميع الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#جانب-تجميع-الرسائل`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`يجمع `,n.jsx(r.code,{children:`formatjs_aggregate_aspect`}),` الرسائل المستخرجة من هدف وجميع اعتمادياته ويدمجها في ملف JSON واحد باستخدام `,n.jsx(r.code,{children:`jq`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`مثال:`})}),`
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
`,n.jsx(r.p,{children:`ثم ابنِ باستخدام الجانب (aspect):`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`أمثلة-الجوانب-المدمجة`,children:[`أمثلة الجوانب المدمجة`,n.jsx(r.a,{className:`header-link`,href:`#أمثلة-الجوانب-المدمجة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتضمن المكتبة جوانب توضيحية في `,n.jsx(r.code,{children:`formatjs/aspects.bzl`}),`:`]}),`
`,n.jsxs(r.h4,{id:`إحصاءات-الرسائل`,children:[`إحصاءات الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#إحصاءات-الرسائل`,children:`#`})]}),`
`,n.jsx(r.p,{children:`اجمع إحصاءات عن الرسائل المستخرجة:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,n.jsxs(r.h4,{id:`التحقق-من-الرسائل`,children:[`التحقق من الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#التحقق-من-الرسائل`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تحقّق من صيغة الرسائل وبنيتها:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,n.jsxs(r.h4,{id:`جمع-الرسائل`,children:[`جمع الرسائل`,n.jsx(r.a,{className:`header-link`,href:`#جمع-الرسائل`,children:`#`})]}),`
`,n.jsx(r.p,{children:`اجمع الرسائل عبر جميع الاعتماديات:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`إنشاء-جوانب-مخصّصة`,children:[`إنشاء جوانب مخصّصة`,n.jsx(r.a,{className:`header-link`,href:`#إنشاء-جوانب-مخصّصة`,children:`#`})]}),`
`,n.jsx(r.p,{children:`يمكنك إنشاء جوانب مخصّصة لتحليل الرسائل المستخرجة وتحويلها:`}),`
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
`,n.jsxs(r.h2,{id:`سلسلة-الأدوات`,children:[`سلسلة الأدوات`,n.jsx(r.a,{className:`header-link`,href:`#سلسلة-الأدوات`,children:`#`})]}),`
`,n.jsx(r.p,{children:`تستخدم rules_formatjs سلسلة أدوات CLI أصلية مكتوبة بـ Rust تُنزَّل تلقائيًا لمنصتك. وتدعم سلسلة الأدوات:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`macOS (Apple Silicon وIntel)`}),`
`,n.jsx(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,n.jsx(r.p,{children:`تُسجَّل سلسلة الأدوات تلقائيًا عند إضافة الاعتمادية إلى MODULE.bazel. وتُجلَب الملفات التنفيذية من إصدارات GitHub ويخزّنها Bazel مؤقتًا.`}),`
`,n.jsxs(r.h3,{id:`مزايا-الأداء`,children:[`مزايا الأداء`,n.jsx(r.a,{className:`header-link`,href:`#مزايا-الأداء`,children:`#`})]}),`
`,n.jsx(r.p,{children:`أداة CLI الأصلية المكتوبة بـ Rust أسرع بكثير من الأدوات المبنية على Node.js:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`استخراج للرسائل أسرع بـ 20.90 مرة`}),` في اختبار الأداء المضمَّن في المستودع لأداة CLI المكتوبة بـ Rust مقارنةً بأداة CLI المكتوبة بـ TypeScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`لا حاجة إلى بيئة تشغيل Node.js`}),` في مسارات عمل الاستخراج والتصريف والتحقق المدعومة`]}),`
`,n.jsx(r.li,{children:n.jsx(r.strong,{children:`استهلاك ضئيل للذاكرة`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`بدء تشغيل فوري`}),`: لا حاجة إلى تهيئة بيئة تشغيل JavaScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`ملائمة لـ CI/CD`}),`: عمليات بناء سريعة في التكامل المستمر`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`تنفّذ أداة CLI الأصلية العمل الخاص بكل ملف على التوازي باستخدام Rayon. وافتراضيًا، يستخدم Rayon
عدد وحدات المعالجة المنطقية المتاحة. اضبط `,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),` لتحديد حد أقصى لخيوط العمل عند
التشغيل على منفّذات CI محدودة الموارد.`]}),`
`,n.jsxs(r.p,{children:[`تغطي أداة CLI المكتوبة بـ Rust التي تستخدمها هذه القواعد مسارات عمل FormatJS
التي تدعمها سلسلة الأدوات الأصلية. أما السلوك الخاص بـ Node.js فقط في `,n.jsx(r.code,{children:`@formatjs/cli`}),`، مثل
استخراج القوالب الخاصة بأُطر Vue وSvelte وHandlebars وGlimmer وGTS
وGJS، فغير متاح في الملف التنفيذي الأصلي المستقل. كما أن ملفات المنسّقات المخصّصة المكتوبة بـ JavaScript
للتصريف مُهمَلة في أداة CLI الخاصة بـ Node.js، وغير مدعومة في الملف التنفيذي الأصلي المستقل.`]}),`
`,n.jsxs(r.h2,{id:`مسارات-العمل-الشائعة`,children:[`مسارات العمل الشائعة`,n.jsx(r.a,{className:`header-link`,href:`#مسارات-العمل-الشائعة`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`مسار-عمل-التطوير`,children:[`مسار عمل التطوير`,n.jsx(r.a,{className:`header-link`,href:`#مسار-عمل-التطوير`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`استخرج الرسائل من ملفات المصدر`}),`
`,n.jsx(r.li,{children:`صرّفها لبيئة التطوير (مع AST لأداء أفضل)`}),`
`,n.jsx(r.li,{children:`تحقّق من اكتمال الترجمات`}),`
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
`,n.jsxs(r.h3,{id:`مسار-عمل-الإنتاج`,children:[`مسار عمل الإنتاج`,n.jsx(r.a,{className:`header-link`,href:`#مسار-عمل-الإنتاج`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`استخرج من جميع الوحدات`}),`
`,n.jsx(r.li,{children:`اجمع عبر التطبيق بأكمله`}),`
`,n.jsx(r.li,{children:`صرّف مع تحسين AST`}),`
`,n.jsx(r.li,{children:`تحقّق من جميع الترجمات`}),`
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
`,n.jsx(r.p,{children:`ابنِ الرسائل المجمّعة:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`التكامل-مع-cicd`,children:[`التكامل مع CI/CD`,n.jsx(r.a,{className:`header-link`,href:`#التكامل-مع-cicd`,children:`#`})]}),`
`,n.jsx(r.p,{children:`أضف خطوة التحقق إلى مسار CI لديك:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,n.jsxs(r.h2,{id:`أمثلة`,children:[`أمثلة`,n.jsx(r.a,{className:`header-link`,href:`#أمثلة`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`تتوفر أمثلة عملية كاملة في `,n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`مستودع rules_formatjs`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),`: استخراج الرسائل وتصريفها والتحقق منها بشكل أساسي`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),`: تجميع الرسائل من وحدات متعددة`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`المقارنة-مع-الأدوات-الأخرى`,children:[`المقارنة مع الأدوات الأخرى`,n.jsx(r.a,{className:`header-link`,href:`#المقارنة-مع-الأدوات-الأخرى`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`الميزة`}),n.jsx(r.th,{children:`قواعد Bazel`}),n.jsx(r.th,{children:`CLI`}),n.jsx(r.th,{children:`إضافة Babel`}),n.jsx(r.th,{children:`محوّل TS`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`التكامل مع نظام البناء`}),n.jsx(r.td,{children:`✅ أصلي`}),n.jsx(r.td,{children:`❌ خارجي`}),n.jsx(r.td,{children:`❌ خارجي`}),n.jsx(r.td,{children:`❌ خارجي`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`عمليات البناء التزايدية`}),n.jsx(r.td,{children:`✅ نعم`}),n.jsx(r.td,{children:`❌ لا`}),n.jsx(r.td,{children:`⚠️ جزئي`}),n.jsx(r.td,{children:`⚠️ جزئي`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`التخزين المؤقت`}),n.jsx(r.td,{children:`✅ نعم`}),n.jsx(r.td,{children:`❌ لا`}),n.jsx(r.td,{children:`⚠️ محدود`}),n.jsx(r.td,{children:`⚠️ محدود`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`تجميع الرسائل`}),n.jsx(r.td,{children:`✅ أصلي`}),n.jsx(r.td,{children:`⚠️ يدوي`}),n.jsx(r.td,{children:`❌ لا`}),n.jsx(r.td,{children:`❌ لا`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`التحقق من الترجمات`}),n.jsx(r.td,{children:`✅ أصلي`}),n.jsx(r.td,{children:`✅ نعم`}),n.jsx(r.td,{children:`❌ لا`}),n.jsx(r.td,{children:`❌ لا`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`التصريف إلى AST`}),n.jsx(r.td,{children:`✅ نعم`}),n.jsx(r.td,{children:`✅ نعم`}),n.jsx(r.td,{children:`✅ نعم`}),n.jsx(r.td,{children:`✅ نعم`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`الأداء`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`⚠️ Node.js`}),n.jsx(r.td,{children:`⚠️ Node.js`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`دعم الوحدات المتعددة`}),n.jsx(r.td,{children:`✅ الجوانب`}),n.jsx(r.td,{children:`⚠️ يدوي`}),n.jsx(r.td,{children:`❌ لا`}),n.jsx(r.td,{children:`❌ لا`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`التحليل المخصّص`}),n.jsx(r.td,{children:`✅ الجوانب`}),n.jsx(r.td,{children:`❌ لا`}),n.jsx(r.td,{children:`⚠️ محدود`}),n.jsx(r.td,{children:`⚠️ محدود`})]})]})]}),`
`,n.jsxs(r.h2,{id:`استكشاف-الأخطاء-وإصلاحها`,children:[`استكشاف الأخطاء وإصلاحها`,n.jsx(r.a,{className:`header-link`,href:`#استكشاف-الأخطاء-وإصلاحها`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`الرسائل-لا-تُستخرَج`,children:[`الرسائل لا تُستخرَج`,n.jsx(r.a,{className:`header-link`,href:`#الرسائل-لا-تُستخرَج`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`تحقّق من أن نمط glob في `,n.jsx(r.code,{children:`srcs`}),` يطابق ملفاتك`]}),`
`,n.jsxs(r.li,{children:[`تحقّق من أنك تستخدم أسماء الخصائص القياسية (راجع `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`دليل مكوّنات التغليف`}),`)`]}),`
`,n.jsxs(r.li,{children:[`تأكد من تفعيل `,n.jsx(r.code,{children:`extract_from_format_message_call`}),` إذا كنت تستخدم `,n.jsx(r.code,{children:`formatMessage()`})]}),`
`,n.jsxs(r.li,{children:[`أضف مكوّنات/دوال مخصّصة باستخدام `,n.jsx(r.code,{children:`additional_component_names`}),` و`,n.jsx(r.code,{children:`additional_function_names`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`أخطاء-البناء`,children:[`أخطاء البناء`,n.jsx(r.a,{className:`header-link`,href:`#أخطاء-البناء`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`تحقّق من أن `,n.jsx(r.code,{children:`rules_formatjs`}),` مثبّتة بشكل صحيح في MODULE.bazel`]}),`
`,n.jsx(r.li,{children:`تحقّق من تسجيل سلسلة الأدوات (يُفترض أن يحدث ذلك تلقائيًا)`}),`
`,n.jsx(r.li,{children:`تحقّق من توافق إصدار Bazel (يتطلب Bazel 6.0 أو أحدث)`}),`
`]}),`
`,n.jsxs(r.h3,{id:`التجميع-لا-يعمل`,children:[`التجميع لا يعمل`,n.jsx(r.a,{className:`header-link`,href:`#التجميع-لا-يعمل`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`تأكد من أنك تستخدم الجانب الصحيح: `,n.jsx(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,n.jsxs(r.li,{children:[`تحقّق من أن جميع الاعتماديات (deps) أهداف من نوع `,n.jsx(r.code,{children:`formatjs_extract`})]}),`
`,n.jsxs(r.li,{children:[`تحقّق من توفّر `,n.jsx(r.code,{children:`jq`}),` على نظامك`]}),`
`,n.jsxs(r.li,{children:[`استخدم الخيار `,n.jsx(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`بطء-عمليات-البناء`,children:[`بطء عمليات البناء`,n.jsx(r.a,{className:`header-link`,href:`#بطء-عمليات-البناء`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`فعّل التخزين المؤقت البعيد في الملف `,n.jsx(r.code,{children:`.bazelrc`})]}),`
`,n.jsxs(r.li,{children:[`استخدم `,n.jsx(r.code,{children:`formatjs_aggregate`}),` مع الجوانب بدلًا من الدمج اليدوي`]}),`
`,n.jsx(r.li,{children:`تأكد من استخدام سلسلة أدوات Rust (راجع سجلات Bazel)`}),`
`,n.jsx(r.li,{children:`فكّر في تقسيم مجموعات المصادر الكبيرة إلى أهداف استخراج متعددة`}),`
`]}),`
`,n.jsxs(r.h2,{id:`الموارد`,children:[`الموارد`,n.jsx(r.a,{className:`header-link`,href:`#الموارد`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://formatjs.io/`,children:`توثيق FormatJS`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/tooling/cli`,children:`FormatJS CLI`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`دليل مكوّنات التغليف`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`مستودع rules_formatjs على GitHub`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`انظر-أيضًا`,children:[`انظر أيضًا`,n.jsx(r.a,{className:`header-link`,href:`#انظر-أيضًا`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`توثيق CLI`}),`: أدوات سطر الأوامر`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`توثيق إضافة Babel`}),`: التكامل مع Babel`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`توثيق محوّل TypeScript`}),`: التكامل مع TypeScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-extraction`,children:`دليل استخراج الرسائل`}),`: مفاهيم الاستخراج العامة`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};