import{n as e,t}from"./index-Cum6YyZv.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`Ein Polyfill für Intl.DurationFormat`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`konformität-mit-der-ecma-402-spezifikation`,children:[`Konformität mit der ECMA-402-Spezifikation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#konformität-mit-der-ecma-402-spezifikation`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Dieses Paket implementiert `,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),`. Angaben zur Testabdeckung und zu bekannten Einschränkungen finden Sie im `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Felder von Objekten, die eine Zeitdauer darstellen, werden einmal in Number-Werte
konvertiert. Nicht ganzzahlige oder nicht endliche Ergebnisse lösen einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus,
BigInt- und Symbol-Werte einen `,(0,n.jsx)(r.code,{children:`TypeError`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Hostobjekte wie `,(0,n.jsx)(r.code,{children:`document.all`}),` behalten bei Optionen und Feldern für Zeitdauern ihre
Objektsemantik bei, auch bei der Formatierung über `,(0,n.jsx)(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Sie können Temporal vor oder nach DurationFormat laden. Registrieren Sie nach dem Laden einer
kompatiblen Temporal-Implementierung deren Namespace, um Zeitdauern mit Typmarkierung und
ISO-Zeichenketten für Zeitdauern zu formatieren:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`DurationFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`style`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'PT1H2M3S'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`Die Installationsroutine von FormatJS Temporal übernimmt die Registrierung automatisch.
Registrieren Sie den Namespace, bevor Sie öffentliche Methoden oder Getter von Temporal ändern.
Die Formatierung verwendet die bei der Registrierung gespeicherten intrinsischen Funktionen.`}),`
`,(0,n.jsxs)(r.h3,{id:`details-zur-spezifikation`,children:[`Details zur Spezifikation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#details-zur-spezifikation`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`TC39-Vorschlag`}),`: `,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Stufe`}),`: Stage 4 (endgültig verabschiedet)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`ECMA-402-Ausgabe`}),`: 12. Ausgabe (Juni 2025)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Seiten der Spezifikation`}),`: 57–62`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`-alle-funktionen-implementiert`,children:[`✅ Alle Funktionen implementiert`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-alle-funktionen-implementiert`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`kernmethoden`,children:[`Kernmethoden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#kernmethoden`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(duration)`})}),` – Formatiert ein Zeitdauerobjekt als lokalisierte Zeichenkette.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(duration)`})}),` – Formatiert eine Zeitdauer und gibt ein Array der Bestandteile zurück.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` – Gibt die ermittelten Formatierungsoptionen zurück.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`supportedLocalesOf(locales)`})}),` – Prüft, welche Gebietsschemata unterstützt werden.`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`stiloptionen`,children:[`Stiloptionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#stiloptionen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Alle 4 Stilwerte werden unterstützt:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` – Vollständiges Format (z. B. „3 Stunden, 25 Minuten“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),` (Standard) – Abgekürztes Format (z. B. „3 Std., 25 Min.“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'narrow'`})}),` – Kompaktestes Format (z. B. „3h 25m“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'digital'`})}),` – Digitaluhrformat (z. B. „3:25:00“)`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`zeiteinheiten`,children:[`Zeiteinheiten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zeiteinheiten`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Alle 10 Felder für Zeitdauern werden vollständig unterstützt:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Jahre`}),` (`,(0,n.jsx)(r.code,{children:`years`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Monate`}),` (`,(0,n.jsx)(r.code,{children:`months`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Wochen`}),` (`,(0,n.jsx)(r.code,{children:`weeks`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Tage`}),` (`,(0,n.jsx)(r.code,{children:`days`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Stunden`}),` (`,(0,n.jsx)(r.code,{children:`hours`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Minuten`}),` (`,(0,n.jsx)(r.code,{children:`minutes`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Sekunden`}),` (`,(0,n.jsx)(r.code,{children:`seconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Millisekunden`}),` (`,(0,n.jsx)(r.code,{children:`milliseconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Mikrosekunden`}),` (`,(0,n.jsx)(r.code,{children:`microseconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Nanosekunden`}),` (`,(0,n.jsx)(r.code,{children:`nanoseconds`}),`)`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Jede Einheit unterstützt mehrere Formatstile:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'long'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'narrow'`}),` – Textbasierte Formate`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'numeric'`}),` – Numerisches Format`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'2-digit'`}),` – Zweistelliges numerisches Format (für Stunden, Minuten und Sekunden)`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`anzeige-steuern`,children:[`Anzeige steuern`,(0,n.jsx)(r.a,{className:`header-link`,href:`#anzeige-steuern`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Anzeigeoptionen pro Einheit mit den Werten `,(0,n.jsx)(r.code,{children:`'always'`}),` | `,(0,n.jsx)(r.code,{children:`'auto'`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`yearsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`monthsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`weeksDisplay`}),`, `,(0,n.jsx)(r.code,{children:`daysDisplay`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`hoursDisplay`}),`, `,(0,n.jsx)(r.code,{children:`minutesDisplay`}),`, `,(0,n.jsx)(r.code,{children:`secondsDisplay`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`millisecondsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`microsecondsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei `,(0,n.jsx)(r.code,{children:`'auto'`}),` werden Nullwerte ausgelassen, bei `,(0,n.jsx)(r.code,{children:`'always'`}),` werden sie angezeigt.`]}),`
`,(0,n.jsxs)(r.h4,{id:`weitere-optionen`,children:[`Weitere Optionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#weitere-optionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`fractionalDigits`})}),` – Anzahl der Nachkommastellen festlegen (0–9 Stellen)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`numberingSystem`})}),` – Alternative Zahlensysteme (über 50 werden unterstützt)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`localeMatcher`})}),` – Algorithmus zur Auflösung des Gebietsschemas (`,(0,n.jsx)(r.code,{children:`'best fit'`}),` oder `,(0,n.jsx)(r.code,{children:`'lookup'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`anwendungsbeispiel`,children:[`Anwendungsbeispiel`,(0,n.jsx)(r.a,{className:`header-link`,href:`#anwendungsbeispiel`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`globaler-import`,children:[`Globaler Import`,(0,n.jsx)(r.a,{className:`header-link`,href:`#globaler-import`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`25`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` digital `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`digital`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`45`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` parts `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`Der globale Import enthält keine TypeScript-Typdeklarationen.
Für TypeScript-Projekte empfehlen wir stattdessen ES-Modul-Importe.`}),(0,n.jsx)(r.p,{children:`Wenn Sie den globalen Import verwenden, müssen Sie die entsprechenden Typdeklarationsdateien (.d.ts) manuell in Ihr Projekt einbinden, um Typfehler zu vermeiden.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`es-module`,children:[`ES-Module`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`25`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`voraussetzungen`,children:[`Voraussetzungen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#voraussetzungen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:(0,n.jsx)(r.code,{children:`Intl.ListFormat`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-listformat`,children:`Polyfill`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`Polyfill`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Laden Sie bei Bedarf das NumberFormat- oder ListFormat-Polyfill, bevor Sie
DurationFormat-Instanzen erstellen. Verwenden Sie den Einstiegspunkt `,(0,n.jsx)(r.code,{children:`polyfill`}),` oder
`,(0,n.jsx)(r.code,{children:`polyfill-force`}),` des Pakets, damit neue Instanzen den installierten Formatierer verwenden. Jede
Instanz behält die bei ihrer Erstellung ausgewählten Formatierer bei.`]}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`zahlensystem-validieren`,children:[`Zahlensystem validieren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zahlensystem-validieren`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei einer syntaktisch gültigen, aber nicht unterstützten Option `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` wird das vom
Gebietsschema unterstützte Zahlensystem verwendet. Nur fehlerhafte Unicode-Typkennungen lösen
einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus.`]}),`
`,(0,n.jsxs)(r.h2,{id:`zeitdauerdatensatz-validieren`,children:[`Zeitdauerdatensatz validieren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zeitdauerdatensatz-validieren`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Jedes Feld der Zeitdauer wird einmal in der von ECMA-402 vorgegebenen Reihenfolge gelesen. Alle
Felder müssen sich in endliche Ganzzahlen mit demselben Vorzeichen umwandeln lassen. Ungültige
numerische Felder lösen einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus, ein leerer Datensatz einen `,(0,n.jsx)(r.code,{children:`TypeError`}),`. Die
Absolutwerte für Jahre, Monate und Wochen müssen kleiner als `,(0,n.jsx)(r.code,{children:`2 ** 32`}),` sein, der Absolutwert der
normalisierten Sekunden kleiner als `,(0,n.jsx)(r.code,{children:`2 ** 53`}),`. Sekundenbruchteile fließen exakt in den
Grenzwertvergleich ein.`]}),`
`,(0,n.jsxs)(r.h2,{id:`integrierte-metadaten`,children:[`Integrierte Metadaten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integrierte-metadaten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`DurationFormat.length`}),` ist `,(0,n.jsx)(r.code,{children:`0`}),` und `,(0,n.jsx)(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),` ist `,(0,n.jsx)(r.code,{children:`1`}),`. Instanzen
identifizieren sich als `,(0,n.jsx)(r.code,{children:`[object Intl.DurationFormat]`}),` über `,(0,n.jsx)(r.code,{children:`Symbol.toStringTag`}),`.
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` gibt die Eigenschaften in der Reihenfolge der Spezifikation zurück und lässt
`,(0,n.jsx)(r.code,{children:`fractionalDigits`}),` weg, wenn kein expliziter Wert festgelegt wurde.`]}),`
`,(0,n.jsxs)(r.h2,{id:`negative-zeitdauern`,children:[`Negative Zeitdauern`,(0,n.jsx)(r.a,{className:`header-link`,href:`#negative-zeitdauern`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Eine negative Zeitdauer hat genau ein Minuszeichen vor der ersten angezeigten Einheit. Das gilt
auch bei einer führenden Null: Die digitale Formatierung von `,(0,n.jsx)(r.code,{children:`{seconds: -1}`}),` ergibt im Englischen
`,(0,n.jsx)(r.code,{children:`"-0:00:01"`}),`. Bei nachfolgenden Einheiten lassen sowohl `,(0,n.jsx)(r.code,{children:`format()`}),` als auch `,(0,n.jsx)(r.code,{children:`formatToParts()`}),` die
Vorzeichen weg.`]}),`
`,(0,n.jsx)(r.p,{children:`Numerische Zeitdauerfelder verwenden auch bei großen Werten keine Gruppierungstrennzeichen. Die
Trennzeichen für die Uhrzeit richten sich nach dem bei der Erstellung des Formatierers
ermittelten Gebietsschema. Textstile behalten die gebietsspezifische Gruppierung bei.
Berechnungen mit Bruchteilen bewahren den exakten ganzzahligen Wert jeder Eingabe vom Typ Number,
auch außerhalb des Bereichs sicher darstellbarer Ganzzahlen.`}),`
`,(0,n.jsxs)(r.p,{children:[`Ein numerischer Zeitstil gilt auch für kleinere Einheiten. Minuten und Sekunden bleiben
standardmäßig sichtbar. Kleinere Einheiten für Sekundenbruchteile verwenden `,(0,n.jsx)(r.code,{children:`auto`}),`. Für solche
Einheiten ist die Anzeigeoption `,(0,n.jsx)(r.code,{children:`always`}),` unzulässig und es darf keine Einheit mit Textstil
folgen.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Zwischen numerisch angezeigten Stunden und Sekunden bleiben auch null Minuten sichtbar, selbst
bei `,(0,n.jsx)(r.code,{children:`minutesDisplay: "auto"`}),`. Beispielsweise wird `,(0,n.jsx)(r.code,{children:`{hours: 1, seconds: 1}`}),` als `,(0,n.jsx)(r.code,{children:`"1:00:01"`}),`
formatiert.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Auflösung des Zahlensystems berücksichtigt auch Systeme, die die ausgewählte Abhängigkeit
`,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` unterstützt. Der Standard des Gebietsschemas steht weiterhin an erster
Stelle. Die Unterstützung wird je Konstruktor erst bei Bedarf geprüft. Die Daten für
Zeittrennzeichen enthalten sämtliche von CLDR bereitgestellten Symboldatensätze für
Zahlensysteme.`]}),`
`,(0,n.jsxs)(r.h3,{id:`temporal-integration`,children:[`Temporal-Integration`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal-integration`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Wenn vor dem Laden dieses Pakets eine Temporal-Implementierung verfügbar ist, akzeptieren
`,(0,n.jsx)(r.code,{children:`format`}),` und `,(0,n.jsx)(r.code,{children:`formatToParts`}),` über `,(0,n.jsx)(r.code,{children:`Temporal.Duration.from`}),` ISO-Zeichenketten für Zeitdauern. Die
Zeitdauern von Temporal werden mit zuvor gespeicherten intrinsischen Gettern gelesen. Spätere
Änderungen an `,(0,n.jsx)(r.code,{children:`Temporal.Duration.prototype`}),` wirken sich daher nicht auf die Formatierung aus. Bei
gewöhnlichen Zeitdauerobjekten bleibt die Lesereihenfolge der Eigenschaften gemäß ECMA-402
erhalten.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Auch ohne Temporal werden Zeitdauerobjekte unterstützt. Zeichenketten für Zeitdauern lösen dann
einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus. Diese Integration folgt den Änderungen an Intl im Temporal-Vorschlag.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-erweiterung-für-hermes`,children:[`Rust-Erweiterung für Hermes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-erweiterung-für-hermes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Die native Portierung implementiert die Validierung von Zeitdauern, die Auflösung von
Gebietsschemata und Optionen sowie die Formatierung in Rust. Die Hermes-Fassade behält die
Reihenfolge der Getter, die Konvertierung primitiver Werte, die Typmarkierungen der Empfänger und
die gespeicherten intrinsischen Temporal-Funktionen bei. Die Installationsroutinen für Quelltext
und Bytecode verwenden dieselbe Factory. Beide werden mit diesem TypeScript-Paket verglichen.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die Metadaten zu Gebietsschemata und Zeittrennzeichen für Zeitdauern bleiben statisch. Die
nativen Abhängigkeiten NumberFormat und ListFormat verwenden kompilierte Gebietsschemadaten des
SDK. Öffentliche JavaScript-Callbacks für Formatierer sind nicht erforderlich. Informationen zur
Installation, zu Daten-Hooks, zum Ladezeitpunkt von Temporal und zur unabhängigen Nutzung finden
Sie im `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Leitfaden zum Hermes-SDK`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Langformat`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,664`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,675`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`31,950`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts im Langformat`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`91,340`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,470`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`29,683`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Digitalformat`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`132,696`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`176,617`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`77,434`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts im Digitalformat`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`134,372`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`172,715`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`65,289`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Konstruktion + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`184,968`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`175,152`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation im Rust-Kern`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Langformat`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`4.084`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`244,837`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts im Langformat`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.996`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`250,227`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Digitalformat`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.719`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`581,591`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts im Digitalformat`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.628`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`614,293`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Konstruktion + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.806`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};