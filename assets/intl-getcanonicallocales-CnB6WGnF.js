import{n as e,t}from"./index-BhHSN4Wq.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Um polyfill/ponyfill para `,(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`}),` testado pela `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`suíte oficial de testes de conformidade do ECMAScript`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-getcanonicallocales`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-getcanonicallocales.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-getcanonicallocales`,alt:`tamanho`})]}),`
`,(0,n.jsxs)(r.h2,{id:`instalação`,children:[`Instalação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-getcanonicallocales
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Listas de localidades semelhantes a arrays leem e convertem `,(0,n.jsx)(r.code,{children:`length`}),` uma vez. Entradas
de objetos que não são Locale usam a indicação de coerção para string, inclusive objetos
do ambiente como `,(0,n.jsx)(r.code,{children:`document.all`}),`. Comprimentos BigInt ou Symbol geram `,(0,n.jsx)(r.code,{children:`TypeError`}),`. NaN e
comprimentos negativos produzem uma lista vazia.`]}),`
`,(0,n.jsxs)(r.h3,{id:`via-polyfill-fastlyio`,children:[`Via polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#via-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Use o `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`Construtor de URL do polyfill-fastly.io`}),` para criar uma tag de script do polyfill de `,(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`}),`. Por exemplo:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.getCanonicalLocales & its dependencies -->`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.getCanonicalLocales`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`simples`,children:[`Simples`,(0,n.jsx)(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` detecta implementações ausentes e bugs conhecidos de canonização. A
instalação normal substitui implementações que removem `,(0,n.jsx)(r.code,{children:`yes`}),` de chaves não relacionadas
(`,(0,n.jsx)(r.code,{children:`en-u-aa-yes`}),`) ou não convertem aliases booleanos para a forma canônica (de
`,(0,n.jsx)(r.code,{children:`en-u-kn-yes`}),` para `,(0,n.jsx)(r.code,{children:`en-u-kn`}),`).`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/should-polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`sdk-nativo-do-hermes`,children:[`SDK nativo do Hermes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#sdk-nativo-do-hermes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Quem incorpora o Hermes pode usar a implementação em Rust via JSI. O
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK Hermes Intl`}),` aborda as bibliotecas pré-compiladas para
desktop/Android, a instalação com uma única chamada e os dados de localidade compilados.
Consumidores individuais ainda podem chamar
`,(0,n.jsx)(r.code,{children:`formatjs::installCanonicalLocales(runtime)`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`testes`,children:[`Testes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#testes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O alvo `,(0,n.jsx)(r.code,{children:`:test262`}),` do Bazel executa a suíte original e compara os resultados com uma referência de falhas já revisada. Passar nessa verificação não significa que todos os testes passaram. Consulte o `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),`. Execute `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-getcanonicallocales:test262-strict`}),` para exigir que não haja falhas.`]}),`
`,(0,n.jsxs)(r.h2,{id:`coerção-de-listas-de-localidades`,children:[`Coerção de listas de localidades`,(0,n.jsx)(r.a,{className:`header-link`,href:`#coerção-de-listas-de-localidades`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`getCanonicalLocales`}),` rejeita `,(0,n.jsx)(r.code,{children:`null`}),`, converte o comprimento de objetos semelhantes a
arrays uma única vez com `,(0,n.jsx)(r.code,{children:`ToLength`}),` e aceita entradas de objetos conversíveis em
strings. Valores de Locale nativo e do polyfill de Locale instalado usam a própria tag
de localidade intrínseca e ignoram propriedades sobrescritas na instância. Os leitores
de marcas de tipo são conectados durante a inicialização do pacote, inclusive entre
cópias do FormatJS empacotadas separadamente. Substituir `,(0,n.jsx)(r.code,{children:`Intl.Locale`}),` ou os métodos de
seu protótipo posteriormente não altera essas verificações de marca. Objetos que apenas
expõem `,(0,n.jsx)(r.code,{children:`language`}),` e `,(0,n.jsx)(r.code,{children:`baseName`}),` são tratados como entradas comuns semelhantes a arrays.`]}),`
`,(0,n.jsx)(r.p,{children:`A capitalização dos identificadores de localidade é normalizada antes da consulta aos
aliases do CLDR, inclusive nas subtags de idioma, sistema de escrita, região e variante.`}),`
`,(0,n.jsxs)(r.p,{children:[`As extensões Unicode e de transformação usam aliases BCP 47 do CLDR. As extensões de
transformação aceitam um idioma, campos ou ambos e mantêm os valores de campo `,(0,n.jsx)(r.code,{children:`true`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`As chaves Unicode `,(0,n.jsx)(r.code,{children:`rg`}),` e `,(0,n.jsx)(r.code,{children:`sd`}),` resolvem aliases de subdivisões do CLDR. As substituições
de território recebem o sufixo obrigatório `,(0,n.jsx)(r.code,{children:`zzzz`}),`. Se houver várias substituições,
usa-se a primeira.`]}),`
`,(0,n.jsx)(r.p,{children:`Os aliases compostos do CLDR removem as subtags correspondentes, preservam campos não
relacionados e aplicam primeiro a regra mais específica, inclusive nas variantes
independentes de idioma.`}),`
`,(0,n.jsxs)(r.p,{children:[`A canonização cria os elementos da lista diretamente, sem chamar uma versão sobrescrita
de `,(0,n.jsx)(r.code,{children:`Array.prototype.push`}),`, inclusive ao analisar e emitir extensões.`]}),`
`,(0,n.jsx)(r.p,{children:`A análise de localidades verifica diretamente as subtags ASCII e preserva as
propriedades estáticas legadas de RegExp. A correspondência de identificadores de
extensão de um único caractere não diferencia maiúsculas de minúsculas, inclusive na
detecção de duplicatas.`}),`
`,(0,n.jsxs)(r.p,{children:[`As sequências de uso privado ficam por último na ordenação das demais extensões. Por
exemplo, `,(0,n.jsx)(r.code,{children:`en-z-foo-u-kn-x-private`}),` vira `,(0,n.jsx)(r.code,{children:`en-u-kn-z-foo-x-private`}),`. O conteúdo de uso
privado permanece inalterado, exceto pela capitalização.`]}),`
`,(0,n.jsxs)(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,(0,n.jsx)(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operação`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),(0,n.jsx)(r.tbody,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Aliases e remoção de duplicatas`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`49,249`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`49,423`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`200,113`})]})})]}),`
`,(0,n.jsxs)(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operação do núcleo Rust`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),(0,n.jsx)(r.tbody,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Aliases`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.758`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,319,086`})]})})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};