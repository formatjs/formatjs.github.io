import{n as e,t}from"./index-BXiimBuq.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Regras Bazel para `,(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`FormatJS`}),` - Internacionalize suas aplicações web com integração ao build do Bazel.`]}),`
`,(0,n.jsxs)(r.h2,{id:`recursos`,children:[`Recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Extrai mensagens de arquivos-fonte (TypeScript, JavaScript, JSX, TSX)`}),`
`,(0,n.jsx)(r.li,{children:`Compila mensagens para desempenho otimizado em runtime`}),`
`,(0,n.jsx)(r.li,{children:`Verifica a completude das traduções`}),`
`,(0,n.jsx)(r.li,{children:`Agrega mensagens entre múltiplos módulos`}),`
`,(0,n.jsx)(r.li,{children:`Toolchain CLI nativa em Rust para builds rápidos`}),`
`,(0,n.jsx)(r.li,{children:`Extração e compilação de mensagens com segurança de tipos`}),`
`,(0,n.jsx)(r.li,{children:`Aspects personalizados do Bazel para análises avançadas`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`instalação`,children:[`Instalação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Adicione `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` ao seu `,(0,n.jsx)(r.code,{children:`MODULE.bazel`}),`:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`language-starlark code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel_dep(name = "rules_formatjs", version = "0.13.0")
`})})}),`
`,(0,n.jsx)(r.p,{children:`Ou use um commit específico do GitHub:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`git_override(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    module_name = "rules_formatjs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    remote = "https://github.com/formatjs/rules_formatjs.git",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    commit = "<commit-sha>",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`extrair-mensagens`,children:[`Extrair mensagens`,(0,n.jsx)(r.a,{className:`header-link`,href:`#extrair-mensagens`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Extraia mensagens internacionalizadas do seu código-fonte:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_extract")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_extract(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    srcs = glob(["src/**/*.tsx", "src/**/*.ts"]),
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    id_interpolation_pattern = "[sha512:contenthash:base64:6]",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`compilar-mensagens`,children:[`Compilar mensagens`,(0,n.jsx)(r.a,{className:`header-link`,href:`#compilar-mensagens`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Compile mensagens extraídas para melhorar o desempenho em tempo de execução:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`load("@rules_formatjs//formatjs:defs.bzl", "formatjs_library")
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "messages_compiled",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":messages_extracted",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,  # Compile to AST for better performance
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`verificar-traduções`,children:[`Verificar traduções`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verificar-traduções`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Verifique se as traduções estão completas e formatadas corretamente:`}),`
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
`,(0,n.jsxs)(r.h3,{id:`agregar-mensagens`,children:[`Agregar mensagens`,(0,n.jsx)(r.a,{className:`header-link`,href:`#agregar-mensagens`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Agregue mensagens de múltiplos módulos em um único arquivo:`}),`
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
`,(0,n.jsx)(r.p,{children:`Em seguida, faça o build com o aspect:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`exemplo-completo`,children:[`Exemplo completo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemplo-completo`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.h2,{id:`referência-da-api`,children:[`Referência da API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#referência-da-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_extract`,children:[`formatjs_extract`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_extract`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Extrai mensagens de arquivos-fonte. Esta é uma `,(0,n.jsx)(r.strong,{children:`regra Bazel personalizada`}),` (não uma macro), o que significa que você pode anexar aspects a ela para análises avançadas do grafo de build.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Atributos:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Atributo`}),(0,n.jsx)(r.th,{children:`Tipo`}),(0,n.jsx)(r.th,{children:`Obrigatório`}),(0,n.jsx)(r.th,{children:`Descrição`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsx)(r.td,{children:`Nome do alvo`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`srcs`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsx)(r.td,{children:`Lista de arquivos-fonte dos quais extrair`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsxs)(r.td,{children:[`Arquivo JSON de saída (o padrão é `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`id_interpolation_pattern`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsxs)(r.td,{children:[`Padrão para geração de ID de mensagem (por exemplo, `,(0,n.jsx)(r.code,{children:`"[sha512:contenthash:base64:6]"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`extract_from_format_message_call`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsxs)(r.td,{children:[`Extrair de chamadas `,(0,n.jsx)(r.code,{children:`formatMessage()`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_component_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsxs)(r.td,{children:[`Nomes de componentes adicionais dos quais extrair (consulte `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Guia de componentes wrapper`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`additional_function_names`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsxs)(r.td,{children:[`Nomes de funções adicionais das quais extrair (consulte `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Guia de componentes wrapper`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ignore`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string_list`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsx)(r.td,{children:`Lista de padrões glob a ignorar`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Provedores:`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`DefaultInfo`}),`: Contém o arquivo JSON de mensagens extraídas`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`FormatjsExtractInfo`}),`: Provedor personalizado com:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`messages`}),`: Arquivo contendo as mensagens extraídas`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`srcs`}),`: Depset de arquivos-fonte`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id_interpolation_pattern`}),`: Padrão usado para geração de IDs`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemplo com componentes wrapper:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Compila mensagens extraídas para melhorar o desempenho em tempo de execução.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Atributos:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Atributo`}),(0,n.jsx)(r.th,{children:`Tipo`}),(0,n.jsx)(r.th,{children:`Obrigatório`}),(0,n.jsx)(r.th,{children:`Descrição`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsx)(r.td,{children:`Nome do alvo`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`src`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsx)(r.td,{children:`Arquivo JSON de origem com mensagens extraídas`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`out`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsxs)(r.td,{children:[`Arquivo JSON compilado de saída (o padrão é `,(0,n.jsx)(r.code,{children:`name + ".json"`}),`)`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`ast`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`bool`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsx)(r.td,{children:`Compilar para o formato AST para melhor desempenho em runtime (recomendado)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`format`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Não`}),(0,n.jsxs)(r.td,{children:[`Formato de entrada: `,(0,n.jsx)(r.code,{children:`simple`}),`, `,(0,n.jsx)(r.code,{children:`crowdin`}),`, `,(0,n.jsx)(r.code,{children:`smartling`}),` ou `,(0,n.jsx)(r.code,{children:`transifex`})]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemplo:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_library(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "compile_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    src = ":extract_en",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    out = "en-compiled.json",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ast = True,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    format = "simple",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatjs_verify`,children:[`formatjs_verify`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs_verify`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Verifica se as traduções estão completas e formatadas corretamente.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Atributos:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Atributo`}),(0,n.jsx)(r.th,{children:`Tipo`}),(0,n.jsx)(r.th,{children:`Obrigatório`}),(0,n.jsx)(r.th,{children:`Descrição`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsx)(r.td,{children:`Nome do alvo`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`reference`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsx)(r.td,{children:`Arquivo de mensagens de referência (normalmente o idioma base)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`translations`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsx)(r.td,{children:`Lista de arquivos de tradução a verificar`})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemplo:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Cria um alvo de agregação para coletar mensagens de múltiplos módulos.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Atributos:`})}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Atributo`}),(0,n.jsx)(r.th,{children:`Tipo`}),(0,n.jsx)(r.th,{children:`Obrigatório`}),(0,n.jsx)(r.th,{children:`Descrição`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`name`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`string`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsx)(r.td,{children:`Nome do alvo`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`deps`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`label_list`})}),(0,n.jsx)(r.td,{children:`Sim`}),(0,n.jsxs)(r.td,{children:[`Lista de alvos `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` a agregar`]})]})]})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemplo:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-starlark code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`formatjs_aggregate(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    name = "all_messages",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    deps = [
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module1_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module2_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        ":module3_msgs",
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    ],
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`)
`})]})}),`
`,(0,n.jsx)(r.p,{children:`Faça o build com o aspect de agregação:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Saída: `,(0,n.jsx)(r.code,{children:`bazel-bin/all_messages_aggregated_messages.json`}),` contendo todas as mensagens mescladas.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Estratégia de mesclagem`}),`: Usa `,(0,n.jsx)(r.code,{children:`jq`}),` para mesclar objetos JSON. Arquivos posteriores sobrescrevem os anteriores em caso de chaves duplicadas.`]}),`
`,(0,n.jsxs)(r.h2,{id:`integração-com-react`,children:[`Integração com React`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integração-com-react`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Use mensagens compiladas com `,(0,n.jsx)(r.code,{children:`react-intl`}),`:`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`avançado-usando-aspects`,children:[`Avançado: Usando Aspects`,(0,n.jsx)(r.a,{className:`header-link`,href:`#avançado-usando-aspects`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Como `,(0,n.jsx)(r.code,{children:`formatjs_extract`}),` é uma regra personalizada, você pode anexar aspects do Bazel a ela para análises e transformações avançadas. Isso é útil para:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Coletar estatísticas sobre mensagens extraídas`}),`
`,(0,n.jsx)(r.li,{children:`Validar o formato e a completude das mensagens`}),`
`,(0,n.jsx)(r.li,{children:`Agregar mensagens entre múltiplos alvos`}),`
`,(0,n.jsx)(r.li,{children:`Gerar relatórios e análises personalizadas`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`aspect-de-agregação-de-mensagens`,children:[`Aspect de agregação de mensagens`,(0,n.jsx)(r.a,{className:`header-link`,href:`#aspect-de-agregação-de-mensagens`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O `,(0,n.jsx)(r.code,{children:`formatjs_aggregate_aspect`}),` coleta e mescla mensagens extraídas de um alvo e de todas as suas dependências em um único arquivo JSON usando `,(0,n.jsx)(r.code,{children:`jq`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemplo:`})}),`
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
`,(0,n.jsx)(r.p,{children:`Em seguida, faça o build com o aspect:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`aspects-de-exemplo-integrados`,children:[`Aspects de exemplo integrados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#aspects-de-exemplo-integrados`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`A biblioteca inclui aspects de demonstração em `,(0,n.jsx)(r.code,{children:`formatjs/aspects.bzl`}),`:`]}),`
`,(0,n.jsxs)(r.h4,{id:`estatísticas-de-mensagens`,children:[`Estatísticas de mensagens`,(0,n.jsx)(r.a,{className:`header-link`,href:`#estatísticas-de-mensagens`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Coleta estatísticas sobre mensagens extraídas:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_stats_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_stats
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`validação-de-mensagens`,children:[`Validação de mensagens`,(0,n.jsx)(r.a,{className:`header-link`,href:`#validação-de-mensagens`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Valida o formato e a estrutura das mensagens:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_validator_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`message_validation
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`coleta-de-mensagens`,children:[`Coleta de mensagens`,(0,n.jsx)(r.a,{className:`header-link`,href:`#coleta-de-mensagens`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Coleta mensagens em todas as dependências:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //path/to:target `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aspects.bzl%message_collector_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`all_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`criando-aspects-personalizados`,children:[`Criando aspects personalizados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#criando-aspects-personalizados`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Você pode criar aspects personalizados para analisar e transformar mensagens extraídas:`}),`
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
`,(0,n.jsx)(r.p,{children:`O rules_formatjs usa uma toolchain CLI nativa em Rust que é baixada automaticamente para a sua plataforma. A toolchain oferece suporte a:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`macOS (Apple Silicon e Intel)`}),`
`,(0,n.jsx)(r.li,{children:`Linux (x86_64)`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`A toolchain é registrada automaticamente quando você adiciona a dependência no MODULE.bazel. Os binários são obtidos dos lançamentos do GitHub e armazenados em cache pelo Bazel.`}),`
`,(0,n.jsxs)(r.h3,{id:`benefícios-de-desempenho`,children:[`Benefícios de desempenho`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benefícios-de-desempenho`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`A CLI nativa em Rust é significativamente mais rápida do que as ferramentas baseadas em Node.js:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`20,90x mais rápida`}),` na extração de mensagens no benchmark de CLI Rust vs TypeScript incluído no repositório`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Sem necessidade de runtime Node.js`}),` para fluxos de extração, compilação e verificação suportados`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:`Uso mínimo de memória`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Inicialização instantânea`}),` - sem inicialização de runtime JavaScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Ideal para CI/CD`}),` - builds rápidos em integração contínua`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`A CLI nativa paraleliza o trabalho por arquivo com Rayon. Por padrão, o Rayon usa a
contagem de CPUs lógicas disponíveis. Defina `,(0,n.jsx)(r.code,{children:`RAYON_NUM_THREADS`}),` para limitar as threads de trabalho ao
usar executores de CI com recursos limitados.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A CLI em Rust usada por essas regras cobre os fluxos de trabalho do FormatJS suportados pela
toolchain nativa. Comportamentos exclusivos do Node.js presentes em `,(0,n.jsx)(r.code,{children:`@formatjs/cli`}),`, como
extração de mensagens de templates de frameworks para Vue, Svelte, Handlebars, Glimmer, GTS e
GJS, não estão disponíveis no binário nativo autônomo. Arquivos de formatador JavaScript
personalizados para compilação estão obsoletos na CLI em Node.js e não são
suportados pelo binário nativo autônomo.`]}),`
`,(0,n.jsxs)(r.h2,{id:`fluxos-de-trabalho-comuns`,children:[`Fluxos de trabalho comuns`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fluxos-de-trabalho-comuns`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`fluxo-de-desenvolvimento`,children:[`Fluxo de desenvolvimento`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fluxo-de-desenvolvimento`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Extrair mensagens dos arquivos-fonte`}),`
`,(0,n.jsx)(r.li,{children:`Compilar para desenvolvimento (com AST para melhor desempenho)`}),`
`,(0,n.jsx)(r.li,{children:`Verificar se as traduções estão completas`}),`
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
`,(0,n.jsxs)(r.h3,{id:`fluxo-de-produção`,children:[`Fluxo de produção`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fluxo-de-produção`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Extrair de todos os módulos`}),`
`,(0,n.jsx)(r.li,{children:`Agregar em toda a aplicação`}),`
`,(0,n.jsx)(r.li,{children:`Compilar com otimização de AST`}),`
`,(0,n.jsx)(r.li,{children:`Verificar todas as traduções`}),`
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
`,(0,n.jsx)(r.p,{children:`Faça o build das mensagens agregadas:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel build //:all_app_messages `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--aspects`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`\\`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`--output_groups`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`aggregated_messages
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`integração-com-cicd`,children:[`Integração com CI/CD`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integração-com-cicd`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Adicione a verificação ao seu pipeline de CI:`}),`
`,(0,n.jsx)(r.pre,{className:`language-bash`,children:(0,n.jsxs)(r.code,{className:`language-bash code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Extract and verify in one command`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`.
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`# Or run specific verification targets`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //:verify_all //:verify_es //:verify_fr
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`exemplos`,children:[`Exemplos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemplos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Exemplos completos e funcionais estão disponíveis no `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`repositório rules_formatjs`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/simple`,children:`examples/simple`}),` - Extração, compilação e verificação básica de mensagens`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs/tree/main/examples/aggregate`,children:`examples/aggregate`}),` - Agregação de mensagens de múltiplos módulos`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`comparação-com-outras-ferramentas`,children:[`Comparação com outras ferramentas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#comparação-com-outras-ferramentas`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Recurso`}),(0,n.jsx)(r.th,{children:`Regras Bazel`}),(0,n.jsx)(r.th,{children:`CLI`}),(0,n.jsx)(r.th,{children:`Plugin Babel`}),(0,n.jsx)(r.th,{children:`Transformador TS`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Integração com o sistema de build`}),(0,n.jsx)(r.td,{children:`✅ Nativa`}),(0,n.jsx)(r.td,{children:`❌ Externa`}),(0,n.jsx)(r.td,{children:`❌ Externa`}),(0,n.jsx)(r.td,{children:`❌ Externa`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Builds incrementais`}),(0,n.jsx)(r.td,{children:`✅ Sim`}),(0,n.jsx)(r.td,{children:`❌ Não`}),(0,n.jsx)(r.td,{children:`⚠️ Parcial`}),(0,n.jsx)(r.td,{children:`⚠️ Parcial`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Cache`}),(0,n.jsx)(r.td,{children:`✅ Sim`}),(0,n.jsx)(r.td,{children:`❌ Não`}),(0,n.jsx)(r.td,{children:`⚠️ Limitado`}),(0,n.jsx)(r.td,{children:`⚠️ Limitado`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Agregação de mensagens`}),(0,n.jsx)(r.td,{children:`✅ Nativa`}),(0,n.jsx)(r.td,{children:`⚠️ Manual`}),(0,n.jsx)(r.td,{children:`❌ Não`}),(0,n.jsx)(r.td,{children:`❌ Não`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Verificação de traduções`}),(0,n.jsx)(r.td,{children:`✅ Nativa`}),(0,n.jsx)(r.td,{children:`✅ Sim`}),(0,n.jsx)(r.td,{children:`❌ Não`}),(0,n.jsx)(r.td,{children:`❌ Não`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Compilação para AST`}),(0,n.jsx)(r.td,{children:`✅ Sim`}),(0,n.jsx)(r.td,{children:`✅ Sim`}),(0,n.jsx)(r.td,{children:`✅ Sim`}),(0,n.jsx)(r.td,{children:`✅ Sim`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Desempenho`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`✅ Rust`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`}),(0,n.jsx)(r.td,{children:`⚠️ Node.js`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Suporte a múltiplos módulos`}),(0,n.jsx)(r.td,{children:`✅ Aspects`}),(0,n.jsx)(r.td,{children:`⚠️ Manual`}),(0,n.jsx)(r.td,{children:`❌ Não`}),(0,n.jsx)(r.td,{children:`❌ Não`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Análise personalizada`}),(0,n.jsx)(r.td,{children:`✅ Aspects`}),(0,n.jsx)(r.td,{children:`❌ Não`}),(0,n.jsx)(r.td,{children:`⚠️ Limitada`}),(0,n.jsx)(r.td,{children:`⚠️ Limitada`})]})]})]}),`
`,(0,n.jsxs)(r.h2,{id:`solução-de-problemas`,children:[`Solução de problemas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#solução-de-problemas`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`mensagens-não-estão-sendo-extraídas`,children:[`Mensagens não estão sendo extraídas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#mensagens-não-estão-sendo-extraídas`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Verifique se o padrão glob de `,(0,n.jsx)(r.code,{children:`srcs`}),` corresponde aos seus arquivos`]}),`
`,(0,n.jsxs)(r.li,{children:[`Verifique se você está usando nomes de props padrão (consulte `,(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Guia de componentes wrapper`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[`Certifique-se de que `,(0,n.jsx)(r.code,{children:`extract_from_format_message_call`}),` está habilitado se estiver usando `,(0,n.jsx)(r.code,{children:`formatMessage()`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Adicione componentes/funções personalizados usando `,(0,n.jsx)(r.code,{children:`additional_component_names`}),` e `,(0,n.jsx)(r.code,{children:`additional_function_names`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`erros-de-build`,children:[`Erros de build`,(0,n.jsx)(r.a,{className:`header-link`,href:`#erros-de-build`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Verifique se `,(0,n.jsx)(r.code,{children:`rules_formatjs`}),` está instalado corretamente no MODULE.bazel`]}),`
`,(0,n.jsx)(r.li,{children:`Verifique se a toolchain está registrada (deve acontecer automaticamente)`}),`
`,(0,n.jsx)(r.li,{children:`Verifique a compatibilidade da versão do Bazel (requer Bazel 6.0+)`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`agregação-não-está-funcionando`,children:[`Agregação não está funcionando`,(0,n.jsx)(r.a,{className:`header-link`,href:`#agregação-não-está-funcionando`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Certifique-se de estar usando o aspect correto: `,(0,n.jsx)(r.code,{children:`@rules_formatjs//formatjs:aggregate.bzl%formatjs_aggregate_aspect`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Verifique se todas as dependências são alvos `,(0,n.jsx)(r.code,{children:`formatjs_extract`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Verifique se `,(0,n.jsx)(r.code,{children:`jq`}),` está disponível no seu sistema`]}),`
`,(0,n.jsxs)(r.li,{children:[`Use a flag `,(0,n.jsx)(r.code,{children:`--output_groups=aggregated_messages`})]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`builds-lentos`,children:[`Builds lentos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#builds-lentos`,children:`#`})]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Habilite o cache remoto no seu `,(0,n.jsx)(r.code,{children:`.bazelrc`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Use `,(0,n.jsx)(r.code,{children:`formatjs_aggregate`}),` com aspects em vez de mesclagem manual`]}),`
`,(0,n.jsx)(r.li,{children:`Certifique-se de que a toolchain Rust está sendo usada (verifique os logs do Bazel)`}),`
`,(0,n.jsx)(r.li,{children:`Considere dividir grandes conjuntos de arquivos-fonte em múltiplos alvos de extração`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`recursos-1`,children:[`Recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos-1`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://formatjs.io/`,children:`Documentação do FormatJS`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`CLI do FormatJS`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/react-intl`,children:`React Intl`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/guides/wrapper-components`,children:`Guia de componentes wrapper`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://bazel.build/`,children:`Bazel`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/rules_formatjs`,children:`Repositório GitHub do rules_formatjs`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`veja-também`,children:[`Veja também`,(0,n.jsx)(r.a,{className:`header-link`,href:`#veja-também`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`Documentação da CLI`}),` - Ferramentas de linha de comando`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`Documentação do Plugin Babel`}),` - Integração com Babel`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`Documentação do transformador de TypeScript`}),` - Integração com TypeScript`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/message-extraction`,children:`Guia de extração de mensagens`}),` - Conceitos gerais de extração`]}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};