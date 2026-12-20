import{n as e,t}from"./index-BYhftKF9.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Um polyfill para `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` e `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString`,children:(0,n.jsx)(r.code,{children:`Number.prototype.toLocaleString`})}),` do ESNext.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-numberformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-numberformat.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-numberformat`,alt:`tamanho`})]}),`
`,(0,n.jsxs)(r.h2,{id:`conformidade-com-a-especificação-ecma-402`,children:[`Conformidade com a especificação ECMA-402`,(0,n.jsx)(r.a,{className:`header-link`,href:`#conformidade-com-a-especificação-ecma-402`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`O acesso a slots privados e os caches de padrões numéricos comuns usam operações de
WeakMap capturadas durante o carregamento dos módulos.`}),`
`,(0,n.jsxs)(r.p,{children:[`Este pacote implementa `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`. Consulte o `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),` para conhecer a cobertura dos testes e as limitações conhecidas.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Os resultados de `,(0,n.jsx)(r.code,{children:`formatToParts`}),` para um único valor contêm novos objetos com
propriedades de dados próprias `,(0,n.jsx)(r.code,{children:`type`}),` e `,(0,n.jsx)(r.code,{children:`value`}),`, graváveis, enumeráveis e configuráveis.`]}),`
`,(0,n.jsxs)(r.h3,{id:`-todos-os-recursos-implementados`,children:[`✅ Todos os recursos implementados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-todos-os-recursos-implementados`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`métodos-principais`,children:[`Métodos principais`,(0,n.jsx)(r.a,{className:`header-link`,href:`#métodos-principais`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(number)`})}),` - Formata um único número`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(number)`})}),` - Formata um número e retorna um array de partes`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(start, end)`})}),` - Formata um intervalo numérico (`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`NumberFormat v3`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(start, end)`})}),` - Formata um intervalo numérico e retorna um array de partes com indicação da origem`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - Retorna as opções de formatação resolvidas`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`chamadas-legadas-ao-construtor`,children:[`Chamadas legadas ao construtor`,(0,n.jsx)(r.a,{className:`header-link`,href:`#chamadas-legadas-ao-construtor`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Chamar `,(0,n.jsx)(r.code,{children:`NumberFormat.call(receiver, locales, options)`}),` com um receptor que herda de
`,(0,n.jsx)(r.code,{children:`NumberFormat.prototype`}),` retorna esse receptor com um formatador oculto. Seus métodos
`,(0,n.jsx)(r.code,{children:`format`}),` e `,(0,n.jsx)(r.code,{children:`resolvedOptions`}),` usam o formatador oculto. Os métodos `,(0,n.jsx)(r.code,{children:`formatToParts`}),`,
`,(0,n.jsx)(r.code,{children:`formatRange`}),` e `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),` exigem um formatador inicializado e geram exceções
nesses wrappers. Repetir a inicialização legada gera uma exceção. Chamar um formatador
já inicializado preserva suas opções originais.`]}),`
`,(0,n.jsx)(r.p,{children:`Os métodos de localidade instalados para Number e BigInt aceitam primitivos e valores
encapsulados do próprio tipo. Receptores inválidos geram exceções antes da leitura das
opções.`}),`
`,(0,n.jsxs)(r.h4,{id:`estilos-de-formatação`,children:[`Estilos de formatação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#estilos-de-formatação`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'decimal'`})}),` - Formato numérico simples (padrão)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'currency'`})}),` - Formatação de moeda (por exemplo, "$1,234.56")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'percent'`})}),` - Formatação de porcentagem (por exemplo, "12.34%")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'unit'`})}),` - Formatação de unidade (por exemplo, "12.34 meters")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`recursos-de-numberformat-v3`,children:[`Recursos de NumberFormat v3`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos-de-numberformat-v3`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Todos os recursos da `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`proposta Intl.NumberFormat v3`}),` estão implementados:`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`1. formatRange e formatRangeToParts`})}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` nf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`200`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "$100.00 – $200.00"`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`2. Melhorias em useGrouping`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'always'`}),` - Sempre usar separadores de agrupamento`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (padrão) - Usar o agrupamento da localidade`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'min2'`}),` - Agrupar apenas se houver pelo menos 2 dígitos`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`false`}),` - Nunca agrupar`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`3. Opções abrangentes de arredondamento`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingIncrement`}),` - Arredondar para incrementos específicos (1, 2, 5, 10, 20, 25, 50, 100, ...)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingMode`}),` - Nove modos de arredondamento:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'ceil'`}),`, `,(0,n.jsx)(r.code,{children:`'floor'`}),`, `,(0,n.jsx)(r.code,{children:`'expand'`}),`, `,(0,n.jsx)(r.code,{children:`'trunc'`}),`, `,(0,n.jsx)(r.code,{children:`'halfCeil'`}),`, `,(0,n.jsx)(r.code,{children:`'halfFloor'`}),`, `,(0,n.jsx)(r.code,{children:`'halfExpand'`}),`, `,(0,n.jsx)(r.code,{children:`'halfTrunc'`}),`, `,(0,n.jsx)(r.code,{children:`'halfEven'`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingPriority`}),` - Controlar a prioridade de dígitos significativos e casas decimais no arredondamento`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),`, `,(0,n.jsx)(r.code,{children:`'morePrecision'`}),`, `,(0,n.jsx)(r.code,{children:`'lessPrecision'`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`trailingZeroDisplay`}),` - Controlar os zeros finais`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (padrão), `,(0,n.jsx)(r.code,{children:`'stripIfInteger'`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`4. Suporte a decimais em strings`})}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Preserve precision for very large/small numbers`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'12345678901234567890'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`5. Melhorias em signDisplay`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (padrão), `,(0,n.jsx)(r.code,{children:`'always'`}),`, `,(0,n.jsx)(r.code,{children:`'never'`}),`, `,(0,n.jsx)(r.code,{children:`'exceptZero'`}),`, `,(0,n.jsx)(r.code,{children:`'negative'`})]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`preservação-dos-zeros-finais-estágio-3`,children:[`Preservação dos zeros finais (estágio 3)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#preservação-dos-zeros-finais-estágio-3`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Implementa o `,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-keep-trailing-zeros/`,children:`rascunho da proposta Keep trailing zeros`}),`.
As strings numéricas mantêm sua precisão dentro dos limites de dígitos configurados. As
notações científica e de engenharia usam o valor decimal exato para selecionar o
expoente. As entradas Number e BigInt mantêm o comportamento atual.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` nf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.00"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.0000'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.000" (default maximumFractionDigits: 3)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.0'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.0–1.00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`trailingZeroDisplay`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'stripToMinimum'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`stripToMinimum`}),` remove os zeros finais da entrada que excedem o mínimo configurado de
casas decimais ou dígitos significativos. A opção `,(0,n.jsx)(r.code,{children:`stripIfInteger`}),` remove a parte
fracionária apenas quando o resultado arredondado é um inteiro. A notação exponencial em
strings de entrada também mantém a precisão original: `,(0,n.jsx)(r.code,{children:`nf.format('1.20e1')`}),` retorna
`,(0,n.jsx)(r.code,{children:`"12.0"`}),`. Como a proposta está no estágio 3, `,(0,n.jsx)(r.code,{children:`shouldPolyfill(locale)`}),` não exige esse
recurso por padrão. Use `,(0,n.jsx)(r.code,{children:`shouldPolyfill(locale, {stage3: true})`}),` para detectar a falta
de suporte nativo ou importe `,(0,n.jsx)(r.code,{children:`@formatjs/intl-numberformat/polyfill-force.js`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`estilos-de-notação`,children:[`Estilos de notação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#estilos-de-notação`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'standard'`})}),` - Notação simples (padrão)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'scientific'`})}),` - Notação científica (por exemplo, "1.234E3")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'engineering'`})}),` - Notação de engenharia (por exemplo, "1.234E3")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'compact'`})}),` - Notação compacta (por exemplo, "1.2K", "1.2M")`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`compactDisplay`}),`: `,(0,n.jsx)(r.code,{children:`'short'`}),` ou `,(0,n.jsx)(r.code,{children:`'long'`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`A notação compacta mantém os sinais de porcentagem e a formatação monetária e contábil.
A opção `,(0,n.jsx)(r.code,{children:`useGrouping`}),` continua valendo. As partes de porcentagem continuam sendo
`,(0,n.jsx)(r.code,{children:`percentSign`}),`. Alguns formatos do ICU nativo diferem do modelo atual do ECMA-402.
Consulte o `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402/pull/1117`,children:`PR nº 1117 da especificação`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`opções-de-moeda`,children:[`Opções de moeda`,(0,n.jsx)(r.a,{className:`header-link`,href:`#opções-de-moeda`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`currencyDisplay`}),`: `,(0,n.jsx)(r.code,{children:`'symbol'`}),`, `,(0,n.jsx)(r.code,{children:`'narrowSymbol'`}),`, `,(0,n.jsx)(r.code,{children:`'code'`}),`, `,(0,n.jsx)(r.code,{children:`'name'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`currencySign`}),`: `,(0,n.jsx)(r.code,{children:`'standard'`}),`, `,(0,n.jsx)(r.code,{children:`'accounting'`})]}),`
`,(0,n.jsx)(r.li,{children:`Há suporte para todos os códigos de moeda ISO 4217 (mais de 150 moedas)`}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`suporte-a-unidades`,children:[`Suporte a unidades`,(0,n.jsx)(r.a,{className:`header-link`,href:`#suporte-a-unidades`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Há suporte completo para as `,(0,n.jsx)(r.strong,{children:`45 unidades autorizadas pelo ECMA-402`}),`:`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Digitais (11 unidades)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`bit`}),`, `,(0,n.jsx)(r.code,{children:`byte`}),`, `,(0,n.jsx)(r.code,{children:`kilobit`}),`, `,(0,n.jsx)(r.code,{children:`kilobyte`}),`, `,(0,n.jsx)(r.code,{children:`megabit`}),`, `,(0,n.jsx)(r.code,{children:`megabyte`}),`, `,(0,n.jsx)(r.code,{children:`gigabit`}),`, `,(0,n.jsx)(r.code,{children:`gigabyte`}),`, `,(0,n.jsx)(r.code,{children:`terabit`}),`, `,(0,n.jsx)(r.code,{children:`terabyte`}),`, `,(0,n.jsx)(r.code,{children:`petabyte`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Duração (10 unidades)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`year`}),`, `,(0,n.jsx)(r.code,{children:`month`}),`, `,(0,n.jsx)(r.code,{children:`week`}),`, `,(0,n.jsx)(r.code,{children:`day`}),`, `,(0,n.jsx)(r.code,{children:`hour`}),`, `,(0,n.jsx)(r.code,{children:`minute`}),`, `,(0,n.jsx)(r.code,{children:`second`}),`, `,(0,n.jsx)(r.code,{children:`millisecond`}),`, `,(0,n.jsx)(r.code,{children:`microsecond`}),`, `,(0,n.jsx)(r.code,{children:`nanosecond`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Comprimento (9 unidades)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`centimeter`}),`, `,(0,n.jsx)(r.code,{children:`meter`}),`, `,(0,n.jsx)(r.code,{children:`kilometer`}),`, `,(0,n.jsx)(r.code,{children:`millimeter`}),`, `,(0,n.jsx)(r.code,{children:`foot`}),`, `,(0,n.jsx)(r.code,{children:`inch`}),`, `,(0,n.jsx)(r.code,{children:`yard`}),`, `,(0,n.jsx)(r.code,{children:`mile`}),`, `,(0,n.jsx)(r.code,{children:`mile-scandinavian`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Massa (5 unidades)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`gram`}),`, `,(0,n.jsx)(r.code,{children:`kilogram`}),`, `,(0,n.jsx)(r.code,{children:`ounce`}),`, `,(0,n.jsx)(r.code,{children:`pound`}),`, `,(0,n.jsx)(r.code,{children:`stone`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Volume (4 unidades)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`liter`}),`, `,(0,n.jsx)(r.code,{children:`milliliter`}),`, `,(0,n.jsx)(r.code,{children:`gallon`}),`, `,(0,n.jsx)(r.code,{children:`fluid-ounce`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Área (2 unidades)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`acre`}),`, `,(0,n.jsx)(r.code,{children:`hectare`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Temperatura (2 unidades)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`celsius`}),`, `,(0,n.jsx)(r.code,{children:`fahrenheit`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Ângulo (1 unidade)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`degree`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Concentração (1 unidade)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`percent`})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Também há suporte a `,(0,n.jsx)(r.strong,{children:`unidades compostas`}),` (por exemplo, `,(0,n.jsx)(r.code,{children:`'meter-per-second'`}),`, `,(0,n.jsx)(r.code,{children:`'kilogram-per-square-meter'`}),`)`]}),`
`,(0,n.jsxs)(r.h4,{id:`opções-de-exibição-de-unidades`,children:[`Opções de exibição de unidades`,(0,n.jsx)(r.a,{className:`header-link`,href:`#opções-de-exibição-de-unidades`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'long'`}),` - Nome completo da unidade (por exemplo, "12.34 meters")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'short'`}),` - Unidade abreviada (por exemplo, "12.34 m")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'narrow'`}),` - Forma mais compacta (por exemplo, "12.34m")`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`exemplo-de-uso`,children:[`Exemplo de uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemplo-de-uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`importação-global`,children:[`Importação global`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importação-global`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` currency `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currencySign`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'accounting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`currency`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`-`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Unit formatting`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unit `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'unit'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`unit`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilometer-per-hour'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`unitDisplay`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`unit`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "100 kilometers per hour"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Rounding with increment`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rounded `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`roundingIncrement`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`5`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minimumFractionDigits`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`maximumFractionDigits`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`rounded`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`10.03`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "$10.05" (rounded to nearest 0.05)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Format range`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` range `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'percent'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`range`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`20`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "20%–30%"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`A importação global não inclui declarações de tipos do TypeScript. Para projetos TypeScript, recomendamos importar módulos ES.`}),(0,n.jsx)(r.p,{children:`Se optar pela importação global, inclua manualmente no projeto os arquivos de declaração de tipos correspondentes (.d.ts) para evitar erros de tipo.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`módulos-es`,children:[`Módulos ES`,(0,n.jsx)(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` currency `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currencySign`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'accounting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`currency`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`-`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`instalação`,children:[`Instalação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-numberformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`requisitos`,children:[`Requisitos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Este pacote exige os seguintes recursos:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Suporte nativo a `,(0,n.jsx)(r.code,{children:`Proxy`}),` para o comportamento do construtor.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` ou `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`polyfill`})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` ou `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`polyfill`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:(0,n.jsx)(r.code,{children:`Intl.PluralRules`})}),` ou `,(0,n.jsx)(r.a,{href:`intl-pluralrules`,children:`polyfill`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`recursos`,children:[`Recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Tudo o que consta na especificação da API de internacionalização do ES2020 (`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402`,children:`https://tc39.es/ecma402`}),`).`]}),`
`,(0,n.jsxs)(r.p,{children:[`Os sistemas de numeração numéricos do CLDR estão disponíveis pela opção
`,(0,n.jsx)(r.code,{children:`numberingSystem`}),` ou pela extensão `,(0,n.jsx)(r.code,{children:`nu`}),` da localidade. A formatação usa os dígitos,
símbolos e padrões de localidade de cada sistema, inclusive dígitos de planos
suplementares, como os do adlam:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`numberingSystem`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'adlm'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`12345.67`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '𞥑𞥒,𞥓𞥔𞥕.𞥖𞥗'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`via-polyfill-fastlyio`,children:[`Via polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#via-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Use o `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`Construtor de URL do polyfill-fastly.io`}),` para criar uma tag de script do polyfill de `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`. Por padrão, a URL gerada não inclui dados de localidade. Para adicioná-los, acrescente `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.~locale.<locale>`}),` à lista de recursos junto com os dados de localidade dos demais polyfills necessários. Por exemplo:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ou, se `,(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),` também precisar de um polyfill:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en,Intl.PluralRules.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`simples`,children:[`Simples`,(0,n.jsx)(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` verifica o suporte nativo a consultas de localidade, formatação de
intervalos e formatação em partes. Se a verificação do ambiente gerar uma exceção, o
polyfill também será selecionado.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-numberformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`unidades-aceitas`,children:[`Unidades aceitas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unidades-aceitas`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`unidades-simples`,children:[`Unidades simples`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unidades-simples`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Atualmente, `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-issanctionedsimpleunitidentifier`,children:`a especificação`}),` define a seguinte lista de unidades autorizadas.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Unit`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'acre'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'bit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'byte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'celsius'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'centimeter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'day'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'degree'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fahrenheit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fluid-ounce'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'foot'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gallon'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gigabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gigabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gram'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hectare'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hour'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'inch'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilobit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilobyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilogram'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilometer'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'liter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'megabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'megabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'meter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'microsecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'mile'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'mile-scandinavian'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'millimeter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'milliliter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'millisecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'minute'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'month'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'nanosecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'ounce'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'percent'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'petabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'pound'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'second'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'stone'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'terabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'terabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'week'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'yard'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'year'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`unidades-compostas`,children:[`Unidades compostas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unidades-compostas`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Você pode especificar uma unidade `,(0,n.jsx)(r.code,{children:`X-per-Y`}),`, em que `,(0,n.jsx)(r.code,{children:`X`}),` e `,(0,n.jsx)(r.code,{children:`Y`}),` são unidades simples
autorizadas (por exemplo, `,(0,n.jsx)(r.code,{children:`kilometer-per-hour`}),`). A biblioteca escolhe o padrão
localizado mais adequado para formatar essa unidade composta.`]}),`
`,(0,n.jsxs)(r.h2,{id:`validação-do-sistema-de-numeração`,children:[`Validação do sistema de numeração`,(0,n.jsx)(r.a,{className:`header-link`,href:`#validação-do-sistema-de-numeração`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Se o valor de `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` for bem-formado, mas não tiver suporte, será usado o
sistema de numeração aceito pela localidade. Apenas identificadores de tipo Unicode
malformados geram `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`opções-que-podem-ser-chamadas`,children:[`Opções que podem ser chamadas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#opções-que-podem-ser-chamadas`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`As opções podem ser objetos de função com propriedades de formatação. O construtor lê
essas propriedades sem chamar a função.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` options `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Object`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`assign`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`maximumFractionDigits`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`NumberFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` options`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1.234`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// '1.23'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`testes-de-conformidade`,children:[`Testes de conformidade`,(0,n.jsx)(r.a,{className:`header-link`,href:`#testes-de-conformidade`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O alvo `,(0,n.jsx)(r.code,{children:`:test262`}),` do repositório executa os testes originais e verifica uma referência
explícita de falhas conhecidas. Passar nessa verificação não significa que todos os
testes passaram. Execute `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-numberformat:test262-strict`}),` para
exigir que não haja falhas. Os dois modos informam separadamente as contagens de
execuções bem-sucedidas e com falha.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Com `,(0,n.jsx)(r.code,{children:`signDisplay: "exceptZero"`}),`, NaN não tem sinal (`,(0,n.jsx)(r.code,{children:`"NaN"`}),` em inglês). A opção
`,(0,n.jsx)(r.code,{children:`signDisplay: "always"`}),` continua incluindo o sinal de mais (`,(0,n.jsx)(r.code,{children:`"+NaN"`}),`).`]}),`
`,(0,n.jsxs)(r.h3,{id:`argumentos-de-intervalo`,children:[`Argumentos de intervalo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#argumentos-de-intervalo`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatRange(start, end)`}),` e `,(0,n.jsx)(r.code,{children:`formatRangeToParts(start, end)`}),` exigem os dois extremos.
Extremos ausentes ou com valor `,(0,n.jsx)(r.code,{children:`undefined`}),` geram `,(0,n.jsx)(r.code,{children:`TypeError`}),` antes da conversão de
qualquer um dos valores. Extremos NaN geram `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Os métodos de formatação geram `,(0,n.jsx)(r.code,{children:`TypeError`}),` para valores Symbol, inclusive objetos que se
convertem em Symbol. Strings numéricas inválidas continuam sendo formatadas como NaN.`]}),`
`,(0,n.jsxs)(r.h3,{id:`validação-das-opções`,children:[`Validação das opções`,(0,n.jsx)(r.a,{className:`header-link`,href:`#validação-das-opções`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Os identificadores de unidades diferenciam maiúsculas de minúsculas: `,(0,n.jsx)(r.code,{children:`mile`}),` é válido,
mas `,(0,n.jsx)(r.code,{children:`MILE`}),` gera `,(0,n.jsx)(r.code,{children:`RangeError`}),`, mesmo quando o estilo selecionado não exibe unidades.
Incrementos de arredondamento sem suporte também geram `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`As unidades `,(0,n.jsx)(r.code,{children:`microsecond`}),` e `,(0,n.jsx)(r.code,{children:`nanosecond`}),` são aceitas, inclusive em unidades compostas e
na lista de `,(0,n.jsx)(r.code,{children:`Intl.supportedValuesOf("unit")`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Carregar os dados da localidade `,(0,n.jsx)(r.code,{children:`und`}),` preserva os dados existentes de inglês. Os padrões
da raiz permanecem separados dos padrões de cada idioma, independentemente da ordem de
registro.`]}),`
`,(0,n.jsxs)(r.h3,{id:`métodos-nativos`,children:[`Métodos nativos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#métodos-nativos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Os métodos de NumberFormat podem ser chamados, mas não instanciados com `,(0,n.jsx)(r.code,{children:`new`}),`. Eles não
têm uma propriedade `,(0,n.jsx)(r.code,{children:`prototype`}),` própria.`]}),`
`,(0,n.jsxs)(r.h3,{id:`prioridade-de-arredondamento`,children:[`Prioridade de arredondamento`,(0,n.jsx)(r.a,{className:`header-link`,href:`#prioridade-de-arredondamento`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`roundingPriority`}),` compara a precisão do arredondamento antes da remoção dos zeros
finais. Com `,(0,n.jsx)(r.code,{children:`minimumSignificantDigits: 2`}),` e `,(0,n.jsx)(r.code,{children:`minimumFractionDigits: 2`}),`, a formatação de
`,(0,n.jsx)(r.code,{children:`1`}),` produz `,(0,n.jsx)(r.code,{children:`"1.0"`}),` para `,(0,n.jsx)(r.code,{children:`"morePrecision"`}),` e `,(0,n.jsx)(r.code,{children:`"1.00"`}),` para `,(0,n.jsx)(r.code,{children:`"lessPrecision"`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`validação-do-receptor`,children:[`Validação do receptor`,(0,n.jsx)(r.a,{className:`header-link`,href:`#validação-do-receptor`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Os métodos de formatação exigem um receptor NumberFormat inicializado. Objetos simples,
objetos que herdam de NumberFormat.prototype e proxies de instâncias geram `,(0,n.jsx)(r.code,{children:`TypeError`}),`
antes da conversão dos argumentos. Alterar o protótipo de uma instância real não remove
sua marca interna.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` retorna as propriedades na ordem da especificação, inclusive
`,(0,n.jsx)(r.code,{children:`roundingPriority`}),` antes de `,(0,n.jsx)(r.code,{children:`trailingZeroDisplay`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`A seleção interna de plural usa opções com protótipo nulo para impedir que getters de
opções herdados afetem NumberFormat ou os consumidores de RelativeTimeFormat que o
utilizam.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`useGrouping: "auto"`}),` respeita o mínimo de dígitos de agrupamento do CLDR. Números de
quatro dígitos em polonês continuam sem agrupamento. O valor `,(0,n.jsx)(r.code,{children:`"always"`}),` continua
solicitando o agrupamento.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Os dados de localidade registram as variantes de conteúdo padrão do CLDR, como `,(0,n.jsx)(r.code,{children:`en-US`}),`
para inglês. Carregar dados regionais preserva os dados de idioma carregados
explicitamente.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Intervalos numéricos preservam os separadores específicos de cada localidade. Os afixos
compartilhados recebem o rótulo `,(0,n.jsx)(r.code,{children:`shared`}),` de `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`. Sinais distintos nos
extremos permanecem separados.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Intervalos cujos extremos têm formatação idêntica usam um sinal de aproximação adequado
à localidade, por exemplo, `,(0,n.jsx)(r.code,{children:`~$3`}),` em inglês. Sua posição segue o padrão de sinais da
localidade.`]}),`
`,(0,n.jsx)(r.p,{children:`Extremos com sinais iguais podem compartilhar um afixo de moeda ou unidade no intervalo.
Sinais diferentes permanecem separados.`}),`
`,(0,n.jsxs)(r.h2,{id:`pré-processamento-dos-padrões-de-localidade`,children:[`Pré-processamento dos padrões de localidade`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pré-processamento-dos-padrões-de-localidade`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Os bundles de localidade gerados incluem padrões numéricos preparados e compartilhados
com o SDK em Rust. Os dados de localidade existentes sem padrões preparados continuam
sendo aceitos por `,(0,n.jsx)(r.code,{children:`NumberFormat.__addLocaleData()`}),`. As importações por localidade
continuam compatíveis com tree-shaking.`]}),`
`,(0,n.jsxs)(r.h2,{id:`extensão-do-hermes-em-rust`,children:[`Extensão do Hermes em Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#extensão-do-hermes-em-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O crate experimental `,(0,n.jsx)(r.code,{children:`formatjs_intl_numberformat`}),` implementa formatação, partes,
intervalos e opções resolvidas com os mesmos dados gerados do CLDR que o polyfill
TypeScript. Aceita os estilos decimal, percentual, monetário e de unidade, inclusive com
notação compacta, científica e de engenharia.`]}),`
`,(0,n.jsxs)(r.p,{children:[`O `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK Hermes Intl`}),` compila os dados de localidade
selecionados em Rust. Para provedores Rust personalizados, compile
`,(0,n.jsx)(r.code,{children:`//crates/intl_numberformat:locale_data`}),` e use `,(0,n.jsx)(r.code,{children:`Registry::add_locale_data`}),`. Sem
compilação, o registro começa vazio. Os formatadores existentes mantêm seus registros de
localidade quando se registra um pacote substituto. A função `,(0,n.jsx)(r.code,{children:`add_unit_data`}),` atualiza
explicitamente os padrões compartilhados de unidades.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Registry::create`}),` aceita tags de localidade e opções tipadas. Os métodos de formatação
aceitam as strings normalizadas de ToIntlMathematicalValue do ambiente, preservando os
valores inteiros exatos de BigInt. A fachada do Hermes cuida da coerção observável em
JavaScript e da ordem dos getters de opções. A ABI C que detém os dados captura a
resolução de localidade separadamente das opções de formatação posteriores, preservando
as instâncias existentes mesmo quando o registro é substituído ou destruído. Vincule o
alvo `,(0,n.jsx)(r.code,{children:`:numberformat`}),` do SDK e chame `,(0,n.jsx)(r.code,{children:`formatjs::installNumberFormat`}),` após a canonização.
Para a configuração pré-compilada, use `,(0,n.jsx)(r.code,{children:`js/38-IntlNumberFormat.js`}),` e a sobrecarga do
instalador que recebe o objeto de configuração. Para substituições explícitas em tempo
de execução, use `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.__addLocaleData(jsonText)`}),`. Como elas têm regras de
plural próprias, não é necessário instalar PluralRules em JS. O SDK inclui bibliotecas
para Linux/macOS, cabeçalhos públicos, o código-fonte do adaptador e um teste de fumaça
tipado com um consumidor independente. Consulte o
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`guia do SDK do Hermes`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Os expoentes científicos usam dígitos localizados, independentemente dos incrementos de
arredondamento da mantissa. Quando falta a tradução do nome de uma moeda, usa-se o
código da moeda.`}),`
`,(0,n.jsxs)(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,(0,n.jsx)(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operação`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação decimal`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,599,170`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,587,734`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,831,639`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,485,792`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,448,501`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`830,322`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`585,925`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`584,530`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`63,138`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`621,251`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`627,891`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`55,439`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Valores de tempo x60`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`79,629`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`80,705`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`98,065`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação monetária`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,212,590`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,200,218`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,460,517`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de unidade`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`847,284`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`510,565`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,103,808`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação percentual`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,484,939`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,473,882`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,439,826`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação científica`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`821,324`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`831,359`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,729,988`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação compacta`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`320,403`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`271,129`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,385,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de dígitos significativos`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`728,792`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`760,763`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,430,845`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Construção + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`414,271`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`388,558`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`212,664`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operação do núcleo Rust`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação decimal`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.430`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,326,815`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.409`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,442,026`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.035`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`966,362`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.950`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,052,147`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Valores de tempo x60`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`14.991`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`66,706`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação monetária`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.675`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,480,993`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de unidade`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.022`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`978,777`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação percentual`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.549`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,820,686`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação científica`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.565`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,770,631`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação compacta`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.717`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,394,030`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de dígitos significativos`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.483`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,068,331`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Construção + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.057`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`945,655`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};