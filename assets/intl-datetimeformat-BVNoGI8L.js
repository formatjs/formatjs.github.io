import{n as e,t}from"./index-CLARNu4x.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Ein Polyfill für Intl.DateTimeFormat, getestet mit der `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`offiziellen ECMAScript-Konformitäts-Testsuite`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`size`})]}),`
`,n.jsx(i,{type:`caution`,children:n.jsx(r.p,{children:`Der gregorianische Kalender und ISO 8601 sind integriert. Andere Kalender
erfordern optionale Module und gebietsschemaspezifische Muster. Bei Anfragen
für nicht geladene Kalender wird auf einen geladenen Kalender zurückgegriffen.`})}),`
`,n.jsxs(r.p,{children:[`Zeichenketten mit einem Zeitversatz für `,n.jsx(r.code,{children:`timeZone`}),` verwenden Stunden- und Minutenangaben wie `,n.jsx(r.code,{children:`+05:30`}),`.`]}),`
`,n.jsx(r.p,{children:`Zeitzonenpakete enthalten historische Zeitumstellungen und wiederkehrende künftige Regeln aus
IANA-TZif-Dateien. Die Sommerzeitregelungen der festgelegten Version gelten auch nach 2100
weiter. Spätere gesetzliche Änderungen erfordern aktualisierte Zeitzonendaten.`}),`
`,n.jsxs(r.h2,{id:`konformität-mit-der-ecma-402-spezifikation`,children:[`Konformität mit der ECMA-402-Spezifikation`,n.jsx(r.a,{className:`header-link`,href:`#konformität-mit-der-ecma-402-spezifikation`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Die Caches für private Slots, Gebietsschemata und Muster speichern beim Laden der Module Verweise
auf ihre WeakMap-Methoden.`}),`
`,n.jsxs(r.p,{children:[`Dieses Paket implementiert `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. Angaben zur Testabdeckung und zu bekannten Einschränkungen finden Sie im `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Bei der Ausgabe von Mustern bleiben unbekannte Felder als Teile vom Typ `,n.jsx(r.code,{children:`unknown`}),` erhalten.
Zweistellige Felder behalten die letzten beiden Unicode-Codepunkte bei, auch bei Ziffern
außerhalb der mehrsprachigen Basisebene.`]}),`
`,n.jsxs(r.p,{children:[`Für die Anzeige nicht positiver Kalenderjahre gilt
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402 §11.5.4, Schritt 15.f.iv`}),`: Das
angezeigte Jahr ist `,n.jsx(r.code,{children:`1 - year`}),`. So wird beispielsweise das buddhistische Jahr 0 als 1 angezeigt.
Natives ICU zeigt derzeit 0 an. Kalenderberechnungen verwenden weiterhin das ursprüngliche Jahr.
Lokale Zeitdatensätze für den gregorianischen Kalender und ISO behalten gemäß
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12, Tabelle 17`}),`
astronomische Jahreszahlen mit Vorzeichen bei. Beim Formatieren wird das Jahr 0 zu 1 v. Chr. und
das Jahr −1 zu 2 v. Chr.`]}),`
`,n.jsxs(r.p,{children:[`Das interne Parsen gebietsschemaspezifischer Muster folgt
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),` und verwendet zuvor
gespeicherte Zeichenkettenoperationen. Der Stand der vollständigen Konformität des Formatierers
wird weiterhin im obigen Bericht dokumentiert.`]}),`
`,n.jsxs(r.p,{children:[`Die Speicherzuweisung für das Ergebnis von `,n.jsx(r.code,{children:`formatToParts`}),` folgt
`,n.jsx(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),`. Jeder zurückgegebene
Teil hat eigene schreibbare, aufzählbare und konfigurierbare Dateneigenschaften `,n.jsx(r.code,{children:`type`}),` und
`,n.jsx(r.code,{children:`value`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Für TypeScript und Rust laufen in der Bazel-CI außerdem unabhängige Snapshot-Vergleiche mit ICU4J 79.1: 12.808
Fälle decken 17 Gebietsschemata, Kalender, Zahlensysteme, Sommerzeit, Stile, Sekundenbruchteile
und Bestandteile von Zeiträumen ab. Die Snapshots enthalten die Rohdaten von ICU4J und ICU4C
einschließlich der von ECMA-402 geforderten Abweichungen. Sie belegen keine vollständige
Übereinstimmung mit ICU. Siehe
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`Snapshot-Abdeckung`}),`.
ICU4C 79 prüft unabhängig davon 145 Zeichenketten für Zeiträume an Tageszeitgrenzen gegen ICU4J,
einschließlich 12- und 24-Stunden-Anzeigen sowie expliziter flexibler Tageszeiten. Die
vollständige Prüfung erfasst außerdem ICU4C-Zeichenketten und -Bestandteile für 5.678 Zeiträume.
Nicht klassifizierte Unterschiede lassen die Prüfung fehlschlagen. Anhand der Felder der
Endpunkte werden Korrekturen gemäß Spezifikation geprüft. Generierte Zeitraumvorlagen werden vor
dem Abgleich expandiert. Tests der Paketgröße überwachen das Wachstum der Gebietsschemadaten.`]}),`
`,n.jsxs(r.h3,{id:`implementierte-funktionen`,children:[`Implementierte Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#implementierte-funktionen`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`-kernmethoden`,children:[`✅ Kernmethoden`,n.jsx(r.a,{className:`header-link`,href:`#-kernmethoden`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(date)`})}),` – Formatiert ein einzelnes Datum bzw. eine Uhrzeit.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(date)`})}),` – Formatiert ein Datum bzw. eine Uhrzeit und gibt ein Array der Bestandteile zurück.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRange(startDate, endDate)`})}),` – Formatiert einen Zeitraum (`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Vorschlag`}),`).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` – Formatiert einen Zeitraum und gibt ein Array der Bestandteile mit Herkunftsangaben zurück.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` – Gibt die ermittelten Formatierungsoptionen zurück.`]}),`
`]}),`
`,n.jsx(r.p,{children:`Muster für Zeiträume können andere Feldbreiten verwenden als Muster für einzelne Datumsangaben.
Bei auf einen Zeitpunkt reduzierten Zeiträumen wird die Ausgabe für ein einzelnes Datum
verwendet. Gemeinsame Felder stammen vom Anfang des Zeitraums.`}),`
`,n.jsxs(r.h4,{id:`temporal-eingaben`,children:[`Temporal-Eingaben`,n.jsx(r.a,{className:`header-link`,href:`#temporal-eingaben`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ist `,n.jsx(r.code,{children:`globalThis.Temporal`}),` vor dem Import dieses Polyfills verfügbar, akzeptieren alle vier
Formatierungsmethoden Werte der Typen `,n.jsx(r.code,{children:`Temporal.PlainDate`}),`, `,n.jsx(r.code,{children:`PlainDateTime`}),`, `,n.jsx(r.code,{children:`PlainTime`}),`,
`,n.jsx(r.code,{children:`PlainYearMonth`}),`, `,n.jsx(r.code,{children:`PlainMonthDay`}),` und `,n.jsx(r.code,{children:`Instant`}),`. Bei Plain-Werten werden die Felder der lokalen
Uhrzeit verwendet, bei `,n.jsx(r.code,{children:`Instant`}),` die Zeitzone des Formatierers. Die Endpunkte eines Zeitraums
müssen denselben Temporal-Typ haben. `,n.jsx(r.code,{children:`ZonedDateTime`}),` wird gemäß der
`,n.jsx(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`Integration von Temporal in Intl`}),`
abgelehnt. Die Formatierung greift auf zuvor gespeicherte intrinsische Temporal-Funktionen zu,
ignoriert Überschreibungen auf Instanzebene und konvertiert Eingabefelder, ohne den älteren
`,n.jsx(r.code,{children:`RegExp`}),`-Zustand zu verändern.`]}),`
`,n.jsxs(r.p,{children:[`Installieren Sie in Laufzeitumgebungen ohne natives Temporal
`,n.jsx(r.a,{href:`/docs/polyfills/temporal`,children:n.jsx(r.code,{children:`@formatjs/temporal`})}),` und laden Sie es zuerst:`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Die Optionen wählen nur Felder aus, die für den Eingabetyp relevant sind. Optionen ohne
Überschneidung mit diesen Feldern lösen einen `,n.jsx(r.code,{children:`TypeError`}),` aus, inkompatible Kalender einen
`,n.jsx(r.code,{children:`RangeError`}),`. Unterstützt werden die Kalender `,n.jsx(r.code,{children:`gregory`}),`, `,n.jsx(r.code,{children:`iso8601`}),`, `,n.jsx(r.code,{children:`buddhist`}),`, `,n.jsx(r.code,{children:`coptic`}),`,
`,n.jsx(r.code,{children:`ethiopic`}),`, `,n.jsx(r.code,{children:`ethioaa`}),`, `,n.jsx(r.code,{children:`roc`}),`, `,n.jsx(r.code,{children:`indian`}),`, `,n.jsx(r.code,{children:`islamic-civil`}),`, `,n.jsx(r.code,{children:`islamic-tbla`}),`, `,n.jsx(r.code,{children:`islamic-umalqura`}),`,
`,n.jsx(r.code,{children:`persian`}),`, `,n.jsx(r.code,{children:`japanese`}),`, `,n.jsx(r.code,{children:`hebrew`}),`, `,n.jsx(r.code,{children:`chinese`}),` und `,n.jsx(r.code,{children:`dangi`}),`. Bei `,n.jsx(r.code,{children:`PlainYearMonth`}),` und `,n.jsx(r.code,{children:`PlainMonthDay`}),`
muss der Kalender des Formatierers exakt übereinstimmen, auch bei `,n.jsx(r.code,{children:`iso8601`}),`. Kalenderaliase
werden kanonisiert. `,n.jsx(r.code,{children:`calendar: 'islamicc'`}),` wählt `,n.jsx(r.code,{children:`islamic-civil`}),` aus.`]}),`
`,n.jsxs(r.h4,{id:`-optionen-datestyle-und-timestyle`,children:[`✅ Optionen dateStyle und timeStyle`,n.jsx(r.a,{className:`header-link`,href:`#-optionen-datestyle-und-timestyle`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Vorschlag`}),`: `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`Intl.DateTimeFormat dateStyle & timeStyle`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Werte`}),`: `,n.jsx(r.code,{children:`'full'`}),`, `,n.jsx(r.code,{children:`'long'`}),`, `,n.jsx(r.code,{children:`'medium'`}),`, `,n.jsx(r.code,{children:`'short'`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Verwendung`}),`: Einzeln oder gemeinsam zur schnellen Formatierung von Datum und Uhrzeit`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Beispiel`}),`:`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`globaler-import`,children:[`Globaler Import`,n.jsx(r.a,{className:`header-link`,href:`#globaler-import`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`dateStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`timeStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`Der globale Import enthält keine TypeScript-Typdeklarationen.
Für TypeScript-Projekte empfehlen wir stattdessen ES-Modul-Importe.`}),n.jsx(r.p,{children:`Wenn Sie den globalen Import verwenden, müssen Sie die entsprechenden Typdeklarationsdateien (.d.ts) manuell in Ihr Projekt einbinden, um Typfehler zu vermeiden.`})]}),`
`,n.jsxs(r.h4,{id:`es-module`,children:[`ES-Module`,n.jsx(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`dateStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`timeStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`-erweiterte-optionen-für-timezonename`,children:[`✅ Erweiterte Optionen für timeZoneName`,n.jsx(r.a,{className:`header-link`,href:`#-erweiterte-optionen-für-timezonename`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Bei historischen Zeitzonen bleiben direkte CLDR-Namen für die Zeit vor 1970 erhalten. Beim
Rückgriff auf lokalisierte GMT-Namen werden auch die Sekunden des Zeitversatzes angegeben.`}),`
`,n.jsxs(r.p,{children:[`Alle 6 Werte für `,n.jsx(r.code,{children:`timeZoneName`}),` werden unterstützt:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),` – Kurzes Standardformat (z. B. „EST“, „PST“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` – Langes Standardformat (z. B. „Eastern Standard Time“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'shortOffset'`})}),` – Kurzformat mit UTC-Versatz (z. B. „GMT-5“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'longOffset'`})}),` – Langformat mit UTC-Versatz (z. B. „GMT-05:00“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'shortGeneric'`})}),` – Kurzes generisches Format ohne Ortsbezug (z. B. „ET“, „PT“)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'longGeneric'`})}),` – Langes generisches Format ohne Ortsbezug (z. B. „Eastern Time“)`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`-weitere-funktionen`,children:[`✅ Weitere Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#-weitere-funktionen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`dayPeriod`}),` – Tageszeiten formatieren (`,n.jsx(r.code,{children:`'narrow'`}),`, `,n.jsx(r.code,{children:`'short'`}),`, `,n.jsx(r.code,{children:`'long'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`fractionalSecondDigits`}),` – Nachkommastellen für Sekunden festlegen (1–3 Stellen)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`era`}),` – Ära formatieren (`,n.jsx(r.code,{children:`'narrow'`}),`, `,n.jsx(r.code,{children:`'short'`}),`, `,n.jsx(r.code,{children:`'long'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`hour12`}),` und `,n.jsx(r.strong,{children:`hourCycle`}),` – Zwischen 12- und 24-Stunden-Format wählen`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Vollständige Unterstützung für IANA-Zeitzonen`}),` – Über 600 Zeitzonen mit präzisen Sommerzeitumstellungen`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Zeitzonen mit UTC-Versatz`}),` – Direkte Angabe des Versatzes (z. B. `,n.jsx(r.code,{children:`'+01:00'`}),`, `,n.jsx(r.code,{children:`'-05:30'`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`nicht-implementiert-vorschläge-in-stage-27--noch-nicht-endgültig-verabschiedet`,children:[`Nicht implementiert (Vorschläge in Stage 2.7 – noch nicht endgültig verabschiedet)`,n.jsx(r.a,{className:`header-link`,href:`#nicht-implementiert-vorschläge-in-stage-27--noch-nicht-endgültig-verabschiedet`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Option eraDisplay`}),` – Sichtbarkeit der Ära steuern (`,n.jsx(r.code,{children:`'always'`}),`, `,n.jsx(r.code,{children:`'never'`}),`, `,n.jsx(r.code,{children:`'auto'`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Unterstützung für monthCode`}),` – Monatscodes nach ISO 8601 für nicht gregorianische Kalender`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`funktionen`,children:[`Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#funktionen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`voraussetzungen`,children:[`Voraussetzungen`,n.jsx(r.a,{className:`header-link`,href:`#voraussetzungen`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Dieses Paket benötigt folgende Funktionen:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` oder `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`Polyfill`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:n.jsx(r.code,{children:`Intl.Locale`})}),` oder `,n.jsx(r.a,{href:`intl-locale`,children:`Polyfill`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` mit `,n.jsx(r.code,{children:`formatToParts`}),` und Unterstützung für das gewählte Zahlensystem oder das `,n.jsx(r.a,{href:`intl-numberformat`,children:`NumberFormat-Polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Die Option `,n.jsx(r.code,{children:`numberingSystem`}),` und die Erweiterung `,n.jsx(r.code,{children:`nu`}),` des Gebietsschemas unterstützen numerische
CLDR-Zahlensysteme, einschließlich Ziffern außerhalb der mehrsprachigen Basisebene wie bei Adlam.
Zweistellige Felder behalten zwei vollständige Ziffern bei. Laden Sie das NumberFormat-Polyfill,
wenn die Hostumgebung das gewünschte Zahlensystem nicht unterstützt.`]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`über-polyfill-fastlyio`,children:[`Über polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#über-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Mit dem `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`URL-Generator von polyfill-fastly.io`}),` können Sie ein Skript-Tag für das Polyfill von `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` erstellen. Die erzeugte URL enthält standardmäßig keine Gebietsschemadaten. Um diese einzubinden, ergänzen Sie die Liste der Funktionen um `,n.jsx(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),` und die Gebietsschemadaten aller erforderlichen Polyfills. Beispiel:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Das Polyfill ersetzt außerdem `,n.jsx(r.code,{children:`Date.prototype.toLocaleString`}),`, `,n.jsx(r.code,{children:`toLocaleDateString`}),` und
`,n.jsx(r.code,{children:`toLocaleTimeString`}),` durch Implementierungen gemäß ECMA-402. Dazu gehören die Standardvorgaben
für Datum und Uhrzeit, wenn nur `,n.jsx(r.code,{children:`timeZone`}),` gesetzt ist. Ungültige Datumsangaben ergeben
`,n.jsx(r.code,{children:`"Invalid Date"`}),`. Bei gültigen Datumsangaben lösen ungültige Gebietsschemata und Optionen
Ausnahmen aus.`]}),`
`,n.jsxs(r.p,{children:[`Das Ersetzen von `,n.jsx(r.code,{children:`Object.prototype.isPrototypeOf`}),` hat keinen Einfluss auf die Erstellung von Formatierern.`]}),`
`,n.jsxs(r.h3,{id:`temporal-namespaces`,children:[`Temporal-Namespaces`,n.jsx(r.a,{className:`header-link`,href:`#temporal-namespaces`,children:`#`})]}),`
`,n.jsx(r.p,{children:`DateTimeFormat erkennt intrinsische Temporal-Typmarkierungen auch in separat gebündelten
Namespaces. Wenn Sie einen isolierten Namespace laden, registrieren Sie ihn vor der Formatierung
einmalig:`}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsx(r.code,{className:`language-js code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Temporal`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsx(r.p,{children:`Die Installationsroutine von FormatJS Temporal übernimmt diese Registrierung automatisch. Die
Lesefunktionen werden bei der Registrierung gespeichert. Das Verdecken von Instanzfeldern ändert
den formatierten Wert nicht. Die gebietsspezifischen Temporal-Methoden verwenden die bereits
geladenen Gebietsschema-, Kalender- und Zeitzonendaten des Formatierers.`}),`
`,n.jsxs(r.h3,{id:`optionale-kalender`,children:[`Optionale Kalender`,n.jsx(r.a,{className:`header-link`,href:`#optionale-kalender`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Basis-Polyfill und `,n.jsx(r.code,{children:`locale-data/<locale>.js`}),` enthalten den gregorianischen Kalender und ISO 8601.
ISO 8601 verwendet eigene CLDR-Muster, darunter numerische Datumsangaben mit vorangestelltem Jahr
wie `,n.jsx(r.code,{children:`2024-01-15`}),`. Die gregorianische Formatierung folgt der Datumsreihenfolge des Gebietsschemas.
Ältere Pakete ohne ISO-Muster verwenden ihre gregorianischen Muster. Andere Kalender benötigen
sowohl das jeweilige Berechnungsmodul als auch lokalisierte Namen und Muster. Laden Sie diese vor
dem Erstellen eines Formatierers:`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword control-flow`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword control-flow`,children:`await`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`all`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`calendar`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'hebrew'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Kalendermodule registrieren sich automatisch und können bereits vor der Installation des
Polyfills in die Warteschlange aufgenommen werden. Berechnungsmodul und gebietsspezifische Muster
können in beliebiger Reihenfolge geladen werden. Bei der Kalenderauswahl werden nur Kalender
berücksichtigt, für die beides geladen wurde. Bei Anfragen für nicht geladene Kalender wird ein
geladener Kalender verwendet. Bestehende Formatierer behalten den bei ihrer Erstellung
ausgewählten Kalender bei.`}),`
`,n.jsxs(r.p,{children:[`Installieren Sie für jeden benötigten Kalender
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`. Importieren Sie wie oben gezeigt das Paket
und seinen Einstiegspunkt `,n.jsx(r.code,{children:`locale-data/<locale>.js`}),`. Erforderlich ist
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat`}),` ab Version 7.7.0.`]}),`
`,n.jsx(r.p,{children:`Ersetzen Sie beim Upgrade von 7.7.x folgende Importe:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),` durch `,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),` durch `,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`add-all-calendars.js`}),` wurde entfernt. Importieren Sie jedes benötigte Kalenderpaket einzeln.
Diese Pakete installieren `,n.jsx(r.code,{children:`globalThis.Temporal`}),` nicht.`]}),`
`,n.jsxs(r.p,{children:[`Eigene Provider können dieselben Registrierungs-APIs verwenden. `,n.jsx(r.code,{children:`__addCalendarData`}),` akzeptiert
`,n.jsx(r.code,{children:`{calendar, dateFromTime}`}),`. Der Callback erhält um die Zeitzone korrigierte Millisekunden und
gibt `,n.jsx(r.code,{children:`{era, year, month, day}`}),` zurück (Monat ab null, Tag ab eins, Jahr innerhalb der Ära).
`,n.jsx(r.code,{children:`__addCalendarLocaleData`}),` akzeptiert `,n.jsx(r.code,{children:`{locale, calendar, data, formats}`}),` mit den Namen und
Mustern des Kalenders im CLDR-Stil. Beide Datensätze müssen geladen sein, bevor der Kalender
ausgewählt werden kann. Diese Provider-API ist eine Erweiterung von FormatJS.`]}),`
`,n.jsx(r.p,{children:`Die Berechnungsmodule exportieren ihren Registrierungsdatensatz auch zur Verwendung als Ponyfill:`}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:`hebrew`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,n.jsx(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`.js`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`all`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`iana-zeitzonendatenbank-hinzufügen`,children:[`IANA-Zeitzonendatenbank hinzufügen`,n.jsx(r.a,{className:`header-link`,href:`#iana-zeitzonendatenbank-hinzufügen`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Die Zeitzonendaten basieren auf IANA tzdb 2026f. Kuba bleibt bis einschließlich 7. November 2027 bei UTC-04. Diese Version korrigiert außerdem die Zeitumstellungen in Brasilien für 1965 und 1966.`}),`
`,n.jsx(r.p,{children:`Wir stellen 2 aufbereitete IANA-Zeitzonenpakete bereit:`}),`
`,n.jsxs(r.h4,{id:`full-enthält-alle-zeitzonen-der-iana-datenbank`,children:[`Full: enthält ALLE Zeitzonen der IANA-Datenbank`,n.jsx(r.a,{className:`header-link`,href:`#full-enthält-alle-zeitzonen-der-iana-datenbank`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`golden-enthält-eine-auswahl-häufig-verwendeter-zeitzonen-der-iana-datenbank`,children:[`Golden: enthält eine Auswahl häufig verwendeter Zeitzonen der IANA-Datenbank`,n.jsx(r.a,{className:`header-link`,href:`#golden-enthält-eine-auswahl-häufig-verwendeter-zeitzonen-der-iana-datenbank`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie Datumsfelder zusammen mit `,n.jsx(r.code,{children:`timeZoneName`}),`, um eine Angabe wie `,n.jsx(r.code,{children:`Jan 15, 2026, EST`}),` zu
erhalten. Explizit benannte Zeitzonen mit Zeitumstellungen erfordern das passende Datenpaket. Ein
nicht verfügbarer Name oder Alias löst einen `,n.jsx(r.code,{children:`RangeError`}),` aus.`]}),`
`,n.jsxs(r.h3,{id:`zeitzonen-mit-utc-versatz`,children:[`Zeitzonen mit UTC-Versatz`,n.jsx(r.a,{className:`header-link`,href:`#zeitzonen-mit-utc-versatz`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die Option `,n.jsx(r.code,{children:`timeZone`}),` akzeptiert IANA-Namen und minutengenaue UTC-Versätze. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,n.jsxs(r.h4,{id:`unterstützte-formate`,children:[`Unterstützte Formate`,n.jsx(r.a,{className:`header-link`,href:`#unterstützte-formate`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Folgende Formate für den UTC-Versatz werden unterstützt:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HH:MM`}),` – z. B. `,n.jsx(r.code,{children:`"+01:00"`}),`, `,n.jsx(r.code,{children:`"-05:00"`}),` (empfohlenes Format)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HHMM`}),` – z. B. `,n.jsx(r.code,{children:`"+0100"`}),`, `,n.jsx(r.code,{children:`"-0500"`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HH`}),` – z. B. `,n.jsx(r.code,{children:`"+01"`}),`, `,n.jsx(r.code,{children:`"-05"`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions().timeZone`}),` normalisiert Zeitversätze auf `,n.jsx(r.code,{children:`±HH:MM`}),`. Versätze mit Sekundenangaben lösen einen `,n.jsx(r.code,{children:`RangeError`}),` aus.`]}),`
`,n.jsxs(r.h4,{id:`anwendungsbeispiel`,children:[`Anwendungsbeispiel`,n.jsx(r.a,{className:`header-link`,href:`#anwendungsbeispiel`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-GB'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'+01:00'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  year`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  month`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  day`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` dtf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-GB'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'+01:00'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZoneName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'longOffset'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`kompatibilität`,children:[`Kompatibilität`,n.jsx(r.a,{className:`header-link`,href:`#kompatibilität`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`UTC-Versätze und IANA-Zeitzonen der Form `,n.jsx(r.code,{children:`Etc/GMT±N`}),` funktionieren auch ohne geladene Zeitzonendaten.`]}),`
`,n.jsxs(r.li,{children:[`Kompatibel mit Bibliotheken wie `,n.jsx(r.code,{children:`@date-fns/tz`}),` in React-Native-/Hermes-Umgebungen`]}),`
`,n.jsx(r.li,{children:`Gleiches Verhalten wie die nativen Implementierungen in Chrome und Node.js 22+`}),`
`]}),`
`,n.jsxs(r.h3,{id:`standardzeitzone`,children:[`Standardzeitzone`,n.jsx(r.a,{className:`header-link`,href:`#standardzeitzone`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Polyfill bevorzugt den primären Namen der Intl-Zeitzone der Hostumgebung. Enthält das Paket
nur den Alias der Hostumgebung, wird dieser verwendet. Fehlt beides, wird `,n.jsx(r.code,{children:`UTC`}),` verwendet.`]}),`
`,n.jsxs(r.p,{children:[`Übergeben Sie `,n.jsx(r.code,{children:`timeZone`}),`, um die Zeitzone für einen einzelnen Formatierer auszuwählen, oder rufen
Sie `,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` auf, um den Standard zu überschreiben. Enthält ein neues Datenpaket
diese Zeitzone nicht mehr, verwenden neue Formatierer die Zeitzone der Hostumgebung oder UTC, bis
die Zeitzone wieder verfügbar ist.`]}),`
`,n.jsxs(r.p,{children:[`Da `,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` nicht Teil der Spezifikation ist, sollten Sie nach dem Laden der Zeitzonendaten und vor dem Aufruf prüfen, ob die Methode vorhanden ist. Beispiel:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,n.jsx(r.span,{className:`token keyword`,children:`in`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`tests`,children:[`Tests`,n.jsx(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Bazel-Target `,n.jsx(r.code,{children:`:test262`}),` gleicht die Ergebnisse der Upstream-Testsuite mit einer geprüften Liste bekannter Fehler ab. Ein erfolgreicher Abgleich bedeutet nicht, dass alle Tests bestanden wurden. Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`. Führen Sie `,n.jsx(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),` aus, wenn kein Fehler zulässig sein soll.`]}),`
`,n.jsxs(r.h2,{id:`zeitzonen-mit-zeitversatz`,children:[`Zeitzonen mit Zeitversatz`,n.jsx(r.a,{className:`header-link`,href:`#zeitzonen-mit-zeitversatz`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die Option `,n.jsx(r.code,{children:`timeZone`}),` akzeptiert Versätze in den Formaten `,n.jsx(r.code,{children:`±HH`}),`, `,n.jsx(r.code,{children:`±HHMM`}),` und `,n.jsx(r.code,{children:`±HH:MM`}),`. Versätze
mit Sekunden oder Sekundenbruchteilen lösen einen `,n.jsx(r.code,{children:`RangeError`}),` aus, auch wenn explizit null
Sekunden angegeben sind.`]}),`
`,n.jsxs(r.p,{children:[`Beim Laden der Gebietsschemadaten für `,n.jsx(r.code,{children:`und`}),` bleiben vorhandene englische Daten erhalten.
Basismuster bleiben unabhängig von der Registrierungsreihenfolge von sprachspezifischen Mustern
getrennt.`]}),`
`,n.jsxs(r.h2,{id:`zeitstempel-mit-nachkommastellen`,children:[`Zeitstempel mit Nachkommastellen`,n.jsx(r.a,{className:`header-link`,href:`#zeitstempel-mit-nachkommastellen`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Vor der Kalenderumrechnung schneidet die Formatierung die Nachkommastellen von
Millisekunden-Zeitstempeln in Richtung null ab. So wird `,n.jsx(r.code,{children:`-0.9`}),` wie `,n.jsx(r.code,{children:`0`}),` als Beginn der Unix-Epoche
formatiert. Dieselbe Regel gilt für beide Endpunkte eines Zeitraums. Numerische Argumente werden
einmal gemäß dem Standardverfahren `,n.jsx(r.code,{children:`ToNumber`}),` konvertiert. BigInt- und Symbol-Werte lösen einen
`,n.jsx(r.code,{children:`TypeError`}),` aus. Ohne Datumsangabe verwenden `,n.jsx(r.code,{children:`format()`}),` und `,n.jsx(r.code,{children:`formatToParts()`}),` die aktuelle
Uhrzeit.`]}),`
`,n.jsxs(r.p,{children:[`Beim Formatieren von Temporal Instant wird auch dann auf Nanosekunden abgerundet, wenn nach der
Initialisierung das globale `,n.jsx(r.code,{children:`Number`}),` oder `,n.jsx(r.code,{children:`Number.isSafeInteger`}),` ersetzt wurde.`]}),`
`,n.jsxs(r.h2,{id:`integrierte-methoden`,children:[`Integrierte Methoden`,n.jsx(r.a,{className:`header-link`,href:`#integrierte-methoden`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die Methoden von DateTimeFormat können nicht mit `,n.jsx(r.code,{children:`new`}),` als Konstruktoren aufgerufen werden und
haben keine eigene `,n.jsx(r.code,{children:`prototype`}),`-Eigenschaft. Beim Konstruktor ist `,n.jsx(r.code,{children:`length`}),` gleich `,n.jsx(r.code,{children:`0`}),`, bei
`,n.jsx(r.code,{children:`supportedLocalesOf.length`}),` beträgt der Wert `,n.jsx(r.code,{children:`1`}),`. Das entspricht der jeweiligen Anzahl
erforderlicher Argumente.`]}),`
`,n.jsxs(r.p,{children:[`Datumsangaben außerhalb der exakten TimeClip-Grenzen von ±8.640.000.000.000.000 Millisekunden
lösen einen `,n.jsx(r.code,{children:`RangeError`}),` aus, selbst wenn die Abweichung nur eine Millisekunde beträgt. Die
Jahresberechnung verwendet gregorianische Arithmetik. Dadurch lassen sich gültige Endpunkte auch
dann formatieren, wenn sie durch den lokalen Zeitversatz außerhalb des nativen Date-Bereichs
liegen.`]}),`
`,n.jsx(r.p,{children:`DateTimeFormat-Methoden erfordern einen initialisierten Empfänger, bevor sie Datumsargumente
konvertieren. Die Vererbung des Prototyps allein erzeugt keine DateTimeFormat-Instanz.`}),`
`,n.jsxs(r.p,{children:[`Die ermittelten Optionen folgen der in der Spezifikation vorgegebenen Eigenschaftsreihenfolge:
`,n.jsx(r.code,{children:`hour12`}),` steht nach `,n.jsx(r.code,{children:`hourCycle`}),` und die Stileigenschaften folgen auf die
Komponenteneigenschaften.`]}),`
`,n.jsx(r.p,{children:`Das astronomische Jahr null des gregorianischen Kalenders wird als Jahr 1 v. Chr. formatiert. Mit dem Jahr 1 beginnt die Zeitrechnung n. Chr.`}),`
`,n.jsxs(r.p,{children:[`UTC-Versätze von null werden zu `,n.jsx(r.code,{children:`+00:00`}),` normalisiert. Beim Vergleich von Zeitzonennamen wird die
Groß- und Kleinschreibung nur für ASCII-Buchstaben ignoriert. Ähnlich aussehende
Nicht-ASCII-Zeichen werden abgelehnt.`]}),`
`,n.jsxs(r.p,{children:[`Gemäß dem in Stage 4 festgelegten Zeitzonenverhalten von Temporal behält
`,n.jsx(r.code,{children:`resolvedOptions().timeZone`}),` benannte Kennungen in der IANA-Schreibweise bei: Aus `,n.jsx(r.code,{children:`asia/calcutta`}),`
wird `,n.jsx(r.code,{children:`Asia/Calcutta`}),` und `,n.jsx(r.code,{children:`Etc/GMT`}),` bleibt `,n.jsx(r.code,{children:`Etc/GMT`}),`. Die Formatierung verwendet die
Zeitumstellungsdaten und lokalisierten Namen der verknüpften Zeitzone. Auch
`,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` behält die Namen bei. `,n.jsx(r.code,{children:`shouldPolyfill()`}),` akzeptiert die native
Kanonisierung von Aliasen, etwa von `,n.jsx(r.code,{children:`Etc/UTC`}),` zu `,n.jsx(r.code,{children:`UTC`}),`. Die Funktion prüft numerische Versätze
sowie die Aufrufbarkeit der Methoden für Gebietsschemata, Zeiträume und Bestandteile. Löst eine
solche Funktionsprüfung eine Ausnahme aus, wird ebenfalls das Polyfill ausgewählt. Diese Prüfung
bestätigt nicht die Konformität der Temporal-Integration, insbesondere nicht die Unterstützung
für Temporal-Eingaben und die Beibehaltung von Kennungen.`]}),`
`,n.jsx(r.p,{children:`Konstruktoroptionen werden einmal in der von der Spezifikation vorgegebenen Reihenfolge gelesen.
Standarddatumsfelder werden auf interne Datensätze angewendet, ohne die vom Aufrufer übergebenen
Optionen zu ändern.`}),`
`,n.jsx(r.p,{children:`Ältere Gebietsschemapakete ohne spezielles Verbindungselement für „um“ verwenden ihr
Standardverbindungselement für Datum und Uhrzeit.`}),`
`,n.jsxs(r.p,{children:[`Alle Gebietsschemata unterstützen die explizite Auswahl der Stundenzyklen `,n.jsx(r.code,{children:`h11`}),`, `,n.jsx(r.code,{children:`h12`}),`, `,n.jsx(r.code,{children:`h23`}),` und
`,n.jsx(r.code,{children:`h24`}),` über Optionen und Unicode-Erweiterungen. Den Standard bestimmen weiterhin die Präferenzen
des Gebietsschemas.`]}),`
`,n.jsxs(r.p,{children:[`Die Option `,n.jsx(r.code,{children:`hour12`}),` wählt die jeweilige Präferenz des Gebietsschemas für die 12- oder
24-Stunden-Anzeige aus. So verwendet Englisch `,n.jsx(r.code,{children:`h12`}),` oder `,n.jsx(r.code,{children:`h23`}),`, Japanisch hingegen `,n.jsx(r.code,{children:`h11`}),` oder
`,n.jsx(r.code,{children:`h23`}),`.`]}),`
`,n.jsx(r.p,{children:`DateTimeFormat verwendet die bei der Registrierung des Gebietsschemas geparsten Musterfelder
erneut. Damit bleiben die statischen Eigenschaften der älteren RegExp-API beim Formatabgleich im
Konstruktor erhalten.`}),`
`,n.jsx(r.p,{children:`Präferenzen für den Stundenzyklus beeinflussen den Abgleich nur, wenn eine Stunde angefordert
wird. Formate, die nur Minuten und Sekunden enthalten, behalten ihre angeforderten Felder bei.`}),`
`,n.jsx(r.p,{children:`Bei der Formatierung von Zeiträumen werden die Endpunkte mit der angezeigten Genauigkeit
verglichen. Gemeinsame Fallback-Muster des Gebietsschemas bleiben über Formatiererinstanzen
hinweg unverändert.`}),`
`,n.jsxs(r.p,{children:[`Die Option `,n.jsx(r.code,{children:`dayPeriod`}),` verwendet lokalisierte CLDR-Tageszeiten, darunter Mittag und variable
Zeiträume wie „abends“. Die Bezeichnungen richten sich nach der gewünschten Breite.`]}),`
`,n.jsx(r.p,{children:`Die Abstände bei AM/PM folgen den CLDR-Standardmustern des Gebietsschemas, einschließlich
schmaler geschützter Leerzeichen, wo diese vorgesehen sind.`}),`
`,n.jsxs(r.p,{children:[`Die Gebietsschemadaten registrieren die CLDR-Varianten mit Standardinhalten, z. B. `,n.jsx(r.code,{children:`en-US`}),` für
Englisch. Beim Laden regionaler Daten bleiben explizit geladene Sprachdaten erhalten.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatRangeToParts`}),` kennzeichnet jeden Teil mit `,n.jsx(r.code,{children:`startRange`}),`, `,n.jsx(r.code,{children:`endRange`}),` oder `,n.jsx(r.code,{children:`shared`}),`. Steht
kein Intervallmuster zur Verfügung, behält jeder Endpunkt seine Literale bei und das Trennzeichen
gilt als gemeinsamer Bestandteil.`]}),`
`,n.jsxs(r.p,{children:[`Mit explizitem `,n.jsx(r.code,{children:`hourCycle: "h24"`}),` wird Mitternacht sowohl bei einzelnen Datumsangaben als auch
bei Zeiträumen als `,n.jsx(r.code,{children:`24`}),` formatiert. Verwenden Sie `,n.jsx(r.code,{children:`h23`}),` für die Darstellung als `,n.jsx(r.code,{children:`00`}),`.
`,n.jsx(r.code,{children:`hour12: false`}),` wählt `,n.jsx(r.code,{children:`h23`}),` aus.`]}),`
`,n.jsx(r.p,{children:`Bei der Formatierung von Zeiträumen werden nicht angezeigte Wechsel zwischen AM und PM sowie
Grenzen flexibler Tageszeiten ignoriert. Bei Zeiträumen am selben Tag im 24-Stunden-Format führt
ein nicht angezeigter Wechsel von Abend zu Nacht nicht mehr dazu, dass das Datum wiederholt wird.`}),`
`,n.jsxs(r.p,{children:[`Die Feldbreiten für Zeiträume richten sich nach dem ausgewählten Intervallmuster des
Gebietsschemas. So können 12-Stunden-Intervalle Stunden ohne führende Null verwenden, während
`,n.jsx(r.code,{children:`format()`}),` und `,n.jsx(r.code,{children:`resolvedOptions()`}),` die Einstellung `,n.jsx(r.code,{children:`hour: '2-digit'`}),` beibehalten. Kombinierte
Datums- und Uhrzeitstile geben das Datum bei Zeitintervallen am selben Tag nur einmal aus, wenn
die Gebietsschemadaten ein passendes Muster enthalten.`]}),`
`,n.jsxs(r.h2,{id:`benchmarks`,children:[`Benchmarks`,n.jsx(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Führen Sie im Repository `,n.jsx(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),` aus. Der Benchmark
verwendet feste UTC-Eingaben und native Vergleichsmessungen für `,n.jsx(r.code,{children:`format`}),`, `,n.jsx(r.code,{children:`formatRange`}),` und
`,n.jsx(r.code,{children:`formatRangeToParts`}),`. Er umfasst Zeiträume am selben Tag, über Tagesgrenzen hinweg und mit
identischen Endpunkten. Jede gemessene Aufgabe bündelt 16 Aufrufe. Die Konstruktion und die
Registrierung der Gebietsschemadaten sind ausgenommen.`]}),`
`,n.jsxs(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,n.jsx(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,n.jsx(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Datum formatieren`}),n.jsx(r.td,{style:{textAlign:`right`},children:`849,803`}),n.jsx(r.td,{style:{textAlign:`right`},children:`772,347`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`822,550`}),n.jsx(r.td,{style:{textAlign:`right`},children:`727,054`}),n.jsx(r.td,{style:{textAlign:`right`},children:`996,306`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`306,935`}),n.jsx(r.td,{style:{textAlign:`right`},children:`286,979`}),n.jsx(r.td,{style:{textAlign:`right`},children:`90,907`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`296,790`}),n.jsx(r.td,{style:{textAlign:`right`},children:`286,306`}),n.jsx(r.td,{style:{textAlign:`right`},children:`81,258`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Datum und Uhrzeit formatieren`}),n.jsx(r.td,{style:{textAlign:`right`},children:`600,028`}),n.jsx(r.td,{style:{textAlign:`right`},children:`507,938`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Sekundenbruchteile formatieren`}),n.jsx(r.td,{style:{textAlign:`right`},children:`673,757`}),n.jsx(r.td,{style:{textAlign:`right`},children:`586,938`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Zeitzonennamen formatieren`}),n.jsx(r.td,{style:{textAlign:`right`},children:`448,480`}),n.jsx(r.td,{style:{textAlign:`right`},children:`394,450`}),n.jsx(r.td,{style:{textAlign:`right`},children:`990,488`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,837`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,085`}),n.jsx(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,n.jsxs(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,n.jsx(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation im Rust-Kern`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Datum formatieren`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.151`}),n.jsx(r.td,{style:{textAlign:`right`},children:`868,526`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.153`}),n.jsx(r.td,{style:{textAlign:`right`},children:`867,064`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.349`}),n.jsx(r.td,{style:{textAlign:`right`},children:`298,607`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.245`}),n.jsx(r.td,{style:{textAlign:`right`},children:`308,131`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Datum und Uhrzeit formatieren`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2.283`}),n.jsx(r.td,{style:{textAlign:`right`},children:`438,087`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Sekundenbruchteile formatieren`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.978`}),n.jsx(r.td,{style:{textAlign:`right`},children:`505,553`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Zeitzonennamen formatieren`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2.599`}),n.jsx(r.td,{style:{textAlign:`right`},children:`384,765`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`44.814`}),n.jsx(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};