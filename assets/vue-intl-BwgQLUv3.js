import{n as e,t}from"./index-DU-aKt0e.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`Diese Bibliothek enthält unser Plugin für Vue.`}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` vue-intl
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Initialisieren Sie das Plugin `,(0,n.jsx)(r.code,{children:`VueIntl`}),` mit derselben `,(0,n.jsx)(r.code,{children:`IntlConfig`}),`, die unter `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` dokumentiert ist.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` app `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createApp`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`App`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`app`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`use`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      foo`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'bar'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`Anschließend können Sie unsere APIs auf 2 Arten verwenden:`}),`
`,(0,n.jsxs)(r.h3,{id:`inject`,children:[`inject`,(0,n.jsx)(r.a,{className:`header-link`,href:`#inject`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mit `,(0,n.jsx)(r.code,{children:`inject: {intl: intlKey}`}),` können Sie die vollständige `,(0,n.jsx)(r.code,{children:`IntlFormatters`}),`-API verwenden, die unter `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` dokumentiert ist.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Hinweis: Sie müssen `,(0,n.jsx)(r.code,{children:`intlKey`}),` aus `,(0,n.jsx)(r.code,{children:`vue-intl`}),` importieren.`]}),`
`,(0,n.jsxs)(r.h3,{id:`composition-api`,children:[`Composition API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#composition-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Wir unterstützen auch die `,(0,n.jsx)(r.a,{href:`https://composition-api.vuejs.org/`,children:`Composition API`}),` von Vue mit `,(0,n.jsx)(r.code,{children:`provideIntl`}),` und `,(0,n.jsx)(r.code,{children:`useIntl`}),`.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` Ancestor `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`setup`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function`,children:`provideIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`          foo`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Composed'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`render`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`h`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Descendant`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` Descendant `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`setup`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`useIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token function`,children:`h`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token string`,children:`'p'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`          id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'foo'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`          defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`methoden`,children:[`Methoden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#methoden`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Sie können unsere Formatierer auch in Vue-Templates verwenden, indem Sie wie unten gezeigt ein `,(0,n.jsx)(r.code,{children:`$`}),` voranstellen:`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-vue code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<template>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  <p>{{ $formatNumber(3, {style: 'currency', currency: 'USD'}) }}</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,(0,n.jsx)(r.p,{children:`Derzeit unterstützen wir:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatMessage`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatDate`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatTime`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatRelativeTime`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatTimeRange`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatDisplayName`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatList`})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die vollständige Liste der API-Signaturen finden Sie unter `,(0,n.jsx)(r.a,{href:`/docs/intl`,children:`@formatjs/intl`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`werkzeuge`,children:[`Werkzeuge`,(0,n.jsx)(r.a,{className:`header-link`,href:`#werkzeuge`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die `,(0,n.jsx)(r.code,{children:`formatjs`}),`-Toolchain unterstützt `,(0,n.jsx)(r.code,{children:`vue`}),` vollständig:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: Vollständige Unterstützung für `,(0,n.jsx)(r.code,{children:`.vue`}),` und JS/TS.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: Wir unterstützen jetzt die Nachrichtenextraktion aus `,(0,n.jsx)(r.code,{children:`.vue`}),`-SFC-Dateien.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: Kompiliert Nachrichten beim Bündeln mit `,(0,n.jsx)(r.code,{children:`babel`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: Kompiliert Nachrichten beim Bündeln mit `,(0,n.jsx)(r.code,{children:`TypeScript`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`besonderheiten`,children:[`Besonderheiten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#besonderheiten`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`icu-in-vue-sfcs-verwenden`,children:[`ICU in Vue-SFCs verwenden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#icu-in-vue-sfcs-verwenden`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Da `,(0,n.jsx)(r.code,{children:`}}`}),` und `,(0,n.jsx)(r.code,{children:`{{`}),` in `,(0,n.jsx)(r.code,{children:`.vue`}),`-Dateien innerhalb von `,(0,n.jsx)(r.code,{children:`<template>`}),` spezielle Token sind, kann es zu Konflikten mit der ICU-MessageFormat-Syntax kommen, z. B.:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`template`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`p`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {{ $formatMessage({ defaultMessage: '{count, selectordinal, offset:1 one {#}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    other {# more}}', }) }}
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`p`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`template`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Beachten Sie, dass `,(0,n.jsx)(r.code,{children:`{# more}}`}),` mit `,(0,n.jsx)(r.code,{children:`}}`}),` endet. Das verursacht einen Fehler beim Parsen Ihres `,(0,n.jsx)(r.code,{children:`vue`}),`-Templates. Um das Problem zu umgehen, empfehlen wir, in `,(0,n.jsx)(r.code,{children:`}}`}),` ein Leerzeichen einzufügen, sodass `,(0,n.jsx)(r.code,{children:`} }`}),` entsteht.`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-vue code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<template>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  <p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {{
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      $formatMessage({
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        defaultMessage:
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`          '{count, selectordinal, offset:1 one {#} other {# more} }',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    }}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  </p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`typisierte-nachrichten-und-migration`,children:[`Typisierte Nachrichten und Migration`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typisierte-nachrichten-und-migration`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Version 8 erfordert TypeScript 5.4 oder neuer. Die Hilfsfunktionen für Nachrichten verwenden
jetzt dieselben Verträge wie `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),`. Zurückgegebene Deskriptoren und Katalogeinträge
sind schreibgeschützt. Erstellen Sie einen neuen Deskriptor, statt einen vorhandenen zu ändern.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'vue-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`readonly`}),` count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, number} items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` weist jedem Katalogeintrag einen eigenen
Wertevertrag zu. Zur Laufzeit geben die Hilfsfunktionen die ursprünglichen Objekte zurück. Der
Typparameter deklariert den Vertrag, er parst keine ICU-Literale.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei `,(0,n.jsx)(r.code,{children:`formatMessage`}),` und `,(0,n.jsx)(r.code,{children:`$t`}),` ist der erste Typparameter der Wertevertrag und der zweite der
komplexe Ausgabetyp. Verschieben Sie einen vorhandenen Ausgabetypparameter an die zweite Stelle.
Ohne Typparameter behalten typisierte Deskriptoren ihre Prüfungen bei. Gewöhnliche, nicht
registrierte Deskriptoren bleiben flexibel. Vue verwendet die konfigurierte VNode-Ausgabe, Svelte
verwendet Zeichenketten.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};