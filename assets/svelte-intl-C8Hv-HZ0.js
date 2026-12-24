import{n as e,t}from"./index-ZhhymIh6.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Esta biblioteca fornece bindings de internacionalização do FormatJS para o Svelte 5.`}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Crie uma instância intl e forneça-a à árvore de componentes usando a `,n.jsx(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`API de Contexto`}),` do Svelte.`]}),`
`,n.jsxs(r.h3,{id:`configuração-do-provedor`,children:[`Configuração do provedor`,n.jsx(r.a,{className:`header-link`,href:`#configuração-do-provedor`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`No seu componente raiz (por exemplo, `,n.jsx(r.code,{children:`App.svelte`}),`):`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {createIntl, provideIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = createIntl({
`}),n.jsx(r.span,{className:`code-line`,children:`    locale: 'en',
`}),n.jsx(r.span,{className:`code-line`,children:`    defaultLocale: 'en',
`}),n.jsx(r.span,{className:`code-line`,children:`    messages: {
`}),n.jsx(r.span,{className:`code-line`,children:`      greeting: 'Hello, {name}!',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`  })
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  provideIntl(intl)
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<slot />
`})]})}),`
`,n.jsxs(r.h3,{id:`consumindo-intl`,children:[`Consumindo intl`,n.jsx(r.a,{className:`header-link`,href:`#consumindo-intl`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Em qualquer componente descendente, use `,n.jsx(r.code,{children:`useIntl()`}),` para acessar o objeto intl:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatMessage({id: 'greeting'}, {name: 'World'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatNumber(1000, {style: 'currency', currency: 'USD'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatDate(new Date(), {dateStyle: 'full'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,n.jsxs(r.p,{children:[`Consulte `,n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` para a lista completa de métodos de `,n.jsx(r.code,{children:`IntlShape`}),`.`]}),`
`,n.jsxs(r.h3,{id:`uso-independente-sem-contexto`,children:[`Uso independente (sem contexto)`,n.jsx(r.a,{className:`header-link`,href:`#uso-independente-sem-contexto`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Você também pode usar `,n.jsx(r.code,{children:`createIntl`}),` diretamente sem o contexto do Svelte, o que é útil para arquivos utilitários ou código no servidor:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`createIntl`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` createIntlCache`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` cache `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntlCache`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`greeting`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello, {name}!'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  cache
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'greeting'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`name`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'World'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`formatação-de-texto-rico--html`,children:[`Formatação de texto rico / HTML`,n.jsx(r.a,{className:`header-link`,href:`#formatação-de-texto-rico--html`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Diferentemente do `,n.jsx(r.code,{children:`react-intl`}),`, que usa elementos React para texto rico, o Svelte não possui um tipo semelhante a VNode. Existem duas abordagens:`]}),`
`,n.jsxs(r.h3,{id:`usando-html-simples`,children:[`Usando `,n.jsx(r.code,{children:`{@html}`}),` (simples)`,n.jsx(r.a,{className:`header-link`,href:`#usando-html-simples`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Use `,n.jsx(r.code,{children:`{@html}`}),` para renderizar o HTML retornado por `,n.jsx(r.code,{children:`formatMessage`}),`:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`  // Message: "Welcome, <b>{name}</b>!"
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {@html intl.formatMessage(
`}),n.jsx(r.span,{className:`code-line`,children:`    {id: 'welcome', defaultMessage: 'Welcome, <b>{name}</b>!'},
`}),n.jsx(r.span,{className:`code-line`,children:`    {name: userName}
`}),n.jsx(r.span,{className:`code-line`,children:`  )}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{@html}`}),` renderiza HTML sem escape. Certifique-se de que os valores interpolados sejam confiáveis ou
sanitizados para evitar vulnerabilidades de XSS.`]})}),`
`,n.jsxs(r.h3,{id:`usando-callbacks-de-texto-rico-seguro`,children:[`Usando callbacks de texto rico (seguro)`,n.jsx(r.a,{className:`header-link`,href:`#usando-callbacks-de-texto-rico-seguro`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Para texto rico seguro contra XSS, use os callbacks de tag de `,n.jsx(r.code,{children:`formatMessage`}),` para dividir a mensagem em partes e depois renderize cada parte com marcação do Svelte:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`  // Message: "Read the <link>docs</link> for more info."
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const parts = intl.formatMessage(
`}),n.jsx(r.span,{className:`code-line`,children:`    {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'info',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Read the <link>docs</link> for more info.',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`    {
`}),n.jsx(r.span,{className:`code-line`,children:'      link: (chunks) => `<a href="/docs">${chunks}</a>`,\n'}),n.jsx(r.span,{className:`code-line`,children:`    }
`}),n.jsx(r.span,{className:`code-line`,children:`  )
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>{@html parts}</p>
`})]})}),`
`,n.jsxs(r.p,{children:[`Como `,n.jsx(r.code,{children:`T = string`}),` em `,n.jsx(r.code,{children:`@formatjs/svelte-intl`}),`, os callbacks de tags de texto rico recebem e retornam strings. Você ainda precisa de `,n.jsx(r.code,{children:`{@html}`}),` para renderizar o resultado, mas a estrutura da mensagem é preservada para os tradutores.`]}),`
`,n.jsxs(r.h2,{id:`declaração-de-mensagens`,children:[`Declaração de mensagens`,n.jsx(r.a,{className:`header-link`,href:`#declaração-de-mensagens`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Use `,n.jsx(r.code,{children:`defineMessages`}),` e `,n.jsx(r.code,{children:`defineMessage`}),` para análise estática e extração:`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {defineMessages, useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const messages = defineMessages({
`}),n.jsx(r.span,{className:`code-line`,children:`    greeting: {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'app.greeting',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Hello, {name}!',
`}),n.jsx(r.span,{className:`code-line`,children:`      description: 'Greeting shown on homepage',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`    farewell: {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'app.farewell',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Goodbye!',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`  })
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<h1>{intl.formatMessage(messages.greeting, {name: 'World'})}</h1>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>{intl.formatMessage(messages.farewell)}</p>
`})]})}),`
`,n.jsxs(r.h2,{id:`referência-da-api`,children:[`Referência da API`,n.jsx(r.a,{className:`header-link`,href:`#referência-da-api`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Exportação`}),n.jsx(r.th,{children:`Descrição`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`provideIntl`})}),n.jsxs(r.td,{children:[`Define o contexto intl via `,n.jsx(r.code,{children:`setContext`}),` do Svelte. Chame em um componente pai.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`useIntl`})}),n.jsxs(r.td,{children:[`Obtém o contexto intl via `,n.jsx(r.code,{children:`getContext`}),` do Svelte. Chame em um componente descendente.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`intlKey`})}),n.jsx(r.td,{children:`O Symbol usado como chave de contexto.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntl`})}),n.jsxs(r.td,{children:[`Cria uma instância de `,n.jsx(r.code,{children:`IntlShape`}),`. Reexportado de `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntlCache`})}),n.jsxs(r.td,{children:[`Cria um cache para `,n.jsx(r.code,{children:`createIntl`}),`. Reexportado de `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessages`})}),n.jsx(r.td,{children:`Função identidade para ferramentas de extração de mensagens.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessage`})}),n.jsx(r.td,{children:`Função identidade para extração de uma única mensagem.`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Todos os tipos e classes de erro de `,n.jsx(r.code,{children:`@formatjs/intl`}),` também são reexportados.`]}),`
`,n.jsxs(r.h2,{id:`ferramentas`,children:[`Ferramentas`,n.jsx(r.a,{className:`header-link`,href:`#ferramentas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A toolchain do `,n.jsx(r.code,{children:`formatjs`}),` oferece suporte a arquivos `,n.jsx(r.code,{children:`.svelte`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: Funciona com arquivos `,n.jsx(r.code,{children:`.svelte`}),` via `,n.jsx(r.code,{children:`eslint-plugin-svelte`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: Suporta a extração de mensagens de arquivos SFC `,n.jsx(r.code,{children:`.svelte`}),` (tanto blocos `,n.jsx(r.code,{children:`<script>`}),` quanto expressões de template).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: Compila mensagens durante o empacotamento para `,n.jsx(r.code,{children:`babel`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: Compila mensagens durante o empacotamento para `,n.jsx(r.code,{children:`TypeScript`}),`.`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`extraindo-mensagens`,children:[`Extraindo mensagens`,n.jsx(r.a,{className:`header-link`,href:`#extraindo-mensagens`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,n.jsx(r.p,{children:`A CLI extrai mensagens de:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`Blocos `,n.jsx(r.code,{children:`<script>`}),` e `,n.jsx(r.code,{children:`<script module>`})]}),`
`,n.jsxs(r.li,{children:[`Expressões de template: `,n.jsx(r.code,{children:`{intl.formatMessage(...)}`}),`, bindings de atributos, `,n.jsx(r.code,{children:`{#if}`}),`, `,n.jsx(r.code,{children:`{#each}`}),`, `,n.jsx(r.code,{children:`{@const}`}),`, etc.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`mensagens-tipadas-e-migração`,children:[`Mensagens tipadas e migração`,n.jsx(r.a,{className:`header-link`,href:`#mensagens-tipadas-e-migração`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A versão 2 requer TypeScript 5.4 ou mais recente. Os helpers de mensagem agora compartilham os
contratos do `,n.jsx(r.code,{children:`@formatjs/intl`}),`. Os descritores e entradas de catálogo retornados são somente leitura;
construa um novo descritor em vez de modificar um existente.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`readonly`}),` count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'items'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, number} items'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` associa um contrato de valores separado
a cada entrada do catálogo. Os helpers retornam os objetos originais em tempo de execução.
O parâmetro genérico declara o contrato; ele não analisa literais ICU.`]}),`
`,n.jsxs(r.p,{children:[`Para `,n.jsx(r.code,{children:`formatMessage`}),` e `,n.jsx(r.code,{children:`$t`}),`, o primeiro parâmetro genérico é o contrato de valores e o
segundo é o tipo de saída de texto rico. Mova um parâmetro genérico de saída existente para a segunda
posição. Sem parâmetros genéricos, descritores tipados mantêm suas verificações; descritores comuns
não registrados permanecem permissivos. O Vue usa sua saída VNode configurada;
o Svelte usa strings.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};