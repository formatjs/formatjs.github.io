import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Um polyfill/ponyfill para `,n.jsx(r.code,{children:`Intl.Collator`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-collator`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-collator.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-collator`,alt:`tamanho`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.Collator`}),` permite comparar strings de acordo com a localidade para ordenação e
pesquisa. O polyfill do FormatJS implementa a interface da API ECMA-402 e usa dados de
ordenação gerados a partir do Unicode Collation Algorithm (UCA) e do CLDR para comparar
strings em tempo de execução.`]}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-collator
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`polyfill-global`,children:[`Polyfill global`,n.jsx(r.a,{className:`header-link`,href:`#polyfill-global`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O ponto de entrada condicional mantém a implementação de `,n.jsx(r.code,{children:`Intl.Collator`}),` do ambiente se ela puder ser chamada.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` collator `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`Collator`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'sv'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sorted `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`'ä'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'z'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'å'`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`sort`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`collator`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`compare`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`uso-forçado-do-polyfill`,children:[`Uso forçado do polyfill`,n.jsx(r.a,{className:`header-link`,href:`#uso-forçado-do-polyfill`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill-force.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Collator`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` collator `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Collator`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'zh-u-co-pinyin'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  sensitivity`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'variant'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`recursos-disponíveis`,children:[`Recursos disponíveis`,n.jsx(r.a,{className:`header-link`,href:`#recursos-disponíveis`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator(locales, options)`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.supportedLocalesOf(locales, options)`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.prototype.compare`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.prototype.resolvedOptions()`})}),`
`,n.jsxs(r.li,{children:[`Chaves de extensão Unicode `,n.jsx(r.code,{children:`co`}),`, `,n.jsx(r.code,{children:`kn`}),` e `,n.jsx(r.code,{children:`kf`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`numeric`}),`, `,n.jsx(r.code,{children:`caseFirst`}),`, `,n.jsx(r.code,{children:`sensitivity`}),`, `,n.jsx(r.code,{children:`usage`}),` e `,n.jsx(r.code,{children:`ignorePunctuation`})]}),`
`,n.jsx(r.li,{children:`Dados de ordenação da raiz do CLDR, além de metadados e adaptações de ordenação gerados por localidade`}),`
`,n.jsxs(r.li,{children:[`Ordem dos acentos do francês canadense para `,n.jsx(r.code,{children:`fr-CA`})]}),`
`,n.jsx(r.li,{children:`Ordem dos sistemas de escrita do CLDR, inclusive grego, cirílico e árabe antes do latino nas respectivas localidades`}),`
`]}),`
`,n.jsxs(r.h2,{id:`modelo-de-dados`,children:[`Modelo de dados`,n.jsx(r.a,{className:`header-link`,href:`#modelo-de-dados`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O pacote usa dados de ordenação do CLDR gerados em `,n.jsx(r.code,{children:`@formatjs_generated/cldr.collation`}),`.
Durante o build, scripts analisam os dados UCA comuns do CLDR e o XML de ordenação do
LDML para que as aplicações não precisem analisar XML em tempo de execução.`]}),`
`,n.jsxs(r.h2,{id:`testes`,children:[`Testes`,n.jsx(r.a,{className:`header-link`,href:`#testes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este pacote passa pelos testes unitários do FormatJS, por testes do parser e por
verificações com dados de conformidade gerados a partir do ICU4J e do `,n.jsx(r.code,{children:`Intl.Collator`}),`
nativo.`]}),`
`,n.jsxs(r.p,{children:[`O alvo `,n.jsx(r.code,{children:`:test262`}),` do Bazel compara os resultados da suíte original com uma referência de
falhas já revisada. Consulte o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),`
para conhecer as limitações. O comando `,n.jsx(r.code,{children:`bazel test //packages/intl-collator:test262-strict`}),`
exige que não haja falhas.`]}),`
`,n.jsxs(r.h2,{id:`validação-da-entrada`,children:[`Validação da entrada`,n.jsx(r.a,{className:`header-link`,href:`#validação-da-entrada`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Opções `,n.jsx(r.code,{children:`collation`}),` malformadas geram `,n.jsx(r.code,{children:`RangeError`}),`. Valores bem-formados sem suporte
acionam uma alternativa durante a negociação de localidade. O método `,n.jsx(r.code,{children:`compare`}),` converte
os argumentos em strings da esquerda para a direita e rejeita Symbols com `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.h3,{id:`descritores-nativos`,children:[`Descritores nativos`,n.jsx(r.a,{className:`header-link`,href:`#descritores-nativos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Collator()`}),` cria uma nova instância quando chamado com ou sem `,n.jsx(r.code,{children:`new`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions`}),` e `,n.jsx(r.code,{children:`supportedLocalesOf`}),` são métodos graváveis e configuráveis, mas não
podem ser instanciados com `,n.jsx(r.code,{children:`new`}),`. A propriedade `,n.jsx(r.code,{children:`prototype`}),` do construtor não permite
gravação. O getter de compare e a função vinculada expõem os nomes padrão.`]}),`
`,n.jsxs(r.p,{children:[`A localidade resolvida e `,n.jsx(r.code,{children:`usage`}),` determinam os padrões de `,n.jsx(r.code,{children:`caseFirst`}),` e
`,n.jsx(r.code,{children:`ignorePunctuation`}),`. Por padrão, o tailandês ignora a pontuação. Defina
`,n.jsx(r.code,{children:`ignorePunctuation: false`}),` para preservá-la.`]}),`
`,n.jsxs(r.p,{children:[`Os dados `,n.jsx(r.code,{children:`root`}),` do CLDR continuam disponíveis para herança de ordenação, mas ficam fora
dos identificadores de localidade disponíveis para negociação.`]}),`
`,n.jsxs(r.p,{children:[`Os metadados de ordenação e as chaves de adaptação usam tipos BCP 47 canônicos do CLDR,
como `,n.jsx(r.code,{children:`phonebk`}),`, `,n.jsx(r.code,{children:`trad`}),` e `,n.jsx(r.code,{children:`dict`}),`, em vez dos nomes legados do LDML.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`usage: "search"`}),` seleciona a adaptação de pesquisa do CLDR independentemente das
palavras-chave de classificação. A ordenação resolvida é `,n.jsx(r.code,{children:`default`}),`. As comparações de
pesquisa servem para identificar correspondências, não para estabelecer uma ordem
estável.`]}),`
`,n.jsxs(r.h2,{id:`benchmarks`,children:[`Benchmarks`,n.jsx(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Em uma cópia local do repositório:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel run //packages/intl-collator/benchmark:run
`})})}),`
`,n.jsxs(r.p,{children:[`O benchmark compara casos de alfabeto latino, acentos, números, normalização, adaptação
para sueco e CJK com o `,n.jsx(r.code,{children:`Intl.Collator`}),` nativo. Cada tarefa cronometrada faz 32
comparações, sem contar a construção do formatador nem a inicialização dos módulos.`]}),`
`,n.jsxs(r.h2,{id:`consistência-das-comparações`,children:[`Consistência das comparações`,n.jsx(r.a,{className:`header-link`,href:`#consistência-das-comparações`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`numeric: true`}),` mantém a relevância das sequências de dígitos sem correspondência
(`,n.jsx(r.code,{children:`x < x1 < x2`}),`). A opção `,n.jsx(r.code,{children:`sensitivity: 'case'`}),` usa os pesos primários e de caixa, de
modo que variantes de largura e ligaduras com a mesma caixa são consideradas iguais. No
nível de sensibilidade a variantes, a opção explícita `,n.jsx(r.code,{children:`caseFirst`}),` prioriza a caixa sobre
outras diferenças terciárias, como formas circuladas. A opção `,n.jsx(r.code,{children:`ignorePunctuation`}),`
preserva letras e dígitos e ignora acentos ligados à pontuação ignorada. Strings
canonicamente equivalentes são consideradas iguais, inclusive letras acentuadas
pré-compostas e decompostas. Uma marca combinante pode manter uma contração intacta e
ainda contribuir com seu próprio peso de acento. A sensibilidade seleciona os níveis do
UCA após a adaptação à localidade. Em sueco, `,n.jsx(r.code,{children:`ä`}),` e `,n.jsx(r.code,{children:`æ`}),` têm o mesmo peso primário e
diferem no nível de sensibilidade a acentos.`]}),`
`,n.jsxs(r.h2,{id:`extensão-do-hermes-em-rust`,children:[`Extensão do Hermes em Rust`,n.jsx(r.a,{className:`header-link`,href:`#extensão-do-hermes-em-rust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`crates/intl_collator`}),` traz para Rust o perfil de comparação do CLDR para ordenação e
pesquisa. O ICU4X fornece a normalização. Os dados gerados permanecem estáticos, como
neste pacote. As duas implementações usam a ordem de radicais e traços do CLDR para Han
e classificam pontos de código não atribuídos antes dos caracteres finais. A ordenação
padrão do japonês coloca primeiro o alfabeto latino, depois Kana e por último Han. A
comparação das marcas de vogais longas do japonês usa o Kana anterior. Em bretão, a
ordem é `,n.jsx(r.code,{children:`ch`}),`, `,n.jsx(r.code,{children:`c’h`}),` e depois `,n.jsx(r.code,{children:`d`}),`. A ordenação de pesquisa usa as regras de pesquisa do
CLDR, inclusive a correspondência em ordem lógica para vogais do tailandês e do
laosiano. Por padrão, o dinamarquês e o maltês colocam as maiúsculas primeiro. O
tailandês ignora a pontuação por padrão ao ordenar, mas a considera relevante na
pesquisa. Opções explícitas substituem esses padrões. Quando uma localidade do ambiente
recorre aos dados de uma localidade pai incluída no pacote, a comparação usa a ordenação
da localidade pai e `,n.jsx(r.code,{children:`resolvedOptions().locale`}),` mantém a localidade do ambiente. Os
resultados do ICU podem variar de acordo com a versão do Unicode e as adaptações à
localidade.`]}),`
`,n.jsxs(r.p,{children:[`Siga o `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guia do SDK nativo`}),`: vincule `,n.jsx(r.code,{children:`:collator`}),` e instale
após a canonização ou registre `,n.jsx(r.code,{children:`js/37-IntlCollator.js`}),` e chame o instalador
pré-compilado. O SDK inclui cabeçalhos públicos, o código-fonte do adaptador C++,
bibliotecas estáticas Rust para Linux/macOS e um exemplo tipado de teste de fumaça com
um consumidor independente. O guia do SDK também aborda as bibliotecas para Android e o
exemplo de React Native.`]}),`
`,n.jsx(r.p,{children:`Os testes cobrem todas as localidades e ordenações anunciadas, o corpus nativo/TS
existente, combinações de opções, a consistência do comparador, entradas UTF-16 e a
integração do Hermes com código-fonte e bytecode otimizado.`}),`
`,n.jsxs(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,n.jsx(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação em alfabeto latino`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,737,941`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,730,040`}),n.jsx(r.td,{style:{textAlign:`right`},children:`24,294,971`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação de acentos`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,518,781`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,571,911`}),n.jsx(r.td,{style:{textAlign:`right`},children:`15,283,545`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação numérica`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,056,659`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,087,461`}),n.jsx(r.td,{style:{textAlign:`right`},children:`10,675,164`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação com normalização`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,225,996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,260,143`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,569,382`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação em sueco`}),n.jsx(r.td,{style:{textAlign:`right`},children:`844,532`}),n.jsx(r.td,{style:{textAlign:`right`},children:`833,611`}),n.jsx(r.td,{style:{textAlign:`right`},children:`17,516,847`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação CJK`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,823`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,840`}),n.jsx(r.td,{style:{textAlign:`right`},children:`21,267,978`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`751,190`}),n.jsx(r.td,{style:{textAlign:`right`},children:`623,669`}),n.jsx(r.td,{style:{textAlign:`right`},children:`477,774`})]})]})]}),`
`,n.jsxs(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,n.jsx(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação do núcleo Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação em alfabeto latino`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.039`}),n.jsx(r.td,{style:{textAlign:`right`},children:`962,836`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação de acentos`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.923`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,083,543`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação numérica`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.358`}),n.jsx(r.td,{style:{textAlign:`right`},children:`736,517`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação com normalização`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.213`}),n.jsx(r.td,{style:{textAlign:`right`},children:`824,714`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação em sueco`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.905`}),n.jsx(r.td,{style:{textAlign:`right`},children:`524,860`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Comparação CJK`}),n.jsx(r.td,{style:{textAlign:`right`},children:`124.791`}),n.jsx(r.td,{style:{textAlign:`right`},children:`8,013`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.910`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,098,627`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};