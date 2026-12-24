import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Diese Bibliothek stellt FormatJS-Internationalisierungs-Bindings für Svelte 5 bereit.`}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Erstellen Sie eine intl-Instanz und stellen Sie sie dem Komponentenbaum über Sveltes `,n.jsx(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`Context API`}),` bereit.`]}),`
`,n.jsxs(r.h3,{id:`provider-einrichtung`,children:[`Provider-Einrichtung`,n.jsx(r.a,{className:`header-link`,href:`#provider-einrichtung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`In Ihrer Wurzelkomponente (z. B. `,n.jsx(r.code,{children:`App.svelte`}),`):`]}),`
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
`,n.jsxs(r.h3,{id:`zugriff-auf-intl`,children:[`Zugriff auf intl`,n.jsx(r.a,{className:`header-link`,href:`#zugriff-auf-intl`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie in jeder untergeordneten Komponente `,n.jsx(r.code,{children:`useIntl()`}),`, um auf das intl-Objekt zuzugreifen:`]}),`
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
`,n.jsxs(r.p,{children:[`Die vollständige Liste der `,n.jsx(r.code,{children:`IntlShape`}),`-Methoden finden Sie unter `,n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),`.`]}),`
`,n.jsxs(r.h3,{id:`eigenständige-verwendung-ohne-context`,children:[`Eigenständige Verwendung (ohne Context)`,n.jsx(r.a,{className:`header-link`,href:`#eigenständige-verwendung-ohne-context`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Sie können `,n.jsx(r.code,{children:`createIntl`}),` auch direkt ohne Svelte-Context verwenden, was für Hilfsdateien oder serverseitigen Code nützlich ist:`]}),`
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
`,n.jsxs(r.h2,{id:`rich-text---html-formatierung`,children:[`Rich-Text- / HTML-Formatierung`,n.jsx(r.a,{className:`header-link`,href:`#rich-text---html-formatierung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Anders als `,n.jsx(r.code,{children:`react-intl`}),`, das React-Elemente für Rich Text verwendet, besitzt Svelte keinen VNode-ähnlichen Typ. Es gibt zwei Ansätze:`]}),`
`,n.jsxs(r.h3,{id:`verwendung-von-html-einfach`,children:[`Verwendung von `,n.jsx(r.code,{children:`{@html}`}),` (einfach)`,n.jsx(r.a,{className:`header-link`,href:`#verwendung-von-html-einfach`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie `,n.jsx(r.code,{children:`{@html}`}),`, um das von `,n.jsx(r.code,{children:`formatMessage`}),` zurückgegebene HTML zu rendern:`]}),`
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
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{@html}`}),` rendert HTML ohne Escaping. Stellen Sie sicher, dass interpolierte
Werte vertrauenswürdig oder bereinigt sind, um XSS-Schwachstellen zu
vermeiden.`]})}),`
`,n.jsxs(r.h3,{id:`verwendung-von-rich-text-callbacks-sicher`,children:[`Verwendung von Rich-Text-Callbacks (sicher)`,n.jsx(r.a,{className:`header-link`,href:`#verwendung-von-rich-text-callbacks-sicher`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Für XSS-sicheren Rich Text verwenden Sie die Tag-Callbacks von `,n.jsx(r.code,{children:`formatMessage`}),`, um die Nachricht in Teile aufzuspalten, und rendern anschließend jeden Teil mit Svelte-Markup:`]}),`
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
`,n.jsxs(r.p,{children:[`Da in `,n.jsx(r.code,{children:`@formatjs/svelte-intl`}),` `,n.jsx(r.code,{children:`T = string`}),` gilt, erhalten und liefern Rich-Text-Tag-Callbacks Zeichenketten. Sie benötigen weiterhin `,n.jsx(r.code,{children:`{@html}`}),` zum Rendern des Ergebnisses, aber die Nachrichtenstruktur bleibt für Übersetzer erhalten.`]}),`
`,n.jsxs(r.h2,{id:`nachrichtendeklaration`,children:[`Nachrichtendeklaration`,n.jsx(r.a,{className:`header-link`,href:`#nachrichtendeklaration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie `,n.jsx(r.code,{children:`defineMessages`}),` und `,n.jsx(r.code,{children:`defineMessage`}),` für statische Analyse und Extraktion:`]}),`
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
`,n.jsxs(r.h2,{id:`api-referenz`,children:[`API-Referenz`,n.jsx(r.a,{className:`header-link`,href:`#api-referenz`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Export`}),n.jsx(r.th,{children:`Beschreibung`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`provideIntl`})}),n.jsxs(r.td,{children:[`Setzt den intl-Context über Sveltes `,n.jsx(r.code,{children:`setContext`}),`. In einer übergeordneten Komponente aufrufen.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`useIntl`})}),n.jsxs(r.td,{children:[`Liest den intl-Context über Sveltes `,n.jsx(r.code,{children:`getContext`}),`. In einer untergeordneten Komponente aufrufen.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`intlKey`})}),n.jsx(r.td,{children:`Das Symbol, das als Context-Schlüssel verwendet wird.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntl`})}),n.jsxs(r.td,{children:[`Erstellt eine `,n.jsx(r.code,{children:`IntlShape`}),`-Instanz. Re-exportiert aus `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntlCache`})}),n.jsxs(r.td,{children:[`Erstellt einen Cache für `,n.jsx(r.code,{children:`createIntl`}),`. Re-exportiert aus `,n.jsx(r.code,{children:`@formatjs/intl`}),`.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessages`})}),n.jsx(r.td,{children:`Identitätsfunktion für Werkzeuge zur Nachrichtenextraktion.`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessage`})}),n.jsx(r.td,{children:`Identitätsfunktion für die Extraktion einzelner Nachrichten.`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Alle Typen und Fehlerklassen aus `,n.jsx(r.code,{children:`@formatjs/intl`}),` werden ebenfalls re-exportiert.`]}),`
`,n.jsxs(r.h2,{id:`werkzeuge`,children:[`Werkzeuge`,n.jsx(r.a,{className:`header-link`,href:`#werkzeuge`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die `,n.jsx(r.code,{children:`formatjs`}),`-Toolchain unterstützt `,n.jsx(r.code,{children:`.svelte`}),`-Dateien:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: Funktioniert mit `,n.jsx(r.code,{children:`.svelte`}),`-Dateien über `,n.jsx(r.code,{children:`eslint-plugin-svelte`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: Unterstützt das Extrahieren von Nachrichten aus `,n.jsx(r.code,{children:`.svelte`}),`-SFC-Dateien (sowohl `,n.jsx(r.code,{children:`<script>`}),`-Blöcke als auch Template-Ausdrücke).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: Kompiliert Nachrichten während des Bundlings für `,n.jsx(r.code,{children:`babel`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: Kompiliert Nachrichten während des Bundlings für `,n.jsx(r.code,{children:`TypeScript`}),`.`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`nachrichten-extrahieren`,children:[`Nachrichten extrahieren`,n.jsx(r.a,{className:`header-link`,href:`#nachrichten-extrahieren`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,n.jsx(r.p,{children:`Die CLI extrahiert Nachrichten aus:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`<script>`}),`- und `,n.jsx(r.code,{children:`<script module>`}),`-Blöcken`]}),`
`,n.jsxs(r.li,{children:[`Template-Ausdrücken: `,n.jsx(r.code,{children:`{intl.formatMessage(...)}`}),`, Attribut-Bindings, `,n.jsx(r.code,{children:`{#if}`}),`, `,n.jsx(r.code,{children:`{#each}`}),`, `,n.jsx(r.code,{children:`{@const}`}),` usw.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`typisierte-nachrichten-und-migration`,children:[`Typisierte Nachrichten und Migration`,n.jsx(r.a,{className:`header-link`,href:`#typisierte-nachrichten-und-migration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Version 2 erfordert TypeScript 5.4 oder neuer. Nachrichten-Helper teilen nun die
Argumentverträge mit `,n.jsx(r.code,{children:`@formatjs/intl`}),`. Zurückgegebene Deskriptoren und Katalogeinträge sind schreibgeschützt (readonly);
erstellen Sie einen neuen Deskriptor, anstatt einen bestehenden zu verändern.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`readonly`}),` count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'items'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, number} items'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` ordnet jedem Katalogeintrag
einen eigenen Argumentvertrag zu. Die Helper geben zur Laufzeit die ursprünglichen Objekte zurück.
Der generische Typparameter deklariert den Vertrag; er parst keine ICU-Literale.`]}),`
`,n.jsxs(r.p,{children:[`Bei `,n.jsx(r.code,{children:`formatMessage`}),` und `,n.jsx(r.code,{children:`$t`}),` ist der erste generische Typparameter der Argumentvertrag und der
zweite der Ausgabetyp für Rich Text. Verschieben Sie einen vorhandenen Ausgabe-Typparameter an die zweite
Position. Ohne generische Typparameter behalten typisierte Deskriptoren ihre Prüfungen bei; für einfache,
nicht registrierte Deskriptoren gelten weiterhin keine strikten Argumentprüfungen. Vue verwendet seinen konfigurierten VNode-Ausgabetyp;
Svelte verwendet Zeichenketten.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};