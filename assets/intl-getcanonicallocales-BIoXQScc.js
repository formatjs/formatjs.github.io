import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Um polyfill/ponyfill para `,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),` testado pela `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`suíte oficial de testes de conformidade do ECMAScript`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-getcanonicallocales`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-getcanonicallocales.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-getcanonicallocales`,alt:`tamanho`})]}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-getcanonicallocales
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Listas de localidades semelhantes a arrays leem e convertem `,n.jsx(r.code,{children:`length`}),` uma vez. Entradas
de objetos que não são Locale usam a indicação de coerção para string, inclusive objetos
do ambiente como `,n.jsx(r.code,{children:`document.all`}),`. Comprimentos BigInt ou Symbol geram `,n.jsx(r.code,{children:`TypeError`}),`. NaN e
comprimentos negativos produzem uma lista vazia.`]}),`
`,n.jsxs(r.h3,{id:`via-polyfill-fastlyio`,children:[`Via polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#via-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Use o `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`Construtor de URL do polyfill-fastly.io`}),` para criar uma tag de script do polyfill de `,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),`. Por exemplo:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.getCanonicalLocales & its dependencies -->`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.getCanonicalLocales`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`simples`,children:[`Simples`,n.jsx(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,n.jsx(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`shouldPolyfill()`}),` detecta implementações ausentes e bugs conhecidos de canonização. A
instalação normal substitui implementações que removem `,n.jsx(r.code,{children:`yes`}),` de chaves não relacionadas
(`,n.jsx(r.code,{children:`en-u-aa-yes`}),`) ou não convertem aliases booleanos para a forma canônica (de
`,n.jsx(r.code,{children:`en-u-kn-yes`}),` para `,n.jsx(r.code,{children:`en-u-kn`}),`).`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`sdk-nativo-do-hermes`,children:[`SDK nativo do Hermes`,n.jsx(r.a,{className:`header-link`,href:`#sdk-nativo-do-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Quem incorpora o Hermes pode usar a implementação em Rust via JSI. O
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK Hermes Intl`}),` aborda as bibliotecas pré-compiladas para
desktop/Android, a instalação com uma única chamada e os dados de localidade compilados.
Consumidores individuais ainda podem chamar
`,n.jsx(r.code,{children:`formatjs::installCanonicalLocales(runtime)`}),`.`]}),`
`,n.jsxs(r.h2,{id:`testes`,children:[`Testes`,n.jsx(r.a,{className:`header-link`,href:`#testes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O alvo `,n.jsx(r.code,{children:`:test262`}),` do Bazel executa a suíte original e compara os resultados com uma referência de falhas já revisada. Passar nessa verificação não significa que todos os testes passaram. Consulte o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),`. Execute `,n.jsx(r.code,{children:`bazel test //packages/intl-getcanonicallocales:test262-strict`}),` para exigir que não haja falhas.`]}),`
`,n.jsxs(r.h2,{id:`coerção-de-listas-de-localidades`,children:[`Coerção de listas de localidades`,n.jsx(r.a,{className:`header-link`,href:`#coerção-de-listas-de-localidades`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getCanonicalLocales`}),` rejeita `,n.jsx(r.code,{children:`null`}),`, converte o comprimento de objetos semelhantes a
arrays uma única vez com `,n.jsx(r.code,{children:`ToLength`}),` e aceita entradas de objetos conversíveis em
strings. Valores de Locale nativo e do polyfill de Locale instalado usam a própria tag
de localidade intrínseca e ignoram propriedades sobrescritas na instância. Os leitores
de marcas de tipo são conectados durante a inicialização do pacote, inclusive entre
cópias do FormatJS empacotadas separadamente. Substituir `,n.jsx(r.code,{children:`Intl.Locale`}),` ou os métodos de
seu protótipo posteriormente não altera essas verificações de marca. Objetos que apenas
expõem `,n.jsx(r.code,{children:`language`}),` e `,n.jsx(r.code,{children:`baseName`}),` são tratados como entradas comuns semelhantes a arrays.`]}),`
`,n.jsx(r.p,{children:`A capitalização dos identificadores de localidade é normalizada antes da consulta aos
aliases do CLDR, inclusive nas subtags de idioma, sistema de escrita, região e variante.`}),`
`,n.jsxs(r.p,{children:[`As extensões Unicode e de transformação usam aliases BCP 47 do CLDR. As extensões de
transformação aceitam um idioma, campos ou ambos e mantêm os valores de campo `,n.jsx(r.code,{children:`true`}),`.`]}),`
`,n.jsxs(r.p,{children:[`As chaves Unicode `,n.jsx(r.code,{children:`rg`}),` e `,n.jsx(r.code,{children:`sd`}),` resolvem aliases de subdivisões do CLDR. As substituições
de território recebem o sufixo obrigatório `,n.jsx(r.code,{children:`zzzz`}),`. Se houver várias substituições,
usa-se a primeira.`]}),`
`,n.jsx(r.p,{children:`Os aliases compostos do CLDR removem as subtags correspondentes, preservam campos não
relacionados e aplicam primeiro a regra mais específica, inclusive nas variantes
independentes de idioma.`}),`
`,n.jsxs(r.p,{children:[`A canonização cria os elementos da lista diretamente, sem chamar uma versão sobrescrita
de `,n.jsx(r.code,{children:`Array.prototype.push`}),`, inclusive ao analisar e emitir extensões.`]}),`
`,n.jsx(r.p,{children:`A análise de localidades verifica diretamente as subtags ASCII e preserva as
propriedades estáticas legadas de RegExp. A correspondência de identificadores de
extensão de um único caractere não diferencia maiúsculas de minúsculas, inclusive na
detecção de duplicatas.`}),`
`,n.jsxs(r.p,{children:[`As sequências de uso privado ficam por último na ordenação das demais extensões. Por
exemplo, `,n.jsx(r.code,{children:`en-z-foo-u-kn-x-private`}),` vira `,n.jsx(r.code,{children:`en-u-kn-z-foo-x-private`}),`. O conteúdo de uso
privado permanece inalterado, exceto pela capitalização.`]}),`
`,n.jsxs(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,n.jsx(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),n.jsx(r.tbody,{children:n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Aliases e remoção de duplicatas`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,249`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,423`}),n.jsx(r.td,{style:{textAlign:`right`},children:`200,113`})]})})]}),`
`,n.jsxs(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,n.jsx(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação do núcleo Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),n.jsx(r.tbody,{children:n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Aliases`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.758`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,319,086`})]})})]}),`
`,n.jsxs(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};