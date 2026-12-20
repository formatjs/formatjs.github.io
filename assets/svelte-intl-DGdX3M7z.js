import{n as e,t}from"./index-DwAXQXSD.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`Esta biblioteca proporciona enlaces de internacionalización de FormatJS para Svelte 5.`}),`
`,(0,n.jsxs)(r.h2,{id:`instalación`,children:[`Instalación`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalación`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Crea una instancia de intl y proporciónala al árbol de componentes mediante la `,(0,n.jsx)(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`API de contexto`}),` de Svelte.`]}),`
`,(0,n.jsxs)(r.h3,{id:`configuración-del-proveedor`,children:[`Configuración del proveedor`,(0,n.jsx)(r.a,{className:`header-link`,href:`#configuración-del-proveedor`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`En tu componente raíz (por ejemplo, `,(0,n.jsx)(r.code,{children:`App.svelte`}),`):`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {createIntl, provideIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = createIntl({
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    locale: 'en',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    defaultLocale: 'en',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    messages: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      greeting: 'Hello, {name}!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  provideIntl(intl)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<slot />
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`uso-de-intl`,children:[`Uso de intl`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso-de-intl`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`En cualquier componente descendiente, usa `,(0,n.jsx)(r.code,{children:`useIntl()`}),` para acceder al objeto intl:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatMessage({id: 'greeting'}, {name: 'World'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatNumber(1000, {style: 'currency', currency: 'USD'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatDate(new Date(), {dateStyle: 'full'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Consulta `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` para ver la lista completa de métodos de `,(0,n.jsx)(r.code,{children:`IntlShape`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`uso-independiente-sin-contexto`,children:[`Uso independiente (sin contexto)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso-independiente-sin-contexto`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`También puedes usar `,(0,n.jsx)(r.code,{children:`createIntl`}),` directamente sin el contexto de Svelte, algo útil para archivos de utilidades o código del servidor:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`createIntl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` createIntlCache`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` cache `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntlCache`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`greeting`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello, {name}!'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`  cache
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'greeting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`name`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'World'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`formato-de-texto-enriquecido-y-html`,children:[`Formato de texto enriquecido y HTML`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formato-de-texto-enriquecido-y-html`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`A diferencia de `,(0,n.jsx)(r.code,{children:`react-intl`}),`, que usa elementos de React para el texto enriquecido, Svelte no tiene un tipo similar a VNode. Hay dos enfoques:`]}),`
`,(0,n.jsxs)(r.h3,{id:`uso-de-html-sencillo`,children:[`Uso de `,(0,n.jsx)(r.code,{children:`{@html}`}),` (sencillo)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso-de-html-sencillo`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Usa `,(0,n.jsx)(r.code,{children:`{@html}`}),` para renderizar el HTML que devuelve `,(0,n.jsx)(r.code,{children:`formatMessage`}),`:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  // Message: "Welcome, <b>{name}</b>!"
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {@html intl.formatMessage(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {id: 'welcome', defaultMessage: 'Welcome, <b>{name}</b>!'},
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {name: userName}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  )}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{@html}`}),` renderiza HTML sin escapar. Para evitar vulnerabilidades XSS, asegúrate de que los valores interpolados sean de confianza
o estén saneados.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`uso-de-callbacks-de-texto-enriquecido-seguro`,children:[`Uso de callbacks de texto enriquecido (seguro)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso-de-callbacks-de-texto-enriquecido-seguro`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Para usar texto enriquecido de forma segura frente a XSS, usa los callbacks de etiquetas de `,(0,n.jsx)(r.code,{children:`formatMessage`}),` para dividir el mensaje en partes y luego renderiza cada parte con el marcado de Svelte:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  // Message: "Read the <link>docs</link> for more info."
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const parts = intl.formatMessage(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'info',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Read the <link>docs</link> for more info.',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:'      link: (chunks) => `<a href="/docs">${chunks}</a>`,\n'}),(0,n.jsx)(r.span,{className:`code-line`,children:`    }
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  )
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>{@html parts}</p>
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Como `,(0,n.jsx)(r.code,{children:`T = string`}),` en `,(0,n.jsx)(r.code,{children:`@formatjs/svelte-intl`}),`, los callbacks de etiquetas de texto enriquecido reciben y devuelven cadenas. Aún necesitas `,(0,n.jsx)(r.code,{children:`{@html}`}),` para renderizar el resultado, pero se conserva la estructura del mensaje para quienes lo traducen.`]}),`
`,(0,n.jsxs)(r.h2,{id:`declaración-de-mensajes`,children:[`Declaración de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#declaración-de-mensajes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Usa `,(0,n.jsx)(r.code,{children:`defineMessages`}),` y `,(0,n.jsx)(r.code,{children:`defineMessage`}),` para el análisis estático y la extracción:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {defineMessages, useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const messages = defineMessages({
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    greeting: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'app.greeting',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Hello, {name}!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      description: 'Greeting shown on homepage',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    farewell: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'app.farewell',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Goodbye!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<h1>{intl.formatMessage(messages.greeting, {name: 'World'})}</h1>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>{intl.formatMessage(messages.farewell)}</p>
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`referencia-de-la-api`,children:[`Referencia de la API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#referencia-de-la-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Exportación`}),(0,n.jsx)(r.th,{children:`Descripción`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`provideIntl`})}),(0,n.jsxs)(r.td,{children:[`Establece el contexto de intl mediante `,(0,n.jsx)(r.code,{children:`setContext`}),` de Svelte. Llámala en un componente padre.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`useIntl`})}),(0,n.jsxs)(r.td,{children:[`Obtiene el contexto de intl mediante `,(0,n.jsx)(r.code,{children:`getContext`}),` de Svelte. Llámala en un componente descendiente.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`intlKey`})}),(0,n.jsx)(r.td,{children:`El Symbol que se usa como clave del contexto.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntl`})}),(0,n.jsxs)(r.td,{children:[`Crea una instancia de `,(0,n.jsx)(r.code,{children:`IntlShape`}),`. Se vuelve a exportar desde `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntlCache`})}),(0,n.jsxs)(r.td,{children:[`Crea una caché para `,(0,n.jsx)(r.code,{children:`createIntl`}),`. Se vuelve a exportar desde `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`.`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessages`})}),(0,n.jsx)(r.td,{children:`Función identidad para las herramientas de extracción de mensajes.`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessage`})}),(0,n.jsx)(r.td,{children:`Función identidad para extraer un solo mensaje.`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`También se vuelven a exportar todos los tipos y las clases de error de `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`herramientas`,children:[`Herramientas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#herramientas`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La cadena de herramientas de `,(0,n.jsx)(r.code,{children:`formatjs`}),` admite archivos `,(0,n.jsx)(r.code,{children:`.svelte`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: funciona con archivos `,(0,n.jsx)(r.code,{children:`.svelte`}),` mediante `,(0,n.jsx)(r.code,{children:`eslint-plugin-svelte`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: admite la extracción de mensajes de archivos SFC de `,(0,n.jsx)(r.code,{children:`.svelte`}),` (tanto de bloques `,(0,n.jsx)(r.code,{children:`<script>`}),` como de expresiones de plantilla).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: compila los mensajes durante el empaquetado para `,(0,n.jsx)(r.code,{children:`babel`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: compila los mensajes durante el empaquetado para `,(0,n.jsx)(r.code,{children:`TypeScript`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`extracción-de-mensajes`,children:[`Extracción de mensajes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#extracción-de-mensajes`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatjs extract `,(0,n.jsx)(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,(0,n.jsx)(r.p,{children:`La CLI extrae mensajes de:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Bloques `,(0,n.jsx)(r.code,{children:`<script>`}),` y `,(0,n.jsx)(r.code,{children:`<script module>`})]}),`
`,(0,n.jsxs)(r.li,{children:[`Expresiones de plantilla: `,(0,n.jsx)(r.code,{children:`{intl.formatMessage(...)}`}),`, enlaces de atributos, `,(0,n.jsx)(r.code,{children:`{#if}`}),`, `,(0,n.jsx)(r.code,{children:`{#each}`}),`, `,(0,n.jsx)(r.code,{children:`{@const}`}),`, etc.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`mensajes-tipados-y-migración`,children:[`Mensajes tipados y migración`,(0,n.jsx)(r.a,{className:`header-link`,href:`#mensajes-tipados-y-migración`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La versión 2 requiere TypeScript 5.4 o posterior. Las funciones auxiliares de mensajes ahora comparten los
contratos de `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`. Los descriptores y las entradas de catálogo que devuelven son de solo lectura;
crea un descriptor nuevo en lugar de modificar uno existente.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`readonly`}),` count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, number} items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` asocia un contrato de valores
independiente a cada entrada del catálogo. Las funciones auxiliares devuelven los objetos originales durante la ejecución.
El parámetro genérico declara el contrato; no analiza los literales ICU.`]}),`
`,(0,n.jsxs)(r.p,{children:[`En `,(0,n.jsx)(r.code,{children:`formatMessage`}),` y `,(0,n.jsx)(r.code,{children:`$t`}),`, el primer parámetro genérico es el contrato de valores y el
segundo es el tipo del resultado enriquecido. Mueve el parámetro genérico de salida existente a la segunda
posición. Sin genéricos, los descriptores tipados conservan sus comprobaciones; los descriptores normales
sin registrar siguen siendo permisivos. Vue usa la salida de tipo VNode configurada;
Svelte usa cadenas.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};