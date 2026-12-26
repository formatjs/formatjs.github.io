import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Um dos nossos objetivos é oferecer aos desenvolvedores acesso às APIs Intl mais recentes da ECMA-402. Por isso, a suíte FormatJS também fornece diversos polyfills de alta qualidade que são totalmente testados usando a `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`suíte oficial de testes de conformidade ECMAScript`}),`.`]}),`
`,n.jsx(r.p,{children:`Nossa lista atual de polyfills inclui:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),` para datas, horários, calendários e fusos horários`]}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),` (ES2020)`]}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),` (ES2020)`]}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/polyfills.svg`,alt:`Hierarquia de polyfills`})}),`
`,n.jsxs(r.h1,{id:`dados-de-localidade`,children:[`Dados de localidade`,n.jsx(r.a,{className:`header-link`,href:`#dados-de-localidade`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Os dados dos polyfills usam o `,n.jsx(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),`.
DateTimeFormat, NumberFormat, DisplayNames, ListFormat e RelativeTimeFormat
fornecem 657 arquivos de dados de localidade. Em comparação com o CLDR 48.2, cinco localidades foram adicionadas
e 114 foram removidas no upstream; importações de localidades removidas, como `,n.jsx(r.code,{children:`locale-data/aa`}),`,
não estão mais disponíveis. Verifique os arquivos de dados de localidade disponíveis ao atualizar.
Nomes localizados e padrões de formatação também podem mudar entre versões do CLDR.`]}),`
`,n.jsx(r.p,{children:`Os scripts de localidade registram os dados imediatamente quando o polyfill está instalado ou os colocam
em fila até a instalação. Cada script inclui seu payload uma única vez e mantém variáveis temporárias
com escopo isolado, permitindo que múltiplos scripts de localidade sejam carregados juntos.`}),`
`,n.jsxs(r.h1,{id:`entradas-numéricas`,children:[`Entradas numéricas`,n.jsx(r.a,{className:`header-link`,href:`#entradas-numéricas`,children:`#`})]}),`
`,n.jsx(r.p,{children:`DateTimeFormat, RelativeTimeFormat, campos de duração e opções numéricas usam
a conversão para Number definida pelo ECMAScript e rejeitam entradas BigInt. Os valores de formatação de NumberFormat e
PluralRules oferecem suporte a BigInt por meio de sua conversão separada de
valor matemático.`}),`
`,n.jsxs(r.h1,{id:`integração-com-polyfill-fastlyio`,children:[`Integração com polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#integração-com-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Para casos de uso básicos, recomendamos usar o `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` ou o `,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),` para gerar o bundle de polyfills, pois eles resolvem automaticamente as dependências acima para você.`]}),`
`,n.jsxs(r.h2,{id:`testes-de-conformidade`,children:[`Testes de conformidade`,n.jsx(r.a,{className:`header-link`,href:`#testes-de-conformidade`,children:`#`})]}),`
`,n.jsx(r.p,{children:`O repositório executa o Test262 tanto com cada polyfill instalado individualmente quanto
com todos os doze instalados juntos. Os testes combinados cobrem interações que um
teste isolado poderia delegar às implementações nativas de Intl.`}),`
`,n.jsxs(r.p,{children:[`Execute `,n.jsx(r.code,{children:`bazel test //tools/test262:combined`}),` para executar as verificações de regressão combinadas.
Uma linha de base de falhas revisada não equivale a conformidade total; use o alvo
`,n.jsx(r.code,{children:`test262-strict`}),` de um pacote ou `,n.jsx(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),` para uma
verificação de zero falhas. As contagens e falhas restantes são acompanhadas em
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:n.jsx(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),`.`]}),`
`,n.jsx(r.p,{children:`As suítes combinadas usam quatro processos de teste em paralelo com reservas de CPU correspondentes. Isso
mantém a execução da suíte completa dentro dos limites de tempo de CI, preservando o isolamento
por processo de cada teste e a seleção completa de testes.`}),`
`,n.jsx(r.p,{children:`Os prelúdios do Test262 carregam fixtures compartilhados de localidade para os metadados de localidade do upstream,
incluindo dependências usadas quando todos os polyfills estão instalados juntos.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};