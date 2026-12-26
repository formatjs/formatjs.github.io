import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Bazel-Regeln für `,n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` – internationalisieren Sie Ihre Webanwendungen mit Bazel-Build-Integration.`]}),`
`,n.jsxs(r.h2,{id:`funktionen`,children:[`Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#funktionen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Nachrichten aus Quelldateien extrahieren (TypeScript, JavaScript, JSX, TSX)`}),`
`,n.jsx(r.li,{children:`Nachrichten für optimierte Laufzeit-Performance kompilieren`}),`
`,n.jsx(r.li,{children:`Übersetzungen auf Vollständigkeit prüfen`}),`
`,n.jsx(r.li,{children:`Nachrichten über mehrere Module hinweg aggregieren`}),`
`,n.jsx(r.li,{children:`Native Rust-CLI-Toolchain für schnelle Builds`}),`
`,n.jsx(r.li,{children:`Typsichere Nachrichtenextraktion und -kompilierung`}),`
`,n.jsx(r.li,{children:`Benutzerdefinierte Bazel-Aspekte für erweiterte Analysen`}),`
`]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Fügen Sie `,n.jsx(r.code,{children:`rules_formatjs`}),` zu Ihrer `,n.jsx(r.code,{children:`MODULE.bazel`}),` hinzu:`]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`language-starlark code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,n.jsx(r.p,{children:`Oder verwenden Sie einen bestimmten Commit von GitHub:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`git_override(
`}),n.jsx(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),n.jsx(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),n.jsx(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`nachrichten-extrahieren`,children:[`Nachrichten extrahieren`,n.jsx(r.a,{className:`header-link`,href:`#nachrichten-extrahieren`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Extrahieren Sie internationalisierte Nachrichten aus Ihrem Quellcode:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`nachrichten-kompilieren`,children:[`Nachrichten kompilieren`,n.jsx(r.a,{className:`header-link`,href:`#nachrichten-kompilieren`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Kompilieren Sie extrahierte Nachrichten für eine optimierte Laufzeit:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`übersetzungen-überprüfen`,children:[`Übersetzungen überprüfen`,n.jsx(r.a,{className:`header-link`,href:`#übersetzungen-überprüfen`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Überprüfen Sie, dass Übersetzungen vollständig und korrekt formatiert sind:`}),`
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
`,n.jsxs(r.h3,{id:`nachrichten-aggregieren`,children:[`Nachrichten aggregieren`,n.jsx(r.a,{className:`header-link`,href:`#nachrichten-aggregieren`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Aggregieren Sie Nachrichten aus mehreren Modulen in einer einzigen Datei:`}),`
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
`,n.jsx(r.p,{children:`Bauen Sie anschließend mit dem Aspekt:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`vollständiges-beispiel`,children:[`Vollständiges Beispiel`,n.jsx(r.a,{className:`header-link`,href:`#vollständiges-beispiel`,children:`#`})]}),`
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
`,n.jsxs(r.h2,{id:`api-referenz`,children:[`API-Referenz`,n.jsx(r.a,{className:`header-link`,href:`#api-referenz`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Extrahiert Nachrichten aus Quelldateien. Dies ist eine `,n.jsx(r.strong,{children:`benutzerdefinierte Bazel-Regel`}),` (kein Makro), sodass Sie für erweiterte Build-Graph-Analysen Aspekte daran anhängen können.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Attribute:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Attribut`}),n.jsx(r.th,{children:`Typ`}),n.jsx(r.th,{children:`Erforderlich`}),n.jsx(r.th,{children:`Beschreibung`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Ja`}),n.jsx(r.td,{children:`Name des Targets`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`srcs`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Ja`}),n.jsx(r.td,{children:`Liste der Quelldateien, aus denen extrahiert werden soll`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Nein`}),n.jsxs(r.td,{children:[`Ausgabe-JSON-Datei (Standard: `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`id_interpolation_pattern`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Nein`}),n.jsxs(r.td,{children:[`Muster zur Generierung von Nachrichten-IDs (z. B. `,n.jsx(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`extract_from_format_message_call`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`Nein`}),n.jsxs(r.td,{children:[`Aus `,n.jsx(r.code,{children:`formatMessage()`}),`-Aufrufen extrahieren`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_component_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Nein`}),n.jsxs(r.td,{children:[`Zusätzliche Komponentennamen für die Extraktion (siehe `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Wrapper-Komponenten mit automatischer ID`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_function_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Nein`}),n.jsxs(r.td,{children:[`Zusätzliche Funktionsnamen für die Extraktion (siehe `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Wrapper-Komponenten mit automatischer ID`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ignore`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Nein`}),n.jsx(r.td,{children:`Liste von Glob-Mustern, die ignoriert werden sollen`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Provider:`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`DefaultInfo`}),`: Enthält die JSON-Datei mit den extrahierten Nachrichten`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`FormatjsExtractInfo`}),`: Benutzerdefinierter Provider mit:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`messages`}),`: Datei mit den extrahierten Nachrichten`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`srcs`}),`: Depset der Quelldateien`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id_interpolation_pattern`}),`: Muster, das für die ID-Generierung verwendet wird`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel mit Wrapper-Komponenten:`})}),`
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
`,n.jsx(r.p,{children:`Kompiliert extrahierte Nachrichten für eine optimierte Laufzeit.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Attribute:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Attribut`}),n.jsx(r.th,{children:`Typ`}),n.jsx(r.th,{children:`Erforderlich`}),n.jsx(r.th,{children:`Beschreibung`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Ja`}),n.jsx(r.td,{children:`Name des Targets`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`src`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`Ja`}),n.jsx(r.td,{children:`Quell-JSON-Datei mit extrahierten Nachrichten`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Nein`}),n.jsxs(r.td,{children:[`Kompilierte Ausgabe-JSON-Datei (Standard: `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ast`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`Nein`}),n.jsx(r.td,{children:`In AST-Format kompilieren für bessere Laufzeit-Performance (empfohlen)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`format`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Nein`}),n.jsxs(r.td,{children:[`Eingabeformat: `,n.jsx(r.code,{children:`simple`}),`, `,n.jsx(r.code,{children:`crowdin`}),`, `,n.jsx(r.code,{children:`smartling`}),` oder `,n.jsx(r.code,{children:`transifex`})]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`    format = "simple",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Überprüft, dass Übersetzungen vollständig und korrekt formatiert sind.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Attribute:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Attribut`}),n.jsx(r.th,{children:`Typ`}),n.jsx(r.th,{children:`Erforderlich`}),n.jsx(r.th,{children:`Beschreibung`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Ja`}),n.jsx(r.td,{children:`Name des Targets`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`reference`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`Ja`}),n.jsx(r.td,{children:`Referenz-Nachrichtendatei (typischerweise Basissprache)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`translations`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Ja`}),n.jsx(r.td,{children:`Liste der zu prüfenden Übersetzungsdateien`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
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
`,n.jsx(r.p,{children:`Erstellt ein Aggregations-Target zum Sammeln von Nachrichten aus mehreren Modulen.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Attribute:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Attribut`}),n.jsx(r.th,{children:`Typ`}),n.jsx(r.th,{children:`Erforderlich`}),n.jsx(r.th,{children:`Beschreibung`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Ja`}),n.jsx(r.td,{children:`Name des Targets`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`deps`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Ja`}),n.jsxs(r.td,{children:[`Liste der zu aggregierenden `,n.jsx(r.code,{children:`formatjs_extract`}),`-Targets`]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`Mit dem Aggregations-Aspekt bauen:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.p,{children:[`Ausgabe: `,n.jsx(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` mit allen zusammengeführten Nachrichten.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Zusammenführungsstrategie`}),`: Verwendet `,n.jsx(r.code,{children:`jq`}),` zum Zusammenführen von JSON-Objekten. Bei doppelten Schlüsseln überschreiben spätere Dateien frühere.`]}),`
`,n.jsxs(r.h2,{id:`integration-mit-react`,children:[`Integration mit React`,n.jsx(r.a,{className:`header-link`,href:`#integration-mit-react`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie kompilierte Nachrichten mit `,n.jsx(r.code,{children:`react-intl`}),`:`]}),`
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
`,n.jsxs(r.h2,{id:`erweitert-aspekte-verwenden`,children:[`Erweitert: Aspekte verwenden`,n.jsx(r.a,{className:`header-link`,href:`#erweitert-aspekte-verwenden`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Da `,n.jsx(r.code,{children:`formatjs_extract`}),` eine benutzerdefinierte Regel ist, können Sie Bazel-Aspekte für erweiterte Analysen und Transformationen anhängen. Dies ist nützlich für:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Erfassen von Statistiken über extrahierte Nachrichten`}),`
`,n.jsx(r.li,{children:`Validieren von Nachrichtenformat und Vollständigkeit`}),`
`,n.jsx(r.li,{children:`Aggregieren von Nachrichten über mehrere Targets hinweg`}),`
`,n.jsx(r.li,{children:`Benutzerdefinierte Berichte und Analysen`}),`
`]}),`
`,n.jsxs(r.h3,{id:`nachrichten-aggregations-aspekt`,children:[`Nachrichten-Aggregations-Aspekt`,n.jsx(r.a,{className:`header-link`,href:`#nachrichten-aggregations-aspekt`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Der `,n.jsx(r.code,{children:`formatjs_aggregate_aspect`}),` sammelt extrahierte Nachrichten aus einem Target und allen seinen Abhängigkeiten und führt sie mithilfe von `,n.jsx(r.code,{children:`jq`}),` in einer einzigen JSON-Datei zusammen.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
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
`,n.jsx(r.p,{children:`Bauen Sie anschließend mit dem Aspekt:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`eingebaute-beispiel-aspekte`,children:[`Eingebaute Beispiel-Aspekte`,n.jsx(r.a,{className:`header-link`,href:`#eingebaute-beispiel-aspekte`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die Bibliothek enthält Demonstrations-Aspekte in `,n.jsx(r.code,{children:`formatjs/aspects.bzl`}),`:`]}),`
`,n.jsxs(r.h4,{id:`nachrichtenstatistiken`,children:[`Nachrichtenstatistiken`,n.jsx(r.a,{className:`header-link`,href:`#nachrichtenstatistiken`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Statistiken über extrahierte Nachrichten sammeln:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,n.jsxs(r.h4,{id:`nachrichtenvalidierung`,children:[`Nachrichtenvalidierung`,n.jsx(r.a,{className:`header-link`,href:`#nachrichtenvalidierung`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Nachrichtenformat und -struktur validieren:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,n.jsxs(r.h4,{id:`nachrichtensammlung`,children:[`Nachrichtensammlung`,n.jsx(r.a,{className:`header-link`,href:`#nachrichtensammlung`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Nachrichten über alle Abhängigkeiten hinweg sammeln:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`benutzerdefinierte-aspekte-erstellen`,children:[`Benutzerdefinierte Aspekte erstellen`,n.jsx(r.a,{className:`header-link`,href:`#benutzerdefinierte-aspekte-erstellen`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Sie können eigene Aspekte erstellen, um extrahierte Nachrichten zu analysieren und zu transformieren:`}),`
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
`,n.jsxs(r.h2,{id:`toolchain`,children:[`Toolchain`,n.jsx(r.a,{className:`header-link`,href:`#toolchain`,children:`#`})]}),`
`,n.jsx(r.p,{children:`rules_formatjs verwendet eine native Rust-CLI-Toolchain, die automatisch für Ihre Plattform heruntergeladen wird. Die Toolchain unterstützt:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`macOS (Apple Silicon und Intel)`}),`
`,n.jsx(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,n.jsx(r.p,{children:`Die Toolchain wird automatisch registriert, sobald Sie die MODULE.bazel-Abhängigkeit hinzufügen. Die Binärdateien werden aus GitHub-Releases bezogen und von Bazel zwischengespeichert.`}),`
`,n.jsxs(r.h3,{id:`performance-vorteile`,children:[`Performance-Vorteile`,n.jsx(r.a,{className:`header-link`,href:`#performance-vorteile`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Die native Rust-CLI ist deutlich schneller als die Node.js-basierten Werkzeuge:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`20,90-mal schnellere`}),` Nachrichtenextraktion im eingecheckten Benchmark Rust- vs. TypeScript-CLI`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Keine Node.js-Laufzeitumgebung erforderlich`}),` für unterstützte Extraktions-, Kompilierungs- und Überprüfungs-Workflows`]}),`
`,n.jsx(r.li,{children:n.jsx(r.strong,{children:`Minimaler Speicherbedarf`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Sofortiger Start`}),` – keine Initialisierung einer JavaScript-Laufzeitumgebung`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`CI/CD-freundlich`}),` – schnelle Builds in der Continuous Integration`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Die native CLI parallelisiert dateibezogene Arbeit mit Rayon. Standardmäßig nutzt Rayon die
Anzahl der verfügbaren logischen CPUs. Setzen Sie `,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),`, um die Anzahl der Worker-Threads
auf CI-Systemen mit begrenzten Ressourcen zu beschränken.`]}),`
`,n.jsxs(r.p,{children:[`Die von diesen Regeln verwendete Rust-CLI deckt die von der nativen Toolchain unterstützten
FormatJS-Workflows ab. Reines Node.js-Verhalten aus `,n.jsx(r.code,{children:`@formatjs/cli`}),`, wie etwa die
Framework-Template-Extraktion für Vue, Svelte, Handlebars, Glimmer, GTS und
GJS, ist in der eigenständigen nativen Binärdatei nicht verfügbar. Benutzerdefinierte JavaScript-Formatiererdateien
für die Kompilierung sind in der Node.js-CLI veraltet und werden
von der eigenständigen nativen Binärdatei nicht unterstützt.`]}),`
`,n.jsxs(r.h2,{id:`typische-workflows`,children:[`Typische Workflows`,n.jsx(r.a,{className:`header-link`,href:`#typische-workflows`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`entwicklungs-workflow`,children:[`Entwicklungs-Workflow`,n.jsx(r.a,{className:`header-link`,href:`#entwicklungs-workflow`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Nachrichten aus Quelldateien extrahieren`}),`
`,n.jsx(r.li,{children:`Für die Entwicklung kompilieren (mit AST für bessere Performance)`}),`
`,n.jsx(r.li,{children:`Übersetzungen auf Vollständigkeit prüfen`}),`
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
`,n.jsxs(r.h3,{id:`produktions-workflow`,children:[`Produktions-Workflow`,n.jsx(r.a,{className:`header-link`,href:`#produktions-workflow`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Aus allen Modulen extrahieren`}),`
`,n.jsx(r.li,{children:`Über die gesamte Anwendung aggregieren`}),`
`,n.jsx(r.li,{children:`Mit AST-Optimierung kompilieren`}),`
`,n.jsx(r.li,{children:`Alle Übersetzungen prüfen`}),`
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
`,n.jsx(r.p,{children:`Die aggregierten Nachrichten bauen:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`cicd-integration`,children:[`CI/CD-Integration`,n.jsx(r.a,{className:`header-link`,href:`#cicd-integration`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Fügen Sie die Überprüfung zu Ihrer CI-Pipeline hinzu:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,n.jsxs(r.h2,{id:`beispiele`,children:[`Beispiele`,n.jsx(r.a,{className:`header-link`,href:`#beispiele`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Vollständig funktionsfähige Beispiele finden Sie im `,n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs-Repository`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` – Grundlegende Nachrichtenextraktion, -kompilierung und -überprüfung`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` – Aggregieren von Nachrichten aus mehreren Modulen`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`vergleich-mit-anderen-werkzeugen`,children:[`Vergleich mit anderen Werkzeugen`,n.jsx(r.a,{className:`header-link`,href:`#vergleich-mit-anderen-werkzeugen`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Funktion`}),n.jsx(r.th,{children:`Bazel-Regeln`}),n.jsx(r.th,{children:`CLI`}),n.jsx(r.th,{children:`Babel-Plugin`}),n.jsx(r.th,{children:`TS-Transformer`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Build-System-Integration`}),n.jsx(r.td,{children:`✅ Nativ`}),n.jsx(r.td,{children:`❌ Extern`}),n.jsx(r.td,{children:`❌ Extern`}),n.jsx(r.td,{children:`❌ Extern`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Inkrementelle Builds`}),n.jsx(r.td,{children:`✅ Ja`}),n.jsx(r.td,{children:`❌ Nein`}),n.jsx(r.td,{children:`⚠️ Teilweise`}),n.jsx(r.td,{children:`⚠️ Teilweise`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Caching`}),n.jsx(r.td,{children:`✅ Ja`}),n.jsx(r.td,{children:`❌ Nein`}),n.jsx(r.td,{children:`⚠️ Begrenzt`}),n.jsx(r.td,{children:`⚠️ Begrenzt`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Nachrichtenaggregation`}),n.jsx(r.td,{children:`✅ Nativ`}),n.jsx(r.td,{children:`⚠️ Manuell`}),n.jsx(r.td,{children:`❌ Nein`}),n.jsx(r.td,{children:`❌ Nein`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Übersetzungsüberprüfung`}),n.jsx(r.td,{children:`✅ Nativ`}),n.jsx(r.td,{children:`✅ Ja`}),n.jsx(r.td,{children:`❌ Nein`}),n.jsx(r.td,{children:`❌ Nein`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`AST-Kompilierung`}),n.jsx(r.td,{children:`✅ Ja`}),n.jsx(r.td,{children:`✅ Ja`}),n.jsx(r.td,{children:`✅ Ja`}),n.jsx(r.td,{children:`✅ Ja`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Performance`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`⚠️ Node.js`}),n.jsx(r.td,{children:`⚠️ Node.js`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Multi-Modul-Unterstützung`}),n.jsx(r.td,{children:`✅ Aspekte`}),n.jsx(r.td,{children:`⚠️ Manuell`}),n.jsx(r.td,{children:`❌ Nein`}),n.jsx(r.td,{children:`❌ Nein`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Benutzerdefinierte Analyse`}),n.jsx(r.td,{children:`✅ Aspekte`}),n.jsx(r.td,{children:`❌ Nein`}),n.jsx(r.td,{children:`⚠️ Begrenzt`}),n.jsx(r.td,{children:`⚠️ Begrenzt`})]})]})]}),`
`,n.jsxs(r.h2,{id:`fehlerbehebung`,children:[`Fehlerbehebung`,n.jsx(r.a,{className:`header-link`,href:`#fehlerbehebung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`nachrichten-werden-nicht-extrahiert`,children:[`Nachrichten werden nicht extrahiert`,n.jsx(r.a,{className:`header-link`,href:`#nachrichten-werden-nicht-extrahiert`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Prüfen Sie, ob Ihr `,n.jsx(r.code,{children:`srcs`}),`-Glob-Muster auf Ihre Dateien passt`]}),`
`,n.jsxs(r.li,{children:[`Prüfen Sie, ob Sie die Standard-Prop-Namen verwenden (siehe `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Wrapper-Komponenten mit automatischer ID`}),`)`]}),`
`,n.jsxs(r.li,{children:[`Stellen Sie sicher, dass `,n.jsx(r.code,{children:`extract_from_format_message_call`}),` aktiviert ist, wenn Sie `,n.jsx(r.code,{children:`formatMessage()`}),` verwenden`]}),`
`,n.jsxs(r.li,{children:[`Fügen Sie eigene Komponenten/Funktionen über `,n.jsx(r.code,{children:`additional_component_names`}),` und `,n.jsx(r.code,{children:`additional_function_names`}),` hinzu`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`build-fehler`,children:[`Build-Fehler`,n.jsx(r.a,{className:`header-link`,href:`#build-fehler`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Prüfen Sie, ob `,n.jsx(r.code,{children:`rules_formatjs`}),` korrekt in MODULE.bazel installiert ist`]}),`
`,n.jsx(r.li,{children:`Vergewissern Sie sich, dass die Toolchain registriert ist (geschieht normalerweise automatisch)`}),`
`,n.jsx(r.li,{children:`Prüfen Sie die Bazel-Versionskompatibilität (erfordert Bazel 6.0+)`}),`
`]}),`
`,n.jsxs(r.h3,{id:`aggregation-funktioniert-nicht`,children:[`Aggregation funktioniert nicht`,n.jsx(r.a,{className:`header-link`,href:`#aggregation-funktioniert-nicht`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Stellen Sie sicher, dass Sie den richtigen Aspekt verwenden: `,n.jsx(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,n.jsxs(r.li,{children:[`Prüfen Sie, ob alle Abhängigkeiten `,n.jsx(r.code,{children:`formatjs_extract`}),`-Targets sind`]}),`
`,n.jsxs(r.li,{children:[`Prüfen Sie, ob `,n.jsx(r.code,{children:`jq`}),` auf Ihrem System verfügbar ist`]}),`
`,n.jsxs(r.li,{children:[`Verwenden Sie das Flag `,n.jsx(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`langsame-builds`,children:[`Langsame Builds`,n.jsx(r.a,{className:`header-link`,href:`#langsame-builds`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Aktivieren Sie Remote-Caching in Ihrer `,n.jsx(r.code,{children:`.bazelrc`})]}),`
`,n.jsxs(r.li,{children:[`Verwenden Sie `,n.jsx(r.code,{children:`formatjs_aggregate`}),` mit Aspekten, statt die Nachrichten manuell zusammenzuführen`]}),`
`,n.jsx(r.li,{children:`Stellen Sie sicher, dass die Rust-Toolchain verwendet wird (Bazel-Logs prüfen)`}),`
`,n.jsx(r.li,{children:`Erwägen Sie, große Quelldatei-Mengen auf mehrere Extract-Targets aufzuteilen`}),`
`]}),`
`,n.jsxs(r.h2,{id:`ressourcen`,children:[`Ressourcen`,n.jsx(r.a,{className:`header-link`,href:`#ressourcen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS-Dokumentation`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/tooling/cli`,children:`FormatJS CLI`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Wrapper-Komponenten mit automatischer ID`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs GitHub-Repository`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`siehe-auch`,children:[`Siehe auch`,n.jsx(r.a,{className:`header-link`,href:`#siehe-auch`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`CLI-Dokumentation`}),` – Kommandozeilenwerkzeuge`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`Babel-Plugin-Dokumentation`}),` – Babel-Integration`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`TypeScript-Transformer-Dokumentation`}),` – TypeScript-Integration`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-extraction`,children:`Leitfaden zur Nachrichtenextraktion`}),` – Allgemeine Extraktionskonzepte`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};