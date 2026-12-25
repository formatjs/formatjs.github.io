import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Regras Bazel para `,n.jsx(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` - Internacionalize suas aplicações web com integração ao build do Bazel.`]}),`
`,n.jsxs(r.h2,{id:`recursos`,children:[`Recursos`,n.jsx(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Extrai mensagens de arquivos-fonte (TypeScript, JavaScript, JSX, TSX)`}),`
`,n.jsx(r.li,{children:`Compila mensagens para desempenho otimizado em runtime`}),`
`,n.jsx(r.li,{children:`Verifica a completude das traduções`}),`
`,n.jsx(r.li,{children:`Agrega mensagens entre múltiplos módulos`}),`
`,n.jsx(r.li,{children:`Toolchain CLI nativa em Rust para builds rápidos`}),`
`,n.jsx(r.li,{children:`Extração e compilação de mensagens com segurança de tipos`}),`
`,n.jsx(r.li,{children:`Aspects personalizados do Bazel para análises avançadas`}),`
`]}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Adicione `,n.jsx(r.code,{children:`rules_formatjs`}),` ao seu `,n.jsx(r.code,{children:`MODULE.bazel`}),`:`]}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`language-starlark code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,n.jsx(r.p,{children:`Ou use um commit específico do GitHub:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`git_override(
`}),n.jsx(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),n.jsx(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),n.jsx(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`extrair-mensagens`,children:[`Extrair mensagens`,n.jsx(r.a,{className:`header-link`,href:`#extrair-mensagens`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Extraia mensagens internacionalizadas do seu código-fonte:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_extract(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`compilar-mensagens`,children:[`Compilar mensagens`,n.jsx(r.a,{className:`header-link`,href:`#compilar-mensagens`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Compile mensagens extraídas para melhorar o desempenho em tempo de execução:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`verificar-traduções`,children:[`Verificar traduções`,n.jsx(r.a,{className:`header-link`,href:`#verificar-traduções`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Verifique se as traduções estão completas e formatadas corretamente:`}),`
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
`,n.jsxs(r.h3,{id:`agregar-mensagens`,children:[`Agregar mensagens`,n.jsx(r.a,{className:`header-link`,href:`#agregar-mensagens`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Agregue mensagens de múltiplos módulos em um único arquivo:`}),`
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
`,n.jsx(r.p,{children:`Em seguida, faça o build com o aspect:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`exemplo-completo`,children:[`Exemplo completo`,n.jsx(r.a,{className:`header-link`,href:`#exemplo-completo`,children:`#`})]}),`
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
`,n.jsxs(r.h2,{id:`referência-da-api`,children:[`Referência da API`,n.jsx(r.a,{className:`header-link`,href:`#referência-da-api`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Extrai mensagens de arquivos-fonte. Esta é uma `,n.jsx(r.strong,{children:`regra Bazel personalizada`}),` (não uma macro), o que significa que você pode anexar aspects a ela para análises avançadas do grafo de build.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Atributos:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Atributo`}),n.jsx(r.th,{children:`Tipo`}),n.jsx(r.th,{children:`Obrigatório`}),n.jsx(r.th,{children:`Descrição`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Sim`}),n.jsx(r.td,{children:`Nome do alvo`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`srcs`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Sim`}),n.jsx(r.td,{children:`Lista de arquivos-fonte dos quais extrair`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Não`}),n.jsxs(r.td,{children:[`Arquivo JSON de saída (o padrão é `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`id_interpolation_pattern`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Não`}),n.jsxs(r.td,{children:[`Padrão para geração de ID de mensagem (por exemplo, `,n.jsx(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`extract_from_format_message_call`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`Não`}),n.jsxs(r.td,{children:[`Extrair de chamadas `,n.jsx(r.code,{children:`formatMessage()`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_component_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Não`}),n.jsxs(r.td,{children:[`Nomes de componentes adicionais dos quais extrair (consulte `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Guia de componentes wrapper`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`additional_function_names`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Não`}),n.jsxs(r.td,{children:[`Nomes de funções adicionais das quais extrair (consulte `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Guia de componentes wrapper`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ignore`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string_list`})}),n.jsx(r.td,{children:`Não`}),n.jsx(r.td,{children:`Lista de padrões glob a ignorar`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Provedores:`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`DefaultInfo`}),`: Contém o arquivo JSON de mensagens extraídas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`FormatjsExtractInfo`}),`: Provedor personalizado com:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`messages`}),`: Arquivo contendo as mensagens extraídas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`srcs`}),`: Depset de arquivos-fonte`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id_interpolation_pattern`}),`: Padrão usado para geração de IDs`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo com componentes wrapper:`})}),`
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
`,n.jsx(r.p,{children:`Compila mensagens extraídas para melhorar o desempenho em tempo de execução.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Atributos:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Atributo`}),n.jsx(r.th,{children:`Tipo`}),n.jsx(r.th,{children:`Obrigatório`}),n.jsx(r.th,{children:`Descrição`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Sim`}),n.jsx(r.td,{children:`Nome do alvo`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`src`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`Sim`}),n.jsx(r.td,{children:`Arquivo JSON de origem com mensagens extraídas`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`out`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Não`}),n.jsxs(r.td,{children:[`Arquivo JSON compilado de saída (o padrão é `,n.jsx(r.code,{children:`name + ".json"`}),`)`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`ast`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`bool`})}),n.jsx(r.td,{children:`Não`}),n.jsx(r.td,{children:`Compilar para o formato AST para melhor desempenho em runtime (recomendado)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`format`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Não`}),n.jsxs(r.td,{children:[`Formato de entrada: `,n.jsx(r.code,{children:`simple`}),`, `,n.jsx(r.code,{children:`crowdin`}),`, `,n.jsx(r.code,{children:`smartling`}),` ou `,n.jsx(r.code,{children:`transifex`})]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_library(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),n.jsx(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),n.jsx(r.span,{className:`code-line`,children:`    ast = True,
`}),n.jsx(r.span,{className:`code-line`,children:`    format = "simple",
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsxs(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,n.jsx(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Verifica se as traduções estão completas e formatadas corretamente.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Atributos:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Atributo`}),n.jsx(r.th,{children:`Tipo`}),n.jsx(r.th,{children:`Obrigatório`}),n.jsx(r.th,{children:`Descrição`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Sim`}),n.jsx(r.td,{children:`Nome do alvo`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`reference`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label`})}),n.jsx(r.td,{children:`Sim`}),n.jsx(r.td,{children:`Arquivo de mensagens de referência (normalmente o idioma base)`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`translations`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Sim`}),n.jsx(r.td,{children:`Lista de arquivos de tradução a verificar`})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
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
`,n.jsx(r.p,{children:`Cria um alvo de agregação para coletar mensagens de múltiplos módulos.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Atributos:`})}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Atributo`}),n.jsx(r.th,{children:`Tipo`}),n.jsx(r.th,{children:`Obrigatório`}),n.jsx(r.th,{children:`Descrição`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`name`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`string`})}),n.jsx(r.td,{children:`Sim`}),n.jsx(r.td,{children:`Nome do alvo`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`deps`})}),n.jsx(r.td,{children:n.jsx(r.code,{children:`label_list`})}),n.jsx(r.td,{children:`Sim`}),n.jsxs(r.td,{children:[`Lista de alvos `,n.jsx(r.code,{children:`formatjs_extract`}),` a agregar`]})]})]})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-starlark code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),n.jsx(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),n.jsx(r.span,{className:`code-line`,children:`    deps = [
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),n.jsx(r.span,{className:`code-line`,children:`    ],
`}),n.jsx(r.span,{className:`code-line`,children:`)
`})]})}),`
`,n.jsx(r.p,{children:`Faça o build com o aspect de agregação:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.p,{children:[`Saída: `,n.jsx(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` contendo todas as mensagens mescladas.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Estratégia de mesclagem`}),`: Usa `,n.jsx(r.code,{children:`jq`}),` para mesclar objetos JSON. Arquivos posteriores sobrescrevem os anteriores em caso de chaves duplicadas.`]}),`
`,n.jsxs(r.h2,{id:`integração-com-react`,children:[`Integração com React`,n.jsx(r.a,{className:`header-link`,href:`#integração-com-react`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Use mensagens compiladas com `,n.jsx(r.code,{children:`react-intl`}),`:`]}),`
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
`,n.jsxs(r.h2,{id:`avançado-usando-aspects`,children:[`Avançado: Usando Aspects`,n.jsx(r.a,{className:`header-link`,href:`#avançado-usando-aspects`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Como `,n.jsx(r.code,{children:`formatjs_extract`}),` é uma regra personalizada, você pode anexar aspects do Bazel a ela para análises e transformações avançadas. Isso é útil para:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Coletar estatísticas sobre mensagens extraídas`}),`
`,n.jsx(r.li,{children:`Validar o formato e a completude das mensagens`}),`
`,n.jsx(r.li,{children:`Agregar mensagens entre múltiplos alvos`}),`
`,n.jsx(r.li,{children:`Gerar relatórios e análises personalizadas`}),`
`]}),`
`,n.jsxs(r.h3,{id:`aspect-de-agregação-de-mensagens`,children:[`Aspect de agregação de mensagens`,n.jsx(r.a,{className:`header-link`,href:`#aspect-de-agregação-de-mensagens`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O `,n.jsx(r.code,{children:`formatjs_aggregate_aspect`}),` coleta e mescla mensagens extraídas de um alvo e de todas as suas dependências em um único arquivo JSON usando `,n.jsx(r.code,{children:`jq`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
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
`,n.jsx(r.p,{children:`Em seguida, faça o build com o aspect:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`aspects-de-exemplo-integrados`,children:[`Aspects de exemplo integrados`,n.jsx(r.a,{className:`header-link`,href:`#aspects-de-exemplo-integrados`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A biblioteca inclui aspects de demonstração em `,n.jsx(r.code,{children:`formatjs/aspects.bzl`}),`:`]}),`
`,n.jsxs(r.h4,{id:`estatísticas-de-mensagens`,children:[`Estatísticas de mensagens`,n.jsx(r.a,{className:`header-link`,href:`#estatísticas-de-mensagens`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Coleta estatísticas sobre mensagens extraídas:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,n.jsxs(r.h4,{id:`validação-de-mensagens`,children:[`Validação de mensagens`,n.jsx(r.a,{className:`header-link`,href:`#validação-de-mensagens`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Valida o formato e a estrutura das mensagens:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,n.jsxs(r.h4,{id:`coleta-de-mensagens`,children:[`Coleta de mensagens`,n.jsx(r.a,{className:`header-link`,href:`#coleta-de-mensagens`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Coleta mensagens em todas as dependências:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`criando-aspects-personalizados`,children:[`Criando aspects personalizados`,n.jsx(r.a,{className:`header-link`,href:`#criando-aspects-personalizados`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Você pode criar aspects personalizados para analisar e transformar mensagens extraídas:`}),`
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
`,n.jsx(r.p,{children:`O rules_formatjs usa uma toolchain CLI nativa em Rust que é baixada automaticamente para a sua plataforma. A toolchain oferece suporte a:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`macOS (Apple Silicon e Intel)`}),`
`,n.jsx(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,n.jsx(r.p,{children:`A toolchain é registrada automaticamente quando você adiciona a dependência no MODULE.bazel. Os binários são obtidos dos lançamentos do GitHub e armazenados em cache pelo Bazel.`}),`
`,n.jsxs(r.h3,{id:`benefícios-de-desempenho`,children:[`Benefícios de desempenho`,n.jsx(r.a,{className:`header-link`,href:`#benefícios-de-desempenho`,children:`#`})]}),`
`,n.jsx(r.p,{children:`A CLI nativa em Rust é significativamente mais rápida do que as ferramentas baseadas em Node.js:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`20,90x mais rápida`}),` na extração de mensagens no benchmark de CLI Rust vs TypeScript incluído no repositório`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Sem necessidade de runtime Node.js`}),` para fluxos de extração, compilação e verificação suportados`]}),`
`,n.jsx(r.li,{children:n.jsx(r.strong,{children:`Uso mínimo de memória`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Inicialização instantânea`}),` - sem inicialização de runtime JavaScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Ideal para CI/CD`}),` - builds rápidos em integração contínua`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`A CLI nativa paraleliza o trabalho por arquivo com Rayon. Por padrão, o Rayon usa a
contagem de CPUs lógicas disponíveis. Defina `,n.jsx(r.code,{children:`RAYON_NUM_THREADS`}),` para limitar as threads de trabalho ao
usar executores de CI com recursos limitados.`]}),`
`,n.jsxs(r.p,{children:[`A CLI em Rust usada por essas regras cobre os fluxos de trabalho do FormatJS suportados pela
toolchain nativa. Comportamentos exclusivos do Node.js presentes em `,n.jsx(r.code,{children:`@formatjs/cli`}),`, como
extração de mensagens de templates de frameworks para Vue, Svelte, Handlebars, Glimmer, GTS e
GJS, não estão disponíveis no binário nativo autônomo. Arquivos de formatador JavaScript
personalizados para compilação estão obsoletos na CLI em Node.js e não são
suportados pelo binário nativo autônomo.`]}),`
`,n.jsxs(r.h2,{id:`fluxos-de-trabalho-comuns`,children:[`Fluxos de trabalho comuns`,n.jsx(r.a,{className:`header-link`,href:`#fluxos-de-trabalho-comuns`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`fluxo-de-desenvolvimento`,children:[`Fluxo de desenvolvimento`,n.jsx(r.a,{className:`header-link`,href:`#fluxo-de-desenvolvimento`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Extrair mensagens dos arquivos-fonte`}),`
`,n.jsx(r.li,{children:`Compilar para desenvolvimento (com AST para melhor desempenho)`}),`
`,n.jsx(r.li,{children:`Verificar se as traduções estão completas`}),`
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
`,n.jsxs(r.h3,{id:`fluxo-de-produção`,children:[`Fluxo de produção`,n.jsx(r.a,{className:`header-link`,href:`#fluxo-de-produção`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Extrair de todos os módulos`}),`
`,n.jsx(r.li,{children:`Agregar em toda a aplicação`}),`
`,n.jsx(r.li,{children:`Compilar com otimização de AST`}),`
`,n.jsx(r.li,{children:`Verificar todas as traduções`}),`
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
`,n.jsx(r.p,{children:`Faça o build das mensagens agregadas:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--aspects`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,n.jsx(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token parameter variable`,children:`--output_groups`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,n.jsxs(r.h3,{id:`integração-com-cicd`,children:[`Integração com CI/CD`,n.jsx(r.a,{className:`header-link`,href:`#integração-com-cicd`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Adicione a verificação ao seu pipeline de CI:`}),`
`,n.jsx(r.pre,{className:`language-bash`,children:n.jsxs(r.code,{className:`language-bash code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,n.jsxs(r.h2,{id:`exemplos`,children:[`Exemplos`,n.jsx(r.a,{className:`header-link`,href:`#exemplos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Exemplos completos e funcionais estão disponíveis no `,n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`repositório rules_formatjs`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` - Extração, compilação e verificação básica de mensagens`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` - Agregação de mensagens de múltiplos módulos`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`comparação-com-outras-ferramentas`,children:[`Comparação com outras ferramentas`,n.jsx(r.a,{className:`header-link`,href:`#comparação-com-outras-ferramentas`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Recurso`}),n.jsx(r.th,{children:`Regras Bazel`}),n.jsx(r.th,{children:`CLI`}),n.jsx(r.th,{children:`Plugin Babel`}),n.jsx(r.th,{children:`Transformador TS`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Integração com o sistema de build`}),n.jsx(r.td,{children:`✅ Nativa`}),n.jsx(r.td,{children:`❌ Externa`}),n.jsx(r.td,{children:`❌ Externa`}),n.jsx(r.td,{children:`❌ Externa`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Builds incrementais`}),n.jsx(r.td,{children:`✅ Sim`}),n.jsx(r.td,{children:`❌ Não`}),n.jsx(r.td,{children:`⚠️ Parcial`}),n.jsx(r.td,{children:`⚠️ Parcial`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Cache`}),n.jsx(r.td,{children:`✅ Sim`}),n.jsx(r.td,{children:`❌ Não`}),n.jsx(r.td,{children:`⚠️ Limitado`}),n.jsx(r.td,{children:`⚠️ Limitado`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Agregação de mensagens`}),n.jsx(r.td,{children:`✅ Nativa`}),n.jsx(r.td,{children:`⚠️ Manual`}),n.jsx(r.td,{children:`❌ Não`}),n.jsx(r.td,{children:`❌ Não`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Verificação de traduções`}),n.jsx(r.td,{children:`✅ Nativa`}),n.jsx(r.td,{children:`✅ Sim`}),n.jsx(r.td,{children:`❌ Não`}),n.jsx(r.td,{children:`❌ Não`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Compilação para AST`}),n.jsx(r.td,{children:`✅ Sim`}),n.jsx(r.td,{children:`✅ Sim`}),n.jsx(r.td,{children:`✅ Sim`}),n.jsx(r.td,{children:`✅ Sim`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Desempenho`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`✅ Rust`}),n.jsx(r.td,{children:`⚠️ Node.js`}),n.jsx(r.td,{children:`⚠️ Node.js`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Suporte a múltiplos módulos`}),n.jsx(r.td,{children:`✅ Aspects`}),n.jsx(r.td,{children:`⚠️ Manual`}),n.jsx(r.td,{children:`❌ Não`}),n.jsx(r.td,{children:`❌ Não`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Análise personalizada`}),n.jsx(r.td,{children:`✅ Aspects`}),n.jsx(r.td,{children:`❌ Não`}),n.jsx(r.td,{children:`⚠️ Limitada`}),n.jsx(r.td,{children:`⚠️ Limitada`})]})]})]}),`
`,n.jsxs(r.h2,{id:`solução-de-problemas`,children:[`Solução de problemas`,n.jsx(r.a,{className:`header-link`,href:`#solução-de-problemas`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`mensagens-não-estão-sendo-extraídas`,children:[`Mensagens não estão sendo extraídas`,n.jsx(r.a,{className:`header-link`,href:`#mensagens-não-estão-sendo-extraídas`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Verifique se o padrão glob de `,n.jsx(r.code,{children:`srcs`}),` corresponde aos seus arquivos`]}),`
`,n.jsxs(r.li,{children:[`Verifique se você está usando nomes de props padrão (consulte `,n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Guia de componentes wrapper`}),`)`]}),`
`,n.jsxs(r.li,{children:[`Certifique-se de que `,n.jsx(r.code,{children:`extract_from_format_message_call`}),` está habilitado se estiver usando `,n.jsx(r.code,{children:`formatMessage()`})]}),`
`,n.jsxs(r.li,{children:[`Adicione componentes/funções personalizados usando `,n.jsx(r.code,{children:`additional_component_names`}),` e `,n.jsx(r.code,{children:`additional_function_names`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`erros-de-build`,children:[`Erros de build`,n.jsx(r.a,{className:`header-link`,href:`#erros-de-build`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Verifique se `,n.jsx(r.code,{children:`rules_formatjs`}),` está instalado corretamente no MODULE.bazel`]}),`
`,n.jsx(r.li,{children:`Verifique se a toolchain está registrada (deve acontecer automaticamente)`}),`
`,n.jsx(r.li,{children:`Verifique a compatibilidade da versão do Bazel (requer Bazel 6.0+)`}),`
`]}),`
`,n.jsxs(r.h3,{id:`agregação-não-está-funcionando`,children:[`Agregação não está funcionando`,n.jsx(r.a,{className:`header-link`,href:`#agregação-não-está-funcionando`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Certifique-se de estar usando o aspect correto: `,n.jsx(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,n.jsxs(r.li,{children:[`Verifique se todas as dependências são alvos `,n.jsx(r.code,{children:`formatjs_extract`})]}),`
`,n.jsxs(r.li,{children:[`Verifique se `,n.jsx(r.code,{children:`jq`}),` está disponível no seu sistema`]}),`
`,n.jsxs(r.li,{children:[`Use a flag `,n.jsx(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`builds-lentos`,children:[`Builds lentos`,n.jsx(r.a,{className:`header-link`,href:`#builds-lentos`,children:`#`})]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Habilite o cache remoto no seu `,n.jsx(r.code,{children:`.bazelrc`})]}),`
`,n.jsxs(r.li,{children:[`Use `,n.jsx(r.code,{children:`formatjs_aggregate`}),` com aspects em vez de mesclagem manual`]}),`
`,n.jsx(r.li,{children:`Certifique-se de que a toolchain Rust está sendo usada (verifique os logs do Bazel)`}),`
`,n.jsx(r.li,{children:`Considere dividir grandes conjuntos de arquivos-fonte em múltiplos alvos de extração`}),`
`]}),`
`,n.jsxs(r.h2,{id:`recursos-1`,children:[`Recursos`,n.jsx(r.a,{className:`header-link`,href:`#recursos-1`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://formatjs.io/`,children:`Documentação do FormatJS`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/tooling/cli`,children:`CLI do FormatJS`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/guides/wrapper-components`,children:`Guia de componentes wrapper`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`Repositório GitHub do rules_formatjs`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`veja-também`,children:[`Veja também`,n.jsx(r.a,{className:`header-link`,href:`#veja-também`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`Documentação da CLI`}),` - Ferramentas de linha de comando`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`Documentação do Plugin Babel`}),` - Integração com Babel`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`Documentação do transformador de TypeScript`}),` - Integração com TypeScript`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-extraction`,children:`Guia de extração de mensagens`}),` - Conceitos gerais de extração`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};