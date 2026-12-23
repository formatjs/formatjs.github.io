import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Règles Bazel pour `,n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` : internationalisez vos applications web grâce à l'intégration au build Bazel.`]}),`
`,n.jsxs(r.h2,{id:`fonctionnalités`,children:[`Fonctionnalités`,n.jsx(r.a,{className:`header-link`,href:`#fonctionnalités`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Extraction des messages depuis les fichiers source (TypeScript, JavaScript, JSX, TSX)`}),`
`,n.jsx(r.li,{children:`Compilation des messages pour des performances optimisées à l'exécution`}),`
`,n.jsx(r.li,{children:`Vérification de l'exhaustivité des traductions`}),`
`,n.jsx(r.li,{children:`Agrégation des messages de plusieurs modules`}),`
`,n.jsx(r.li,{children:`Chaîne d'outils CLI native en Rust pour des builds rapides`}),`
`,n.jsx(r.li,{children:`Extraction et compilation des messages avec sûreté des types`}),`
`,n.jsx(r.li,{children:`Aspects Bazel personnalisés pour des analyses avancées`}),`
`]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ajoutez `,n.jsx(r.code,{children:`rules_formatjs`}),` à votre `,n.jsx(r.code,{children:`MODULE.bazel`}),` :`]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`language-starlark code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,n.jsx(r.p,{children:`Ou utilisez un commit précis depuis GitHub :`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`git_override(
`}),n.jsx(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),n.jsx(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),n.jsx(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`utilisation`,children:[`Utilisation`,n.jsx(r.a,{className:`header-link`,href:`#utilisation`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`extraire-les-messages`,children:[`Extraire les messages`,n.jsx(r.a,{className:`header-link`,href:`#extraire-les-messages`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Extrayez les messages internationalisés de votre code source :`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`compiler-les-messages`,children:[`Compiler les messages`,n.jsx(r.a,{className:`header-link`,href:`#compiler-les-messages`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Compilez les messages extraits pour un runtime optimisé :`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`vérifier-les-traductions`,children:[`Vérifier les traductions`,n.jsx(r.a,{className:`header-link`,href:`#vérifier-les-traductions`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Vérifiez que les traductions sont complètes et correctement formatées :`}),`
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
`,n.jsxs(r.h3,{id:`agréger-les-messages`,children:[`Agréger les messages`,n.jsx(r.a,{className:`header-link`,href:`#agréger-les-messages`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Agrégez les messages de plusieurs modules dans un seul fichier :`}),`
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
`,n.jsx(r.p,{children:`Puis lancez le build avec l'aspect :`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`exemple-complet`,children:[`Exemple complet`,n.jsx(r.a,{className:`header-link`,href:`#exemple-complet`,children:`#`})]}),`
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
`,n.jsxs(r.h2,{id:`référence-de-lapi`,children:[`Référence de l'API`,n.jsx(r.a,{className:`header-link`,href:`#référence-de-lapi`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Extrait les messages des fichiers source. Il s'agit d'une `,n.jsx(r.strong,{children:`règle Bazel personnalisée`}),` (et non d'une macro) : vous pouvez donc y attacher des aspects pour analyser finement le graphe de build.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Attributs :`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Attribut`}),n.jsx(r.th,{children:`Type`}),n.jsx(r.th,{children:`Obligatoire`}),n.jsx(r.th,{children:`Description`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Oui`}),n.jsx(r.td,{children:`Nom de la cible`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`srcs`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Oui`}),n.jsx(r.td,{children:`Liste des fichiers source à partir desquels extraire`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Non`}),n.jsxs(r.td,{children:[`Fichier JSON de sortie (par défaut `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`id_interpolation_pattern`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Non`}),n.jsxs(r.td,{children:[`Motif de génération des ID de message (par exemple `,n.jsx(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`extract_from_format_message_call`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`Non`}),n.jsxs(r.td,{children:[`Extraire depuis les appels à `,n.jsx(r.code,{children:`formatMessage()`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_component_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Non`}),n.jsxs(r.td,{children:[`Noms de composants supplémentaires à partir desquels extraire (voir le `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`guide des composants enveloppes`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_function_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Non`}),n.jsxs(r.td,{children:[`Noms de fonctions supplémentaires à partir desquels extraire (voir le `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`guide des composants enveloppes`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ignore`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Non`}),n.jsx(r.td,{children:`Liste de motifs glob à ignorer`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Providers :`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`DefaultInfo`}),` : contient le fichier JSON des messages extraits`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`FormatjsExtractInfo`}),` : provider personnalisé contenant :`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`messages`}),` : fichier contenant les messages extraits`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`srcs`}),` : depset des fichiers source`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id_interpolation_pattern`}),` : motif utilisé pour la génération des ID`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemple avec des composants enveloppes :`})}),`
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
`,n.jsx(r.p,{children:`Compile les messages extraits pour un runtime optimisé.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Attributs :`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Attribut`}),n.jsx(r.th,{children:`Type`}),n.jsx(r.th,{children:`Obligatoire`}),n.jsx(r.th,{children:`Description`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Oui`}),n.jsx(r.td,{children:`Nom de la cible`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`src`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`Oui`}),n.jsx(r.td,{children:`Fichier JSON source contenant les messages extraits`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Non`}),n.jsxs(r.td,{children:[`Fichier JSON compilé de sortie (par défaut `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ast`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`Non`}),n.jsx(r.td,{children:`Compiler au format AST pour de meilleures performances à l'exécution (recommandé)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`format`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Non`}),n.jsxs(r.td,{children:[`Format d'entrée : `,n.jsx(r.code,{children:`simple`}),`, `,n.jsx(r.code,{children:`crowdin`}),`, `,n.jsx(r.code,{children:`smartling`}),` ou `,n.jsx(r.code,{children:`transifex`})]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemple :`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`    format = "simple",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Vérifie que les traductions sont complètes et correctement formatées.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Attributs :`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Attribut`}),n.jsx(r.th,{children:`Type`}),n.jsx(r.th,{children:`Obligatoire`}),n.jsx(r.th,{children:`Description`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Oui`}),n.jsx(r.td,{children:`Nom de la cible`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`reference`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`Oui`}),n.jsx(r.td,{children:`Fichier de messages de référence (généralement la langue de base)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`translations`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Oui`}),n.jsx(r.td,{children:`Liste des fichiers de traduction à vérifier`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemple :`})}),`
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
`,n.jsx(r.p,{children:`Crée une cible d'agrégation pour collecter les messages de plusieurs modules.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Attributs :`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Attribut`}),n.jsx(r.th,{children:`Type`}),n.jsx(r.th,{children:`Obligatoire`}),n.jsx(r.th,{children:`Description`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Oui`}),n.jsx(r.td,{children:`Nom de la cible`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`deps`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Oui`}),n.jsxs(r.td,{children:[`Liste des cibles `,n.jsx(r.code,{children:`formatjs_extract`}),` à agréger`]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemple :`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`Lancez le build avec l'aspect d'agrégation :`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.p,{children:[`Résultat : `,n.jsx(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),`, qui contient tous les messages fusionnés.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Stratégie de fusion`}),` : utilise `,n.jsx(r.code,{children:`jq`}),` pour fusionner les objets JSON. En cas de clés en double, les fichiers suivants écrasent les précédents.`]}),`
`,n.jsxs(r.h2,{id:`intégration-avec-react`,children:[`Intégration avec React`,n.jsx(r.a,{className:`header-link`,href:`#intégration-avec-react`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Utilisez les messages compilés avec `,n.jsx(r.code,{children:`react-intl`}),` :`]}),`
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
`,n.jsxs(r.h2,{id:`avancé--utiliser-les-aspects`,children:[`Avancé : utiliser les aspects`,n.jsx(r.a,{className:`header-link`,href:`#avancé--utiliser-les-aspects`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Comme `,n.jsx(r.code,{children:`formatjs_extract`}),` est une règle personnalisée, vous pouvez y attacher des aspects Bazel pour des analyses et transformations avancées. C'est utile pour :`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Collecter des statistiques sur les messages extraits`}),`
`,n.jsx(r.li,{children:`Valider le format et l'exhaustivité des messages`}),`
`,n.jsx(r.li,{children:`Agréger les messages de plusieurs cibles`}),`
`,n.jsx(r.li,{children:`Produire des rapports et analyses personnalisés`}),`
`]}),`
`,n.jsxs(r.h3,{id:`aspect-dagrégation-des-messages`,children:[`Aspect d'agrégation des messages`,n.jsx(r.a,{className:`header-link`,href:`#aspect-dagrégation-des-messages`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Le `,n.jsx(r.code,{children:`formatjs_aggregate_aspect`}),` collecte et fusionne, à l'aide de `,n.jsx(r.code,{children:`jq`}),`, les messages extraits d'une cible et de toutes ses dépendances dans un seul fichier JSON.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemple :`})}),`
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
`,n.jsx(r.p,{children:`Puis lancez le build avec l'aspect :`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`exemples-daspects-intégrés`,children:[`Exemples d'aspects intégrés`,n.jsx(r.a,{className:`header-link`,href:`#exemples-daspects-intégrés`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`La bibliothèque inclut des aspects de démonstration dans `,n.jsx(r.code,{children:`formatjs/aspects.bzl`}),` :`]}),`
`,n.jsxs(r.h4,{id:`statistiques-des-messages`,children:[`Statistiques des messages`,n.jsx(r.a,{className:`header-link`,href:`#statistiques-des-messages`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Collectez des statistiques sur les messages extraits :`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,n.jsxs(r.h4,{id:`validation-des-messages`,children:[`Validation des messages`,n.jsx(r.a,{className:`header-link`,href:`#validation-des-messages`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Validez le format et la structure des messages :`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,n.jsxs(r.h4,{id:`collecte-des-messages`,children:[`Collecte des messages`,n.jsx(r.a,{className:`header-link`,href:`#collecte-des-messages`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Collectez les messages de toutes les dépendances :`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`créer-des-aspects-personnalisés`,children:[`Créer des aspects personnalisés`,n.jsx(r.a,{className:`header-link`,href:`#créer-des-aspects-personnalisés`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Vous pouvez créer des aspects personnalisés pour analyser et transformer les messages extraits :`}),`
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
`,n.jsxs(r.h2,{id:`chaîne-doutils`,children:[`Chaîne d'outils`,n.jsx(r.a,{className:`header-link`,href:`#chaîne-doutils`,children:`#`})]}),`
`,n.jsx(r.p,{children:`rules_formatjs utilise une chaîne d'outils CLI native en Rust, téléchargée automatiquement pour votre plateforme. La chaîne d'outils prend en charge :`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`macOS (Apple Silicon et Intel)`}),`
`,n.jsx(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,n.jsx(r.p,{children:`La chaîne d'outils est enregistrée automatiquement lorsque vous ajoutez la dépendance dans MODULE.bazel. Les binaires sont récupérés depuis les releases GitHub et mis en cache par Bazel.`}),`
`,n.jsxs(r.h3,{id:`gains-de-performances`,children:[`Gains de performances`,n.jsx(r.a,{className:`header-link`,href:`#gains-de-performances`,children:`#`})]}),`
`,n.jsx(r.p,{children:`La CLI native en Rust est nettement plus rapide que les outils basés sur Node.js :`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Extraction des messages 20.90x plus rapide`}),` dans le benchmark versionné comparant les CLI Rust et TypeScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Aucun runtime Node.js requis`}),` pour les workflows pris en charge d'extraction, de compilation et de vérification`]}),`
`,n.jsx(r.li,{children:n.jsx(r.strong,{children:`Empreinte mémoire minimale`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Démarrage instantané`}),` : aucune initialisation de runtime JavaScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Adaptée à la CI/CD`}),` : builds rapides en intégration continue`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`La CLI native parallélise le travail par fichier avec Rayon. Par défaut, Rayon utilise
le nombre de CPU logiques disponibles. Définissez `,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),` pour limiter le nombre de threads de travail
sur des exécuteurs de CI aux ressources limitées.`]}),`
`,n.jsxs(r.p,{children:[`La CLI Rust utilisée par ces règles couvre les workflows FormatJS pris en charge
par la chaîne d'outils native. Les comportements propres à Node.js de `,n.jsx(r.code,{children:`@formatjs/cli`}),`, comme
l'extraction depuis les templates des frameworks Vue, Svelte, Handlebars, Glimmer, GTS et
GJS, ne sont pas disponibles dans le binaire natif autonome. Les fichiers de formateur JavaScript
personnalisés pour la compilation sont dépréciés dans la CLI Node.js et ne sont pas
pris en charge par le binaire natif autonome.`]}),`
`,n.jsxs(r.h2,{id:`workflows-courants`,children:[`Workflows courants`,n.jsx(r.a,{className:`header-link`,href:`#workflows-courants`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`workflow-de-développement`,children:[`Workflow de développement`,n.jsx(r.a,{className:`header-link`,href:`#workflow-de-développement`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Extraire les messages des fichiers source`}),`
`,n.jsx(r.li,{children:`Compiler pour le développement (avec AST pour de meilleures performances)`}),`
`,n.jsx(r.li,{children:`Vérifier que les traductions sont complètes`}),`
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
`,n.jsxs(r.h3,{id:`workflow-de-production`,children:[`Workflow de production`,n.jsx(r.a,{className:`header-link`,href:`#workflow-de-production`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Extraire depuis tous les modules`}),`
`,n.jsx(r.li,{children:`Agréger à l'échelle de toute l'application`}),`
`,n.jsx(r.li,{children:`Compiler avec l'optimisation AST`}),`
`,n.jsx(r.li,{children:`Vérifier toutes les traductions`}),`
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
`,n.jsx(r.p,{children:`Lancez le build des messages agrégés :`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`intégration-cicd`,children:[`Intégration CI/CD`,n.jsx(r.a,{className:`header-link`,href:`#intégration-cicd`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Ajoutez la vérification à votre pipeline de CI :`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,n.jsxs(r.h2,{id:`exemples`,children:[`Exemples`,n.jsx(r.a,{className:`header-link`,href:`#exemples`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Des exemples complets et fonctionnels sont disponibles dans le `,n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`dépôt rules_formatjs`}),` :`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` : extraction, compilation et vérification de base des messages`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` : agrégation des messages de plusieurs modules`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`comparaison-avec-dautres-outils`,children:[`Comparaison avec d'autres outils`,n.jsx(r.a,{className:`header-link`,href:`#comparaison-avec-dautres-outils`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Fonctionnalité`}),n.jsx(r.th,{children:`Règles Bazel`}),n.jsx(r.th,{children:`CLI`}),n.jsx(r.th,{children:`Plugin Babel`}),n.jsx(r.th,{children:`Transformateur TS`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Intégration au système de build`}),n.jsx(r.td,{children:`✅ Native`}),n.jsx(r.td,{children:`❌ Externe`}),n.jsx(r.td,{children:`❌ Externe`}),n.jsx(r.td,{children:`❌ Externe`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Builds incrémentaux`}),n.jsx(r.td,{children:`✅ Oui`}),n.jsx(r.td,{children:`❌ Non`}),n.jsx(r.td,{children:`⚠️ Partiel`}),n.jsx(r.td,{children:`⚠️ Partiel`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Mise en cache`}),n.jsx(r.td,{children:`✅ Oui`}),n.jsx(r.td,{children:`❌ Non`}),n.jsx(r.td,{children:`⚠️ Limitée`}),n.jsx(r.td,{children:`⚠️ Limitée`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Agrégation des messages`}),n.jsx(r.td,{children:`✅ Native`}),n.jsx(r.td,{children:`⚠️ Manuelle`}),n.jsx(r.td,{children:`❌ Non`}),n.jsx(r.td,{children:`❌ Non`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vérification des traductions`}),n.jsx(r.td,{children:`✅ Native`}),n.jsx(r.td,{children:`✅ Oui`}),n.jsx(r.td,{children:`❌ Non`}),n.jsx(r.td,{children:`❌ Non`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Compilation AST`}),n.jsx(r.td,{children:`✅ Oui`}),n.jsx(r.td,{children:`✅ Oui`}),n.jsx(r.td,{children:`✅ Oui`}),n.jsx(r.td,{children:`✅ Oui`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Performances`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`⚠️ Node.js`}),n.jsx(r.td,{children:`⚠️ Node.js`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Prise en charge multi-module`}),n.jsx(r.td,{children:`✅ Aspects`}),n.jsx(r.td,{children:`⚠️ Manuelle`}),n.jsx(r.td,{children:`❌ Non`}),n.jsx(r.td,{children:`❌ Non`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Analyse personnalisée`}),n.jsx(r.td,{children:`✅ Aspects`}),n.jsx(r.td,{children:`❌ Non`}),n.jsx(r.td,{children:`⚠️ Limitée`}),n.jsx(r.td,{children:`⚠️ Limitée`})]})]})]}),`
`,n.jsxs(r.h2,{id:`dépannage`,children:[`Dépannage`,n.jsx(r.a,{className:`header-link`,href:`#dépannage`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`les-messages-ne-sont-pas-extraits`,children:[`Les messages ne sont pas extraits`,n.jsx(r.a,{className:`header-link`,href:`#les-messages-ne-sont-pas-extraits`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Vérifiez que votre motif glob `,n.jsx(r.code,{children:`srcs`}),` correspond bien à vos fichiers`]}),`
`,n.jsxs(r.li,{children:[`Vérifiez que vous utilisez les noms de props standard (voir le `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`guide des composants enveloppes`}),`)`]}),`
`,n.jsxs(r.li,{children:[`Assurez-vous que `,n.jsx(r.code,{children:`extract_from_format_message_call`}),` est activé si vous utilisez `,n.jsx(r.code,{children:`formatMessage()`})]}),`
`,n.jsxs(r.li,{children:[`Ajoutez des composants ou fonctions personnalisés avec `,n.jsx(r.code,{children:`additional_component_names`}),` et `,n.jsx(r.code,{children:`additional_function_names`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`erreurs-de-build`,children:[`Erreurs de build`,n.jsx(r.a,{className:`header-link`,href:`#erreurs-de-build`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Vérifiez que `,n.jsx(r.code,{children:`rules_formatjs`}),` est correctement installé dans MODULE.bazel`]}),`
`,n.jsx(r.li,{children:`Vérifiez que la chaîne d'outils est enregistrée (cela devrait se faire automatiquement)`}),`
`,n.jsx(r.li,{children:`Vérifiez la compatibilité de la version de Bazel (Bazel 6.0+ requis)`}),`
`]}),`
`,n.jsxs(r.h3,{id:`lagrégation-ne-fonctionne-pas`,children:[`L'agrégation ne fonctionne pas`,n.jsx(r.a,{className:`header-link`,href:`#lagrégation-ne-fonctionne-pas`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Assurez-vous d'utiliser le bon aspect : `,n.jsx(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,n.jsxs(r.li,{children:[`Vérifiez que toutes les deps sont des cibles `,n.jsx(r.code,{children:`formatjs_extract`})]}),`
`,n.jsxs(r.li,{children:[`Vérifiez que `,n.jsx(r.code,{children:`jq`}),` est disponible sur votre système`]}),`
`,n.jsxs(r.li,{children:[`Utilisez l'option `,n.jsx(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`builds-lents`,children:[`Builds lents`,n.jsx(r.a,{className:`header-link`,href:`#builds-lents`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Activez le cache distant dans votre `,n.jsx(r.code,{children:`.bazelrc`})]}),`
`,n.jsxs(r.li,{children:[`Utilisez `,n.jsx(r.code,{children:`formatjs_aggregate`}),` avec des aspects plutôt qu'une fusion manuelle`]}),`
`,n.jsx(r.li,{children:`Assurez-vous que la chaîne d'outils Rust est bien utilisée (consultez les logs de Bazel)`}),`
`,n.jsx(r.li,{children:`Envisagez de découper les grands ensembles de sources en plusieurs cibles d'extraction`}),`
`]}),`
`,n.jsxs(r.h2,{id:`ressources`,children:[`Ressources`,n.jsx(r.a,{className:`header-link`,href:`#ressources`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://formatjs.io/`,children:`Documentation de FormatJS`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/tooling/cli`,children:`CLI FormatJS`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Guide des composants enveloppes`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`Dépôt GitHub de rules_formatjs`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`voir-aussi`,children:[`Voir aussi`,n.jsx(r.a,{className:`header-link`,href:`#voir-aussi`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`Documentation de la CLI`}),` : outils en ligne de commande`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`Documentation du plugin Babel`}),` : intégration à Babel`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`Documentation du transformateur TypeScript`}),` : intégration à TypeScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-extraction`,children:`Guide d'extraction des messages`}),` : concepts généraux de l'extraction`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};