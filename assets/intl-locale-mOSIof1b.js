import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Um polyfill/ponyfill para Intl.Locale testado pela `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`suíte oficial de testes de conformidade ECMAScript`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-locale`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-locale.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-locale`,alt:`tamanho`})]}),`
`,n.jsxs(r.h2,{id:`conformidade-com-a-especificação-ecma-402`,children:[`Conformidade com a especificação ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#conformidade-com-a-especificação-ecma-402`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este pacote implementa `,n.jsx(r.code,{children:`Intl.Locale`}),`. Consulte o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),` para cobertura testada e limitações conhecidas.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`-u-kn-false`}),` define `,n.jsx(r.code,{children:`numeric`}),` como `,n.jsx(r.code,{children:`false`}),`; a comparação de extensões segue
`,n.jsx(r.a,{href:`https://tc39.es/ecma262/#sec-samevalue`,children:`ECMA-262 §7.2.9 SameValue`}),`.`]}),`
`,n.jsxs(r.h3,{id:`-recursos-implementados`,children:[`✅ Recursos implementados`,n.jsx(r.a,{className:`header-link`,href:`#-recursos-implementados`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`propriedades-principais`,children:[`Propriedades principais`,n.jsx(r.a,{className:`header-link`,href:`#propriedades-principais`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`baseName`})}),` - Localidade base sem extensões (por exemplo, "en-US")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`language`})}),` - Subtag de idioma (por exemplo, "en")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`script`})}),` - Subtag de script (por exemplo, "Latn")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`region`})}),` - Subtag de região (por exemplo, "US")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`calendar`})}),` - Identificador de calendário (por exemplo, "gregory")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`collation`})}),` - Identificador de ordenação (por exemplo, "emoji")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`hourCycle`})}),` - Ciclo horário (por exemplo, "h12", "h23")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` - Sistema de numeração (por exemplo, "latn")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numeric`})}),` - Flag de ordenação numérica`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`caseFirst`})}),` - Define se maiúsculas ou minúsculas vêm primeiro na ordenação`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`métodos-principais`,children:[`Métodos principais`,n.jsx(r.a,{className:`header-link`,href:`#métodos-principais`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`maximize()`})}),` - Adiciona subtags prováveis (por exemplo, "en" → "en-Latn-US")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`minimize()`})}),` - Remove subtags prováveis (por exemplo, "en-Latn-US" → "en")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`toString()`})}),` - Retorna a string completa da localidade`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getCalendars()`})}),` - Retorna os calendários suportados para a localidade`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getCollations()`})}),` - Retorna as ordenações suportadas para a localidade`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getHourCycles()`})}),` - Retorna os ciclos horários suportados para a localidade`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getNumberingSystems()`})}),` - Retorna os sistemas de numeração suportados para a localidade`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getTimeZones()`})}),` - Retorna os fusos horários suportados para a região da localidade`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getTextInfo()`})}),` - Retorna informações de direcionalidade do texto`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getWeekInfo()`})}),` - Retorna informações relacionadas à semana`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`exemplo-de-uso`,children:[`Exemplo de uso`,n.jsx(r.a,{className:`header-link`,href:`#exemplo-de-uso`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`importação-global`,children:[`Importação global`,n.jsx(r.a,{className:`header-link`,href:`#importação-global`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Create locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` locale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`region`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "US"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`baseName`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en-US"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// With Unicode extensions`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` localeWithExt `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US-u-ca-buddhist-nu-thai'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`localeWithExt`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`calendar`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "buddhist"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`localeWithExt`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`numberingSystem`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "thai"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Maximize/minimize`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` minimal `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` maximized `,n.jsx(r.span,{className:`token operator`,children:`=`}),` minimal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`maximize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`maximized`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en-Latn-US"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` full `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-Latn-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` minimized `,n.jsx(r.span,{className:`token operator`,children:`=`}),` full`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`minimize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`minimized`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Get locale capabilities`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getCalendars`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["gregory"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getNumberingSystems`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["latn"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getHourCycles`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["h12"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getTimeZones`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["America/Adak", "America/Anchorage", ...]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Text and week info`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getTextInfo`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// {direction: "ltr"}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getWeekInfo`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// {firstDay: 7, weekend: [6, 7]}`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`A importação global não inclui declarações de tipo TypeScript.
Para projetos TypeScript, recomendamos usar importações de módulos ES.`}),n.jsx(r.p,{children:`Se você optar por usar a importação global, para evitar erros de tipo, precisará incluir manualmente os arquivos de declaração de tipo correspondentes (.d.ts) no seu projeto.`})]}),`
`,n.jsxs(r.h4,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Locale`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Create locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` locale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Locale`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-locale
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-locale
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-locale
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`requisitos`,children:[`Requisitos`,n.jsx(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` ou `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`polyfill`})]}),`
`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`via-polyfill-fastlyio`,children:[`Via polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#via-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Você pode usar o `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`Construtor de URL do polyfill-fastly.io`}),` para criar uma tag script de polyfill para `,n.jsx(r.code,{children:`Intl.Locale`}),`. Por exemplo:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.Locale & its dependencies -->`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.Locale`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`simples`,children:[`Simples`,n.jsx(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,n.jsx(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This platform already supports Intl.Locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Quando este pacote instala `,n.jsx(r.code,{children:`Intl.Locale`}),`, ele também conecta valores Locale a
`,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),`. Se o canonizador instalado não conseguir reconhecer
os slots privados de Locale do FormatJS, a instalação o substitui pelo canonizador
do FormatJS importado. Valores Locale nativos criados antes da substituição continuam
sendo reconhecidos. Importar apenas o ponyfill `,n.jsx(r.code,{children:`Locale`}),` preserva as APIs globais nativas.`]}),`
`,n.jsxs(r.h2,{id:`testes`,children:[`Testes`,n.jsx(r.a,{className:`header-link`,href:`#testes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O alvo Bazel `,n.jsx(r.code,{children:`:test262`}),` executa a suíte original e compara os resultados com uma lista revisada de falhas conhecidas. Passar nessa verificação não significa que todos os testes passaram. Consulte o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),`; execute `,n.jsx(r.code,{children:`bazel test //packages/intl-locale:test262-strict`}),` para exigir zero falhas.`]}),`
`,n.jsxs(r.p,{children:[`A cobertura de Locale Info inclui ordem dos critérios de ordenação, valores padrão dos formatadores, metadados
de direção da escrita e aliases de extensões Unicode. A suíte isolada exercita a
instalação de Locale, incluindo sua conexão com o canonizador.
`,n.jsx(r.code,{children:`bazel test //tools/test262:combined-locale`}),` instala todos os polyfills do FormatJS para
verificar o comportamento deles em conjunto.`]}),`
`,n.jsxs(r.h2,{id:`opções-de-dia-da-semana-e-numéricas`,children:[`Opções de dia da semana e numéricas`,n.jsx(r.a,{className:`header-link`,href:`#opções-de-dia-da-semana-e-numéricas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`firstDayOfWeek`}),` aceita identificadores de tipo Unicode, como `,n.jsx(r.code,{children:`mon`}),`. As strings numéricas
`,n.jsx(r.code,{children:`0`}),` e `,n.jsx(r.code,{children:`7`}),` tornam-se `,n.jsx(r.code,{children:`sun`}),`; de `,n.jsx(r.code,{children:`1`}),` a `,n.jsx(r.code,{children:`6`}),` tornam-se de `,n.jsx(r.code,{children:`mon`}),` a `,n.jsx(r.code,{children:`sat`}),`.
A palavra-chave numérica Unicode vazia em `,n.jsx(r.code,{children:`en-u-kn`}),` define `,n.jsx(r.code,{children:`numeric`}),` como `,n.jsx(r.code,{children:`true`}),`.`]}),`
`,n.jsxs(r.h2,{id:`compatibilidade-de-informações-da-semana`,children:[`Compatibilidade de informações da semana`,n.jsx(r.a,{className:`header-link`,href:`#compatibilidade-de-informações-da-semana`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getWeekInfo()`}),` segue o rascunho atual da ECMA-402: `,n.jsx(r.code,{children:`{firstDay, weekend}`}),` com
números de dias da semana ISO (segunda-feira = 1, domingo = 7) e um novo array de fim de semana a cada chamada.
`,n.jsx(r.strong,{children:`Alteração incompatível:`}),` a propriedade `,n.jsx(r.code,{children:`minimalDays`}),` da proposta anterior foi removida.
Consumidores que calculam números de semana locais devem obter esse valor separadamente.
Os dados de semana respeitam sobrescritas de região `,n.jsx(r.code,{children:`rg`}),` disponíveis, preferências de subdivisão `,n.jsx(r.code,{children:`sd`}),`
quando nenhuma região é explícita e sobrescritas reconhecidas de primeiro dia `,n.jsx(r.code,{children:`fw`}),`.`]}),`
`,n.jsxs(r.h3,{id:`validação-do-receptor`,children:[`Validação do receptor`,n.jsx(r.a,{className:`header-link`,href:`#validação-do-receptor`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Getters e métodos de Locale exigem uma instância genuína e inicializada de Locale.
Objetos que herdam de `,n.jsx(r.code,{children:`Locale.prototype`}),` e proxies em torno de instâncias Locale
lançam `,n.jsx(r.code,{children:`TypeError`}),`. Chamadas que falham não concedem ao receptor uma marca Locale.`]}),`
`,n.jsxs(r.p,{children:[`Tags de localidade em objeto usam coerção padrão para string, incluindo `,n.jsx(r.code,{children:`Symbol.toPrimitive`}),`
com a dica de string e a alternativa comum `,n.jsx(r.code,{children:`valueOf`}),`. Objetos chamáveis são
aceitos; valores primitivos que não sejam strings são rejeitados.`]}),`
`,n.jsxs(r.p,{children:[`A opção `,n.jsx(r.code,{children:`variants`}),` do construtor substitui subtags de variante existentes enquanto
preserva extensões. Variantes vazias, malformadas ou duplicadas lançam `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsx(r.p,{children:`Tags de localidade são canonizadas antes que as sobrescritas do construtor sejam aplicadas, de modo que
a resolução de aliases usa o contexto original de idioma e script.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`minimize()`}),` testa reduções da localidade maximizada, preservando variantes e
extensões. Por exemplo, `,n.jsx(r.code,{children:`und-Thai`}),` minimiza para `,n.jsx(r.code,{children:`th`}),` e `,n.jsx(r.code,{children:`zh-Hant`}),` para `,n.jsx(r.code,{children:`zh-TW`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Preferências de calendário e ciclo horário respeitam dados disponíveis de sobrescrita `,n.jsx(r.code,{children:`rg`}),`, depois a
região explícita, subdivisão `,n.jsx(r.code,{children:`sd`}),`, região provável e alternativa global. Uma sobrescrita
sem dados recorre à região preferida comum.`]}),`
`,n.jsxs(r.p,{children:[`Getters de opções de Locale expõem valores Unicode canônicos, consistentes com a
tag serializada. Por exemplo, a opção de calendário `,n.jsx(r.code,{children:`islamicc`}),` resolve para `,n.jsx(r.code,{children:`islamic-civil`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`maximize()`}),` preserva os componentes fornecidos e deixa tags sem correspondência inalteradas.
Ele busca apenas candidatos de subtags prováveis para o idioma solicitado.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getCollations()`}),` filtra candidatos globais por meio da localidade solicitada. Uma
extensão `,n.jsx(r.code,{children:`co`}),` explícita retorna esse valor; uma localidade sem correspondência retorna
`,n.jsx(r.code,{children:`emoji`}),` e `,n.jsx(r.code,{children:`eor`}),`.`]}),`
`,n.jsxs(r.h2,{id:`alterações-nas-informações-de-localidade`,children:[`Alterações nas informações de localidade`,n.jsx(r.a,{className:`header-link`,href:`#alterações-nas-informações-de-localidade`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getTextInfo()`}),` segue os metadados de script. Extensões Unicode não alteram a
direção; scripts desconhecidos ou sem orientação retornam `,n.jsx(r.code,{children:`{direction: undefined}`}),`.
Consumidores devem tratar essa possibilidade.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getNumberingSystems()`}),` retorna um sistema padrão para a localidade correspondente de
`,n.jsx(r.code,{children:`Intl.NumberFormat`}),`, a menos que uma extensão `,n.jsx(r.code,{children:`nu`}),` explícita o restrinja.
Sem uma localidade de formatador correspondente, ele retorna `,n.jsx(r.code,{children:`['latn']`}),`.`]}),`
`,n.jsxs(r.h2,{id:`extensão-hermes-em-rust`,children:[`Extensão Hermes em Rust`,n.jsx(r.a,{className:`header-link`,href:`#extensão-hermes-em-rust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O SDK do Hermes inclui uma implementação em Rust de `,n.jsx(r.code,{children:`Intl.Locale`}),`. Compile o arquivo
no Linux, extraia-o e vincule seu alvo Bazel `,n.jsx(r.code,{children:`:locale`}),` junto com o runtime
Hermes. Consulte `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`instalação do SDK`}),`
e o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`exemplo independente`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/canonical_locales.h>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/supported_values.h>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/intl_locale.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installCanonicalLocales`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Install any trusted formatter backends here.`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installLocale`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installCanonicalLocales`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),` `,n.jsx(r.span,{className:`token comment`,children:`// Capture the new Locale brand.`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Para inicialização somente com bytecode, compile `,n.jsx(r.code,{children:`js/extensions.js`}),` do SDK e passe seu
objeto de configuração avaliado como segundo argumento para cada instalador. A integração core/contrib
usa `,n.jsx(r.code,{children:`js/32-IntlLocale.js`}),` e registro explícito em C++.`]}),`
`,n.jsxs(r.p,{children:[`O Rust mantém a posse dos registros de Locale até que suas instâncias JS sejam coletadas. Os metadados
de preferência são estáticos; capacidades de sistema de numeração e ordenação são consultadas no
momento da chamada do método. Instâncias existentes enxergam dados de localidade de formatadores carregados posteriormente.
Sem suporte de formatador, sistemas de numeração recorrem a `,n.jsx(r.code,{children:`latn`}),` e ordenações
a `,n.jsx(r.code,{children:`emoji`}),`/`,n.jsx(r.code,{children:`eor`}),`; restrições explícitas de `,n.jsx(r.code,{children:`nu`}),`/`,n.jsx(r.code,{children:`co`}),` continuam valendo.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getTimeZones()`}),` retorna identificadores canônicos únicos de fuso horário. Aliases
obsoletos de território usam alternativa por idioma provável: `,n.jsx(r.code,{children:`hye-Latn-SU`}),` canoniza para
`,n.jsx(r.code,{children:`hy-Latn-AM`}),` mesmo sem uma entrada de subtag provável `,n.jsx(r.code,{children:`hy-Latn`}),`.`]}),`
`,n.jsxs(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,n.jsx(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Medido em 2026-10-31 em um Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2; revisão `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`153,508`}),n.jsx(r.td,{style:{textAlign:`right`},children:`212,989`}),n.jsx(r.td,{style:{textAlign:`right`},children:`495,987`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`maximize`}),n.jsx(r.td,{style:{textAlign:`right`},children:`129,910`}),n.jsx(r.td,{style:{textAlign:`right`},children:`167,115`}),n.jsx(r.td,{style:{textAlign:`right`},children:`926,798`})]})]})]}),`
`,n.jsxs(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares, todas as APIs Intl do FormatJS estão instaladas.
O carregamento de módulos e o registro de dados são excluídos. As linhas de construção incluem
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Estes são microbenchmarks em desktop; dados de localidade nativos podem
diferir. O símbolo † indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Consulte `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, comandos e resultados brutos`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação do núcleo Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.168`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,948,875`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`maximize`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.218`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,578,961`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Mesma máquina e revisão do código-fonte, build Rust otimizado, sete rodadas após aquecimento.
Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com JS. As entradas são strings Rust ou sequências UTF-16
preparadas previamente. Diferenças nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};