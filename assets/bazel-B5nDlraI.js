import{n as e,t}from"./index-uTVgQoHT.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Reglas de Bazel para `,(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),`: internacionaliza tus aplicaciones web mediante la integración con el sistema de compilación de Bazel.`]}),`
`,(0,n.jsxs)(r.h2,{id:`funcionalidades`,children:[`Funcionalidades`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funcionalidades`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Extracción de mensajes de archivos de código fuente (TypeScript, JavaScript, JSX, TSX)`}),`
`,(0,n.jsx)(r.li,{children:`Compilación de mensajes para optimizar el rendimiento durante la ejecución`}),`
`,(0,n.jsx)(r.li,{children:`Verificación de que las traducciones estén completas`}),`
`,(0,n.jsx)(r.li,{children:`Agrupación de mensajes de varios módulos`}),`
`,(0,n.jsx)(r.li,{children:`Cadena de herramientas con CLI nativa en Rust para compilaciones rápidas`}),`
`,(0,n.jsx)(r.li,{children:`Extracción y compilación de mensajes con seguridad de tipos`}),`
`,(0,n.jsx)(r.li,{children:`Aspectos personalizados de Bazel para análisis avanzados`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`instalación`,children:[`Instalación`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Agrega `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` a tu archivo `,(0,n.jsx)(r.code,{children:`MODULE.bazel`}),`:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-starlark code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,(0,n.jsx)(r.p,{children:`O usa un commit específico de GitHub:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`git_override(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`extracción-de-mensajes`,children:[`Extracción de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#extracción-de-mensajes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Extrae los mensajes internacionalizados del código fuente:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`compilación-de-mensajes`,children:[`Compilación de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#compilación-de-mensajes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Compila los mensajes extraídos para optimizar la ejecución:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`verificación-de-traducciones`,children:[`Verificación de traducciones`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verificación-de-traducciones`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Comprueba que las traducciones estén completas y tengan el formato correcto:`}),`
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
`,(0,n.jsxs)(r.h3,{id:`agrupación-de-mensajes`,children:[`Agrupación de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#agrupación-de-mensajes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Agrupa los mensajes de varios módulos en un solo archivo:`}),`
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
`,(0,n.jsx)(r.p,{children:`Luego compila con el aspecto:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`ejemplo-completo`,children:[`Ejemplo completo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ejemplo-completo`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.h2,{id:`referencia-de-la-api`,children:[`Referencia de la API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#referencia-de-la-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Extrae mensajes de archivos de código fuente. Es una `,(0,n.jsx)(r.strong,{children:`regla personalizada de Bazel`}),` (no una macro), por lo que puedes asociarle aspectos para realizar análisis avanzados del grafo de compilación.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Atributos:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Atributo`}),(0,n.jsx)(r.th,{children:`Tipo`}),(0,n.jsx)(r.th,{children:`Obligatorio`}),(0,n.jsx)(r.th,{children:`Descripción`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsx)(r.td,{children:`Nombre del destino`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`srcs`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsx)(r.td,{children:`Lista de archivos de código fuente de los que se extraerán los mensajes`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsxs)(r.td,{children:[`Archivo JSON de salida (valor predeterminado: `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`id_interpolation_pattern`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsxs)(r.td,{children:[`Patrón para generar ID de mensaje (por ejemplo, `,(0,n.jsx)(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`extract_from_format_message_call`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsxs)(r.td,{children:[`Extraer mensajes de llamadas a `,(0,n.jsx)(r.code,{children:`formatMessage()`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_component_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsxs)(r.td,{children:[`Nombres de componentes adicionales de los que se extraerán mensajes (consulta `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Componentes envolventes con ID automático`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_function_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsxs)(r.td,{children:[`Nombres de funciones adicionales de las que se extraerán mensajes (consulta `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Componentes envolventes con ID automático`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ignore`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsx)(r.td,{children:`Lista de patrones glob que se ignorarán`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Proveedores:`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`DefaultInfo`}),`: Contiene el archivo JSON de mensajes extraídos`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`FormatjsExtractInfo`}),`: Proveedor personalizado con:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`messages`}),`: Archivo que contiene los mensajes extraídos`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`srcs`}),`: Depset de archivos de código fuente`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id_interpolation_pattern`}),`: Patrón usado para generar ID`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo con componentes envolventes:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Compila los mensajes extraídos para optimizar la ejecución.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Atributos:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Atributo`}),(0,n.jsx)(r.th,{children:`Tipo`}),(0,n.jsx)(r.th,{children:`Obligatorio`}),(0,n.jsx)(r.th,{children:`Descripción`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsx)(r.td,{children:`Nombre del destino`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`src`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsx)(r.td,{children:`Archivo JSON de origen con los mensajes extraídos`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsxs)(r.td,{children:[`Archivo JSON compilado de salida (valor predeterminado: `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ast`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsx)(r.td,{children:`Compilar en formato AST para mejorar el rendimiento durante la ejecución (recomendado)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`format`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`No`}),(0,n.jsxs)(r.td,{children:[`Formato de entrada: `,(0,n.jsx)(r.code,{children:`simple`}),`, `,(0,n.jsx)(r.code,{children:`crowdin`}),`, `,(0,n.jsx)(r.code,{children:`smartling`}),` o `,(0,n.jsx)(r.code,{children:`transifex`})]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    format = "simple",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Comprueba que las traducciones estén completas y tengan el formato correcto.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Atributos:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Atributo`}),(0,n.jsx)(r.th,{children:`Tipo`}),(0,n.jsx)(r.th,{children:`Obligatorio`}),(0,n.jsx)(r.th,{children:`Descripción`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsx)(r.td,{children:`Nombre del destino`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`reference`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsx)(r.td,{children:`Archivo de mensajes de referencia (normalmente en el idioma de origen)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`translations`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsx)(r.td,{children:`Lista de archivos de traducción que se verificarán`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Crea un destino de agrupación para recopilar los mensajes de varios módulos.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Atributos:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Atributo`}),(0,n.jsx)(r.th,{children:`Tipo`}),(0,n.jsx)(r.th,{children:`Obligatorio`}),(0,n.jsx)(r.th,{children:`Descripción`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsx)(r.td,{children:`Nombre del destino`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`deps`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Sí`}),(0,n.jsxs)(r.td,{children:[`Lista de destinos `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` que se agruparán`]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`Compila con el aspecto de agrupación:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Resultado: `,(0,n.jsx)(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` con todos los mensajes combinados.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Estrategia de combinación`}),`: Usa `,(0,n.jsx)(r.code,{children:`jq`}),` para combinar objetos JSON. Si se repite una clave, los archivos posteriores sobrescriben los valores de los anteriores.`]}),`
`,(0,n.jsxs)(r.h2,{id:`integración-con-react`,children:[`Integración con React`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integración-con-react`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Usa los mensajes compilados con `,(0,n.jsx)(r.code,{children:`react-intl`}),`:`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`uso-avanzado-aspectos`,children:[`Uso avanzado: aspectos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso-avanzado-aspectos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Como `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` es una regla personalizada, puedes asociarle aspectos de Bazel para realizar análisis y transformaciones avanzados. Esto resulta útil para:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Recopilar estadísticas sobre los mensajes extraídos`}),`
`,(0,n.jsx)(r.li,{children:`Validar el formato de los mensajes y comprobar que estén completos`}),`
`,(0,n.jsx)(r.li,{children:`Agrupar mensajes de varios destinos`}),`
`,(0,n.jsx)(r.li,{children:`Generar informes y análisis personalizados`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`aspecto-de-agrupación-de-mensajes`,children:[`Aspecto de agrupación de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#aspecto-de-agrupación-de-mensajes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`El aspecto `,(0,n.jsx)(r.code,{children:`formatjs_aggregate_aspect`}),` recopila los mensajes extraídos de un destino y de todas sus dependencias y los combina en un único archivo JSON mediante `,(0,n.jsx)(r.code,{children:`jq`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ejemplo:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Luego compila con el aspecto:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`aspectos-de-ejemplo-integrados`,children:[`Aspectos de ejemplo integrados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#aspectos-de-ejemplo-integrados`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La biblioteca incluye aspectos de demostración en `,(0,n.jsx)(r.code,{children:`formatjs/aspects.bzl`}),`:`]}),`
`,(0,n.jsxs)(r.h4,{id:`estadísticas-de-mensajes`,children:[`Estadísticas de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#estadísticas-de-mensajes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Recopila estadísticas sobre los mensajes extraídos:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`validación-de-mensajes`,children:[`Validación de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#validación-de-mensajes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Valida el formato y la estructura de los mensajes:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`recopilación-de-mensajes`,children:[`Recopilación de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recopilación-de-mensajes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Recopila mensajes de todas las dependencias:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`creación-de-aspectos-personalizados`,children:[`Creación de aspectos personalizados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#creación-de-aspectos-personalizados`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Puedes crear aspectos personalizados para analizar y transformar los mensajes extraídos:`}),`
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
`,(0,n.jsxs)(r.h2,{id:`cadena-de-herramientas`,children:[`Cadena de herramientas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#cadena-de-herramientas`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`rules_formatjs usa una cadena de herramientas con una CLI nativa en Rust que se descarga automáticamente para tu plataforma. La cadena de herramientas admite:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`macOS (Apple Silicon e Intel)`}),`
`,(0,n.jsx)(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`La cadena de herramientas se registra automáticamente cuando agregas la dependencia a MODULE.bazel. Bazel descarga los binarios de las versiones publicadas en GitHub y los guarda en caché.`}),`
`,(0,n.jsxs)(r.h3,{id:`ventajas-de-rendimiento`,children:[`Ventajas de rendimiento`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ventajas-de-rendimiento`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`La CLI nativa en Rust es considerablemente más rápida que las herramientas basadas en Node.js:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Extracción de mensajes `,(0,n.jsx)(r.strong,{children:`20,90 veces más rápida`}),` en la prueba de rendimiento del repositorio que compara las CLI de Rust y TypeScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`No se requiere el entorno de ejecución de Node.js`}),` para los flujos de trabajo admitidos de extracción, compilación y verificación`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:`Consumo mínimo de memoria`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Inicio instantáneo`}),`: no se inicializa ningún entorno de ejecución de JavaScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Ideal para CI/CD`}),`: compilaciones rápidas en integración continua`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`La CLI nativa paraleliza el trabajo por archivo mediante Rayon. De forma predeterminada, Rayon usa tantos hilos
como CPU lógicas disponibles. Establece `,(0,n.jsx)(r.code,{children:`RAYON_NUM_THREADS`}),` para limitar la cantidad de hilos de trabajo
en ejecutores de CI con recursos limitados.`]}),`
`,(0,n.jsxs)(r.p,{children:[`La CLI de Rust que usan estas reglas cubre los flujos de trabajo de FormatJS admitidos por la
cadena de herramientas nativa. Las funciones de `,(0,n.jsx)(r.code,{children:`@formatjs/cli`}),` exclusivas de Node.js, como
la extracción de plantillas de frameworks para Vue, Svelte, Handlebars, Glimmer, GTS y
GJS, no están disponibles en el binario nativo independiente. Los archivos de formateadores
personalizados de JavaScript para la compilación están obsoletos en la CLI de Node.js y no
son compatibles con el binario nativo independiente.`]}),`
`,(0,n.jsxs)(r.h2,{id:`flujos-de-trabajo-habituales`,children:[`Flujos de trabajo habituales`,(0,n.jsx)(r.a,{className:`header-link`,href:`#flujos-de-trabajo-habituales`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`flujo-de-trabajo-de-desarrollo`,children:[`Flujo de trabajo de desarrollo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#flujo-de-trabajo-de-desarrollo`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Extrae los mensajes de los archivos de código fuente`}),`
`,(0,n.jsx)(r.li,{children:`Compila para desarrollo (con AST para mejorar el rendimiento)`}),`
`,(0,n.jsx)(r.li,{children:`Comprueba que las traducciones estén completas`}),`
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
`,(0,n.jsxs)(r.h3,{id:`flujo-de-trabajo-de-producción`,children:[`Flujo de trabajo de producción`,(0,n.jsx)(r.a,{className:`header-link`,href:`#flujo-de-trabajo-de-producción`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Extrae los mensajes de todos los módulos`}),`
`,(0,n.jsx)(r.li,{children:`Agrupa los mensajes de toda la aplicación`}),`
`,(0,n.jsx)(r.li,{children:`Compila con optimización de AST`}),`
`,(0,n.jsx)(r.li,{children:`Verifica todas las traducciones`}),`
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
`,(0,n.jsx)(r.p,{children:`Compila los mensajes agrupados:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`integración-con-cicd`,children:[`Integración con CI/CD`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integración-con-cicd`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Agrega la verificación a tu pipeline de CI:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`ejemplos`,children:[`Ejemplos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ejemplos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Encontrarás ejemplos completos y funcionales en el `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`repositorio de rules_formatjs`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` - Extracción, compilación y verificación básicas de mensajes`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` - Agrupación de mensajes de varios módulos`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`comparación-con-otras-herramientas`,children:[`Comparación con otras herramientas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#comparación-con-otras-herramientas`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Funcionalidad`}),(0,n.jsx)(r.th,{children:`Reglas de Bazel`}),(0,n.jsx)(r.th,{children:`CLI`}),(0,n.jsx)(r.th,{children:`Plugin de Babel`}),(0,n.jsx)(r.th,{children:`Transformador de TS`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Integración con el sistema de compilación`}),(0,n.jsx)(r.td,{children:`✅ Nativa`}),(0,n.jsx)(r.td,{children:`❌ Externa`}),(0,n.jsx)(r.td,{children:`❌ Externa`}),(0,n.jsx)(r.td,{children:`❌ Externa`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Compilaciones incrementales`}),(0,n.jsx)(r.td,{children:`✅ Sí`}),(0,n.jsx)(r.td,{children:`❌ No`}),(0,n.jsx)(r.td,{children:`⚠️ Parcial`}),(0,n.jsx)(r.td,{children:`⚠️ Parcial`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Caché`}),(0,n.jsx)(r.td,{children:`✅ Sí`}),(0,n.jsx)(r.td,{children:`❌ No`}),(0,n.jsx)(r.td,{children:`⚠️ Limitada`}),(0,n.jsx)(r.td,{children:`⚠️ Limitada`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Agrupación de mensajes`}),(0,n.jsx)(r.td,{children:`✅ Nativa`}),(0,n.jsx)(r.td,{children:`⚠️ Manual`}),(0,n.jsx)(r.td,{children:`❌ No`}),(0,n.jsx)(r.td,{children:`❌ No`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Verificación de traducciones`}),(0,n.jsx)(r.td,{children:`✅ Nativa`}),(0,n.jsx)(r.td,{children:`✅ Sí`}),(0,n.jsx)(r.td,{children:`❌ No`}),(0,n.jsx)(r.td,{children:`❌ No`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Compilación en AST`}),(0,n.jsx)(r.td,{children:`✅ Sí`}),(0,n.jsx)(r.td,{children:`✅ Sí`}),(0,n.jsx)(r.td,{children:`✅ Sí`}),(0,n.jsx)(r.td,{children:`✅ Sí`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Rendimiento`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Compatibilidad con varios módulos`}),(0,n.jsx)(r.td,{children:`✅ Aspectos`}),(0,n.jsx)(r.td,{children:`⚠️ Manual`}),(0,n.jsx)(r.td,{children:`❌ No`}),(0,n.jsx)(r.td,{children:`❌ No`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Análisis personalizado`}),(0,n.jsx)(r.td,{children:`✅ Aspectos`}),(0,n.jsx)(r.td,{children:`❌ No`}),(0,n.jsx)(r.td,{children:`⚠️ Limitado`}),(0,n.jsx)(r.td,{children:`⚠️ Limitado`})]})]})]}),`
`,(0,n.jsxs)(r.h2,{id:`solución-de-problemas`,children:[`Solución de problemas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#solución-de-problemas`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`no-se-extraen-los-mensajes`,children:[`No se extraen los mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#no-se-extraen-los-mensajes`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Comprueba que el patrón glob de `,(0,n.jsx)(r.code,{children:`srcs`}),` coincida con tus archivos`]}),`
`,(0,n.jsxs)(r.li,{children:[`Comprueba que uses nombres de props estándar (consulta `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Componentes envolventes con ID automático`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[`Asegúrate de que `,(0,n.jsx)(r.code,{children:`extract_from_format_message_call`}),` esté habilitado si usas `,(0,n.jsx)(r.code,{children:`formatMessage()`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Agrega componentes o funciones personalizados mediante `,(0,n.jsx)(r.code,{children:`additional_component_names`}),` y `,(0,n.jsx)(r.code,{children:`additional_function_names`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`errores-de-compilación`,children:[`Errores de compilación`,(0,n.jsx)(r.a,{className:`header-link`,href:`#errores-de-compilación`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Comprueba que `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` esté instalado correctamente en MODULE.bazel`]}),`
`,(0,n.jsx)(r.li,{children:`Verifica que la cadena de herramientas esté registrada (debería ocurrir automáticamente)`}),`
`,(0,n.jsx)(r.li,{children:`Comprueba la compatibilidad de la versión de Bazel (se requiere Bazel 6.0+)`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`la-agrupación-no-funciona`,children:[`La agrupación no funciona`,(0,n.jsx)(r.a,{className:`header-link`,href:`#la-agrupación-no-funciona`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Asegúrate de usar el aspecto correcto: `,(0,n.jsx)(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Verifica que todas las dependencias sean destinos `,(0,n.jsx)(r.code,{children:`formatjs_extract`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Comprueba que `,(0,n.jsx)(r.code,{children:`jq`}),` esté disponible en tu sistema`]}),`
`,(0,n.jsxs)(r.li,{children:[`Usa la opción `,(0,n.jsx)(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`compilaciones-lentas`,children:[`Compilaciones lentas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#compilaciones-lentas`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Habilita la caché remota en tu archivo `,(0,n.jsx)(r.code,{children:`.bazelrc`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Usa `,(0,n.jsx)(r.code,{children:`formatjs_aggregate`}),` con aspectos en lugar de combinar los archivos manualmente`]}),`
`,(0,n.jsx)(r.li,{children:`Asegúrate de que se esté usando la cadena de herramientas de Rust (consulta los registros de Bazel)`}),`
`,(0,n.jsx)(r.li,{children:`Considera dividir los conjuntos grandes de archivos de código fuente en varios destinos de extracción`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`recursos`,children:[`Recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`Documentación de FormatJS`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`CLI de FormatJS`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Componentes envolventes con ID automático`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`Repositorio de rules_formatjs en GitHub`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`consulta-también`,children:[`Consulta también`,(0,n.jsx)(r.a,{className:`header-link`,href:`#consulta-también`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`Documentación de la CLI`}),` - Herramientas de línea de comandos`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`Documentación del plugin de Babel`}),` - Integración con Babel`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`Documentación del transformador de TypeScript`}),` - Integración con TypeScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/message-extraction`,children:`Guía de extracción de mensajes`}),` - Conceptos generales de extracción`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};