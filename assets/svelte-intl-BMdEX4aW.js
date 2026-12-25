import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Esta biblioteca proporciona enlaces de internacionalización de FormatJS para Svelte 5.`}),`
`,n.jsxs(r.h2,{id:`instalación`,children:[`Instalación`,n.jsx(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Crea una instancia de intl y proporciónala al árbol de componentes mediante la `,n.jsx(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`API de contexto`}),` de Svelte.`]}),`
`,n.jsxs(r.h3,{id:`configuración-del-proveedor`,children:[`Configuración del proveedor`,n.jsx(r.a,{className:`header-link`,href:`#configuración-del-proveedor`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`En tu componente raíz (por ejemplo, `,n.jsx(r.code,{children:`App.svelte`}),`):`]}),`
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
`,n.jsxs(r.h3,{id:`uso-de-intl`,children:[`Uso de intl`,n.jsx(r.a,{className:`header-link`,href:`#uso-de-intl`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`En cualquier componente descendiente, usa `,n.jsx(r.code,{children:`useIntl()`}),` para acceder al objeto intl:`]}),`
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
`,n.jsxs(r.p,{children:[`Consulta `,n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` para ver la lista completa de métodos de `,n.jsx(r.code,{children:`IntlShape`}),`.`]}),`
`,n.jsxs(r.h3,{id:`uso-independiente-sin-contexto`,children:[`Uso independiente (sin contexto)`,n.jsx(r.a,{className:`header-link`,href:`#uso-independiente-sin-contexto`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`También puedes usar `,n.jsx(r.code,{children:`createIntl`}),` directamente sin el contexto de Svelte, algo útil para archivos de utilidades o código del servidor:`]}),`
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
`,n.jsxs(r.h2,{id:`formato-de-texto-enriquecido-y-html`,children:[`Formato de texto enriquecido y HTML`,n.jsx(r.a,{className:`header-link`,href:`#formato-de-texto-enriquecido-y-html`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`A diferencia de `,n.jsx(r.code,{children:`react-intl`}),`, que usa elementos de React para el texto enriquecido, Svelte no tiene un tipo similar a VNode. Hay dos enfoques:`]}),`
`,n.jsxs(r.h3,{id:`uso-de-html-sencillo`,children:[`Uso de `,n.jsx(r.code,{children:`{@html}`}),` (sencillo)`,n.jsx(r.a,{className:`header-link`,href:`#uso-de-html-sencillo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Usa `,n.jsx(r.code,{children:`{@html}`}),` para renderizar el HTML que devuelve `,n.jsx(r.code,{children:`formatMessage`}),`:`]}),`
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
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{@html}`}),` renderiza HTML sin escapar. Para evitar vulnerabilidades XSS, asegúrate de que los valores interpolados sean de confianza
o estén saneados.`]})}),`
`,n.jsxs(r.h3,{id:`uso-de-callbacks-de-texto-enriquecido-seguro`,children:[`Uso de callbacks de texto enriquecido (seguro)`,n.jsx(r.a,{className:`header-link`,href:`#uso-de-callbacks-de-texto-enriquecido-seguro`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Para usar texto enriquecido de forma segura frente a XSS, usa los callbacks de etiquetas de `,n.jsx(r.code,{children:`formatMessage`}),` para dividir el mensaje en partes y luego renderiza cada parte con el marcado de Svelte:`]}),`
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
`,n.jsxs(r.p,{children:[`Como `,n.jsx(r.code,{children:`T = string`}),` en `,n.jsx(r.code,{children:`@formatjs/svelte-intl`}),`, los callbacks de etiquetas de texto enriquecido reciben y devuelven cadenas. Aún necesitas `,n.jsx(r.code,{children:`{@html}`}),` para renderizar el resultado, pero se conserva la estructura del mensaje para quienes lo traducen.`]}),`
`,n.jsxs(r.h2,{id:`declaración-de-mensajes`,children:[`Declaración de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#declaración-de-mensajes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Usa `,n.jsx(r.code,{children:`defineMessages`}),` y `,n.jsx(r.code,{children:`defineMessage`}),` para el análisis estático y la extracción:`]}),`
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
`,n.jsxs(r.h2,{id:`referencia-de-la-api`,children:[`Referencia de la API`,n.jsx(r.a,{className:`header-link`,href:`#referencia-de-la-api`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Exportación`}),n.jsx(r.th,{children:`Descripción`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`provideIntl`})}),n.jsxs(r.td,{children:[`Establece el contexto de intl mediante `,n.jsx(r.code,{children:`setContext`}),` de Svelte. Llámala en un componente padre.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`useIntl`})}),n.jsxs(r.td,{children:[`Obtiene el contexto de intl mediante `,n.jsx(r.code,{children:`getContext`}),` de Svelte. Llámala en un componente descendiente.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`intlKey`})}),n.jsx(r.td,{children:`El Symbol que se usa como clave del contexto.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntl`})}),n.jsxs(r.td,{children:[`Crea una instancia de `,n.jsx(r.code,{children:`IntlShape`}),`. Se vuelve a exportar desde `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntlCache`})}),n.jsxs(r.td,{children:[`Crea una caché para `,n.jsx(r.code,{children:`createIntl`}),`. Se vuelve a exportar desde `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessages`})}),n.jsx(r.td,{children:`Función identidad para las herramientas de extracción de mensajes.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessage`})}),n.jsx(r.td,{children:`Función identidad para extraer un solo mensaje.`})]})]})]}),`
`,n.jsxs(r.p,{children:[`También se vuelven a exportar todos los tipos y las clases de error de `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]}),`
`,n.jsxs(r.h2,{id:`herramientas`,children:[`Herramientas`,n.jsx(r.a,{className:`header-link`,href:`#herramientas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`La cadena de herramientas de `,n.jsx(r.code,{children:`formatjs`}),` admite archivos `,n.jsx(r.code,{children:`.svelte`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: funciona con archivos `,n.jsx(r.code,{children:`.svelte`}),` mediante `,n.jsx(r.code,{children:`eslint-plugin-svelte`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: admite la extracción de mensajes de archivos SFC de `,n.jsx(r.code,{children:`.svelte`}),` (tanto de bloques `,n.jsx(r.code,{children:`<script>`}),` como de expresiones de plantilla).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: compila los mensajes durante el empaquetado para `,n.jsx(r.code,{children:`babel`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: compila los mensajes durante el empaquetado para `,n.jsx(r.code,{children:`TypeScript`}),`.`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`extracción-de-mensajes`,children:[`Extracción de mensajes`,n.jsx(r.a,{className:`header-link`,href:`#extracción-de-mensajes`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,n.jsx(r.p,{children:`La CLI extrae mensajes de:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`Bloques `,n.jsx(r.code,{children:`<script>`}),` y `,n.jsx(r.code,{children:`<script module>`})]}),`
`,n.jsxs(r.li,{children:[`Expresiones de plantilla: `,n.jsx(r.code,{children:`{intl.formatMessage(...)}`}),`, enlaces de atributos, `,n.jsx(r.code,{children:`{#if}`}),`, `,n.jsx(r.code,{children:`{#each}`}),`, `,n.jsx(r.code,{children:`{@const}`}),`, etc.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`mensajes-tipados-y-migración`,children:[`Mensajes tipados y migración`,n.jsx(r.a,{className:`header-link`,href:`#mensajes-tipados-y-migración`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`La versión 2 requiere TypeScript 5.4 o posterior. Las funciones auxiliares de mensajes ahora comparten los
contratos de `,n.jsx(r.code,{children:`@formatjs/intl`}),`. Los descriptores y las entradas de catálogo que devuelven son de solo lectura;
crea un descriptor nuevo en lugar de modificar uno existente.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`readonly`}),` count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'items'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, number} items'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` asocia un contrato de valores
independiente a cada entrada del catálogo. Las funciones auxiliares devuelven los objetos originales durante la ejecución.
El parámetro genérico declara el contrato; no analiza los literales ICU.`]}),`
`,n.jsxs(r.p,{children:[`En `,n.jsx(r.code,{children:`formatMessage`}),` y `,n.jsx(r.code,{children:`$t`}),`, el primer parámetro genérico es el contrato de valores y el
segundo es el tipo del resultado enriquecido. Mueve el parámetro genérico de salida existente a la segunda
posición. Sin genéricos, los descriptores tipados conservan sus comprobaciones; los descriptores normales
sin registrar siguen siendo permisivos. Vue usa la salida de tipo VNode configurada;
Svelte usa cadenas.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};