import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Ein Polyfill für Intl.DurationFormat`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`konformität-mit-der-ecma-402-spezifikation`,children:[`Konformität mit der ECMA-402-Spezifikation`,n.jsx(r.a,{className:`header-link`,href:`#konformität-mit-der-ecma-402-spezifikation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Dieses Paket implementiert `,n.jsx(r.code,{children:`Intl.DurationFormat`}),`. Angaben zur Testabdeckung und zu bekannten Einschränkungen finden Sie im `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Die Felder von Objekten, die eine Zeitdauer darstellen, werden einmal in Number-Werte
konvertiert. Nicht ganzzahlige oder nicht endliche Ergebnisse lösen einen `,n.jsx(r.code,{children:`RangeError`}),` aus,
BigInt- und Symbol-Werte einen `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Hostobjekte wie `,n.jsx(r.code,{children:`document.all`}),` behalten bei Optionen und Feldern für Zeitdauern ihre
Objektsemantik bei, auch bei der Formatierung über `,n.jsx(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),`.`]}),`
`,n.jsx(r.p,{children:`Sie können Temporal vor oder nach DurationFormat laden. Registrieren Sie nach dem Laden einer
kompatiblen Temporal-Implementierung deren Namespace, um Zeitdauern mit Typmarkierung und
ISO-Zeichenketten für Zeitdauern zu formatieren:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'PT1H2M3S'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Die Installationsroutine von FormatJS Temporal übernimmt die Registrierung automatisch.
Registrieren Sie den Namespace, bevor Sie öffentliche Methoden oder Getter von Temporal ändern.
Die Formatierung verwendet die bei der Registrierung gespeicherten intrinsischen Funktionen.`}),`
`,n.jsxs(r.h3,{id:`details-zur-spezifikation`,children:[`Details zur Spezifikation`,n.jsx(r.a,{className:`header-link`,href:`#details-zur-spezifikation`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`TC39-Vorschlag`}),`: `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Stufe`}),`: Stage 4 (endgültig verabschiedet)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`ECMA-402-Ausgabe`}),`: 12. Ausgabe (Juni 2025)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Seiten der Spezifikation`}),`: 57–62`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`-alle-funktionen-implementiert`,children:[`✅ Alle Funktionen implementiert`,n.jsx(r.a,{className:`header-link`,href:`#-alle-funktionen-implementiert`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`kernmethoden`,children:[`Kernmethoden`,n.jsx(r.a,{className:`header-link`,href:`#kernmethoden`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(duration)`})}),` – Formatiert ein Zeitdauerobjekt als lokalisierte Zeichenkette.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(duration)`})}),` – Formatiert eine Zeitdauer und gibt ein Array der Bestandteile zurück.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` – Gibt die ermittelten Formatierungsoptionen zurück.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`supportedLocalesOf(locales)`})}),` – Prüft, welche Gebietsschemata unterstützt werden.`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`stiloptionen`,children:[`Stiloptionen`,n.jsx(r.a,{className:`header-link`,href:`#stiloptionen`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Alle 4 Stilwerte werden unterstützt:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` – Vollständiges Format (z. B. „3 Stunden, 25 Minuten“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),` (Standard) – Abgekürztes Format (z. B. „3 Std., 25 Min.“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'narrow'`})}),` – Kompaktestes Format (z. B. „3h 25m“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'digital'`})}),` – Digitaluhrformat (z. B. „3:25:00“)`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`zeiteinheiten`,children:[`Zeiteinheiten`,n.jsx(r.a,{className:`header-link`,href:`#zeiteinheiten`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Alle 10 Felder für Zeitdauern werden vollständig unterstützt:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Jahre`}),` (`,n.jsx(r.code,{children:`years`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Monate`}),` (`,n.jsx(r.code,{children:`months`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Wochen`}),` (`,n.jsx(r.code,{children:`weeks`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Tage`}),` (`,n.jsx(r.code,{children:`days`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Stunden`}),` (`,n.jsx(r.code,{children:`hours`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Minuten`}),` (`,n.jsx(r.code,{children:`minutes`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Sekunden`}),` (`,n.jsx(r.code,{children:`seconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Millisekunden`}),` (`,n.jsx(r.code,{children:`milliseconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Mikrosekunden`}),` (`,n.jsx(r.code,{children:`microseconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Nanosekunden`}),` (`,n.jsx(r.code,{children:`nanoseconds`}),`)`]}),`
`]}),`
`,n.jsx(r.p,{children:`Jede Einheit unterstützt mehrere Formatstile:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),`, `,n.jsx(r.code,{children:`'short'`}),`, `,n.jsx(r.code,{children:`'narrow'`}),` – Textbasierte Formate`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'numeric'`}),` – Numerisches Format`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'2-digit'`}),` – Zweistelliges numerisches Format (für Stunden, Minuten und Sekunden)`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`anzeige-steuern`,children:[`Anzeige steuern`,n.jsx(r.a,{className:`header-link`,href:`#anzeige-steuern`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Anzeigeoptionen pro Einheit mit den Werten `,n.jsx(r.code,{children:`'always'`}),` | `,n.jsx(r.code,{children:`'auto'`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`yearsDisplay`}),`, `,n.jsx(r.code,{children:`monthsDisplay`}),`, `,n.jsx(r.code,{children:`weeksDisplay`}),`, `,n.jsx(r.code,{children:`daysDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`hoursDisplay`}),`, `,n.jsx(r.code,{children:`minutesDisplay`}),`, `,n.jsx(r.code,{children:`secondsDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`millisecondsDisplay`}),`, `,n.jsx(r.code,{children:`microsecondsDisplay`}),`, `,n.jsx(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Bei `,n.jsx(r.code,{children:`'auto'`}),` werden Nullwerte ausgelassen, bei `,n.jsx(r.code,{children:`'always'`}),` werden sie angezeigt.`]}),`
`,n.jsxs(r.h4,{id:`weitere-optionen`,children:[`Weitere Optionen`,n.jsx(r.a,{className:`header-link`,href:`#weitere-optionen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`fractionalDigits`})}),` – Anzahl der Nachkommastellen festlegen (0–9 Stellen)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` – Alternative Zahlensysteme (über 50 werden unterstützt)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`localeMatcher`})}),` – Algorithmus zur Auflösung des Gebietsschemas (`,n.jsx(r.code,{children:`'best fit'`}),` oder `,n.jsx(r.code,{children:`'lookup'`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`anwendungsbeispiel`,children:[`Anwendungsbeispiel`,n.jsx(r.a,{className:`header-link`,href:`#anwendungsbeispiel`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`globaler-import`,children:[`Globaler Import`,n.jsx(r.a,{className:`header-link`,href:`#globaler-import`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` digital `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`digital`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`45`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` parts `,n.jsx(r.span,{className:`token operator`,children:`=`}),` formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`Der globale Import enthält keine TypeScript-Typdeklarationen.
Für TypeScript-Projekte empfehlen wir stattdessen ES-Modul-Importe.`}),n.jsx(r.p,{children:`Wenn Sie den globalen Import verwenden, müssen Sie die entsprechenden Typdeklarationsdateien (.d.ts) manuell in Ihr Projekt einbinden, um Typfehler zu vermeiden.`})]}),`
`,n.jsxs(r.h4,{id:`es-module`,children:[`ES-Module`,n.jsx(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`voraussetzungen`,children:[`Voraussetzungen`,n.jsx(r.a,{className:`header-link`,href:`#voraussetzungen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:n.jsx(r.code,{children:`Intl.ListFormat`})}),` oder `,n.jsx(r.a,{href:`intl-listformat`,children:`Polyfill`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` oder `,n.jsx(r.a,{href:`intl-numberformat`,children:`Polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Laden Sie bei Bedarf das NumberFormat- oder ListFormat-Polyfill, bevor Sie
DurationFormat-Instanzen erstellen. Verwenden Sie den Einstiegspunkt `,n.jsx(r.code,{children:`polyfill`}),` oder
`,n.jsx(r.code,{children:`polyfill-force`}),` des Pakets, damit neue Instanzen den installierten Formatierer verwenden. Jede
Instanz behält die bei ihrer Erstellung ausgewählten Formatierer bei.`]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,n.jsx(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`zahlensystem-validieren`,children:[`Zahlensystem validieren`,n.jsx(r.a,{className:`header-link`,href:`#zahlensystem-validieren`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Bei einer syntaktisch gültigen, aber nicht unterstützten Option `,n.jsx(r.code,{children:`numberingSystem`}),` wird das vom
Gebietsschema unterstützte Zahlensystem verwendet. Nur fehlerhafte Unicode-Typkennungen lösen
einen `,n.jsx(r.code,{children:`RangeError`}),` aus.`]}),`
`,n.jsxs(r.h2,{id:`zeitdauerdatensatz-validieren`,children:[`Zeitdauerdatensatz validieren`,n.jsx(r.a,{className:`header-link`,href:`#zeitdauerdatensatz-validieren`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Jedes Feld der Zeitdauer wird einmal in der von ECMA-402 vorgegebenen Reihenfolge gelesen. Alle
Felder müssen sich in endliche Ganzzahlen mit demselben Vorzeichen umwandeln lassen. Ungültige
numerische Felder lösen einen `,n.jsx(r.code,{children:`RangeError`}),` aus, ein leerer Datensatz einen `,n.jsx(r.code,{children:`TypeError`}),`. Die
Absolutwerte für Jahre, Monate und Wochen müssen kleiner als `,n.jsx(r.code,{children:`2 ** 32`}),` sein, der Absolutwert der
normalisierten Sekunden kleiner als `,n.jsx(r.code,{children:`2 ** 53`}),`. Sekundenbruchteile fließen exakt in den
Grenzwertvergleich ein.`]}),`
`,n.jsxs(r.h2,{id:`integrierte-metadaten`,children:[`Integrierte Metadaten`,n.jsx(r.a,{className:`header-link`,href:`#integrierte-metadaten`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`DurationFormat.length`}),` ist `,n.jsx(r.code,{children:`0`}),` und `,n.jsx(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),` ist `,n.jsx(r.code,{children:`1`}),`. Instanzen
identifizieren sich als `,n.jsx(r.code,{children:`[object Intl.DurationFormat]`}),` über `,n.jsx(r.code,{children:`Symbol.toStringTag`}),`.
`,n.jsx(r.code,{children:`resolvedOptions()`}),` gibt die Eigenschaften in der Reihenfolge der Spezifikation zurück und lässt
`,n.jsx(r.code,{children:`fractionalDigits`}),` weg, wenn kein expliziter Wert festgelegt wurde.`]}),`
`,n.jsxs(r.h2,{id:`negative-zeitdauern`,children:[`Negative Zeitdauern`,n.jsx(r.a,{className:`header-link`,href:`#negative-zeitdauern`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Eine negative Zeitdauer hat genau ein Minuszeichen vor der ersten angezeigten Einheit. Das gilt
auch bei einer führenden Null: Die digitale Formatierung von `,n.jsx(r.code,{children:`{seconds: -1}`}),` ergibt im Englischen
`,n.jsx(r.code,{children:`"-0:00:01"`}),`. Bei nachfolgenden Einheiten lassen sowohl `,n.jsx(r.code,{children:`format()`}),` als auch `,n.jsx(r.code,{children:`formatToParts()`}),` die
Vorzeichen weg.`]}),`
`,n.jsx(r.p,{children:`Numerische Zeitdauerfelder verwenden auch bei großen Werten keine Gruppierungstrennzeichen. Die
Trennzeichen für die Uhrzeit richten sich nach dem bei der Erstellung des Formatierers
ermittelten Gebietsschema. Textstile behalten die gebietsspezifische Gruppierung bei.
Berechnungen mit Bruchteilen bewahren den exakten ganzzahligen Wert jeder Eingabe vom Typ Number,
auch außerhalb des Bereichs sicher darstellbarer Ganzzahlen.`}),`
`,n.jsxs(r.p,{children:[`Ein numerischer Zeitstil gilt auch für kleinere Einheiten. Minuten und Sekunden bleiben
standardmäßig sichtbar. Kleinere Einheiten für Sekundenbruchteile verwenden `,n.jsx(r.code,{children:`auto`}),`. Für solche
Einheiten ist die Anzeigeoption `,n.jsx(r.code,{children:`always`}),` unzulässig und es darf keine Einheit mit Textstil
folgen.`]}),`
`,n.jsxs(r.p,{children:[`Zwischen numerisch angezeigten Stunden und Sekunden bleiben auch null Minuten sichtbar, selbst
bei `,n.jsx(r.code,{children:`minutesDisplay: "auto"`}),`. Beispielsweise wird `,n.jsx(r.code,{children:`{hours: 1, seconds: 1}`}),` als `,n.jsx(r.code,{children:`"1:00:01"`}),`
formatiert.`]}),`
`,n.jsxs(r.p,{children:[`Die Auflösung des Zahlensystems berücksichtigt auch Systeme, die die ausgewählte Abhängigkeit
`,n.jsx(r.code,{children:`Intl.NumberFormat`}),` unterstützt. Der Standard des Gebietsschemas steht weiterhin an erster
Stelle. Die Unterstützung wird je Konstruktor erst bei Bedarf geprüft. Die Daten für
Zeittrennzeichen enthalten sämtliche von CLDR bereitgestellten Symboldatensätze für
Zahlensysteme.`]}),`
`,n.jsxs(r.h3,{id:`temporal-integration`,children:[`Temporal-Integration`,n.jsx(r.a,{className:`header-link`,href:`#temporal-integration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Wenn vor dem Laden dieses Pakets eine Temporal-Implementierung verfügbar ist, akzeptieren
`,n.jsx(r.code,{children:`format`}),` und `,n.jsx(r.code,{children:`formatToParts`}),` über `,n.jsx(r.code,{children:`Temporal.Duration.from`}),` ISO-Zeichenketten für Zeitdauern. Die
Zeitdauern von Temporal werden mit zuvor gespeicherten intrinsischen Gettern gelesen. Spätere
Änderungen an `,n.jsx(r.code,{children:`Temporal.Duration.prototype`}),` wirken sich daher nicht auf die Formatierung aus. Bei
gewöhnlichen Zeitdauerobjekten bleibt die Lesereihenfolge der Eigenschaften gemäß ECMA-402
erhalten.`]}),`
`,n.jsxs(r.p,{children:[`Auch ohne Temporal werden Zeitdauerobjekte unterstützt. Zeichenketten für Zeitdauern lösen dann
einen `,n.jsx(r.code,{children:`RangeError`}),` aus. Diese Integration folgt den Änderungen an Intl im Temporal-Vorschlag.`]}),`
`,n.jsxs(r.h2,{id:`rust-erweiterung-für-hermes`,children:[`Rust-Erweiterung für Hermes`,n.jsx(r.a,{className:`header-link`,href:`#rust-erweiterung-für-hermes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Die native Portierung implementiert die Validierung von Zeitdauern, die Auflösung von
Gebietsschemata und Optionen sowie die Formatierung in Rust. Die Hermes-Fassade behält die
Reihenfolge der Getter, die Konvertierung primitiver Werte, die Typmarkierungen der Empfänger und
die gespeicherten intrinsischen Temporal-Funktionen bei. Die Installationsroutinen für Quelltext
und Bytecode verwenden dieselbe Factory. Beide werden mit diesem TypeScript-Paket verglichen.`}),`
`,n.jsxs(r.p,{children:[`Die Metadaten zu Gebietsschemata und Zeittrennzeichen für Zeitdauern bleiben statisch. Die
nativen Abhängigkeiten NumberFormat und ListFormat verwenden kompilierte Gebietsschemadaten des
SDK. Öffentliche JavaScript-Callbacks für Formatierer sind nicht erforderlich. Informationen zur
Installation, zu Daten-Hooks, zum Ladezeitpunkt von Temporal und zur unabhängigen Nutzung finden
Sie im `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Leitfaden zum Hermes-SDK`}),`.`]}),`
`,n.jsxs(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,n.jsx(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,n.jsx(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Langformat`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,664`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`31,950`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts im Langformat`}),n.jsx(r.td,{style:{textAlign:`right`},children:`91,340`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,470`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,683`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Digitalformat`}),n.jsx(r.td,{style:{textAlign:`right`},children:`132,696`}),n.jsx(r.td,{style:{textAlign:`right`},children:`176,617`}),n.jsx(r.td,{style:{textAlign:`right`},children:`77,434`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts im Digitalformat`}),n.jsx(r.td,{style:{textAlign:`right`},children:`134,372`}),n.jsx(r.td,{style:{textAlign:`right`},children:`172,715`}),n.jsx(r.td,{style:{textAlign:`right`},children:`65,289`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`184,968`}),n.jsx(r.td,{style:{textAlign:`right`},children:`175,152`}),n.jsx(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,n.jsxs(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,n.jsx(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation im Rust-Kern`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Langformat`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4.084`}),n.jsx(r.td,{style:{textAlign:`right`},children:`244,837`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts im Langformat`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`250,227`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Digitalformat`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.719`}),n.jsx(r.td,{style:{textAlign:`right`},children:`581,591`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts im Digitalformat`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.628`}),n.jsx(r.td,{style:{textAlign:`right`},children:`614,293`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.806`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};