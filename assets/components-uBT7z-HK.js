import{n as e,t}from"./index-D1e9SPbK.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`O React Intl possui um conjunto de componentes React que fornecem uma maneira declarativa de configurar um contexto de i18n e formatar datas, números e strings para exibição em uma interface web. Os componentes renderizam elementos React com base na `,n.jsx(r.a,{href:`api`,children:`API`}),` imperativa do React Intl.`]}),`
`,n.jsxs(r.h2,{id:`por-que-componentes`,children:[`Por que componentes?`,n.jsx(r.a,{className:`header-link`,href:`#por-que-componentes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Além de oferecer uma maneira idiomática em React de integrar internacionalização a uma aplicação React, os componentes `,n.jsx(r.code,{children:`<Formatted*>`}),` trazem vantagens em relação a usar sempre a API imperativa diretamente:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Renderizam elementos React que se compõem perfeitamente com outros componentes React.`}),`
`,n.jsxs(r.li,{children:[`Oferecem suporte à formatação de strings/mensagens em texto rico no `,n.jsx(r.code,{children:`<FormattedMessage>`}),`.`]}),`
`,n.jsxs(r.li,{children:[`Implementam recursos avançados como a atualização ao longo do tempo do `,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),`.`]}),`
`,n.jsx(r.li,{children:`Fornecem definições de tipos TypeScript.`}),`
`]}),`
`,n.jsxs(r.h2,{id:`intlprovider`,children:[`IntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O React Intl usa o padrão provider para definir o escopo de um contexto de i18n para uma árvore de componentes. Isso permite que configurações como a localidade atual e o conjunto de strings/mensagens traduzidas sejam fornecidas na raiz de uma árvore de componentes e disponibilizadas aos componentes `,n.jsx(r.code,{children:`<Formatted*>`}),`. É o mesmo conceito que frameworks Flux como `,n.jsx(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` usam para fornecer acesso a uma store em uma árvore de componentes.`]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[`Todas as aplicações que usam React Intl devem usar o componente `,n.jsx(r.code,{children:`<IntlProvider>`}),` ou `,n.jsx(r.code,{children:`<RawIntlProvider>`}),`.`]})}),`
`,n.jsx(r.p,{children:`Este componente é usado para configurar o contexto de i18n de uma árvore. Normalmente, este componente envolve o componente raiz de uma aplicação para que toda a aplicação fique dentro do contexto de i18n configurado. A seguir estão as props de configuração de i18n que podem ser definidas:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formats`,n.jsx(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` MessageFormatElement`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultFormats`,n.jsx(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  textComponent`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ComponentType `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token keyword`,children:`keyof`}),` React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token constant`,children:`JSX`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntrinsicElements
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  wrapRichTextChunksInFragment`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`boolean`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultRichTextElements`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` FormatXMLElementFn`,n.jsx(r.span,{className:`token operator`,children:`<`}),`React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ReactNode`,n.jsx(r.span,{className:`token operator`,children:`>>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`onError`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`err`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token keyword`,children:`void`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`locale-formats-e-messages`,children:[`locale, formats e messages`,n.jsx(r.a,{className:`header-link`,href:`#locale-formats-e-messages`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Essas propriedades definem a localidade atual do usuário, os formatos e as mensagens usados para renderizar a aplicação. Já `,n.jsx(r.code,{children:`defaultLocale`}),` e `,n.jsx(r.code,{children:`defaultFormats`}),` servem como alternativa ou durante o desenvolvimento e representam o padrão da aplicação. Note que não existe `,n.jsx(r.code,{children:`defaultMessages`}),`, pois cada `,n.jsx(r.a,{href:`#descritor-de-mensagem`,children:`Descritor de mensagem`}),` fornece uma `,n.jsx(r.code,{children:`defaultMessage`}),`.`]}),`
`,n.jsxs(r.h3,{id:`defaultlocale-e-defaultformats`,children:[`defaultLocale e defaultFormats`,n.jsx(r.a,{className:`header-link`,href:`#defaultlocale-e-defaultformats`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Localidade e formatos padrão para quando uma mensagem não está traduzida (ausente em `,n.jsx(r.code,{children:`messages`}),`). `,n.jsx(r.code,{children:`defaultLocale`}),` deve ser a localidade em que as mensagens padrão são declaradas no campo `,n.jsx(r.code,{children:`defaultMessage`}),`, de modo que uma frase seja coerente em uma única localidade. Sem `,n.jsx(r.code,{children:`defaultLocale`}),` e/ou se ela estiver configurada incorretamente, você pode enfrentar cenários em que uma frase está em inglês, mas a data/hora incorporada está em espanhol.`]}),`
`,n.jsxs(r.h3,{id:`textcomponent`,children:[`textComponent`,n.jsx(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Fornece uma maneira de configurar o wrapper padrão dos componentes `,n.jsx(r.code,{children:`<Formatted*>`}),` do React Intl. Se não for especificado, `,n.jsx(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:n.jsx(r.code,{children:`<React.Fragment>`})}),` é usado. Antes da V3, `,n.jsx(r.code,{children:`span`}),` era usado; consulte o `,n.jsx(r.a,{href:`upgrade-guide-3.x`,children:`guia de migração`}),` para mais informações.`]}),`
`,n.jsxs(r.h3,{id:`onerror`,children:[`onError`,n.jsx(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Permite que o usuário forneça um manipulador de erros personalizado. Por padrão, as mensagens de erro são registradas usando `,n.jsx(r.code,{children:`console.error`}),` se `,n.jsx(r.code,{children:`NODE_ENV`}),` não estiver definido como `,n.jsx(r.code,{children:`production`}),`.`]}),`
`,n.jsxs(r.h3,{id:`onwarn`,children:[`onWarn`,n.jsx(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Permite que o usuário forneça um manipulador de avisos personalizado. Por padrão, as mensagens de aviso são registradas usando `,n.jsx(r.code,{children:`console.warn`}),` se `,n.jsx(r.code,{children:`NODE_ENV`}),` não estiver definido como `,n.jsx(r.code,{children:`production`}),`.`]}),`
`,n.jsxs(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,n.jsx(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ao formatar uma mensagem de texto rico, a saída produzida é do tipo `,n.jsx(r.code,{children:`Array<string | React.ReactElement>`}),`, o que dispara um erro de chave. Essa opção envolve a saída em um único `,n.jsx(r.code,{children:`React.Fragment`}),` para suprimir esse erro.`]}),`
`,n.jsxs(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,n.jsx(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Um mapa de tags para funções de formatação de texto rico. O objetivo é fornecer uma maneira centralizada de formatar tags comuns como `,n.jsx(r.code,{children:`<b>`}),`, `,n.jsx(r.code,{children:`<p>`}),`... ou impor um determinado Design System na base de código (por exemplo, `,n.jsx(r.code,{children:`<a>`}),` ou `,n.jsx(r.code,{children:`<button>`}),` padronizados...). Veja `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),` para mais contexto.`]}),`
`,n.jsxs(r.p,{children:[`Essas props de configuração são combinadas com as props específicas do componente `,n.jsx(r.code,{children:`<IntlProvider>`}),`:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Por fim, elementos filhos `,n.jsx(r.em,{children:`devem`}),` ser fornecidos ao `,n.jsx(r.code,{children:`<IntlProvider>`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`createRoot`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-dom/client'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`App`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDate`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`year`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`numeric`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`month`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`long`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`day`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`numeric`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`weekday`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`long`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`createRoot`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token dom variable`,children:`document`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getElementById`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'container'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`!`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`render`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`locale`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token dom variable`,children:`navigator`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`App`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`importantDate`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1459913574887`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Supondo que `,n.jsx(r.code,{children:`navigator.language`}),` seja `,n.jsx(r.code,{children:`"fr"`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este é o objeto `,n.jsx(r.code,{children:`React.Context.Provider`}),` subjacente usado pelo `,n.jsx(r.code,{children:`IntlProvider`}),`. Ele pode ser usado em conjunto com `,n.jsx(r.code,{children:`createIntl`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// This is optional but highly recommended`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// since it prevents memory leak`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` cache `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntlCache`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'fr-FR'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` cache`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Pass it to IntlProvider`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`foo`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`formatteddate`,children:[`FormattedDate`,n.jsx(r.a,{className:`header-link`,href:`#formatteddate`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Os componentes de data/hora, partes e intervalos aceitam `,n.jsx(r.a,{href:`./api#entradas-temporal`,children:`entradas Temporal`}),`
quando o formatador do runtime oferece suporte a elas.`]}),`
`,n.jsxs(r.p,{children:[`Este componente usa as APIs `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdate`,children:n.jsx(r.code,{children:`formatDate`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` e possui `,n.jsx(r.code,{children:`props`}),` que correspondem às `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` especificadas acima.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Por padrão, `,n.jsx(r.code,{children:`<FormattedDate>`}),` renderiza a data formatada em um `,n.jsx(r.code,{children:`<React.Fragment>`}),`. Se precisar personalizar a renderização, você pode envolvê-lo em outro elemento React (recomendado) ou passar uma função como filho.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo com opções:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`suporte em navegadores`,children:n.jsxs(r.p,{children:[`Isso requer
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
que não está disponível em navegadores mais antigos. Use nosso
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` se precisar oferecer suporte a
eles.`]})}),`
`,n.jsxs(r.p,{children:[`Este componente oferece mais personalização ao `,n.jsx(r.code,{children:`FormattedDate`}),`, permitindo que uma função filha acesse as partes subjacentes da data formatada. As partes disponíveis estão listadas `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`aqui`})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateParts
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedDateParts>
`})}),`
`,n.jsxs(r.h2,{id:`formattedtime`,children:[`FormattedTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedtime`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este componente usa as APIs `,n.jsx(r.a,{href:`/docs/react-intl/api#formattime`,children:n.jsx(r.code,{children:`formatTime`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` e possui `,n.jsx(r.code,{children:`props`}),` que correspondem às `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` especificadas acima, com os seguintes valores padrão:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Por padrão, `,n.jsx(r.code,{children:`<FormattedTime>`}),` renderiza a hora formatada em um `,n.jsx(r.code,{children:`React.Fragment`}),`. Se precisar personalizar a renderização, você pode envolvê-lo em outro elemento React (recomendado) ou passar uma função como filho.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`suporte em navegadores`,children:n.jsxs(r.p,{children:[`Isso requer
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
que não está disponível em navegadores mais antigos. Use nosso
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` se precisar oferecer suporte a
eles.`]})}),`
`,n.jsxs(r.p,{children:[`Este componente oferece mais personalização ao `,n.jsx(r.code,{children:`FormattedTime`}),`, permitindo que uma função filha acesse as partes subjacentes da data formatada. As partes disponíveis estão listadas `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`aqui`})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTimeParts value={new Date(1459832991883)}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedTimeParts>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddatetimerange`,children:[`FormattedDateTimeRange`,n.jsx(r.a,{className:`header-link`,href:`#formatteddatetimerange`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`suporte em navegadores`,children:n.jsxs(r.p,{children:[`Isso requer a API de estágio 3
`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`,
que tem suporte limitado em navegadores. Use nosso
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` se planeja oferecer suporte a
eles.`]})}),`
`,n.jsxs(r.p,{children:[`Este componente usa as APIs `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:n.jsx(r.code,{children:`formatDateTimeRange`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` e possui `,n.jsx(r.code,{children:`props`}),` que correspondem às `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` especificadas acima`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    from`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    to`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Por padrão, `,n.jsx(r.code,{children:`<FormattedDateTimeRange>`}),` renderiza o intervalo formatado em um `,n.jsx(r.code,{children:`React.Fragment`}),`. Se precisar personalizar a renderização, você pode envolvê-lo em outro elemento React (recomendado) ou passar uma função como filho.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`suporte em navegadores`,children:n.jsxs(r.p,{children:[`Isso requer
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`,
que tem suporte limitado em navegadores. Use nosso
`,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`polyfill`}),` se planeja oferecer
suporte a eles.`]})}),`
`,n.jsxs(r.p,{children:[`Este componente usa a API `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),` e possui `,n.jsx(r.code,{children:`props`}),` que correspondem às seguintes opções de formatação relativa:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  numeric`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'always'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'auto'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  style`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Tipos de props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    unit`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Unit`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Por padrão, `,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),` renderiza o tempo relativo formatado em um `,n.jsx(r.code,{children:`React.Fragment`}),`. Se precisar personalizar a renderização, você pode envolvê-lo em outro elemento React (recomendado) ou passar uma função como filho.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,n.jsx(i,{type:`info`,title:`intervalo máximo`,children:n.jsxs(r.p,{children:[`Você pode ajustar o intervalo máximo em que o componente será renderizado
novamente definindo `,n.jsx(r.code,{children:`updateIntervalInSeconds`}),`. Um valor falsy desativará a
atualização automática. A atualização é inteligente e agenda a próxima
atualização para o próximo `,n.jsx(r.em,{children:`momento interessante`}),`.`]})}),`
`,n.jsxs(r.p,{children:[`Um `,n.jsx(r.em,{children:`momento interessante`}),` é definido como o próximo `,n.jsx(r.code,{children:`value`}),` não fracionário para aquela `,n.jsx(r.code,{children:`unit`}),`. Por exemplo:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,n.jsxs(r.p,{children:[`Isso renderiza inicialmente `,n.jsx(r.code,{children:`59 seconds ago`}),`; após 1 segundo, renderiza `,n.jsx(r.code,{children:`1 minute ago`}),` e não volta a renderizar até que um minuto inteiro passe, quando renderiza `,n.jsx(r.code,{children:`2 minutes ago`}),`. Ele não tentará renderizar `,n.jsx(r.code,{children:`1.2 minutes ago`}),`.`]}),`
`,n.jsx(i,{type:`caution`,title:`limitação`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`updateIntervalInSeconds`}),` não pode ser habilitado para uma `,n.jsx(r.code,{children:`unit`}),` maior que
`,n.jsx(r.code,{children:`hour`}),` (portanto, não funciona para `,n.jsx(r.code,{children:`day`}),`, `,n.jsx(r.code,{children:`week`}),`, `,n.jsx(r.code,{children:`quarter`}),`, `,n.jsx(r.code,{children:`year`}),`). Isso
ocorre principalmente porque não faz sentido agendar um timeout em dias
(`,n.jsx(r.code,{children:`day`}),`), e o número de `,n.jsx(r.code,{children:`ms`}),` em um dia é maior do que o timeout máximo aceito
por `,n.jsx(r.code,{children:`setTimeout`}),`.`]})}),`
`,n.jsxs(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,n.jsx(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este componente usa as APIs `,n.jsx(r.a,{href:`/docs/react-intl/api#formatnumber`,children:n.jsx(r.code,{children:`formatNumber`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` e possui `,n.jsx(r.code,{children:`props`}),` que correspondem a `,n.jsx(r.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Por padrão, `,n.jsx(r.code,{children:`<FormattedNumber>`}),` renderiza o número formatado em um `,n.jsx(r.code,{children:`React.Fragment`}),`. Se precisar personalizar a renderização, você pode envolvê-lo em outro elemento React (recomendado) ou passar uma função como filho.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo formatando valores monetários`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`Formatando número usando `,n.jsx(r.code,{children:`unit`})]})}),`
`,n.jsxs(r.p,{children:[`Atualmente isso faz parte do ES2020 `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),`.
Fornecemos um polyfill `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`aqui`}),` e os tipos de `,n.jsx(r.code,{children:`react-intl`}),` permitem que os usuários passem
uma `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat#unidades-aceitas`,children:`unidade homologada`}),`. Por exemplo:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  style="unit"
  unit="kilobyte"
  unitDisplay="narrow"
/>
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  unit="fahrenheit"
  unitDisplay="long"
  style="unit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattednumberparts`,children:[`FormattedNumberParts`,n.jsx(r.a,{className:`header-link`,href:`#formattednumberparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`suporte em navegadores`,children:n.jsxs(r.p,{children:[`Isso requer
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`,
que não está disponível em navegadores mais antigos. Use nosso
`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`polyfill`}),` se precisar oferecer suporte a
eles.`]})}),`
`,n.jsxs(r.p,{children:[`Este componente oferece mais personalização ao `,n.jsx(r.code,{children:`FormattedNumber`}),`, permitindo que uma função filha acesse as partes subjacentes do número formatado. As partes disponíveis estão listadas `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`aqui`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumberParts value={1000}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedNumberParts>
`})}),`
`,n.jsxs(r.h2,{id:`formattedplural`,children:[`FormattedPlural`,n.jsx(r.a,{className:`header-link`,href:`#formattedplural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este componente usa a API `,n.jsx(r.a,{href:`/docs/react-intl/api#formatplural`,children:n.jsx(r.code,{children:`formatPlural`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),`, e possui `,n.jsx(r.code,{children:`props`}),` que correspondem a `,n.jsx(r.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` PluralFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    other`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    zero`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    one`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    two`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    few`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    many`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedPlural`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Por padrão, `,n.jsx(r.code,{children:`<FormattedPlural>`}),` seleciona uma `,n.jsx(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`categoria de plural`}),` (`,n.jsx(r.code,{children:`zero`}),`, `,n.jsx(r.code,{children:`one`}),`, `,n.jsx(r.code,{children:`two`}),`, `,n.jsx(r.code,{children:`few`}),`, `,n.jsx(r.code,{children:`many`}),` ou `,n.jsx(r.code,{children:`other`}),`) e renderiza o elemento React correspondente em um `,n.jsx(r.code,{children:`React.Fragment`}),`. Se precisar personalizar a renderização, você pode envolvê-lo em outro elemento React (recomendado) ou passar uma função como filho.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlist`,children:[`FormattedList`,n.jsx(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`suporte em navegadores`,children:n.jsxs(r.p,{children:[`Isso requer
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
que tem suporte limitado em navegadores. Use nosso
`,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`polyfill`}),` se planeja oferecer suporte a
eles.`]})}),`
`,n.jsxs(r.p,{children:[`Este componente usa a API `,n.jsx(r.a,{href:`/docs/react-intl/api#formatlist`,children:n.jsx(r.code,{children:`formatList`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Suas props correspondem a `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsxs(r.p,{children:[`Quando a localidade é `,n.jsx(r.code,{children:`en`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`suporte em navegadores`,children:n.jsxs(r.p,{children:[`Isso requer
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
que tem suporte limitado em navegadores. Use nosso
`,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`polyfill`}),` se planeja oferecer suporte a
eles.`]})}),`
`,n.jsxs(r.p,{children:[`Este componente usa a API `,n.jsx(r.a,{href:`/docs/react-intl/api#intlshape`,children:n.jsx(r.code,{children:`formatListToParts`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Suas props correspondem a `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Array`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsxs(r.p,{children:[`Quando a localidade é `,n.jsx(r.code,{children:`en`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedListParts type="conjunction" value={['Me', 'myself', 'I']}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
      {parts[3].value}
      <small>{parts[4].value}</small>
    </>
  )}
</FormattedListParts>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddisplayname`,children:[`FormattedDisplayName`,n.jsx(r.a,{className:`header-link`,href:`#formatteddisplayname`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`suporte em navegadores`,children:n.jsxs(r.p,{children:[`Isso requer
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`,
que tem suporte limitado em navegadores. Use nosso
`,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`polyfill`}),` se planeja oferecer suporte a
eles.`]})}),`
`,n.jsxs(r.p,{children:[`Este componente usa `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:n.jsx(r.code,{children:`Intl.DisplayNames`})}),`
e possui `,n.jsx(r.code,{children:`props`}),` que correspondem a `,n.jsx(r.code,{children:`DisplayNameOptions`}),`. Você pode precisar de um `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`polyfill`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsxs(r.p,{children:[`Quando a localidade é `,n.jsx(r.code,{children:`en`}),`:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,n.jsx(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este componente usa a API `,n.jsx(r.a,{href:`/docs/react-intl/api#formatmessage`,children:n.jsx(r.code,{children:`formatMessage`})}),` e possui `,n.jsx(r.code,{children:`props`}),` que correspondem a um `,n.jsx(r.a,{href:`#descritor-de-mensagem`,children:`Descritor de mensagem`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    values`,n.jsx(r.span,{className:`token operator`,children:`:`}),` object`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    tagName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`sintaxe-de-mensagens`,children:[`Sintaxe de mensagens`,n.jsx(r.a,{className:`header-link`,href:`#sintaxe-de-mensagens`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A formatação de strings/mensagens é um recurso primordial do React Intl e se baseia na `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`formatação de mensagens ICU`}),` usando a `,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`sintaxe de mensagens ICU`}),`. Essa sintaxe permite que mensagens simples ou complexas sejam definidas, traduzidas e depois formatadas em runtime.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Mensagem simples:`})}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Mensagem complexa:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),n.jsx(r.span,{className:`code-line`,children:`    =0 {no items}
`}),n.jsx(r.span,{className:`code-line`,children:`    one {# item}
`}),n.jsx(r.span,{className:`code-line`,children:`    other {# items}
`}),n.jsx(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Veja:`}),` o `,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`Guia de sintaxe de mensagens`}),`.`]}),`
`,n.jsxs(r.h3,{id:`descritor-de-mensagem`,children:[`Descritor de mensagem`,n.jsx(r.a,{className:`header-link`,href:`#descritor-de-mensagem`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O React Intl possui o conceito de descritor de mensagem, usado para definir as mensagens/strings padrão da sua aplicação. `,n.jsx(r.code,{children:`<FormattedMessage>`}),` possui props que correspondem a um descritor de mensagem. Os descritores de mensagem funcionam muito bem para fornecer os dados necessários à tradução de strings/mensagens e contêm as seguintes propriedades:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`id`}),`:`]}),` Um identificador único e estável para a mensagem`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`description`}),`:`]}),` Contexto para o tradutor sobre como ela é usada na interface`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`defaultMessage`}),`:`]}),` A mensagem padrão (provavelmente em inglês)`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  id`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  description`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(i,{type:`info`,title:`compilar descritores de mensagem`,children:n.jsxs(r.p,{children:[`Os pacotes `,n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),` e
`,n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),` podem ser usados para
compilar descritores de mensagem definidos em arquivos-fonte JavaScript para
AST visando melhor desempenho.`]})}),`
`,n.jsxs(r.h3,{id:`alternativas-na-formatação-de-mensagens`,children:[`Alternativas na formatação de mensagens`,n.jsx(r.a,{className:`header-link`,href:`#alternativas-na-formatação-de-mensagens`,children:`#`})]}),`
`,n.jsx(r.p,{children:`As APIs de formatação de mensagens oferecem alternativas para os casos mais comuns de falha e devem sempre retornar pelo menos uma string não vazia. As tentativas seguem esta ordem:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Buscar e formatar a mensagem traduzida em `,n.jsx(r.code,{children:`id`}),`, passada para `,n.jsx(r.a,{href:`#intlprovider`,children:n.jsx(r.code,{children:`<IntlProvider>`})}),`.`]}),`
`,n.jsxs(r.li,{children:[`Alternativa: formatar a `,n.jsx(r.code,{children:`defaultMessage`}),`.`]}),`
`,n.jsxs(r.li,{children:[`Alternativa: usar o texto original da mensagem traduzida em `,n.jsx(r.code,{children:`id`}),`.`]}),`
`,n.jsxs(r.li,{children:[`Alternativa: usar o texto original de `,n.jsx(r.code,{children:`defaultMessage`}),`.`]}),`
`,n.jsxs(r.li,{children:[`Alternativa: usar o `,n.jsx(r.code,{children:`id`}),` literal da mensagem.`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Por padrão, `,n.jsx(r.code,{children:`<FormattedMessage>`}),` renderiza a string formatada em um `,n.jsx(r.code,{children:`<React.Fragment>`}),`. Se precisar personalizar a renderização, você pode envolvê-lo em outro elemento React (recomendado), especificar um `,n.jsx(r.code,{children:`tagName`}),` diferente (por exemplo, `,n.jsx(r.code,{children:`'div'`}),`) ou passar uma função como filho.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Exemplo:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Exemplo:`}),` função como filho`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,n.jsx(i,{type:`info`,title:`mensagem simples`,children:n.jsxs(r.p,{children:[`As mensagens podem ser strings simples `,n.jsx(r.em,{children:`sem`}),` marcadores, e esse é o tipo mais
comum de mensagem. Esse caso é altamente otimizado, mas ainda conta com os
benefícios do `,n.jsx(r.a,{href:`#alternativas-na-formata%C3%A7%C3%A3o-de-mensagens`,children:`procedimento de
alternativa`}),`.`]})}),`
`,n.jsxs(r.h3,{id:`formatação-de-texto-rico`,children:[`Formatação de texto rico`,n.jsx(r.a,{className:`header-link`,href:`#formatação-de-texto-rico`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Para descritores tipados, um contrato `,n.jsx(r.code,{children:`MessageTag`}),` infere o parâmetro do callback como
`,n.jsx(r.code,{children:`React.ReactNode[]`}),`; nenhuma anotação de callback é necessária:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` greeting `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'greeting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello <b>world</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`Greeting`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsxs(r.span,{className:`token spread`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`greeting`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`values`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`<FormattedMessage>`}),` também oferece suporte à formatação de texto rico especificando uma tag XML na mensagem e resolvendo essa tag na prop `,n.jsx(r.code,{children:`values`}),`. Veja um exemplo:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, <b>Eric</b> {icon}"
  values={{
    b: chunks => <b>{chunks}</b>,
    icon: <svg />,
  }}
/>
`})}),`
`,n.jsx(r.p,{children:`Ao permitir incorporar tags XML, queremos garantir que as informações contextuais não se percam quando você precisa estilizar parte da string. Em um exemplo mais complexo como:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        className="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong className="important">{chunks}</strong>,
  }}
/>
`})}),`
`,n.jsxs(r.h3,{id:`função-como-filho`,children:[`Função como filho`,n.jsx(r.a,{className:`header-link`,href:`#função-como-filho`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Como a formatação de texto rico permite incorporar `,n.jsx(r.code,{children:`ReactElement`}),`, no cenário de função como filho, a função receberá os trechos da mensagem formatada como um único parâmetro.`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        className="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong className="important">{chunks}</strong>,
  }}
