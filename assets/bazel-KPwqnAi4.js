import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Reglas de Bazel para `,n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),`: internacionaliza tus aplicaciones web mediante la integración con el sistema de compilación de Bazel.`]}),`
`,n.jsxs(r.h2,{id:`funcionalidades`,children:[`Funcionalidades`,n.jsx(r.a,{className:`header-link`,href:`#funcionalidades`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Extracción de mensajes de archivos de código fuente (TypeScript, JavaScript, JSX, TSX)`}),`
`,n.jsx(r.li,{children:`Compilación de mensajes para optimizar el rendimiento durante la ejecución`}),`
`,n.jsx(r.li,{children:`Verificación de que las traducciones estén completas`}),`
`,n.jsx(r.li,{children:`Agrupación de mensajes de varios módulos`}),`
`,n.jsx(r.li,{children:`Cadena de herramientas con CLI nativa en Rust para compilaciones rápidas`}),`
`,n.jsx(r.li,{children:`Extracción y compilación de mensajes con seguridad de tipos`}),`
`,n.jsx(r.li,{children:`Aspectos personalizados de Bazel para análisis avanzados`}),`
`]}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Agrega `,n.jsx(r.code,{children:`rules_formatjs`}),` a tu archivo `,n.jsx(r.code,{children:`MODULE.bazel`}),`:`]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`language-starlark code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,n.jsx(r.p,{children:`O usa un commit específico de GitHub:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`git_override(
`}),n.jsx(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),n.jsx(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),n.jsx(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`extracción-de-mensajes`,children:[`Extracción de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#extracción-de-mensajes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Extrae los mensajes internacionalizados del código fuente:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`compilación-de-mensajes`,children:[`Compilación de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#compilación-de-mensajes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Compila los mensajes extraídos para optimizar la ejecución:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`verificación-de-traducciones`,children:[`Verificación de traducciones`,n.jsx(r.a,{className:`header-link`,href:`#verificación-de-traducciones`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Comprueba que las traducciones estén completas y tengan el formato correcto:`}),`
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
`,n.jsxs(r.h3,{id:`agrupación-de-mensajes`,children:[`Agrupación de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#agrupación-de-mensajes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Agrupa los mensajes de varios módulos en un solo archivo:`}),`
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
`,n.jsx(r.p,{children:`Luego compila con el aspecto:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`ejemplo-completo`,children:[`Ejemplo completo`,n.jsx(r.a,{className:`header-link`,href:`#ejemplo-completo`,children:`#`})]}),`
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
`,n.jsxs(r.h2,{id:`referencia-de-la-api`,children:[`Referencia de la API`,n.jsx(r.a,{className:`header-link`,href:`#referencia-de-la-api`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Extrae mensajes de archivos de código fuente. Es una `,n.jsx(r.strong,{children:`regla personalizada de Bazel`}),` (no una macro), por lo que puedes asociarle aspectos para realizar análisis avanzados del grafo de compilación.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Atributos:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Atributo`}),n.jsx(r.th,{children:`Tipo`}),n.jsx(r.th,{children:`Obligatorio`}),n.jsx(r.th,{children:`Descripción`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Sí`}),n.jsx(r.td,{children:`Nombre del destino`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`srcs`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Sí`}),n.jsx(r.td,{children:`Lista de archivos de código fuente de los que se extraerán los mensajes`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`No`}),n.jsxs(r.td,{children:[`Archivo JSON de salida (valor predeterminado: `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`id_interpolation_pattern`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`No`}),n.jsxs(r.td,{children:[`Patrón para generar ID de mensaje (por ejemplo, `,n.jsx(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`extract_from_format_message_call`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`No`}),n.jsxs(r.td,{children:[`Extraer mensajes de llamadas a `,n.jsx(r.code,{children:`formatMessage()`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_component_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`No`}),n.jsxs(r.td,{children:[`Nombres de componentes adicionales de los que se extraerán mensajes (consulta `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Componentes envolventes con ID automático`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_function_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`No`}),n.jsxs(r.td,{children:[`Nombres de funciones adicionales de las que se extraerán mensajes (consulta `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Componentes envolventes con ID automático`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ignore`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`No`}),n.jsx(r.td,{children:`Lista de patrones glob que se ignorarán`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Proveedores:`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`DefaultInfo`}),`: Contiene el archivo JSON de mensajes extraídos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`FormatjsExtractInfo`}),`: Proveedor personalizado con:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`messages`}),`: Archivo que contiene los mensajes extraídos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`srcs`}),`: Depset de archivos de código fuente`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id_interpolation_pattern`}),`: Patrón usado para generar ID`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Ejemplo con componentes envolventes:`})}),`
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
`,n.jsx(r.p,{children:`Compila los mensajes extraídos para optimizar la ejecución.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Atributos:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Atributo`}),n.jsx(r.th,{children:`Tipo`}),n.jsx(r.th,{children:`Obligatorio`}),n.jsx(r.th,{children:`Descripción`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Sí`}),n.jsx(r.td,{children:`Nombre del destino`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`src`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`Sí`}),n.jsx(r.td,{children:`Archivo JSON de origen con los mensajes extraídos`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`No`}),n.jsxs(r.td,{children:[`Archivo JSON compilado de salida (valor predeterminado: `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ast`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`No`}),n.jsx(r.td,{children:`Compilar en formato AST para mejorar el rendimiento durante la ejecución (recomendado)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`format`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`No`}),n.jsxs(r.td,{children:[`Formato de entrada: `,n.jsx(r.code,{children:`simple`}),`, `,n.jsx(r.code,{children:`crowdin`}),`, `,n.jsx(r.code,{children:`smartling`}),` o `,n.jsx(r.code,{children:`transifex`})]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Ejemplo:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`    format = "simple",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Comprueba que las traducciones estén completas y tengan el formato correcto.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Atributos:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Atributo`}),n.jsx(r.th,{children:`Tipo`}),n.jsx(r.th,{children:`Obligatorio`}),n.jsx(r.th,{children:`Descripción`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Sí`}),n.jsx(r.td,{children:`Nombre del destino`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`reference`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`Sí`}),n.jsx(r.td,{children:`Archivo de mensajes de referencia (normalmente en el idioma de origen)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`translations`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Sí`}),n.jsx(r.td,{children:`Lista de archivos de traducción que se verificarán`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Ejemplo:`})}),`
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
`,n.jsx(r.p,{children:`Crea un destino de agrupación para recopilar los mensajes de varios módulos.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Atributos:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Atributo`}),n.jsx(r.th,{children:`Tipo`}),n.jsx(r.th,{children:`Obligatorio`}),n.jsx(r.th,{children:`Descripción`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Sí`}),n.jsx(r.td,{children:`Nombre del destino`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`deps`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Sí`}),n.jsxs(r.td,{children:[`Lista de destinos `,n.jsx(r.code,{children:`formatjs_extract`}),` que se agruparán`]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Ejemplo:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`Compila con el aspecto de agrupación:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.p,{children:[`Resultado: `,n.jsx(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` con todos los mensajes combinados.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Estrategia de combinación`}),`: Usa `,n.jsx(r.code,{children:`jq`}),` para combinar objetos JSON. Si se repite una clave, los archivos posteriores sobrescriben los valores de los anteriores.`]}),`
`,n.jsxs(r.h2,{id:`integración-con-react`,children:[`Integración con React`,n.jsx(r.a,{className:`header-link`,href:`#integración-con-react`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Usa los mensajes compilados con `,n.jsx(r.code,{children:`react-intl`}),`:`]}),`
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
`,n.jsxs(r.h2,{id:`uso-avanzado-aspectos`,children:[`Uso avanzado: aspectos`,n.jsx(r.a,{className:`header-link`,href:`#uso-avanzado-aspectos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Como `,n.jsx(r.code,{children:`formatjs_extract`}),` es una regla personalizada, puedes asociarle aspectos de Bazel para realizar análisis y transformaciones avanzados. Esto resulta útil para:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Recopilar estadísticas sobre los mensajes extraídos`}),`
`,n.jsx(r.li,{children:`Validar el formato de los mensajes y comprobar que estén completos`}),`
`,n.jsx(r.li,{children:`Agrupar mensajes de varios destinos`}),`
`,n.jsx(r.li,{children:`Generar informes y análisis personalizados`}),`
`]}),`
`,n.jsxs(r.h3,{id:`aspecto-de-agrupación-de-mensajes`,children:[`Aspecto de agrupación de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#aspecto-de-agrupación-de-mensajes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`El aspecto `,n.jsx(r.code,{children:`formatjs_aggregate_aspect`}),` recopila los mensajes extraídos de un destino y de todas sus dependencias y los combina en un único archivo JSON mediante `,n.jsx(r.code,{children:`jq`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Ejemplo:`})}),`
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
`,n.jsx(r.p,{children:`Luego compila con el aspecto:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`aspectos-de-ejemplo-integrados`,children:[`Aspectos de ejemplo integrados`,n.jsx(r.a,{className:`header-link`,href:`#aspectos-de-ejemplo-integrados`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`La biblioteca incluye aspectos de demostración en `,n.jsx(r.code,{children:`formatjs/aspects.bzl`}),`:`]}),`
`,n.jsxs(r.h4,{id:`estadísticas-de-mensajes`,children:[`Estadísticas de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#estadísticas-de-mensajes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Recopila estadísticas sobre los mensajes extraídos:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,n.jsxs(r.h4,{id:`validación-de-mensajes`,children:[`Validación de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#validación-de-mensajes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Valida el formato y la estructura de los mensajes:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,n.jsxs(r.h4,{id:`recopilación-de-mensajes`,children:[`Recopilación de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#recopilación-de-mensajes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Recopila mensajes de todas las dependencias:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`creación-de-aspectos-personalizados`,children:[`Creación de aspectos personalizados`,n.jsx(r.a,{className:`header-link`,href:`#creación-de-aspectos-personalizados`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Puedes crear aspectos personalizados para analizar y transformar los mensajes extraídos:`}),`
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
`,n.jsxs(r.h2,{id:`cadena-de-herramientas`,children:[`Cadena de herramientas`,n.jsx(r.a,{className:`header-link`,href:`#cadena-de-herramientas`,children:`#`})]}),`
`,n.jsx(r.p,{children:`rules_formatjs usa una cadena de herramientas con una CLI nativa en Rust que se descarga automáticamente para tu plataforma. La cadena de herramientas admite:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`macOS (Apple Silicon e Intel)`}),`
`,n.jsx(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,n.jsx(r.p,{children:`La cadena de herramientas se registra automáticamente cuando agregas la dependencia a MODULE.bazel. Bazel descarga los binarios de las versiones publicadas en GitHub y los guarda en caché.`}),`
`,n.jsxs(r.h3,{id:`ventajas-de-rendimiento`,children:[`Ventajas de rendimiento`,n.jsx(r.a,{className:`header-link`,href:`#ventajas-de-rendimiento`,children:`#`})]}),`
`,n.jsx(r.p,{children:`La CLI nativa en Rust es considerablemente más rápida que las herramientas basadas en Node.js:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`Extracción de mensajes `,n.jsx(r.strong,{children:`20,90 veces más rápida`}),` en la prueba de rendimiento del repositorio que compara las CLI de Rust y TypeScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`No se requiere el entorno de ejecución de Node.js`}),` para los flujos de trabajo admitidos de extracción, compilación y verificación`]}),`
`,n.jsx(r.li,{children:n.jsx(r.strong,{children:`Consumo mínimo de memoria`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Inicio instantáneo`}),`: no se inicializa ningún entorno de ejecución de JavaScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Ideal para CI/CD`}),`: compilaciones rápidas en integración continua`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`La CLI nativa paraleliza el trabajo por archivo mediante Rayon. De forma predeterminada, Rayon usa tantos hilos
como CPU lógicas disponibles. Establece `,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),` para limitar la cantidad de hilos de trabajo
en ejecutores de CI con recursos limitados.`]}),`
`,n.jsxs(r.p,{children:[`La CLI de Rust que usan estas reglas cubre los flujos de trabajo de FormatJS admitidos por la
cadena de herramientas nativa. Las funciones de `,n.jsx(r.code,{children:`@formatjs/cli`}),` exclusivas de Node.js, como
la extracción de plantillas de frameworks para Vue, Svelte, Handlebars, Glimmer, GTS y
GJS, no están disponibles en el binario nativo independiente. Los archivos de formateadores
personalizados de JavaScript para la compilación están obsoletos en la CLI de Node.js y no
son compatibles con el binario nativo independiente.`]}),`
`,n.jsxs(r.h2,{id:`flujos-de-trabajo-habituales`,children:[`Flujos de trabajo habituales`,n.jsx(r.a,{className:`header-link`,href:`#flujos-de-trabajo-habituales`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`flujo-de-trabajo-de-desarrollo`,children:[`Flujo de trabajo de desarrollo`,n.jsx(r.a,{className:`header-link`,href:`#flujo-de-trabajo-de-desarrollo`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Extrae los mensajes de los archivos de código fuente`}),`
`,n.jsx(r.li,{children:`Compila para desarrollo (con AST para mejorar el rendimiento)`}),`
`,n.jsx(r.li,{children:`Comprueba que las traducciones estén completas`}),`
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
`,n.jsxs(r.h3,{id:`flujo-de-trabajo-de-producción`,children:[`Flujo de trabajo de producción`,n.jsx(r.a,{className:`header-link`,href:`#flujo-de-trabajo-de-producción`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Extrae los mensajes de todos los módulos`}),`
`,n.jsx(r.li,{children:`Agrupa los mensajes de toda la aplicación`}),`
`,n.jsx(r.li,{children:`Compila con optimización de AST`}),`
`,n.jsx(r.li,{children:`Verifica todas las traducciones`}),`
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
`,n.jsx(r.p,{children:`Compila los mensajes agrupados:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`integración-con-cicd`,children:[`Integración con CI/CD`,n.jsx(r.a,{className:`header-link`,href:`#integración-con-cicd`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Agrega la verificación a tu pipeline de CI:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,n.jsxs(r.h2,{id:`ejemplos`,children:[`Ejemplos`,n.jsx(r.a,{className:`header-link`,href:`#ejemplos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Encontrarás ejemplos completos y funcionales en el `,n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`repositorio de rules_formatjs`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` - Extracción, compilación y verificación básicas de mensajes`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` - Agrupación de mensajes de varios módulos`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`comparación-con-otras-herramientas`,children:[`Comparación con otras herramientas`,n.jsx(r.a,{className:`header-link`,href:`#comparación-con-otras-herramientas`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Funcionalidad`}),n.jsx(r.th,{children:`Reglas de Bazel`}),n.jsx(r.th,{children:`CLI`}),n.jsx(r.th,{children:`Plugin de Babel`}),n.jsx(r.th,{children:`Transformador de TS`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Integración con el sistema de compilación`}),n.jsx(r.td,{children:`✅ Nativa`}),n.jsx(r.td,{children:`❌ Externa`}),n.jsx(r.td,{children:`❌ Externa`}),n.jsx(r.td,{children:`❌ Externa`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Compilaciones incrementales`}),n.jsx(r.td,{children:`✅ Sí`}),n.jsx(r.td,{children:`❌ No`}),n.jsx(r.td,{children:`⚠️ Parcial`}),n.jsx(r.td,{children:`⚠️ Parcial`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Caché`}),n.jsx(r.td,{children:`✅ Sí`}),n.jsx(r.td,{children:`❌ No`}),n.jsx(r.td,{children:`⚠️ Limitada`}),n.jsx(r.td,{children:`⚠️ Limitada`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Agrupación de mensajes`}),n.jsx(r.td,{children:`✅ Nativa`}),n.jsx(r.td,{children:`⚠️ Manual`}),n.jsx(r.td,{children:`❌ No`}),n.jsx(r.td,{children:`❌ No`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Verificación de traducciones`}),n.jsx(r.td,{children:`✅ Nativa`}),n.jsx(r.td,{children:`✅ Sí`}),n.jsx(r.td,{children:`❌ No`}),n.jsx(r.td,{children:`❌ No`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Compilación en AST`}),n.jsx(r.td,{children:`✅ Sí`}),n.jsx(r.td,{children:`✅ Sí`}),n.jsx(r.td,{children:`✅ Sí`}),n.jsx(r.td,{children:`✅ Sí`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Rendimiento`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`⚠️ Node.js`}),n.jsx(r.td,{children:`⚠️ Node.js`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Compatibilidad con varios módulos`}),n.jsx(r.td,{children:`✅ Aspectos`}),n.jsx(r.td,{children:`⚠️ Manual`}),n.jsx(r.td,{children:`❌ No`}),n.jsx(r.td,{children:`❌ No`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Análisis personalizado`}),n.jsx(r.td,{children:`✅ Aspectos`}),n.jsx(r.td,{children:`❌ No`}),n.jsx(r.td,{children:`⚠️ Limitado`}),n.jsx(r.td,{children:`⚠️ Limitado`})]})]})]}),`
`,n.jsxs(r.h2,{id:`solución-de-problemas`,children:[`Solución de problemas`,n.jsx(r.a,{className:`header-link`,href:`#solución-de-problemas`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`no-se-extraen-los-mensajes`,children:[`No se extraen los mensajes`,n.jsx(r.a,{className:`header-link`,href:`#no-se-extraen-los-mensajes`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Comprueba que el patrón glob de `,n.jsx(r.code,{children:`srcs`}),` coincida con tus archivos`]}),`
`,n.jsxs(r.li,{children:[`Comprueba que uses nombres de props estándar (consulta `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Componentes envolventes con ID automático`}),`)`]}),`
`,n.jsxs(r.li,{children:[`Asegúrate de que `,n.jsx(r.code,{children:`extract_from_format_message_call`}),` esté habilitado si usas `,n.jsx(r.code,{children:`formatMessage()`})]}),`
`,n.jsxs(r.li,{children:[`Agrega componentes o funciones personalizados mediante `,n.jsx(r.code,{children:`additional_component_names`}),` y `,n.jsx(r.code,{children:`additional_function_names`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`errores-de-compilación`,children:[`Errores de compilación`,n.jsx(r.a,{className:`header-link`,href:`#errores-de-compilación`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Comprueba que `,n.jsx(r.code,{children:`rules_formatjs`}),` esté instalado correctamente en MODULE.bazel`]}),`
`,n.jsx(r.li,{children:`Verifica que la cadena de herramientas esté registrada (debería ocurrir automáticamente)`}),`
`,n.jsx(r.li,{children:`Comprueba la compatibilidad de la versión de Bazel (se requiere Bazel 6.0+)`}),`
`]}),`
`,n.jsxs(r.h3,{id:`la-agrupación-no-funciona`,children:[`La agrupación no funciona`,n.jsx(r.a,{className:`header-link`,href:`#la-agrupación-no-funciona`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Asegúrate de usar el aspecto correcto: `,n.jsx(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,n.jsxs(r.li,{children:[`Verifica que todas las dependencias sean destinos `,n.jsx(r.code,{children:`formatjs_extract`})]}),`
`,n.jsxs(r.li,{children:[`Comprueba que `,n.jsx(r.code,{children:`jq`}),` esté disponible en tu sistema`]}),`
`,n.jsxs(r.li,{children:[`Usa la opción `,n.jsx(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`compilaciones-lentas`,children:[`Compilaciones lentas`,n.jsx(r.a,{className:`header-link`,href:`#compilaciones-lentas`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Habilita la caché remota en tu archivo `,n.jsx(r.code,{children:`.bazelrc`})]}),`
`,n.jsxs(r.li,{children:[`Usa `,n.jsx(r.code,{children:`formatjs_aggregate`}),` con aspectos en lugar de combinar los archivos manualmente`]}),`
`,n.jsx(r.li,{children:`Asegúrate de que se esté usando la cadena de herramientas de Rust (consulta los registros de Bazel)`}),`
`,n.jsx(r.li,{children:`Considera dividir los conjuntos grandes de archivos de código fuente en varios destinos de extracción`}),`
`]}),`
`,n.jsxs(r.h2,{id:`recursos`,children:[`Recursos`,n.jsx(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://formatjs.io/`,children:`Documentación de FormatJS`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/tooling/cli`,children:`CLI de FormatJS`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Componentes envolventes con ID automático`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`Repositorio de rules_formatjs en GitHub`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`consulta-también`,children:[`Consulta también`,n.jsx(r.a,{className:`header-link`,href:`#consulta-también`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`Documentación de la CLI`}),` - Herramientas de línea de comandos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`Documentación del plugin de Babel`}),` - Integración con Babel`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`Documentación del transformador de TypeScript`}),` - Integración con TypeScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-extraction`,children:`Guía de extracción de mensajes`}),` - Conceptos generales de extracción`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};