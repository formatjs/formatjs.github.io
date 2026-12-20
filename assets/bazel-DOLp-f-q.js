import{n as e,t}from"./index-CsPPTqLJ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`قواعد Bazel لـ `,(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),`، لتدويل تطبيقات الويب لديك من خلال التكامل مع عملية البناء في Bazel.`]}),`
`,(0,n.jsxs)(r.h2,{id:`الميزات`,children:[`الميزات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الميزات`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`استخراج الرسائل من ملفات المصدر (TypeScript وJavaScript وJSX وTSX)`}),`
`,(0,n.jsx)(r.li,{children:`تصريف الرسائل لتحسين الأداء في بيئة التشغيل`}),`
`,(0,n.jsx)(r.li,{children:`التحقق من اكتمال الترجمات`}),`
`,(0,n.jsx)(r.li,{children:`تجميع الرسائل عبر وحدات متعددة`}),`
`,(0,n.jsx)(r.li,{children:`سلسلة أدوات CLI أصلية مكتوبة بـ Rust لعمليات بناء سريعة`}),`
`,(0,n.jsx)(r.li,{children:`استخراج الرسائل وتصريفها بأمان الأنواع`}),`
`,(0,n.jsx)(r.li,{children:`جوانب (aspects) مخصّصة في Bazel للتحليل المتقدم`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`التثبيت`,children:[`التثبيت`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التثبيت`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`أضف `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` إلى الملف `,(0,n.jsx)(r.code,{children:`MODULE.bazel`}),`:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-starlark code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,(0,n.jsx)(r.p,{children:`أو استخدم إيداعًا (commit) محددًا من GitHub:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`git_override(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`الاستخدام`,children:[`الاستخدام`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الاستخدام`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`استخراج-الرسائل`,children:[`استخراج الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#استخراج-الرسائل`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`استخرج الرسائل المدوَّلة من شيفرتك المصدرية:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`تصريف-الرسائل`,children:[`تصريف الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#تصريف-الرسائل`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`صرّف الرسائل المستخرجة لتحسين الأداء في بيئة التشغيل:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`التحقق-من-الترجمات`,children:[`التحقق من الترجمات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التحقق-من-الترجمات`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تحقّق من أن الترجمات مكتملة ومنسّقة بشكل صحيح:`}),`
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
`,(0,n.jsxs)(r.h3,{id:`تجميع-الرسائل`,children:[`تجميع الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#تجميع-الرسائل`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`اجمع الرسائل من وحدات متعددة في ملف واحد:`}),`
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
`,(0,n.jsx)(r.p,{children:`ثم ابنِ باستخدام الجانب (aspect):`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`مثال-كامل`,children:[`مثال كامل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مثال-كامل`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.h2,{id:`مرجع-واجهة-البرمجة`,children:[`مرجع واجهة البرمجة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مرجع-واجهة-البرمجة`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يستخرج الرسائل من ملفات المصدر. وهذه `,(0,n.jsx)(r.strong,{children:`قاعدة Bazel مخصّصة`}),` (وليست ماكرو)، مما يعني أنه يمكنك إرفاق جوانب (aspects) بها لإجراء تحليل متقدم لرسم البناء البياني (build graph).`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`السمات:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`السمة`}),(0,n.jsx)(r.th,{children:`النوع`}),(0,n.jsx)(r.th,{children:`إلزامية`}),(0,n.jsx)(r.th,{children:`الوصف`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsx)(r.td,{children:`اسم الهدف`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`srcs`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsx)(r.td,{children:`قائمة ملفات المصدر التي يُستخرَج منها`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsxs)(r.td,{children:[`ملف JSON الناتج (القيمة الافتراضية `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`id_interpolation_pattern`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsxs)(r.td,{children:[`نمط توليد معرّفات الرسائل (مثل `,(0,n.jsx)(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`extract_from_format_message_call`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsxs)(r.td,{children:[`الاستخراج من استدعاءات `,(0,n.jsx)(r.code,{children:`formatMessage()`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_component_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsxs)(r.td,{children:[`أسماء مكوّنات إضافية يُستخرَج منها (راجع `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`دليل مكوّنات التغليف`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_function_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsxs)(r.td,{children:[`أسماء دوال إضافية يُستخرَج منها (راجع `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`دليل مكوّنات التغليف`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ignore`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsx)(r.td,{children:`قائمة أنماط glob المراد تجاهلها`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`المزوّدون (Providers):`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`DefaultInfo`}),`: يحتوي على ملف JSON للرسائل المستخرجة`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`FormatjsExtractInfo`}),`: مزوّد مخصّص يحتوي على:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`messages`}),`: ملف يحتوي على الرسائل المستخرجة`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`srcs`}),`: مجموعة Depset من ملفات المصدر`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id_interpolation_pattern`}),`: النمط المستخدم لتوليد المعرّفات`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`مثال مع مكوّنات التغليف:`})}),`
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
`,(0,n.jsx)(r.p,{children:`يصرّف الرسائل المستخرجة لتحسين الأداء في بيئة التشغيل.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`السمات:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`السمة`}),(0,n.jsx)(r.th,{children:`النوع`}),(0,n.jsx)(r.th,{children:`إلزامية`}),(0,n.jsx)(r.th,{children:`الوصف`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsx)(r.td,{children:`اسم الهدف`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`src`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsx)(r.td,{children:`ملف JSON المصدر الذي يحتوي على الرسائل المستخرجة`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsxs)(r.td,{children:[`ملف JSON المصرَّف الناتج (القيمة الافتراضية `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ast`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsx)(r.td,{children:`التصريف إلى صيغة AST لأداء أفضل في بيئة التشغيل (موصى به)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`format`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`لا`}),(0,n.jsxs)(r.td,{children:[`صيغة الإدخال: `,(0,n.jsx)(r.code,{children:`simple`}),` أو `,(0,n.jsx)(r.code,{children:`crowdin`}),` أو `,(0,n.jsx)(r.code,{children:`smartling`}),` أو `,(0,n.jsx)(r.code,{children:`transifex`})]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`مثال:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    format = "simple",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يتحقق من أن الترجمات مكتملة ومنسّقة بشكل صحيح.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`السمات:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`السمة`}),(0,n.jsx)(r.th,{children:`النوع`}),(0,n.jsx)(r.th,{children:`إلزامية`}),(0,n.jsx)(r.th,{children:`الوصف`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsx)(r.td,{children:`اسم الهدف`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`reference`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsx)(r.td,{children:`ملف الرسائل المرجعي (عادةً اللغة الأساسية)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`translations`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsx)(r.td,{children:`قائمة ملفات الترجمة المراد التحقق منها`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`مثال:`})}),`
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
`,(0,n.jsx)(r.p,{children:`ينشئ هدف تجميع لجمع الرسائل من وحدات متعددة.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`السمات:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`السمة`}),(0,n.jsx)(r.th,{children:`النوع`}),(0,n.jsx)(r.th,{children:`إلزامية`}),(0,n.jsx)(r.th,{children:`الوصف`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsx)(r.td,{children:`اسم الهدف`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`deps`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`نعم`}),(0,n.jsxs)(r.td,{children:[`قائمة أهداف `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` المراد تجميعها`]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`مثال:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`ابنِ باستخدام جانب التجميع:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`الناتج: `,(0,n.jsx)(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` الذي يحتوي على جميع الرسائل المدمجة.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`استراتيجية الدمج`}),`: تستخدم `,(0,n.jsx)(r.code,{children:`jq`}),` لدمج كائنات JSON. وتستبدل الملفات اللاحقة الملفات السابقة عند تكرار المفاتيح.`]}),`
`,(0,n.jsxs)(r.h2,{id:`التكامل-مع-react`,children:[`التكامل مع React`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التكامل-مع-react`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`استخدم الرسائل المصرَّفة مع `,(0,n.jsx)(r.code,{children:`react-intl`}),`:`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`متقدم-استخدام-الجوانب-aspects`,children:[`متقدم: استخدام الجوانب (Aspects)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#متقدم-استخدام-الجوانب-aspects`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`بما أن `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` قاعدة مخصّصة، يمكنك إرفاق جوانب Bazel بها لإجراء تحليلات وتحويلات متقدمة. ويفيد ذلك في:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`جمع إحصاءات عن الرسائل المستخرجة`}),`
`,(0,n.jsx)(r.li,{children:`التحقق من صيغة الرسائل واكتمالها`}),`
`,(0,n.jsx)(r.li,{children:`تجميع الرسائل عبر أهداف متعددة`}),`
`,(0,n.jsx)(r.li,{children:`إعداد التقارير والتحليلات المخصّصة`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`جانب-تجميع-الرسائل`,children:[`جانب تجميع الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#جانب-تجميع-الرسائل`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`يجمع `,(0,n.jsx)(r.code,{children:`formatjs_aggregate_aspect`}),` الرسائل المستخرجة من هدف وجميع اعتمادياته ويدمجها في ملف JSON واحد باستخدام `,(0,n.jsx)(r.code,{children:`jq`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`مثال:`})}),`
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
`,(0,n.jsx)(r.p,{children:`ثم ابنِ باستخدام الجانب (aspect):`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`أمثلة-الجوانب-المدمجة`,children:[`أمثلة الجوانب المدمجة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أمثلة-الجوانب-المدمجة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تتضمن المكتبة جوانب توضيحية في `,(0,n.jsx)(r.code,{children:`formatjs/aspects.bzl`}),`:`]}),`
`,(0,n.jsxs)(r.h4,{id:`إحصاءات-الرسائل`,children:[`إحصاءات الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#إحصاءات-الرسائل`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`اجمع إحصاءات عن الرسائل المستخرجة:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`التحقق-من-الرسائل`,children:[`التحقق من الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التحقق-من-الرسائل`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تحقّق من صيغة الرسائل وبنيتها:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`جمع-الرسائل`,children:[`جمع الرسائل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#جمع-الرسائل`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`اجمع الرسائل عبر جميع الاعتماديات:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`إنشاء-جوانب-مخصّصة`,children:[`إنشاء جوانب مخصّصة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#إنشاء-جوانب-مخصّصة`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`يمكنك إنشاء جوانب مخصّصة لتحليل الرسائل المستخرجة وتحويلها:`}),`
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
`,(0,n.jsxs)(r.h2,{id:`سلسلة-الأدوات`,children:[`سلسلة الأدوات`,(0,n.jsx)(r.a,{className:`header-link`,href:`#سلسلة-الأدوات`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`تستخدم rules_formatjs سلسلة أدوات CLI أصلية مكتوبة بـ Rust تُنزَّل تلقائيًا لمنصتك. وتدعم سلسلة الأدوات:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`macOS (Apple Silicon وIntel)`}),`
`,(0,n.jsx)(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`تُسجَّل سلسلة الأدوات تلقائيًا عند إضافة الاعتمادية إلى MODULE.bazel. وتُجلَب الملفات التنفيذية من إصدارات GitHub ويخزّنها Bazel مؤقتًا.`}),`
`,(0,n.jsxs)(r.h3,{id:`مزايا-الأداء`,children:[`مزايا الأداء`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مزايا-الأداء`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`أداة CLI الأصلية المكتوبة بـ Rust أسرع بكثير من الأدوات المبنية على Node.js:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`استخراج للرسائل أسرع بـ 20.90 مرة`}),` في اختبار الأداء المضمَّن في المستودع لأداة CLI المكتوبة بـ Rust مقارنةً بأداة CLI المكتوبة بـ TypeScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`لا حاجة إلى بيئة تشغيل Node.js`}),` في مسارات عمل الاستخراج والتصريف والتحقق المدعومة`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:`استهلاك ضئيل للذاكرة`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`بدء تشغيل فوري`}),`: لا حاجة إلى تهيئة بيئة تشغيل JavaScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`ملائمة لـ CI/CD`}),`: عمليات بناء سريعة في التكامل المستمر`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`تنفّذ أداة CLI الأصلية العمل الخاص بكل ملف على التوازي باستخدام Rayon. وافتراضيًا، يستخدم Rayon
عدد وحدات المعالجة المنطقية المتاحة. اضبط `,(0,n.jsx)(r.code,{children:`RAYON_NUM_THREADS`}),` لتحديد حد أقصى لخيوط العمل عند
التشغيل على منفّذات CI محدودة الموارد.`]}),`
`,(0,n.jsxs)(r.p,{children:[`تغطي أداة CLI المكتوبة بـ Rust التي تستخدمها هذه القواعد مسارات عمل FormatJS
التي تدعمها سلسلة الأدوات الأصلية. أما السلوك الخاص بـ Node.js فقط في `,(0,n.jsx)(r.code,{children:`@formatjs/cli`}),`، مثل
استخراج القوالب الخاصة بأُطر Vue وSvelte وHandlebars وGlimmer وGTS
وGJS، فغير متاح في الملف التنفيذي الأصلي المستقل. كما أن ملفات المنسّقات المخصّصة المكتوبة بـ JavaScript
للتصريف مُهمَلة في أداة CLI الخاصة بـ Node.js، وغير مدعومة في الملف التنفيذي الأصلي المستقل.`]}),`
`,(0,n.jsxs)(r.h2,{id:`مسارات-العمل-الشائعة`,children:[`مسارات العمل الشائعة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مسارات-العمل-الشائعة`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`مسار-عمل-التطوير`,children:[`مسار عمل التطوير`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مسار-عمل-التطوير`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`استخرج الرسائل من ملفات المصدر`}),`
`,(0,n.jsx)(r.li,{children:`صرّفها لبيئة التطوير (مع AST لأداء أفضل)`}),`
`,(0,n.jsx)(r.li,{children:`تحقّق من اكتمال الترجمات`}),`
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
`,(0,n.jsxs)(r.h3,{id:`مسار-عمل-الإنتاج`,children:[`مسار عمل الإنتاج`,(0,n.jsx)(r.a,{className:`header-link`,href:`#مسار-عمل-الإنتاج`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`استخرج من جميع الوحدات`}),`
`,(0,n.jsx)(r.li,{children:`اجمع عبر التطبيق بأكمله`}),`
`,(0,n.jsx)(r.li,{children:`صرّف مع تحسين AST`}),`
`,(0,n.jsx)(r.li,{children:`تحقّق من جميع الترجمات`}),`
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
`,(0,n.jsx)(r.p,{children:`ابنِ الرسائل المجمّعة:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`التكامل-مع-cicd`,children:[`التكامل مع CI/CD`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التكامل-مع-cicd`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`أضف خطوة التحقق إلى مسار CI لديك:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`أمثلة`,children:[`أمثلة`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أمثلة`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`تتوفر أمثلة عملية كاملة في `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`مستودع rules_formatjs`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),`: استخراج الرسائل وتصريفها والتحقق منها بشكل أساسي`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),`: تجميع الرسائل من وحدات متعددة`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`المقارنة-مع-الأدوات-الأخرى`,children:[`المقارنة مع الأدوات الأخرى`,(0,n.jsx)(r.a,{className:`header-link`,href:`#المقارنة-مع-الأدوات-الأخرى`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`الميزة`}),(0,n.jsx)(r.th,{children:`قواعد Bazel`}),(0,n.jsx)(r.th,{children:`CLI`}),(0,n.jsx)(r.th,{children:`إضافة Babel`}),(0,n.jsx)(r.th,{children:`محوّل TS`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`التكامل مع نظام البناء`}),(0,n.jsx)(r.td,{children:`✅ أصلي`}),(0,n.jsx)(r.td,{children:`❌ خارجي`}),(0,n.jsx)(r.td,{children:`❌ خارجي`}),(0,n.jsx)(r.td,{children:`❌ خارجي`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`عمليات البناء التزايدية`}),(0,n.jsx)(r.td,{children:`✅ نعم`}),(0,n.jsx)(r.td,{children:`❌ لا`}),(0,n.jsx)(r.td,{children:`⚠️ جزئي`}),(0,n.jsx)(r.td,{children:`⚠️ جزئي`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`التخزين المؤقت`}),(0,n.jsx)(r.td,{children:`✅ نعم`}),(0,n.jsx)(r.td,{children:`❌ لا`}),(0,n.jsx)(r.td,{children:`⚠️ محدود`}),(0,n.jsx)(r.td,{children:`⚠️ محدود`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`تجميع الرسائل`}),(0,n.jsx)(r.td,{children:`✅ أصلي`}),(0,n.jsx)(r.td,{children:`⚠️ يدوي`}),(0,n.jsx)(r.td,{children:`❌ لا`}),(0,n.jsx)(r.td,{children:`❌ لا`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`التحقق من الترجمات`}),(0,n.jsx)(r.td,{children:`✅ أصلي`}),(0,n.jsx)(r.td,{children:`✅ نعم`}),(0,n.jsx)(r.td,{children:`❌ لا`}),(0,n.jsx)(r.td,{children:`❌ لا`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`التصريف إلى AST`}),(0,n.jsx)(r.td,{children:`✅ نعم`}),(0,n.jsx)(r.td,{children:`✅ نعم`}),(0,n.jsx)(r.td,{children:`✅ نعم`}),(0,n.jsx)(r.td,{children:`✅ نعم`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`الأداء`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`دعم الوحدات المتعددة`}),(0,n.jsx)(r.td,{children:`✅ الجوانب`}),(0,n.jsx)(r.td,{children:`⚠️ يدوي`}),(0,n.jsx)(r.td,{children:`❌ لا`}),(0,n.jsx)(r.td,{children:`❌ لا`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`التحليل المخصّص`}),(0,n.jsx)(r.td,{children:`✅ الجوانب`}),(0,n.jsx)(r.td,{children:`❌ لا`}),(0,n.jsx)(r.td,{children:`⚠️ محدود`}),(0,n.jsx)(r.td,{children:`⚠️ محدود`})]})]})]}),`
`,(0,n.jsxs)(r.h2,{id:`استكشاف-الأخطاء-وإصلاحها`,children:[`استكشاف الأخطاء وإصلاحها`,(0,n.jsx)(r.a,{className:`header-link`,href:`#استكشاف-الأخطاء-وإصلاحها`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`الرسائل-لا-تُستخرَج`,children:[`الرسائل لا تُستخرَج`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الرسائل-لا-تُستخرَج`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`تحقّق من أن نمط glob في `,(0,n.jsx)(r.code,{children:`srcs`}),` يطابق ملفاتك`]}),`
`,(0,n.jsxs)(r.li,{children:[`تحقّق من أنك تستخدم أسماء الخصائص القياسية (راجع `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`دليل مكوّنات التغليف`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[`تأكد من تفعيل `,(0,n.jsx)(r.code,{children:`extract_from_format_message_call`}),` إذا كنت تستخدم `,(0,n.jsx)(r.code,{children:`formatMessage()`})]}),`
`,(0,n.jsxs)(r.li,{children:[`أضف مكوّنات/دوال مخصّصة باستخدام `,(0,n.jsx)(r.code,{children:`additional_component_names`}),` و`,(0,n.jsx)(r.code,{children:`additional_function_names`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`أخطاء-البناء`,children:[`أخطاء البناء`,(0,n.jsx)(r.a,{className:`header-link`,href:`#أخطاء-البناء`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`تحقّق من أن `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` مثبّتة بشكل صحيح في MODULE.bazel`]}),`
`,(0,n.jsx)(r.li,{children:`تحقّق من تسجيل سلسلة الأدوات (يُفترض أن يحدث ذلك تلقائيًا)`}),`
`,(0,n.jsx)(r.li,{children:`تحقّق من توافق إصدار Bazel (يتطلب Bazel 6.0 أو أحدث)`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`التجميع-لا-يعمل`,children:[`التجميع لا يعمل`,(0,n.jsx)(r.a,{className:`header-link`,href:`#التجميع-لا-يعمل`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`تأكد من أنك تستخدم الجانب الصحيح: `,(0,n.jsx)(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,(0,n.jsxs)(r.li,{children:[`تحقّق من أن جميع الاعتماديات (deps) أهداف من نوع `,(0,n.jsx)(r.code,{children:`formatjs_extract`})]}),`
`,(0,n.jsxs)(r.li,{children:[`تحقّق من توفّر `,(0,n.jsx)(r.code,{children:`jq`}),` على نظامك`]}),`
`,(0,n.jsxs)(r.li,{children:[`استخدم الخيار `,(0,n.jsx)(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`بطء-عمليات-البناء`,children:[`بطء عمليات البناء`,(0,n.jsx)(r.a,{className:`header-link`,href:`#بطء-عمليات-البناء`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`فعّل التخزين المؤقت البعيد في الملف `,(0,n.jsx)(r.code,{children:`.bazelrc`})]}),`
`,(0,n.jsxs)(r.li,{children:[`استخدم `,(0,n.jsx)(r.code,{children:`formatjs_aggregate`}),` مع الجوانب بدلًا من الدمج اليدوي`]}),`
`,(0,n.jsx)(r.li,{children:`تأكد من استخدام سلسلة أدوات Rust (راجع سجلات Bazel)`}),`
`,(0,n.jsx)(r.li,{children:`فكّر في تقسيم مجموعات المصادر الكبيرة إلى أهداف استخراج متعددة`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`الموارد`,children:[`الموارد`,(0,n.jsx)(r.a,{className:`header-link`,href:`#الموارد`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`توثيق FormatJS`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`FormatJS CLI`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`دليل مكوّنات التغليف`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`مستودع rules_formatjs على GitHub`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`انظر-أيضًا`,children:[`انظر أيضًا`,(0,n.jsx)(r.a,{className:`header-link`,href:`#انظر-أيضًا`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`توثيق CLI`}),`: أدوات سطر الأوامر`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`توثيق إضافة Babel`}),`: التكامل مع Babel`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`توثيق محوّل TypeScript`}),`: التكامل مع TypeScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/message-extraction`,children:`دليل استخراج الرسائل`}),`: مفاهيم الاستخراج العامة`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};