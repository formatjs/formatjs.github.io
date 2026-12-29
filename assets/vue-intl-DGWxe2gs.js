import{n as e,t}from"./index-DtfLQ7Uv.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Esta biblioteca contém nosso plugin para Vue.`}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` vue-intl
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Inicialize o plugin `,n.jsx(r.code,{children:`VueIntl`}),` com a mesma configuração `,n.jsx(r.code,{children:`IntlConfig`}),` documentada em `,n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` app `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createApp`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`App`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`app`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`use`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      foo`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'bar'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`A partir daí, você pode usar nossas APIs de 2 formas:`}),`
`,n.jsxs(r.h3,{id:`inject`,children:[`inject`,n.jsx(r.a,{className:`header-link`,href:`#inject`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ao especificar `,n.jsx(r.code,{children:`inject: {intl: intlKey}`}),`, você pode usar toda a API `,n.jsx(r.code,{children:`IntlFormatters`}),` documentada em `,n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Observação: é preciso importar `,n.jsx(r.code,{children:`intlKey`}),` de `,n.jsx(r.code,{children:`vue-intl`}),`.`]}),`
`,n.jsxs(r.h3,{id:`composition-api`,children:[`Composition API`,n.jsx(r.a,{className:`header-link`,href:`#composition-api`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Também oferecemos suporte à `,n.jsx(r.a,{href:`https://composition-api.vuejs.org/`,children:`Composition API`}),` do Vue com `,n.jsx(r.code,{children:`provideIntl`}),` e `,n.jsx(r.code,{children:`useIntl`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` Ancestor `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`setup`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function`,children:`provideIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          foo`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Composed'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`render`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token function`,children:`h`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Descendant`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` Descendant `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`setup`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`useIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token function`,children:`h`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'p'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'foo'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`métodos`,children:[`Métodos`,n.jsx(r.a,{className:`header-link`,href:`#métodos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Você também pode usar nossos formatadores em templates do Vue adicionando o prefixo `,n.jsx(r.code,{children:`$`}),`, como a seguir:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-vue code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<template>
`}),n.jsx(r.span,{className:`code-line`,children:`  <p>{{ $formatNumber(3, {style: 'currency', currency: 'USD'}) }}</p>
`}),n.jsx(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,n.jsx(r.p,{children:`Atualmente, oferecemos suporte a:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatMessage`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatDate`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatTime`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatRelativeTime`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatDateTimeRange`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatNumber`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatDisplayName`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatList`})}),`
`]}),`
`,n.jsxs(r.p,{children:[`Consulte `,n.jsx(r.a,{href:`/docs/intl`,children:`@formatjs/intl`}),` para ver a lista completa de assinaturas da API.`]}),`
`,n.jsxs(r.h2,{id:`ferramentas`,children:[`Ferramentas`,n.jsx(r.a,{className:`header-link`,href:`#ferramentas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O conjunto de ferramentas do `,n.jsx(r.code,{children:`formatjs`}),` oferece suporte completo a `,n.jsx(r.code,{children:`vue`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: oferece suporte completo a `,n.jsx(r.code,{children:`.vue`}),` e JS/TS.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: agora permite extrair mensagens de arquivos SFC `,n.jsx(r.code,{children:`.vue`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: compila mensagens durante o empacotamento com `,n.jsx(r.code,{children:`babel`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: compila mensagens durante o empacotamento com `,n.jsx(r.code,{children:`TypeScript`}),`.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`ressalvas`,children:[`Ressalvas`,n.jsx(r.a,{className:`header-link`,href:`#ressalvas`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`uso-de-icu-em-sfcs-do-vue`,children:[`Uso de ICU em SFCs do Vue`,n.jsx(r.a,{className:`header-link`,href:`#uso-de-icu-em-sfcs-do-vue`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Como `,n.jsx(r.code,{children:`}}`}),` e `,n.jsx(r.code,{children:`{{`}),` são tokens especiais em arquivos `,n.jsx(r.code,{children:`.vue`}),` dentro de `,n.jsx(r.code,{children:`<template>`}),`, pode haver conflitos com a sintaxe do ICU MessageFormat. Por exemplo:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`template`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`p`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`    {{ $formatMessage({ defaultMessage: '{count, selectordinal, offset:1 one {#}
`}),n.jsx(r.span,{className:`code-line`,children:`    other {# more}}', }) }}
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`p`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`template`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Observe que `,n.jsx(r.code,{children:`{# more}}`}),` termina com `,n.jsx(r.code,{children:`}}`}),`. Isso causa um problema na análise do template de `,n.jsx(r.code,{children:`vue`}),`. Para contornar o problema, recomendamos usar um espaço para transformar `,n.jsx(r.code,{children:`}}`}),` em `,n.jsx(r.code,{children:`} }`}),`.`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-vue code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<template>
`}),n.jsx(r.span,{className:`code-line`,children:`  <p>
`}),n.jsx(r.span,{className:`code-line`,children:`    {{
`}),n.jsx(r.span,{className:`code-line`,children:`      $formatMessage({
`}),n.jsx(r.span,{className:`code-line`,children:`        defaultMessage:
`}),n.jsx(r.span,{className:`code-line`,children:`          '{count, selectordinal, offset:1 one {#} other {# more} }',
`}),n.jsx(r.span,{className:`code-line`,children:`      })
`}),n.jsx(r.span,{className:`code-line`,children:`    }}
`}),n.jsx(r.span,{className:`code-line`,children:`  </p>
`}),n.jsx(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,n.jsxs(r.h2,{id:`mensagens-tipadas-e-migração`,children:[`Mensagens tipadas e migração`,n.jsx(r.a,{className:`header-link`,href:`#mensagens-tipadas-e-migração`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A versão 8 exige TypeScript 5.4 ou posterior. As funções auxiliares de mensagens agora
compartilham os contratos de `,n.jsx(r.code,{children:`@formatjs/intl`}),`. Os descritores e as entradas de catálogo
retornados são somente leitura. Crie um novo descritor em vez de modificar um existente.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'vue-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`readonly`}),` count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'items'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, number} items'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` associa um contrato de valores
separado a cada entrada do catálogo. As funções auxiliares retornam os objetos originais
em tempo de execução. O genérico declara o contrato, mas não analisa literais ICU.`]}),`
`,n.jsxs(r.p,{children:[`Em `,n.jsx(r.code,{children:`formatMessage`}),` e `,n.jsx(r.code,{children:`$t`}),`, o primeiro parâmetro genérico é o contrato de valores e o
segundo é o tipo de saída rica. Mova qualquer genérico de saída existente para a segunda
posição. Sem genéricos, os descritores tipados mantêm suas verificações, e os
descritores comuns não registrados continuam permissivos. O Vue usa a saída VNode
configurada. O Svelte usa strings.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};