import{n as e,t}from"./index-B_1AdvS_.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Règles Bazel pour `,(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` : internationalisez vos applications web grâce à l'intégration au build Bazel.`]}),`
`,(0,n.jsxs)(r.h2,{id:`fonctionnalités`,children:[`Fonctionnalités`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fonctionnalités`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Extraction des messages depuis les fichiers source (TypeScript, JavaScript, JSX, TSX)`}),`
`,(0,n.jsx)(r.li,{children:`Compilation des messages pour des performances optimisées à l'exécution`}),`
`,(0,n.jsx)(r.li,{children:`Vérification de l'exhaustivité des traductions`}),`
`,(0,n.jsx)(r.li,{children:`Agrégation des messages de plusieurs modules`}),`
`,(0,n.jsx)(r.li,{children:`Chaîne d'outils CLI native en Rust pour des builds rapides`}),`
`,(0,n.jsx)(r.li,{children:`Extraction et compilation des messages avec sûreté des types`}),`
`,(0,n.jsx)(r.li,{children:`Aspects Bazel personnalisés pour des analyses avancées`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ajoutez `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` à votre `,(0,n.jsx)(r.code,{children:`MODULE.bazel`}),` :`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-starlark code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,(0,n.jsx)(r.p,{children:`Ou utilisez un commit précis depuis GitHub :`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`git_override(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`utilisation`,children:[`Utilisation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#utilisation`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`extraire-les-messages`,children:[`Extraire les messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#extraire-les-messages`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Extrayez les messages internationalisés de votre code source :`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`compiler-les-messages`,children:[`Compiler les messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#compiler-les-messages`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Compilez les messages extraits pour un runtime optimisé :`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`vérifier-les-traductions`,children:[`Vérifier les traductions`,(0,n.jsx)(r.a,{className:`header-link`,href:`#vérifier-les-traductions`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Vérifiez que les traductions sont complètes et correctement formatées :`}),`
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
`,(0,n.jsxs)(r.h3,{id:`agréger-les-messages`,children:[`Agréger les messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#agréger-les-messages`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Agrégez les messages de plusieurs modules dans un seul fichier :`}),`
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
`,(0,n.jsx)(r.p,{children:`Puis lancez le build avec l'aspect :`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`exemple-complet`,children:[`Exemple complet`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemple-complet`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.h2,{id:`référence-de-lapi`,children:[`Référence de l'API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#référence-de-lapi`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Extrait les messages des fichiers source. Il s'agit d'une `,(0,n.jsx)(r.strong,{children:`règle Bazel personnalisée`}),` (et non d'une macro) : vous pouvez donc y attacher des aspects pour analyser finement le graphe de build.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Attributs :`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Attribut`}),(0,n.jsx)(r.th,{children:`Type`}),(0,n.jsx)(r.th,{children:`Obligatoire`}),(0,n.jsx)(r.th,{children:`Description`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsx)(r.td,{children:`Nom de la cible`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`srcs`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsx)(r.td,{children:`Liste des fichiers source à partir desquels extraire`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsxs)(r.td,{children:[`Fichier JSON de sortie (par défaut `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`id_interpolation_pattern`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsxs)(r.td,{children:[`Motif de génération des ID de message (par exemple `,(0,n.jsx)(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`extract_from_format_message_call`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsxs)(r.td,{children:[`Extraire depuis les appels à `,(0,n.jsx)(r.code,{children:`formatMessage()`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_component_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsxs)(r.td,{children:[`Noms de composants supplémentaires à partir desquels extraire (voir le `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`guide des composants enveloppes`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_function_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsxs)(r.td,{children:[`Noms de fonctions supplémentaires à partir desquels extraire (voir le `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`guide des composants enveloppes`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ignore`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsx)(r.td,{children:`Liste de motifs glob à ignorer`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Providers :`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`DefaultInfo`}),` : contient le fichier JSON des messages extraits`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`FormatjsExtractInfo`}),` : provider personnalisé contenant :`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`messages`}),` : fichier contenant les messages extraits`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`srcs`}),` : depset des fichiers source`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id_interpolation_pattern`}),` : motif utilisé pour la génération des ID`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple avec des composants enveloppes :`})}),`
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
`,(0,n.jsx)(r.p,{children:`Compile les messages extraits pour un runtime optimisé.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Attributs :`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Attribut`}),(0,n.jsx)(r.th,{children:`Type`}),(0,n.jsx)(r.th,{children:`Obligatoire`}),(0,n.jsx)(r.th,{children:`Description`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsx)(r.td,{children:`Nom de la cible`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`src`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsx)(r.td,{children:`Fichier JSON source contenant les messages extraits`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsxs)(r.td,{children:[`Fichier JSON compilé de sortie (par défaut `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ast`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsx)(r.td,{children:`Compiler au format AST pour de meilleures performances à l'exécution (recommandé)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`format`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Non`}),(0,n.jsxs)(r.td,{children:[`Format d'entrée : `,(0,n.jsx)(r.code,{children:`simple`}),`, `,(0,n.jsx)(r.code,{children:`crowdin`}),`, `,(0,n.jsx)(r.code,{children:`smartling`}),` ou `,(0,n.jsx)(r.code,{children:`transifex`})]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    format = "simple",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Vérifie que les traductions sont complètes et correctement formatées.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Attributs :`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Attribut`}),(0,n.jsx)(r.th,{children:`Type`}),(0,n.jsx)(r.th,{children:`Obligatoire`}),(0,n.jsx)(r.th,{children:`Description`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsx)(r.td,{children:`Nom de la cible`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`reference`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsx)(r.td,{children:`Fichier de messages de référence (généralement la langue de base)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`translations`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsx)(r.td,{children:`Liste des fichiers de traduction à vérifier`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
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
`,(0,n.jsx)(r.p,{children:`Crée une cible d'agrégation pour collecter les messages de plusieurs modules.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Attributs :`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Attribut`}),(0,n.jsx)(r.th,{children:`Type`}),(0,n.jsx)(r.th,{children:`Obligatoire`}),(0,n.jsx)(r.th,{children:`Description`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsx)(r.td,{children:`Nom de la cible`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`deps`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Oui`}),(0,n.jsxs)(r.td,{children:[`Liste des cibles `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` à agréger`]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`Lancez le build avec l'aspect d'agrégation :`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Résultat : `,(0,n.jsx)(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),`, qui contient tous les messages fusionnés.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Stratégie de fusion`}),` : utilise `,(0,n.jsx)(r.code,{children:`jq`}),` pour fusionner les objets JSON. En cas de clés en double, les fichiers suivants écrasent les précédents.`]}),`
`,(0,n.jsxs)(r.h2,{id:`intégration-avec-react`,children:[`Intégration avec React`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intégration-avec-react`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Utilisez les messages compilés avec `,(0,n.jsx)(r.code,{children:`react-intl`}),` :`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`avancé--utiliser-les-aspects`,children:[`Avancé : utiliser les aspects`,(0,n.jsx)(r.a,{className:`header-link`,href:`#avancé--utiliser-les-aspects`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Comme `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` est une règle personnalisée, vous pouvez y attacher des aspects Bazel pour des analyses et transformations avancées. C'est utile pour :`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Collecter des statistiques sur les messages extraits`}),`
`,(0,n.jsx)(r.li,{children:`Valider le format et l'exhaustivité des messages`}),`
`,(0,n.jsx)(r.li,{children:`Agréger les messages de plusieurs cibles`}),`
`,(0,n.jsx)(r.li,{children:`Produire des rapports et analyses personnalisés`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`aspect-dagrégation-des-messages`,children:[`Aspect d'agrégation des messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#aspect-dagrégation-des-messages`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Le `,(0,n.jsx)(r.code,{children:`formatjs_aggregate_aspect`}),` collecte et fusionne, à l'aide de `,(0,n.jsx)(r.code,{children:`jq`}),`, les messages extraits d'une cible et de toutes ses dépendances dans un seul fichier JSON.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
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
`,(0,n.jsx)(r.p,{children:`Puis lancez le build avec l'aspect :`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`exemples-daspects-intégrés`,children:[`Exemples d'aspects intégrés`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemples-daspects-intégrés`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La bibliothèque inclut des aspects de démonstration dans `,(0,n.jsx)(r.code,{children:`formatjs/aspects.bzl`}),` :`]}),`
`,(0,n.jsxs)(r.h4,{id:`statistiques-des-messages`,children:[`Statistiques des messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#statistiques-des-messages`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Collectez des statistiques sur les messages extraits :`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`validation-des-messages`,children:[`Validation des messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#validation-des-messages`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Validez le format et la structure des messages :`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`collecte-des-messages`,children:[`Collecte des messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#collecte-des-messages`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Collectez les messages de toutes les dépendances :`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`créer-des-aspects-personnalisés`,children:[`Créer des aspects personnalisés`,(0,n.jsx)(r.a,{className:`header-link`,href:`#créer-des-aspects-personnalisés`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Vous pouvez créer des aspects personnalisés pour analyser et transformer les messages extraits :`}),`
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
`,(0,n.jsxs)(r.h2,{id:`chaîne-doutils`,children:[`Chaîne d'outils`,(0,n.jsx)(r.a,{className:`header-link`,href:`#chaîne-doutils`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`rules_formatjs utilise une chaîne d'outils CLI native en Rust, téléchargée automatiquement pour votre plateforme. La chaîne d'outils prend en charge :`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`macOS (Apple Silicon et Intel)`}),`
`,(0,n.jsx)(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`La chaîne d'outils est enregistrée automatiquement lorsque vous ajoutez la dépendance dans MODULE.bazel. Les binaires sont récupérés depuis les releases GitHub et mis en cache par Bazel.`}),`
`,(0,n.jsxs)(r.h3,{id:`gains-de-performances`,children:[`Gains de performances`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gains-de-performances`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`La CLI native en Rust est nettement plus rapide que les outils basés sur Node.js :`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Extraction des messages 20.90x plus rapide`}),` dans le benchmark versionné comparant les CLI Rust et TypeScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Aucun runtime Node.js requis`}),` pour les workflows pris en charge d'extraction, de compilation et de vérification`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:`Empreinte mémoire minimale`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Démarrage instantané`}),` : aucune initialisation de runtime JavaScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Adaptée à la CI/CD`}),` : builds rapides en intégration continue`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`La CLI native parallélise le travail par fichier avec Rayon. Par défaut, Rayon utilise
le nombre de CPU logiques disponibles. Définissez `,(0,n.jsx)(r.code,{children:`RAYON_NUM_THREADS`}),` pour limiter le nombre de threads de travail
sur des exécuteurs de CI aux ressources limitées.`]}),`
`,(0,n.jsxs)(r.p,{children:[`La CLI Rust utilisée par ces règles couvre les workflows FormatJS pris en charge
par la chaîne d'outils native. Les comportements propres à Node.js de `,(0,n.jsx)(r.code,{children:`@formatjs/cli`}),`, comme
l'extraction depuis les templates des frameworks Vue, Svelte, Handlebars, Glimmer, GTS et
GJS, ne sont pas disponibles dans le binaire natif autonome. Les fichiers de formateur JavaScript
personnalisés pour la compilation sont dépréciés dans la CLI Node.js et ne sont pas
pris en charge par le binaire natif autonome.`]}),`
`,(0,n.jsxs)(r.h2,{id:`workflows-courants`,children:[`Workflows courants`,(0,n.jsx)(r.a,{className:`header-link`,href:`#workflows-courants`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`workflow-de-développement`,children:[`Workflow de développement`,(0,n.jsx)(r.a,{className:`header-link`,href:`#workflow-de-développement`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Extraire les messages des fichiers source`}),`
`,(0,n.jsx)(r.li,{children:`Compiler pour le développement (avec AST pour de meilleures performances)`}),`
`,(0,n.jsx)(r.li,{children:`Vérifier que les traductions sont complètes`}),`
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
`,(0,n.jsxs)(r.h3,{id:`workflow-de-production`,children:[`Workflow de production`,(0,n.jsx)(r.a,{className:`header-link`,href:`#workflow-de-production`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Extraire depuis tous les modules`}),`
`,(0,n.jsx)(r.li,{children:`Agréger à l'échelle de toute l'application`}),`
`,(0,n.jsx)(r.li,{children:`Compiler avec l'optimisation AST`}),`
`,(0,n.jsx)(r.li,{children:`Vérifier toutes les traductions`}),`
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
`,(0,n.jsx)(r.p,{children:`Lancez le build des messages agrégés :`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`intégration-cicd`,children:[`Intégration CI/CD`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intégration-cicd`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Ajoutez la vérification à votre pipeline de CI :`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`exemples`,children:[`Exemples`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemples`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Des exemples complets et fonctionnels sont disponibles dans le `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`dépôt rules_formatjs`}),` :`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` : extraction, compilation et vérification de base des messages`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` : agrégation des messages de plusieurs modules`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`comparaison-avec-dautres-outils`,children:[`Comparaison avec d'autres outils`,(0,n.jsx)(r.a,{className:`header-link`,href:`#comparaison-avec-dautres-outils`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Fonctionnalité`}),(0,n.jsx)(r.th,{children:`Règles Bazel`}),(0,n.jsx)(r.th,{children:`CLI`}),(0,n.jsx)(r.th,{children:`Plugin Babel`}),(0,n.jsx)(r.th,{children:`Transformateur TS`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Intégration au système de build`}),(0,n.jsx)(r.td,{children:`✅ Native`}),(0,n.jsx)(r.td,{children:`❌ Externe`}),(0,n.jsx)(r.td,{children:`❌ Externe`}),(0,n.jsx)(r.td,{children:`❌ Externe`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Builds incrémentaux`}),(0,n.jsx)(r.td,{children:`✅ Oui`}),(0,n.jsx)(r.td,{children:`❌ Non`}),(0,n.jsx)(r.td,{children:`⚠️ Partiel`}),(0,n.jsx)(r.td,{children:`⚠️ Partiel`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Mise en cache`}),(0,n.jsx)(r.td,{children:`✅ Oui`}),(0,n.jsx)(r.td,{children:`❌ Non`}),(0,n.jsx)(r.td,{children:`⚠️ Limitée`}),(0,n.jsx)(r.td,{children:`⚠️ Limitée`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Agrégation des messages`}),(0,n.jsx)(r.td,{children:`✅ Native`}),(0,n.jsx)(r.td,{children:`⚠️ Manuelle`}),(0,n.jsx)(r.td,{children:`❌ Non`}),(0,n.jsx)(r.td,{children:`❌ Non`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vérification des traductions`}),(0,n.jsx)(r.td,{children:`✅ Native`}),(0,n.jsx)(r.td,{children:`✅ Oui`}),(0,n.jsx)(r.td,{children:`❌ Non`}),(0,n.jsx)(r.td,{children:`❌ Non`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Compilation AST`}),(0,n.jsx)(r.td,{children:`✅ Oui`}),(0,n.jsx)(r.td,{children:`✅ Oui`}),(0,n.jsx)(r.td,{children:`✅ Oui`}),(0,n.jsx)(r.td,{children:`✅ Oui`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Performances`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Prise en charge multi-module`}),(0,n.jsx)(r.td,{children:`✅ Aspects`}),(0,n.jsx)(r.td,{children:`⚠️ Manuelle`}),(0,n.jsx)(r.td,{children:`❌ Non`}),(0,n.jsx)(r.td,{children:`❌ Non`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Analyse personnalisée`}),(0,n.jsx)(r.td,{children:`✅ Aspects`}),(0,n.jsx)(r.td,{children:`❌ Non`}),(0,n.jsx)(r.td,{children:`⚠️ Limitée`}),(0,n.jsx)(r.td,{children:`⚠️ Limitée`})]})]})]}),`
`,(0,n.jsxs)(r.h2,{id:`dépannage`,children:[`Dépannage`,(0,n.jsx)(r.a,{className:`header-link`,href:`#dépannage`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`les-messages-ne-sont-pas-extraits`,children:[`Les messages ne sont pas extraits`,(0,n.jsx)(r.a,{className:`header-link`,href:`#les-messages-ne-sont-pas-extraits`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Vérifiez que votre motif glob `,(0,n.jsx)(r.code,{children:`srcs`}),` correspond bien à vos fichiers`]}),`
`,(0,n.jsxs)(r.li,{children:[`Vérifiez que vous utilisez les noms de props standard (voir le `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`guide des composants enveloppes`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[`Assurez-vous que `,(0,n.jsx)(r.code,{children:`extract_from_format_message_call`}),` est activé si vous utilisez `,(0,n.jsx)(r.code,{children:`formatMessage()`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Ajoutez des composants ou fonctions personnalisés avec `,(0,n.jsx)(r.code,{children:`additional_component_names`}),` et `,(0,n.jsx)(r.code,{children:`additional_function_names`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`erreurs-de-build`,children:[`Erreurs de build`,(0,n.jsx)(r.a,{className:`header-link`,href:`#erreurs-de-build`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Vérifiez que `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` est correctement installé dans MODULE.bazel`]}),`
`,(0,n.jsx)(r.li,{children:`Vérifiez que la chaîne d'outils est enregistrée (cela devrait se faire automatiquement)`}),`
`,(0,n.jsx)(r.li,{children:`Vérifiez la compatibilité de la version de Bazel (Bazel 6.0+ requis)`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`lagrégation-ne-fonctionne-pas`,children:[`L'agrégation ne fonctionne pas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#lagrégation-ne-fonctionne-pas`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Assurez-vous d'utiliser le bon aspect : `,(0,n.jsx)(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Vérifiez que toutes les deps sont des cibles `,(0,n.jsx)(r.code,{children:`formatjs_extract`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Vérifiez que `,(0,n.jsx)(r.code,{children:`jq`}),` est disponible sur votre système`]}),`
`,(0,n.jsxs)(r.li,{children:[`Utilisez l'option `,(0,n.jsx)(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`builds-lents`,children:[`Builds lents`,(0,n.jsx)(r.a,{className:`header-link`,href:`#builds-lents`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Activez le cache distant dans votre `,(0,n.jsx)(r.code,{children:`.bazelrc`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Utilisez `,(0,n.jsx)(r.code,{children:`formatjs_aggregate`}),` avec des aspects plutôt qu'une fusion manuelle`]}),`
`,(0,n.jsx)(r.li,{children:`Assurez-vous que la chaîne d'outils Rust est bien utilisée (consultez les logs de Bazel)`}),`
`,(0,n.jsx)(r.li,{children:`Envisagez de découper les grands ensembles de sources en plusieurs cibles d'extraction`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`ressources`,children:[`Ressources`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ressources`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`Documentation de FormatJS`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`CLI FormatJS`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Guide des composants enveloppes`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`Dépôt GitHub de rules_formatjs`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`voir-aussi`,children:[`Voir aussi`,(0,n.jsx)(r.a,{className:`header-link`,href:`#voir-aussi`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`Documentation de la CLI`}),` : outils en ligne de commande`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`Documentation du plugin Babel`}),` : intégration à Babel`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`Documentation du transformateur TypeScript`}),` : intégration à TypeScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/message-extraction`,children:`Guide d'extraction des messages`}),` : concepts généraux de l'extraction`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};