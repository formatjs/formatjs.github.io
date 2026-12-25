import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Um polyfill/ponyfill para `,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-supportedvaluesof`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-supportedvaluesof.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-supportedvaluesof`,alt:`tamanho`})]}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-supportedvaluesof
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`requisitos`,children:[`Requisitos`,n.jsx(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator`,children:n.jsx(r.code,{children:`Intl.Collator`})})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` ou `,n.jsx(r.a,{href:`intl-datetimeformat`,children:`polyfill`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` ou `,n.jsx(r.a,{href:`intl-numberformat`,children:`polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A enumeração de fusos horários usa os IDs principais das versões fixadas da IANA e do
CLDR, inclusive IDs específicos de países, como `,n.jsx(r.code,{children:`Africa/Accra`}),`. Omite aliases como
`,n.jsx(r.code,{children:`America/Yellowknife`}),`. A lista sempre inclui `,n.jsx(r.code,{children:`UTC`}),`. Com o DateTimeFormat do FormatJS,
ela também reflete o pacote de fusos horários carregado e os fusos fixos integrados da
IANA. A enumeração de fusos horários funciona antes do carregamento dos dados de
localidade. Ambientes antigos podem resolver um ID principal para uma grafia anterior.`]}),`
`,n.jsxs(r.h3,{id:`simples`,children:[`Simples`,n.jsx(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,n.jsx(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`sdk-nativo-do-hermes`,children:[`SDK nativo do Hermes`,n.jsx(r.a,{className:`header-link`,href:`#sdk-nativo-do-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O `,n.jsx(r.a,{href:`intl-getcanonicallocales#sdk-nativo-do-hermes`,children:`SDK compartilhado do Hermes`}),` também
fornece `,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),`. Compile e extraia o SDK no Linux e depois vincule
`,n.jsx(r.code,{children:`@formatjs_intl_getcanonicallocales_hermes//:supported_values`}),` no consumidor. Ele contém
uma biblioteca Rust pré-compilada. Os consumidores precisam do Hermes e de uma cadeia de
ferramentas C++, mas não de um compilador Rust. Consulte o
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guia do SDK`}),` para saber mais sobre os pacotes para desktop e
Android e a instalação das doze APIs.`]}),`
`,n.jsxs(r.p,{children:[`Instale primeiro implementações confiáveis de `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`, `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`
e `,n.jsx(r.code,{children:`Intl.Collator`}),`. O código Rust filtra os candidatos do CLDR e da IANA conforme os
recursos reais desses formatadores. O instalador fornece `,n.jsx(r.code,{children:`UTC`}),`, `,n.jsx(r.code,{children:`iso8601`}),` e as unidades
e sistemas de numeração obrigatórios sem depender dos formatadores.`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/supported_values.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Para iniciar a extensão apenas com bytecode, compile o arquivo `,n.jsx(r.code,{children:`js/extensions.js`}),` do SDK
com a versão correspondente de `,n.jsx(r.code,{children:`hermesc`}),`, execute-o para obter `,n.jsx(r.code,{children:`extensions`}),` e chame:`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsx(r.code,{className:`language-cpp code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` extensions`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`Para o registro no core/contrib do Hermes, adicione `,n.jsx(r.code,{children:`js/31-IntlSupportedValuesOf.js`}),` à
lista de arquivos-fonte das extensões e chame o mesmo instalador de dois argumentos a
partir do despachante C++. Consulte as `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`instruções do SDK`}),`
e o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`consumidor independente`}),`.`]}),`
`,n.jsxs(r.h2,{id:`testes`,children:[`Testes`,n.jsx(r.a,{className:`header-link`,href:`#testes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O alvo `,n.jsx(r.code,{children:`:test262`}),` do Bazel executa a suíte original e compara os resultados com uma referência de falhas já revisada. Passar nessa verificação não significa que todos os testes passaram. Consulte o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),`. Execute `,n.jsx(r.code,{children:`bazel test //packages/intl-supportedvaluesof:test262-strict`}),` para exigir que não haja falhas.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`//packages/intl-supportedvaluesof:rust_conformance_test`}),` compara cada lista de saída de
Rust com a de TypeScript usando observações reais dos formatadores do ambiente. O teste
`,n.jsx(r.code,{children:`//native/hermes/tests:supported_values_conformance_test`}),` repete a comparação no Hermes
com formatadores reais de TS e verifica a coerção, a identidade das exceções, os
descritores de funções e a criação de novos arrays de resultados. No Linux, o BuildBuddy
compila e testa o SDK e faz a compilação cruzada do consumidor independente. O macOS
apenas executa o binário e o bytecode baixados.`]}),`
`,n.jsxs(r.h2,{id:`coerção-de-chaves`,children:[`Coerção de chaves`,n.jsx(r.a,{className:`header-link`,href:`#coerção-de-chaves`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` converte a chave em string antes de validar a categoria.
Objetos que encapsulam strings são aceitos. Symbols geram `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` pode ser chamado, mas não pode ser usado como construtor.`]}),`
`,n.jsx(r.p,{children:`Com o DateTimeFormat do FormatJS, os resultados de calendários refletem os dados de
calendário carregados em todas as localidades e usam identificadores canônicos.`}),`
`,n.jsxs(r.p,{children:[`A categoria `,n.jsx(r.code,{children:`unit`}),` retorna todas as unidades autorizadas independentemente do suporte do
formatador. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalunits`,children:`ECMA-402 §6.6.3`})]}),`
`,n.jsxs(r.p,{children:[`A categoria `,n.jsx(r.code,{children:`numberingSystem`}),` inclui todos os sistemas da Tabela 30. Sistemas adicionais
exigem suporte em NumberFormat, DateTimeFormat e RelativeTimeFormat. O polyfill verifica
o inglês e as localidades associadas ao sistema no CLDR.
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalnumberingsystems`,children:`ECMA-402 §6.7.1`})]}),`
`,n.jsxs(r.p,{children:[`Os códigos de moeda são verificados em NumberFormat e, quando instalado, em
DisplayNames. O polyfill consulta outras localidades do CLDR quando falta um nome em
inglês no CLDR. O FormatJS também fornece o nome registrado em inglês de `,n.jsx(r.code,{children:`XAD`}),`.
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalcurrencies`,children:`ECMA-402 §6.4`}),`
`,n.jsx(r.a,{href:`https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/amendments/dl-currency-iso-amendment-179.pdf`,children:`Emenda 179 da ISO 4217`})]}),`
`,n.jsxs(r.p,{children:[`O DateTimeFormat do FormatJS fornece diretamente a lista de calendários carregados. Para
outros formatadores, as verificações de calendário testam o inglês e as localidades
associadas a cada calendário no CLDR. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecalendars`,children:`ECMA-402 §6.9.1`})]}),`
`,n.jsxs(r.p,{children:[`Os fusos horários candidatos incluem os registros Zone de `,n.jsx(r.code,{children:`etcetera`}),` da versão fixada da
IANA e `,n.jsx(r.code,{children:`UTC`}),`, além dos fusos continentais com transições. A filtragem em tempo de
execução mantém os identificadores principais e omite aliases como `,n.jsx(r.code,{children:`Etc/UTC`}),`.`]}),`
`,n.jsxs(r.p,{children:[`A enumeração de ordenações testa localidades candidatas derivadas do CLDR para cada
tipo, inclusive ordenações específicas da localidade, como `,n.jsx(r.code,{children:`phonebk`}),` em alemão e `,n.jsx(r.code,{children:`trad`}),`
em espanhol. Apenas as ordenações aceitas pelo Collator instalado são retornadas.`]}),`
`,n.jsxs(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,n.jsx(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`calendar`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,875`}),n.jsx(r.td,{style:{textAlign:`right`},children:`45,964`}),n.jsx(r.td,{style:{textAlign:`right`},children:`319,540†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`timeZone`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,193`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,702`}),n.jsx(r.td,{style:{textAlign:`right`},children:`16,757`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`10,122`}),n.jsx(r.td,{style:{textAlign:`right`},children:`39,207`}),n.jsx(r.td,{style:{textAlign:`right`},children:`519,946`})]})]})]}),`
`,n.jsxs(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,n.jsx(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação do núcleo Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`calendar`}),n.jsx(r.td,{style:{textAlign:`right`},children:`878.891`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,138`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`timeZone`}),n.jsx(r.td,{style:{textAlign:`right`},children:`20653.490`}),n.jsx(r.td,{style:{textAlign:`right`},children:`48`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`60.491`}),n.jsx(r.td,{style:{textAlign:`right`},children:`16,531`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};