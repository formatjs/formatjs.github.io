import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Além de facilitar o pipeline de produção de i18n, uma das suas principais prioridades, o `,n.jsx(r.code,{children:`formatjs`}),` também busca melhorar a experiência de desenvolvimento com i18n por meio do nosso `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`.`]}),`
`,n.jsxs(r.h2,{id:`instalação-do-linter`,children:[`Instalação do linter`,n.jsx(r.a,{className:`header-link`,href:`#instalação-do-linter`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,n.jsx(r.p,{children:`Em seguida, na configuração do eslint:`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"plugins"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"formatjs"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"rules"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"error"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Consulte `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` para saber mais sobre nossas regras.`]}),`
`,n.jsxs(r.h2,{id:`mapas-de-código-fonte`,children:[`Mapas de código-fonte`,n.jsx(r.a,{className:`header-link`,href:`#mapas-de-código-fonte`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Os bundles JavaScript publicados incluem mapas de código-fonte com o conteúdo original
incorporado. Os caminhos em `,n.jsx(r.code,{children:`sources/`}),` identificam os arquivos originais do espaço de
trabalho e das dependências. Não é necessário ter arquivos-fonte TypeScript separados.
Os bundlers podem encadear esses mapas sem resolver caminhos fora do pacote instalado.`]}),`
`,n.jsxs(r.h2,{id:`códigos-de-erro`,children:[`Códigos de erro`,n.jsx(r.a,{className:`header-link`,href:`#códigos-de-erro`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O `,n.jsx(r.code,{children:`react-intl`}),` foi projetado para falhar rapidamente em caso de problemas de configuração, mas recorrer a `,n.jsx(r.code,{children:`defaultLocale`}),` em caso de problemas de tradução. Veja a lista de erros que emitimos e que você pode detectar durante os testes:`]}),`
`,n.jsxs(r.h3,{id:`format_error`,children:[n.jsx(r.code,{children:`FORMAT_ERROR`}),n.jsx(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ocorre quando tentamos formatar uma frase, mas alguns valores dos marcadores estão em formato incorreto, por exemplo, quando se passa uma `,n.jsx(r.code,{children:`string`}),` em vez de um `,n.jsx(r.code,{children:`Date`}),`.`]}),`
`,n.jsxs(r.h3,{id:`unsupported_formatter`,children:[n.jsx(r.code,{children:`UNSUPPORTED_FORMATTER`}),n.jsx(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Emitimos esse erro quando se declara um formato personalizado sem um formatador correspondente. Por exemplo:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`e não há um formatador para `,n.jsx(r.code,{children:`customCurrency`}),`.`]}),`
`,n.jsxs(r.h3,{id:`invalid_config`,children:[n.jsx(r.code,{children:`INVALID_CONFIG`}),n.jsx(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ocorre quando há valores de configuração incorretos, por exemplo, quando falta `,n.jsx(r.code,{children:`locale`}),`.`]}),`
`,n.jsxs(r.h3,{id:`missing_data`,children:[n.jsx(r.code,{children:`MISSING_DATA`}),n.jsx(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ocorre quando algumas APIs Intl nativas não dão suporte a determinadas localidades ou quando faltam `,n.jsx(r.code,{children:`locale-data`}),` na configuração dos polyfills. Isso costuma acontecer em versões mais antigas dos navegadores ou do Node ou ao tentar usar APIs mais recentes em navegadores que ainda não as implementaram.`]}),`
`,n.jsxs(r.h3,{id:`missing_translation`,children:[n.jsx(r.code,{children:`MISSING_TRANSLATION`}),n.jsx(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ocorre sempre que procuramos uma mensagem traduzida em `,n.jsx(r.code,{children:`messages`}),` para um determinado `,n.jsx(r.code,{children:`id`}),`, não a encontramos e não há uma `,n.jsx(r.code,{children:`defaultMessage`}),` alternativa para esse `,n.jsx(r.code,{children:`id`}),`.`]}),`
`,n.jsx(i,{type:`caution`,title:`Volume de registros`,children:n.jsx(r.p,{children:`Esse erro ocorre com muita frequência, pois é emitido para cada mensagem sem
tradução. Portanto, se você registrar esses erros remotamente, limite a taxa
de envio.`})}),`
`,n.jsxs(r.h3,{id:`missing_other_clause`,children:[n.jsx(r.code,{children:`MISSING_OTHER_CLAUSE`}),n.jsx(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Esse erro ocorre durante a compilação da mensagem quando um argumento `,n.jsx(r.code,{children:`plural`}),` ou `,n.jsx(r.code,{children:`select`}),` não inclui a cláusula obrigatória `,n.jsx(r.code,{children:`other`}),`. Segundo a especificação ICU MessageFormat, os argumentos plural e select sempre devem incluir a opção `,n.jsx(r.code,{children:`other`}),` como alternativa.`]}),`
`,n.jsx(r.p,{children:`Por exemplo, esta mensagem causaria o erro:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Para corrigi-lo, adicione a cláusula `,n.jsx(r.code,{children:`other`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`cobertura-dos-polyfills-pelo-test262`,children:[`Cobertura dos polyfills pelo Test262`,n.jsx(r.a,{className:`header-link`,href:`#cobertura-dos-polyfills-pelo-test262`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Cada polyfill de Intl tem três alvos do Bazel:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262`}),` executa a suíte completa na versão fixada e compara os resultados com uma referência de falhas já revisada.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262-strict`}),` exige que todas as execuções sejam bem-sucedidas.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262-native`}),` executa a mesma suíte na versão fixada do Node, sem o polyfill.`]}),`
`]}),`
`,n.jsx(r.p,{children:`As verificações de referência relatam as falhas separadamente e rejeitam novas falhas,
diagnósticos alterados, execuções ausentes e sucessos inesperados. Passar nessa
verificação não significa conformidade total. Os realms filhos também recebem o
polyfill. Todos os modos do ambiente de testes usam a versão fixada do Node, 26.8.1, com
suporte estável ao Temporal. As ferramentas de build continuam usando o Node 24.14.0. A
cobertura da instalação conjunta de polyfills continua sendo uma tarefa à parte.`}),`
`,n.jsxs(r.p,{children:[`Os alvos strict/native do Test262 usam a regra de teste do ambiente gerado pelo
rules_js. Os testes de referência invocam o binário gerado para esse ambiente e validam
o JSON e o código de saída no mesmo teste. Os relatórios são saídas dos testes. Use
`,n.jsx(r.code,{children:`--nocache_test_results`}),` para executar novamente o ambiente de testes. Os preâmbulos dos
realms continuam sendo entradas geradas.`]}),`
`,n.jsxs(r.h2,{id:`recuperação-de-publicações-no-npm`,children:[`Recuperação de publicações no npm`,n.jsx(r.a,{className:`header-link`,href:`#recuperação-de-publicações-no-npm`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Após cada execução, o Release Please confere a versão atual de cada pacote público no
npm. Inclui as versões ausentes de publicações anteriores que falharam, mesmo quando o
último commit não as alterou. A recuperação revalida os metadados do registro e tenta
publicar novamente as versões ausentes. Erros no registro interrompem a recuperação.`}),`
`,n.jsxs(r.p,{children:[`O fluxo de publicação gera apenas os artefatos dos pacotes selecionados, publica
primeiro as dependências do espaço de trabalho e verifica as versões delas no npm antes
de publicar os pacotes dependentes. Como as versões já existentes são ignoradas, os
mantenedores podem executar novamente `,n.jsx(r.code,{children:`release.yml`}),` com os `,n.jsx(r.code,{children:`npm_paths`}),` afetados depois
de resolver uma falha de publicação.`]}),`
`,n.jsxs(r.h2,{id:`recuperação-de-publicações-de-rust`,children:[`Recuperação de publicações de Rust`,n.jsx(r.a,{className:`header-link`,href:`#recuperação-de-publicações-de-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Os eventos de publicação de crates publicam as dependências locais ausentes antes dos
respectivos dependentes. As versões já publicadas são ignoradas. Cada upload precisa
aparecer no índice do crates.io para que a publicação prossiga. Erros no registro
interrompem a execução.`}),`
`,n.jsxs(r.p,{children:[`Para repetir uma publicação que falhou, selecione o crate afetado e execute
`,n.jsx(r.code,{children:`crates-release.yml`}),`. Mantenha `,n.jsx(r.code,{children:`dry_run`}),` ativado para validar os crates ausentes sem
enviá-los. Desative essa opção para publicar. Os dados gerados continuam vindo da
montagem dos pacotes pelo Bazel.`]}),`
`,n.jsxs(r.h2,{id:`manutenção-dos-arquivos-build-de-rust`,children:[`Manutenção dos arquivos BUILD de Rust`,n.jsx(r.a,{className:`header-link`,href:`#manutenção-dos-arquivos-build-de-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Depois de alterar módulos ou importações de Rust, gere novamente os arquivos BUILD com:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-mode`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`diff
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,n.jsxs(r.p,{children:[`Mantenha os arquivos raiz dos crates Rust (`,n.jsx(r.code,{children:`lib.rs`}),`, `,n.jsx(r.code,{children:`main.rs`}),`) ao lado dos arquivos
BUILD. Coloque os testes em arquivos `,n.jsx(r.code,{children:`*.test.rs`}),` separados e importe a API pública da
biblioteca. O Gazelle detecta esses arquivos e a macro de teste gera um único main que
reúne os testes de cada alvo. Mantenha os utilitários de teste em módulos de teste
irmãos, sem adicionar APIs públicas exclusivas para testes.`]}),`
`,n.jsx(r.p,{children:`As importações internas são resolvidas pelo nome do crate. As declarações de
dependências do Cargo na raiz e o arquivo de lock determinam os aliases abreviados
externos. Mantenha as flags de recursos, as configurações do linker nativo, os alvos de
publicação e os dados de teste nos arquivos BUILD. Os manifestos do Cargo continuam
descrevendo os crates publicados. O Bazel gerencia os builds e os testes do repositório.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};