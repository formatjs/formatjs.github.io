import{n as e,t}from"./index-ZhhymIh6.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Ein Polyfill/Ponyfill für Intl.Locale, getestet mit der `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`offiziellen ECMAScript-Konformitäts-Testsuite`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-locale`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-locale.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-locale`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`konformität-mit-der-ecma-402-spezifikation`,children:[`Konformität mit der ECMA-402-Spezifikation`,n.jsx(r.a,{className:`header-link`,href:`#konformität-mit-der-ecma-402-spezifikation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Dieses Paket implementiert `,n.jsx(r.code,{children:`Intl.Locale`}),`. Angaben zur getesteten Abdeckung und zu bekannten Einschränkungen finden Sie im `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`-u-kn-false`}),` setzt `,n.jsx(r.code,{children:`numeric`}),` auf `,n.jsx(r.code,{children:`false`}),`; der Erweiterungsvergleich folgt
`,n.jsx(r.a,{href:`https://tc39.es/ecma262/#sec-samevalue`,children:`ECMA-262 §7.2.9 SameValue`}),`.`]}),`
`,n.jsxs(r.h3,{id:`-implementierte-funktionen`,children:[`✅ Implementierte Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#-implementierte-funktionen`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`kerneigenschaften`,children:[`Kerneigenschaften`,n.jsx(r.a,{className:`header-link`,href:`#kerneigenschaften`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`baseName`})}),` - Basis-Gebietsschema ohne Erweiterungen (z. B. „en-US“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`language`})}),` - Sprach-Subtag (z. B. „en“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`script`})}),` - Schrift-Subtag (z. B. „Latn“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`region`})}),` - Regions-Subtag (z. B. „US“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`calendar`})}),` - Kalenderbezeichner (z. B. „gregory“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`collation`})}),` - Sortierbezeichner (z. B. „emoji“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`hourCycle`})}),` - Stundenzyklus (z. B. „h12“, „h23“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` - Zahlensystem (z. B. „latn“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numeric`})}),` - Flag für numerische Sortierung`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`caseFirst`})}),` - Sortieroption für Groß-/Kleinschreibung`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`kernmethoden`,children:[`Kernmethoden`,n.jsx(r.a,{className:`header-link`,href:`#kernmethoden`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`maximize()`})}),` - Wahrscheinliche Subtags hinzufügen (z. B. „en“ → „en-Latn-US“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`minimize()`})}),` - Wahrscheinliche Subtags entfernen (z. B. „en-Latn-US“ → „en“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`toString()`})}),` - Gibt die vollständige Gebietsschema-Zeichenkette zurück`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getCalendars()`})}),` - Gibt unterstützte Kalender für das Gebietsschema zurück`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getCollations()`})}),` - Gibt unterstützte Sortierungen für das Gebietsschema zurück`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getHourCycles()`})}),` - Gibt unterstützte Stundenzyklen für das Gebietsschema zurück`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getNumberingSystems()`})}),` - Gibt unterstützte Zahlensysteme für das Gebietsschema zurück`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getTimeZones()`})}),` - Gibt unterstützte Zeitzonen für die Region des Gebietsschemas zurück`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getTextInfo()`})}),` - Gibt Informationen zur Textrichtung zurück`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getWeekInfo()`})}),` - Gibt wochenbezogene Informationen zurück`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`verwendungsbeispiele`,children:[`Verwendungsbeispiele`,n.jsx(r.a,{className:`header-link`,href:`#verwendungsbeispiele`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`globaler-import`,children:[`Globaler Import`,n.jsx(r.a,{className:`header-link`,href:`#globaler-import`,children:`#`})]}),`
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
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`Der globale Import enthält keine TypeScript-Typdeklarationen.
Für TypeScript-Projekte empfehlen wir stattdessen ES-Modul-Importe.`}),n.jsx(r.p,{children:`Wenn Sie sich für den globalen Import entscheiden, müssen Sie zur Vermeidung von Typfehlern die entsprechenden Typdeklarationsdateien (.d.ts) manuell in Ihr Projekt einbinden.`})]}),`
`,n.jsxs(r.h4,{id:`es-module`,children:[`ES-Module`,n.jsx(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Locale`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Create locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` locale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Locale`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-locale
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-locale
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-locale
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`voraussetzungen`,children:[`Voraussetzungen`,n.jsx(r.a,{className:`header-link`,href:`#voraussetzungen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` oder `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`Polyfill`})]}),`
`]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`über-polyfill-fastlyio`,children:[`Über polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#über-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Sie können den `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io URL Builder`}),` verwenden, um ein Polyfill-Script-Tag für `,n.jsx(r.code,{children:`Intl.Locale`}),` zu erstellen. Zum Beispiel:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.Locale & its dependencies -->`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.Locale`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`einfach`,children:[`Einfach`,n.jsx(r.a,{className:`header-link`,href:`#einfach`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`dynamischer-import--fähigkeitserkennung`,children:[`Dynamischer Import + Fähigkeitserkennung`,n.jsx(r.a,{className:`header-link`,href:`#dynamischer-import--fähigkeitserkennung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This platform already supports Intl.Locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Wenn dieses Paket `,n.jsx(r.code,{children:`Intl.Locale`}),` installiert, verbindet es Locale-Werte außerdem mit
`,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),`. Falls der installierte Kanonisierer die privaten
Locale-Slots von FormatJS nicht erkennt, ersetzt die Installation ihn durch den importierten
FormatJS-Kanonisierer. Native Locale-Werte, die vor dem Austausch erstellt wurden, bleiben
erkennbar. Der alleinige Import des `,n.jsx(r.code,{children:`Locale`}),`-Ponyfills lässt native globale APIs unangetastet.`]}),`
`,n.jsxs(r.h2,{id:`tests`,children:[`Tests`,n.jsx(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Bazel-Target `,n.jsx(r.code,{children:`:test262`}),` führt die Upstream-Suite gegen eine geprüfte Fehler-Baseline aus. Eine grüne Baseline-Prüfung bedeutet nicht, dass jeder Test bestanden wurde. Siehe den `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`; führen Sie `,n.jsx(r.code,{children:`bazel test //packages/intl-locale:test262-strict`}),` aus, um zu prüfen, ob alle Tests bestehen.`]}),`
`,n.jsxs(r.p,{children:[`Die Abdeckung von Locale Info umfasst Sortierreihenfolgen, Formatierer-Standardwerte,
Metadaten zur Schriftrichtung sowie Aliase für Unicode-Erweiterungen. Die isolierte Suite testet die
Locale-Installation einschließlich ihrer Verbindung zum Kanonisierer.
`,n.jsx(r.code,{children:`bazel test //tools/test262:combined-locale`}),` installiert alle FormatJS-Polyfills, um
ihr Zusammenspiel zu prüfen.`]}),`
`,n.jsxs(r.h2,{id:`wochentags--und-numerische-optionen`,children:[`Wochentags- und numerische Optionen`,n.jsx(r.a,{className:`header-link`,href:`#wochentags--und-numerische-optionen`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`firstDayOfWeek`}),` akzeptiert Unicode-Typbezeichner wie `,n.jsx(r.code,{children:`mon`}),`. Die numerischen Zeichenketten
`,n.jsx(r.code,{children:`0`}),` und `,n.jsx(r.code,{children:`7`}),` werden beide zu `,n.jsx(r.code,{children:`sun`}),`; `,n.jsx(r.code,{children:`1`}),` bis `,n.jsx(r.code,{children:`6`}),` werden zu `,n.jsx(r.code,{children:`mon`}),` bis `,n.jsx(r.code,{children:`sat`}),`.
Das leere numerische Unicode-Schlüsselwort in `,n.jsx(r.code,{children:`en-u-kn`}),` setzt `,n.jsx(r.code,{children:`numeric`}),` auf `,n.jsx(r.code,{children:`true`}),`.`]}),`
`,n.jsxs(r.h2,{id:`kompatibilität-von-wocheninformationen`,children:[`Kompatibilität von Wocheninformationen`,n.jsx(r.a,{className:`header-link`,href:`#kompatibilität-von-wocheninformationen`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getWeekInfo()`}),` folgt dem aktuellen ECMA-402-Entwurf: `,n.jsx(r.code,{children:`{firstDay, weekend}`}),` mit
ISO-Wochentagsnummern (Montag = 1, Sonntag = 7) und einem neuen Wochenend-Array pro Aufruf.
`,n.jsx(r.strong,{children:`Breaking Change:`}),` Die Eigenschaft `,n.jsx(r.code,{children:`minimalDays`}),` aus dem früheren Vorschlag wurde entfernt.
Anwender, die lokale Kalenderwochen berechnen, müssen diesen Wert separat ermitteln.
Wochendaten berücksichtigen verfügbare `,n.jsx(r.code,{children:`rg`}),`-Regionsüberschreibungen, `,n.jsx(r.code,{children:`sd`}),`-Unterteilungspräferenzen,
wenn keine Region explizit angegeben ist, sowie erkannte `,n.jsx(r.code,{children:`fw`}),`-Überschreibungen für den ersten Wochentag.`]}),`
`,n.jsxs(r.h3,{id:`receiver-validierung`,children:[`Receiver-Validierung`,n.jsx(r.a,{className:`header-link`,href:`#receiver-validierung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Locale-Getter und -Methoden erfordern eine echte, initialisierte Locale-Instanz.
Objekte, die von `,n.jsx(r.code,{children:`Locale.prototype`}),` erben, sowie Proxys um Locale-Instanzen
werfen einen `,n.jsx(r.code,{children:`TypeError`}),`. Fehlgeschlagene Aufrufe kennzeichnen den Empfänger nicht als Locale-Instanz.`]}),`
`,n.jsxs(r.p,{children:[`Als Objekte übergebene Gebietsschema-Tags werden standardmäßig in Zeichenketten konvertiert, einschließlich `,n.jsx(r.code,{children:`Symbol.toPrimitive`}),`
mit dem String-Hinweis und dem gewöhnlichen `,n.jsx(r.code,{children:`valueOf`}),`-Fallback. Aufrufbare Objekte werden
akzeptiert; primitive Werte außer Zeichenketten werden abgelehnt.`]}),`
`,n.jsxs(r.p,{children:[`Die Konstruktor-Option `,n.jsx(r.code,{children:`variants`}),` ersetzt vorhandene Varianten-Subtags, während
Erweiterungen erhalten bleiben. Leere, fehlerhafte und doppelte Varianten werfen einen `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsx(r.p,{children:`Gebietsschema-Tags werden kanonisiert, bevor Konstruktor-Überschreibungen angewendet werden, sodass
die Alias-Auflösung den ursprünglichen Sprach- und Schriftkontext nutzt.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`minimize()`}),` prüft Reduktionen des maximierten Gebietsschemas unter Beibehaltung von Varianten und
Erweiterungen. Beispielsweise wird `,n.jsx(r.code,{children:`und-Thai`}),` zu `,n.jsx(r.code,{children:`th`}),` und `,n.jsx(r.code,{children:`zh-Hant`}),` zu `,n.jsx(r.code,{children:`zh-TW`}),` minimiert.`]}),`
`,n.jsxs(r.p,{children:[`Kalender- und Stundenzyklus-Präferenzen berücksichtigen verfügbare `,n.jsx(r.code,{children:`rg`}),`-Überschreibungsdaten, dann die
explizite Region, `,n.jsx(r.code,{children:`sd`}),`-Unterteilung, wahrscheinliche Region und den Welt-Fallback. Eine Überschreibung
ohne Daten fällt auf die reguläre bevorzugte Region zurück.`]}),`
`,n.jsxs(r.p,{children:[`Locale-Options-Getter geben kanonische Unicode-Werte zurück, konsistent mit dem
serialisierten Tag. Beispielsweise wird die Kalenderoption `,n.jsx(r.code,{children:`islamicc`}),` zu `,n.jsx(r.code,{children:`islamic-civil`}),` aufgelöst.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`maximize()`}),` behält angegebene Komponenten bei und lässt nicht zugeordnete Tags unverändert.
Es sucht nur nach Likely-Subtag-Kandidaten für die angeforderte Sprache.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getCollations()`}),` filtert globale Kandidaten anhand des angeforderten Gebietsschemas. Eine
explizite `,n.jsx(r.code,{children:`co`}),`-Erweiterung gibt diesen Wert zurück; ein nicht zugeordnetes Gebietsschema gibt
`,n.jsx(r.code,{children:`emoji`}),` und `,n.jsx(r.code,{children:`eor`}),` zurück.`]}),`
`,n.jsxs(r.h2,{id:`änderungen-an-gebietsschemainformationen`,children:[`Änderungen an Gebietsschemainformationen`,n.jsx(r.a,{className:`header-link`,href:`#änderungen-an-gebietsschemainformationen`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getTextInfo()`}),` folgt den Schrift-Metadaten. Unicode-Erweiterungen ändern die
Richtung nicht; unbekannte oder ungerichtete Schriften geben `,n.jsx(r.code,{children:`{direction: undefined}`}),` zurück.
Anwender müssen diesen Fall berücksichtigen.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getNumberingSystems()`}),` gibt ein Standardsystem für das gefundene
`,n.jsx(r.code,{children:`Intl.NumberFormat`}),`-Gebietsschema zurück, sofern keine explizite `,n.jsx(r.code,{children:`nu`}),`-Erweiterung es einschränkt.
Ohne passendes Formatierer-Gebietsschema wird `,n.jsx(r.code,{children:`['latn']`}),` zurückgegeben.`]}),`
`,n.jsxs(r.h2,{id:`rust-hermes-erweiterung`,children:[`Rust-Hermes-Erweiterung`,n.jsx(r.a,{className:`header-link`,href:`#rust-hermes-erweiterung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Hermes SDK enthält eine Rust-Implementierung von `,n.jsx(r.code,{children:`Intl.Locale`}),`. Bauen Sie das Archiv
unter Linux, entpacken Sie es und verknüpfen Sie dessen Bazel-Target `,n.jsx(r.code,{children:`:locale`}),` neben der Hermes-Laufzeitumgebung.
Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`SDK-Installation`}),`
und das `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`eigenständige Beispiel`}),`.`]}),`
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
`,n.jsxs(r.p,{children:[`Für einen reinen Bytecode-Start kompilieren Sie `,n.jsx(r.code,{children:`js/extensions.js`}),` aus dem SDK und übergeben dessen
ausgewertetes Setup-Objekt als zweites Argument an jeden Installer. Die Core-/Contrib-Integration
nutzt `,n.jsx(r.code,{children:`js/32-IntlLocale.js`}),` und explizite C++-Registrierung.`]}),`
`,n.jsxs(r.p,{children:[`Rust verwaltet Locale-Datensätze, bis deren JS-Instanzen vom Garbage Collector bereinigt werden. Präferenz-Metadaten
sind statisch; Zahlensystem- und Sortierfähigkeiten werden zum Zeitpunkt des
Methodenaufrufs abgefragt. Bestehende Instanzen sehen später geladene Formatierer-Gebietsschemadaten.
Ohne Formatierer-Unterstützung fallen Zahlensysteme auf `,n.jsx(r.code,{children:`latn`}),` und Sortierungen
auf `,n.jsx(r.code,{children:`emoji`}),`/`,n.jsx(r.code,{children:`eor`}),` zurück; explizite `,n.jsx(r.code,{children:`nu`}),`/`,n.jsx(r.code,{children:`co`}),`-Einschränkungen gelten weiterhin.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getTimeZones()`}),` gibt eindeutige kanonische Zeitzonenbezeichner zurück. Veraltete
Territoriumsaliase verwenden den Likely-Language-Fallback: `,n.jsx(r.code,{children:`hye-Latn-SU`}),` wird zu
`,n.jsx(r.code,{children:`hy-Latn-AM`}),` kanonisiert, selbst ohne einen `,n.jsx(r.code,{children:`hy-Latn`}),`-Likely-Subtag-Eintrag.`]}),`
`,n.jsxs(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,n.jsx(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Gemessen am 2026-10-31 auf Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2; Stand `,n.jsx(r.code,{children:`56d15e997`}),`. Median aus sieben aufgewärmten Durchläufen.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS (Op./s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen (Op./s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Natives JS (Op./s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`153,508`}),n.jsx(r.td,{style:{textAlign:`right`},children:`212,989`}),n.jsx(r.td,{style:{textAlign:`right`},children:`495,987`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`maximize`}),n.jsx(r.td,{style:{textAlign:`right`},children:`129,910`}),n.jsx(r.td,{style:{textAlign:`right`},children:`167,115`}),n.jsx(r.td,{style:{textAlign:`right`},children:`926,798`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS verwendet die Intl-Hilfsfunktionen des Hosts. Bei TS mit allen Hilfsfunktionen sind alle FormatJS-Intl-APIs installiert.
Modulladen und Datenregistrierung sind ausgeschlossen. Die Messungen zur Objekterstellung umfassen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Dies sind Desktop-Mikrobenchmarks; native Gebietsschemadaten können
abweichen. † markiert verrauschte Zeilen (Durchlauf max/min > 1,5). Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Workloads, Befehle und Rohdaten`}),`.`]}),`
`,n.jsxs(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,n.jsx(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Rust-Kern-Operation`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust-Kern (Op./s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.168`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,948,875`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`maximize`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.218`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,578,961`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Dieselbe Maschine und derselbe Quellcode-Stand, optimierter Rust-Build, sieben aufgewärmte Durchläufe.
Zeitmessungen des Rust-Kerns schließen Hermes/JSI- und JS-Grenzaufwand aus; Eingaben sind vorbereitete
Rust-Strings/UTF-16. Unterschiede bei Daten und API-Grenzen schließen direkte Geschwindigkeitsvergleiche
gegenüber TS/nativem JS aus. † markiert Durchlauf max/min > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Workload-Details und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};