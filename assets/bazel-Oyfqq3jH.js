import{n as e,t}from"./index-CAI406yJ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Bazel-Regeln für `,(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` – internationalisieren Sie Ihre Webanwendungen mit Bazel-Build-Integration.`]}),`
`,(0,n.jsxs)(r.h2,{id:`funktionen`,children:[`Funktionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funktionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Nachrichten aus Quelldateien extrahieren (TypeScript, JavaScript, JSX, TSX)`}),`
`,(0,n.jsx)(r.li,{children:`Nachrichten für optimierte Laufzeit-Performance kompilieren`}),`
`,(0,n.jsx)(r.li,{children:`Übersetzungen auf Vollständigkeit prüfen`}),`
`,(0,n.jsx)(r.li,{children:`Nachrichten über mehrere Module hinweg aggregieren`}),`
`,(0,n.jsx)(r.li,{children:`Native Rust-CLI-Toolchain für schnelle Builds`}),`
`,(0,n.jsx)(r.li,{children:`Typsichere Nachrichtenextraktion und -kompilierung`}),`
`,(0,n.jsx)(r.li,{children:`Benutzerdefinierte Bazel-Aspekte für erweiterte Analysen`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Fügen Sie `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` zu Ihrer `,(0,n.jsx)(r.code,{children:`MODULE.bazel`}),` hinzu:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-starlark code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,(0,n.jsx)(r.p,{children:`Oder verwenden Sie einen bestimmten Commit von GitHub:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`git_override(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`nachrichten-extrahieren`,children:[`Nachrichten extrahieren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichten-extrahieren`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Extrahieren Sie internationalisierte Nachrichten aus Ihrem Quellcode:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`nachrichten-kompilieren`,children:[`Nachrichten kompilieren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichten-kompilieren`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Kompilieren Sie extrahierte Nachrichten für eine optimierte Laufzeit:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`übersetzungen-überprüfen`,children:[`Übersetzungen überprüfen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#übersetzungen-überprüfen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Überprüfen Sie, dass Übersetzungen vollständig und korrekt formatiert sind:`}),`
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
`,(0,n.jsxs)(r.h3,{id:`nachrichten-aggregieren`,children:[`Nachrichten aggregieren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichten-aggregieren`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Aggregieren Sie Nachrichten aus mehreren Modulen in einer einzigen Datei:`}),`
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
`,(0,n.jsx)(r.p,{children:`Bauen Sie anschließend mit dem Aspekt:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`vollständiges-beispiel`,children:[`Vollständiges Beispiel`,(0,n.jsx)(r.a,{className:`header-link`,href:`#vollständiges-beispiel`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.h2,{id:`api-referenz`,children:[`API-Referenz`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-referenz`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Extrahiert Nachrichten aus Quelldateien. Dies ist eine `,(0,n.jsx)(r.strong,{children:`benutzerdefinierte Bazel-Regel`}),` (kein Makro), sodass Sie für erweiterte Build-Graph-Analysen Aspekte daran anhängen können.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Attribute:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Attribut`}),(0,n.jsx)(r.th,{children:`Typ`}),(0,n.jsx)(r.th,{children:`Erforderlich`}),(0,n.jsx)(r.th,{children:`Beschreibung`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsx)(r.td,{children:`Name des Targets`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`srcs`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsx)(r.td,{children:`Liste der Quelldateien, aus denen extrahiert werden soll`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsxs)(r.td,{children:[`Ausgabe-JSON-Datei (Standard: `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`id_interpolation_pattern`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsxs)(r.td,{children:[`Muster zur Generierung von Nachrichten-IDs (z. B. `,(0,n.jsx)(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`extract_from_format_message_call`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsxs)(r.td,{children:[`Aus `,(0,n.jsx)(r.code,{children:`formatMessage()`}),`-Aufrufen extrahieren`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_component_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsxs)(r.td,{children:[`Zusätzliche Komponentennamen für die Extraktion (siehe `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Wrapper-Komponenten mit automatischer ID`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_function_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsxs)(r.td,{children:[`Zusätzliche Funktionsnamen für die Extraktion (siehe `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Wrapper-Komponenten mit automatischer ID`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ignore`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsx)(r.td,{children:`Liste von Glob-Mustern, die ignoriert werden sollen`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Provider:`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`DefaultInfo`}),`: Enthält die JSON-Datei mit den extrahierten Nachrichten`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`FormatjsExtractInfo`}),`: Benutzerdefinierter Provider mit:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`messages`}),`: Datei mit den extrahierten Nachrichten`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`srcs`}),`: Depset der Quelldateien`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id_interpolation_pattern`}),`: Muster, das für die ID-Generierung verwendet wird`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel mit Wrapper-Komponenten:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Kompiliert extrahierte Nachrichten für eine optimierte Laufzeit.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Attribute:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Attribut`}),(0,n.jsx)(r.th,{children:`Typ`}),(0,n.jsx)(r.th,{children:`Erforderlich`}),(0,n.jsx)(r.th,{children:`Beschreibung`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsx)(r.td,{children:`Name des Targets`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`src`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsx)(r.td,{children:`Quell-JSON-Datei mit extrahierten Nachrichten`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsxs)(r.td,{children:[`Kompilierte Ausgabe-JSON-Datei (Standard: `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ast`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsx)(r.td,{children:`In AST-Format kompilieren für bessere Laufzeit-Performance (empfohlen)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`format`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Nein`}),(0,n.jsxs)(r.td,{children:[`Eingabeformat: `,(0,n.jsx)(r.code,{children:`simple`}),`, `,(0,n.jsx)(r.code,{children:`crowdin`}),`, `,(0,n.jsx)(r.code,{children:`smartling`}),` oder `,(0,n.jsx)(r.code,{children:`transifex`})]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    format = "simple",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Überprüft, dass Übersetzungen vollständig und korrekt formatiert sind.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Attribute:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Attribut`}),(0,n.jsx)(r.th,{children:`Typ`}),(0,n.jsx)(r.th,{children:`Erforderlich`}),(0,n.jsx)(r.th,{children:`Beschreibung`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsx)(r.td,{children:`Name des Targets`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`reference`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsx)(r.td,{children:`Referenz-Nachrichtendatei (typischerweise Basissprache)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`translations`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsx)(r.td,{children:`Liste der zu prüfenden Übersetzungsdateien`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Erstellt ein Aggregations-Target zum Sammeln von Nachrichten aus mehreren Modulen.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Attribute:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Attribut`}),(0,n.jsx)(r.th,{children:`Typ`}),(0,n.jsx)(r.th,{children:`Erforderlich`}),(0,n.jsx)(r.th,{children:`Beschreibung`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsx)(r.td,{children:`Name des Targets`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`deps`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Ja`}),(0,n.jsxs)(r.td,{children:[`Liste der zu aggregierenden `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),`-Targets`]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`Mit dem Aggregations-Aspekt bauen:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ausgabe: `,(0,n.jsx)(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` mit allen zusammengeführten Nachrichten.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Zusammenführungsstrategie`}),`: Verwendet `,(0,n.jsx)(r.code,{children:`jq`}),` zum Zusammenführen von JSON-Objekten. Bei doppelten Schlüsseln überschreiben spätere Dateien frühere.`]}),`
`,(0,n.jsxs)(r.h2,{id:`integration-mit-react`,children:[`Integration mit React`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integration-mit-react`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Verwenden Sie kompilierte Nachrichten mit `,(0,n.jsx)(r.code,{children:`react-intl`}),`:`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`erweitert-aspekte-verwenden`,children:[`Erweitert: Aspekte verwenden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#erweitert-aspekte-verwenden`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Da `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` eine benutzerdefinierte Regel ist, können Sie Bazel-Aspekte für erweiterte Analysen und Transformationen anhängen. Dies ist nützlich für:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Erfassen von Statistiken über extrahierte Nachrichten`}),`
`,(0,n.jsx)(r.li,{children:`Validieren von Nachrichtenformat und Vollständigkeit`}),`
`,(0,n.jsx)(r.li,{children:`Aggregieren von Nachrichten über mehrere Targets hinweg`}),`
`,(0,n.jsx)(r.li,{children:`Benutzerdefinierte Berichte und Analysen`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`nachrichten-aggregations-aspekt`,children:[`Nachrichten-Aggregations-Aspekt`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichten-aggregations-aspekt`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Der `,(0,n.jsx)(r.code,{children:`formatjs_aggregate_aspect`}),` sammelt extrahierte Nachrichten aus einem Target und allen seinen Abhängigkeiten und führt sie mithilfe von `,(0,n.jsx)(r.code,{children:`jq`}),` in einer einzigen JSON-Datei zusammen.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Bauen Sie anschließend mit dem Aspekt:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`eingebaute-beispiel-aspekte`,children:[`Eingebaute Beispiel-Aspekte`,(0,n.jsx)(r.a,{className:`header-link`,href:`#eingebaute-beispiel-aspekte`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Bibliothek enthält Demonstrations-Aspekte in `,(0,n.jsx)(r.code,{children:`formatjs/aspects.bzl`}),`:`]}),`
`,(0,n.jsxs)(r.h4,{id:`nachrichtenstatistiken`,children:[`Nachrichtenstatistiken`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichtenstatistiken`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Statistiken über extrahierte Nachrichten sammeln:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`nachrichtenvalidierung`,children:[`Nachrichtenvalidierung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichtenvalidierung`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Nachrichtenformat und -struktur validieren:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`nachrichtensammlung`,children:[`Nachrichtensammlung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichtensammlung`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Nachrichten über alle Abhängigkeiten hinweg sammeln:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`benutzerdefinierte-aspekte-erstellen`,children:[`Benutzerdefinierte Aspekte erstellen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benutzerdefinierte-aspekte-erstellen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Sie können eigene Aspekte erstellen, um extrahierte Nachrichten zu analysieren und zu transformieren:`}),`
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
`,(0,n.jsxs)(r.h2,{id:`toolchain`,children:[`Toolchain`,(0,n.jsx)(r.a,{className:`header-link`,href:`#toolchain`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`rules_formatjs verwendet eine native Rust-CLI-Toolchain, die automatisch für Ihre Plattform heruntergeladen wird. Die Toolchain unterstützt:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`macOS (Apple Silicon und Intel)`}),`
`,(0,n.jsx)(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Die Toolchain wird automatisch registriert, sobald Sie die MODULE.bazel-Abhängigkeit hinzufügen. Die Binärdateien werden aus GitHub-Releases bezogen und von Bazel zwischengespeichert.`}),`
`,(0,n.jsxs)(r.h3,{id:`performance-vorteile`,children:[`Performance-Vorteile`,(0,n.jsx)(r.a,{className:`header-link`,href:`#performance-vorteile`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Die native Rust-CLI ist deutlich schneller als die Node.js-basierten Werkzeuge:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`20,90-mal schnellere`}),` Nachrichtenextraktion im eingecheckten Benchmark Rust- vs. TypeScript-CLI`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Keine Node.js-Laufzeitumgebung erforderlich`}),` für unterstützte Extraktions-, Kompilierungs- und Überprüfungs-Workflows`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:`Minimaler Speicherbedarf`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Sofortiger Start`}),` – keine Initialisierung einer JavaScript-Laufzeitumgebung`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`CI/CD-freundlich`}),` – schnelle Builds in der Continuous Integration`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die native CLI parallelisiert dateibezogene Arbeit mit Rayon. Standardmäßig nutzt Rayon die
Anzahl der verfügbaren logischen CPUs. Setzen Sie `,(0,n.jsx)(r.code,{children:`RAYON_NUM_THREADS`}),`, um die Anzahl der Worker-Threads
auf CI-Systemen mit begrenzten Ressourcen zu beschränken.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die von diesen Regeln verwendete Rust-CLI deckt die von der nativen Toolchain unterstützten
FormatJS-Workflows ab. Reines Node.js-Verhalten aus `,(0,n.jsx)(r.code,{children:`@formatjs/cli`}),`, wie etwa die
Framework-Template-Extraktion für Vue, Svelte, Handlebars, Glimmer, GTS und
GJS, ist in der eigenständigen nativen Binärdatei nicht verfügbar. Benutzerdefinierte JavaScript-Formatiererdateien
für die Kompilierung sind in der Node.js-CLI veraltet und werden
von der eigenständigen nativen Binärdatei nicht unterstützt.`]}),`
`,(0,n.jsxs)(r.h2,{id:`typische-workflows`,children:[`Typische Workflows`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typische-workflows`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`entwicklungs-workflow`,children:[`Entwicklungs-Workflow`,(0,n.jsx)(r.a,{className:`header-link`,href:`#entwicklungs-workflow`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Nachrichten aus Quelldateien extrahieren`}),`
`,(0,n.jsx)(r.li,{children:`Für die Entwicklung kompilieren (mit AST für bessere Performance)`}),`
`,(0,n.jsx)(r.li,{children:`Übersetzungen auf Vollständigkeit prüfen`}),`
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
`,(0,n.jsxs)(r.h3,{id:`produktions-workflow`,children:[`Produktions-Workflow`,(0,n.jsx)(r.a,{className:`header-link`,href:`#produktions-workflow`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Aus allen Modulen extrahieren`}),`
`,(0,n.jsx)(r.li,{children:`Über die gesamte Anwendung aggregieren`}),`
`,(0,n.jsx)(r.li,{children:`Mit AST-Optimierung kompilieren`}),`
`,(0,n.jsx)(r.li,{children:`Alle Übersetzungen prüfen`}),`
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
`,(0,n.jsx)(r.p,{children:`Die aggregierten Nachrichten bauen:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`cicd-integration`,children:[`CI/CD-Integration`,(0,n.jsx)(r.a,{className:`header-link`,href:`#cicd-integration`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Fügen Sie die Überprüfung zu Ihrer CI-Pipeline hinzu:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`beispiele`,children:[`Beispiele`,(0,n.jsx)(r.a,{className:`header-link`,href:`#beispiele`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Vollständig funktionsfähige Beispiele finden Sie im `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs-Repository`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` – Grundlegende Nachrichtenextraktion, -kompilierung und -überprüfung`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` – Aggregieren von Nachrichten aus mehreren Modulen`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`vergleich-mit-anderen-werkzeugen`,children:[`Vergleich mit anderen Werkzeugen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#vergleich-mit-anderen-werkzeugen`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Funktion`}),(0,n.jsx)(r.th,{children:`Bazel-Regeln`}),(0,n.jsx)(r.th,{children:`CLI`}),(0,n.jsx)(r.th,{children:`Babel-Plugin`}),(0,n.jsx)(r.th,{children:`TS-Transformer`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Build-System-Integration`}),(0,n.jsx)(r.td,{children:`✅ Nativ`}),(0,n.jsx)(r.td,{children:`❌ Extern`}),(0,n.jsx)(r.td,{children:`❌ Extern`}),(0,n.jsx)(r.td,{children:`❌ Extern`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Inkrementelle Builds`}),(0,n.jsx)(r.td,{children:`✅ Ja`}),(0,n.jsx)(r.td,{children:`❌ Nein`}),(0,n.jsx)(r.td,{children:`⚠️ Teilweise`}),(0,n.jsx)(r.td,{children:`⚠️ Teilweise`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Caching`}),(0,n.jsx)(r.td,{children:`✅ Ja`}),(0,n.jsx)(r.td,{children:`❌ Nein`}),(0,n.jsx)(r.td,{children:`⚠️ Begrenzt`}),(0,n.jsx)(r.td,{children:`⚠️ Begrenzt`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Nachrichtenaggregation`}),(0,n.jsx)(r.td,{children:`✅ Nativ`}),(0,n.jsx)(r.td,{children:`⚠️ Manuell`}),(0,n.jsx)(r.td,{children:`❌ Nein`}),(0,n.jsx)(r.td,{children:`❌ Nein`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Übersetzungsüberprüfung`}),(0,n.jsx)(r.td,{children:`✅ Nativ`}),(0,n.jsx)(r.td,{children:`✅ Ja`}),(0,n.jsx)(r.td,{children:`❌ Nein`}),(0,n.jsx)(r.td,{children:`❌ Nein`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`AST-Kompilierung`}),(0,n.jsx)(r.td,{children:`✅ Ja`}),(0,n.jsx)(r.td,{children:`✅ Ja`}),(0,n.jsx)(r.td,{children:`✅ Ja`}),(0,n.jsx)(r.td,{children:`✅ Ja`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Performance`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Multi-Modul-Unterstützung`}),(0,n.jsx)(r.td,{children:`✅ Aspekte`}),(0,n.jsx)(r.td,{children:`⚠️ Manuell`}),(0,n.jsx)(r.td,{children:`❌ Nein`}),(0,n.jsx)(r.td,{children:`❌ Nein`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Benutzerdefinierte Analyse`}),(0,n.jsx)(r.td,{children:`✅ Aspekte`}),(0,n.jsx)(r.td,{children:`❌ Nein`}),(0,n.jsx)(r.td,{children:`⚠️ Begrenzt`}),(0,n.jsx)(r.td,{children:`⚠️ Begrenzt`})]})]})]}),`
`,(0,n.jsxs)(r.h2,{id:`fehlerbehebung`,children:[`Fehlerbehebung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fehlerbehebung`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`nachrichten-werden-nicht-extrahiert`,children:[`Nachrichten werden nicht extrahiert`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichten-werden-nicht-extrahiert`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Prüfen Sie, ob Ihr `,(0,n.jsx)(r.code,{children:`srcs`}),`-Glob-Muster auf Ihre Dateien passt`]}),`
`,(0,n.jsxs)(r.li,{children:[`Prüfen Sie, ob Sie die Standard-Prop-Namen verwenden (siehe `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Wrapper-Komponenten mit automatischer ID`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[`Stellen Sie sicher, dass `,(0,n.jsx)(r.code,{children:`extract_from_format_message_call`}),` aktiviert ist, wenn Sie `,(0,n.jsx)(r.code,{children:`formatMessage()`}),` verwenden`]}),`
`,(0,n.jsxs)(r.li,{children:[`Fügen Sie eigene Komponenten/Funktionen über `,(0,n.jsx)(r.code,{children:`additional_component_names`}),` und `,(0,n.jsx)(r.code,{children:`additional_function_names`}),` hinzu`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`build-fehler`,children:[`Build-Fehler`,(0,n.jsx)(r.a,{className:`header-link`,href:`#build-fehler`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Prüfen Sie, ob `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` korrekt in MODULE.bazel installiert ist`]}),`
`,(0,n.jsx)(r.li,{children:`Vergewissern Sie sich, dass die Toolchain registriert ist (geschieht normalerweise automatisch)`}),`
`,(0,n.jsx)(r.li,{children:`Prüfen Sie die Bazel-Versionskompatibilität (erfordert Bazel 6.0+)`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`aggregation-funktioniert-nicht`,children:[`Aggregation funktioniert nicht`,(0,n.jsx)(r.a,{className:`header-link`,href:`#aggregation-funktioniert-nicht`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Stellen Sie sicher, dass Sie den richtigen Aspekt verwenden: `,(0,n.jsx)(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Prüfen Sie, ob alle Abhängigkeiten `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),`-Targets sind`]}),`
`,(0,n.jsxs)(r.li,{children:[`Prüfen Sie, ob `,(0,n.jsx)(r.code,{children:`jq`}),` auf Ihrem System verfügbar ist`]}),`
`,(0,n.jsxs)(r.li,{children:[`Verwenden Sie das Flag `,(0,n.jsx)(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`langsame-builds`,children:[`Langsame Builds`,(0,n.jsx)(r.a,{className:`header-link`,href:`#langsame-builds`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Aktivieren Sie Remote-Caching in Ihrer `,(0,n.jsx)(r.code,{children:`.bazelrc`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Verwenden Sie `,(0,n.jsx)(r.code,{children:`formatjs_aggregate`}),` mit Aspekten, statt die Nachrichten manuell zusammenzuführen`]}),`
`,(0,n.jsx)(r.li,{children:`Stellen Sie sicher, dass die Rust-Toolchain verwendet wird (Bazel-Logs prüfen)`}),`
`,(0,n.jsx)(r.li,{children:`Erwägen Sie, große Quelldatei-Mengen auf mehrere Extract-Targets aufzuteilen`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`ressourcen`,children:[`Ressourcen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ressourcen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS-Dokumentation`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`FormatJS CLI`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Wrapper-Komponenten mit automatischer ID`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`rules_formatjs GitHub-Repository`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`siehe-auch`,children:[`Siehe auch`,(0,n.jsx)(r.a,{className:`header-link`,href:`#siehe-auch`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`CLI-Dokumentation`}),` – Kommandozeilenwerkzeuge`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`Babel-Plugin-Dokumentation`}),` – Babel-Integration`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`TypeScript-Transformer-Dokumentation`}),` – TypeScript-Integration`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/message-extraction`,children:`Leitfaden zur Nachrichtenextraktion`}),` – Allgemeine Extraktionskonzepte`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};