>
  {chunks => <h2>{chunks}</h2>}
</FormattedMessage>
`})}),`
`,n.jsxs(r.p,{children:[`Todo o texto rico é traduzido em conjunto, o que produz uma saída de maior qualidade. Isso também traz paridade de recursos com outras bibliotecas de tradução, como o `,n.jsx(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),` da Mozilla (usando o conceito de `,n.jsx(r.code,{children:`overlays`}),`).`]}),`
`,n.jsxs(r.p,{children:[`Também é possível estender esse mecanismo para usar outros formatos de texto rico, como `,n.jsx(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),`.`]}),`
`,n.jsxs(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,n.jsx(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Renderiza uma duração usando `,n.jsx(r.a,{href:`./api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`. Seu `,n.jsx(r.code,{children:`value`}),`
é um objeto contendo unidades de duração. Opções de formatação podem ser fornecidas como
props ou selecionadas por `,n.jsx(r.code,{children:`format`}),` a partir de `,n.jsx(r.code,{children:`formats.duration`}),` do provedor.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token string`,children:`"en"`}),` formats`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`clock`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`format`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`clock`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Sem uma função de renderização, o componente usa o `,n.jsx(r.code,{children:`textComponent`}),` do provedor
(ou um fragmento React). Ele atualiza quando a localidade ou os formatos mudam.
É necessário suporte nativo a `,n.jsx(r.code,{children:`Intl.DurationFormat`}),` ou o
`,n.jsxs(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[`polyfill `,n.jsx(r.code,{children:`@formatjs/intl-durationformat`})]}),`.`]}),`
`,n.jsxs(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Chama `,n.jsx(r.a,{href:`./api#formatdurationtoparts`,children:n.jsx(r.code,{children:`formatDurationToParts`})}),` com as mesmas props
de `,n.jsx(r.code,{children:`FormattedDuration`}),`. Uma função filha é obrigatória e recebe as partes
localizadas, incluindo metadados de unidade de duração para partes numéricas.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parts `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parts`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`map`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`part`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` index`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`type`}),` `,n.jsx(r.span,{className:`token operator`,children:`===`}),` `,n.jsx(r.span,{className:`token string`,children:`'integer'`}),` `,n.jsx(r.span,{className:`token operator`,children:`?`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`b`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`key`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`index`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`value`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),` `,n.jsx(r.span,{className:`token operator`,children:`:`}),` part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`value`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};