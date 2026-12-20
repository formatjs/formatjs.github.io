import{n as e,t}from"./index-DwAXQXSD.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Ein Polyfill für Intl.DateTimeFormat, getestet mit der `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`offiziellen ECMAScript-Konformitäts-Testsuite`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`size`})]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsx)(r.p,{children:`Der gregorianische Kalender und ISO 8601 sind integriert. Andere Kalender
erfordern optionale Module und gebietsschemaspezifische Muster. Bei Anfragen
für nicht geladene Kalender wird auf einen geladenen Kalender zurückgegriffen.`})}),`
`,(0,n.jsxs)(r.p,{children:[`Zeichenketten mit einem Zeitversatz für `,(0,n.jsx)(r.code,{children:`timeZone`}),` verwenden Stunden- und Minutenangaben wie `,(0,n.jsx)(r.code,{children:`+05:30`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Zeitzonenpakete enthalten historische Zeitumstellungen und wiederkehrende künftige Regeln aus
IANA-TZif-Dateien. Die Sommerzeitregelungen der festgelegten Version gelten auch nach 2100
weiter. Spätere gesetzliche Änderungen erfordern aktualisierte Zeitzonendaten.`}),`
`,(0,n.jsxs)(r.h2,{id:`konformität-mit-der-ecma-402-spezifikation`,children:[`Konformität mit der ECMA-402-Spezifikation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#konformität-mit-der-ecma-402-spezifikation`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Die Caches für private Slots, Gebietsschemata und Muster speichern beim Laden der Module Verweise
auf ihre WeakMap-Methoden.`}),`
`,(0,n.jsxs)(r.p,{children:[`Dieses Paket implementiert `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`. Angaben zur Testabdeckung und zu bekannten Einschränkungen finden Sie im `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei der Ausgabe von Mustern bleiben unbekannte Felder als Teile vom Typ `,(0,n.jsx)(r.code,{children:`unknown`}),` erhalten.
Zweistellige Felder behalten die letzten beiden Unicode-Codepunkte bei, auch bei Ziffern
außerhalb der mehrsprachigen Basisebene.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Für die Anzeige nicht positiver Kalenderjahre gilt
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402 §11.5.4, Schritt 15.f.iv`}),`: Das
angezeigte Jahr ist `,(0,n.jsx)(r.code,{children:`1 - year`}),`. So wird beispielsweise das buddhistische Jahr 0 als 1 angezeigt.
Natives ICU zeigt derzeit 0 an. Kalenderberechnungen verwenden weiterhin das ursprüngliche Jahr.
Lokale Zeitdatensätze für den gregorianischen Kalender und ISO behalten gemäß
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12, Tabelle 17`}),`
astronomische Jahreszahlen mit Vorzeichen bei. Beim Formatieren wird das Jahr 0 zu 1 v. Chr. und
das Jahr −1 zu 2 v. Chr.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Das interne Parsen gebietsschemaspezifischer Muster folgt
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),` und verwendet zuvor
gespeicherte Zeichenkettenoperationen. Der Stand der vollständigen Konformität des Formatierers
wird weiterhin im obigen Bericht dokumentiert.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Speicherzuweisung für das Ergebnis von `,(0,n.jsx)(r.code,{children:`formatToParts`}),` folgt
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),`. Jeder zurückgegebene
Teil hat eigene schreibbare, aufzählbare und konfigurierbare Dateneigenschaften `,(0,n.jsx)(r.code,{children:`type`}),` und
`,(0,n.jsx)(r.code,{children:`value`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Für TypeScript und Rust laufen in der Bazel-CI außerdem unabhängige Snapshot-Vergleiche mit ICU4J 79.1: 12.808
Fälle decken 17 Gebietsschemata, Kalender, Zahlensysteme, Sommerzeit, Stile, Sekundenbruchteile
und Bestandteile von Zeiträumen ab. Die Snapshots enthalten die Rohdaten von ICU4J und ICU4C
einschließlich der von ECMA-402 geforderten Abweichungen. Sie belegen keine vollständige
Übereinstimmung mit ICU. Siehe
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`Snapshot-Abdeckung`}),`.
ICU4C 79 prüft unabhängig davon 145 Zeichenketten für Zeiträume an Tageszeitgrenzen gegen ICU4J,
einschließlich 12- und 24-Stunden-Anzeigen sowie expliziter flexibler Tageszeiten. Die
vollständige Prüfung erfasst außerdem ICU4C-Zeichenketten und -Bestandteile für 5.678 Zeiträume.
Nicht klassifizierte Unterschiede lassen die Prüfung fehlschlagen. Anhand der Felder der
Endpunkte werden Korrekturen gemäß Spezifikation geprüft. Generierte Zeitraumvorlagen werden vor
dem Abgleich expandiert. Tests der Paketgröße überwachen das Wachstum der Gebietsschemadaten.`]}),`
`,(0,n.jsxs)(r.h3,{id:`implementierte-funktionen`,children:[`Implementierte Funktionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#implementierte-funktionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`-kernmethoden`,children:[`✅ Kernmethoden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-kernmethoden`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(date)`})}),` – Formatiert ein einzelnes Datum bzw. eine Uhrzeit.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(date)`})}),` – Formatiert ein Datum bzw. eine Uhrzeit und gibt ein Array der Bestandteile zurück.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(startDate, endDate)`})}),` – Formatiert einen Zeitraum (`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Vorschlag`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` – Formatiert einen Zeitraum und gibt ein Array der Bestandteile mit Herkunftsangaben zurück.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` – Gibt die ermittelten Formatierungsoptionen zurück.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Muster für Zeiträume können andere Feldbreiten verwenden als Muster für einzelne Datumsangaben.
Bei auf einen Zeitpunkt reduzierten Zeiträumen wird die Ausgabe für ein einzelnes Datum
verwendet. Gemeinsame Felder stammen vom Anfang des Zeitraums.`}),`
`,(0,n.jsxs)(r.h4,{id:`temporal-eingaben`,children:[`Temporal-Eingaben`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal-eingaben`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ist `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),` vor dem Import dieses Polyfills verfügbar, akzeptieren alle vier
Formatierungsmethoden Werte der Typen `,(0,n.jsx)(r.code,{children:`Temporal.PlainDate`}),`, `,(0,n.jsx)(r.code,{children:`PlainDateTime`}),`, `,(0,n.jsx)(r.code,{children:`PlainTime`}),`,
`,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),`, `,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),` und `,(0,n.jsx)(r.code,{children:`Instant`}),`. Bei Plain-Werten werden die Felder der lokalen
Uhrzeit verwendet, bei `,(0,n.jsx)(r.code,{children:`Instant`}),` die Zeitzone des Formatierers. Die Endpunkte eines Zeitraums
müssen denselben Temporal-Typ haben. `,(0,n.jsx)(r.code,{children:`ZonedDateTime`}),` wird gemäß der
`,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`Integration von Temporal in Intl`}),`
abgelehnt. Die Formatierung greift auf zuvor gespeicherte intrinsische Temporal-Funktionen zu,
ignoriert Überschreibungen auf Instanzebene und konvertiert Eingabefelder, ohne den älteren
`,(0,n.jsx)(r.code,{children:`RegExp`}),`-Zustand zu verändern.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Installieren Sie in Laufzeitumgebungen ohne natives Temporal
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:(0,n.jsx)(r.code,{children:`@formatjs/temporal`})}),` und laden Sie es zuerst:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Die Optionen wählen nur Felder aus, die für den Eingabetyp relevant sind. Optionen ohne
Überschneidung mit diesen Feldern lösen einen `,(0,n.jsx)(r.code,{children:`TypeError`}),` aus, inkompatible Kalender einen
`,(0,n.jsx)(r.code,{children:`RangeError`}),`. Unterstützt werden die Kalender `,(0,n.jsx)(r.code,{children:`gregory`}),`, `,(0,n.jsx)(r.code,{children:`iso8601`}),`, `,(0,n.jsx)(r.code,{children:`buddhist`}),`, `,(0,n.jsx)(r.code,{children:`coptic`}),`,
`,(0,n.jsx)(r.code,{children:`ethiopic`}),`, `,(0,n.jsx)(r.code,{children:`ethioaa`}),`, `,(0,n.jsx)(r.code,{children:`roc`}),`, `,(0,n.jsx)(r.code,{children:`indian`}),`, `,(0,n.jsx)(r.code,{children:`islamic-civil`}),`, `,(0,n.jsx)(r.code,{children:`islamic-tbla`}),`, `,(0,n.jsx)(r.code,{children:`islamic-umalqura`}),`,
`,(0,n.jsx)(r.code,{children:`persian`}),`, `,(0,n.jsx)(r.code,{children:`japanese`}),`, `,(0,n.jsx)(r.code,{children:`hebrew`}),`, `,(0,n.jsx)(r.code,{children:`chinese`}),` und `,(0,n.jsx)(r.code,{children:`dangi`}),`. Bei `,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),` und `,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),`
muss der Kalender des Formatierers exakt übereinstimmen, auch bei `,(0,n.jsx)(r.code,{children:`iso8601`}),`. Kalenderaliase
werden kanonisiert. `,(0,n.jsx)(r.code,{children:`calendar: 'islamicc'`}),` wählt `,(0,n.jsx)(r.code,{children:`islamic-civil`}),` aus.`]}),`
`,(0,n.jsxs)(r.h4,{id:`-optionen-datestyle-und-timestyle`,children:[`✅ Optionen dateStyle und timeStyle`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-optionen-datestyle-und-timestyle`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Vorschlag`}),`: `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`Intl.DateTimeFormat dateStyle & timeStyle`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Werte`}),`: `,(0,n.jsx)(r.code,{children:`'full'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`, `,(0,n.jsx)(r.code,{children:`'medium'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Verwendung`}),`: Einzeln oder gemeinsam zur schnellen Formatierung von Datum und Uhrzeit`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Beispiel`}),`:`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`globaler-import`,children:[`Globaler Import`,(0,n.jsx)(r.a,{className:`header-link`,href:`#globaler-import`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`Der globale Import enthält keine TypeScript-Typdeklarationen.
Für TypeScript-Projekte empfehlen wir stattdessen ES-Modul-Importe.`}),(0,n.jsx)(r.p,{children:`Wenn Sie den globalen Import verwenden, müssen Sie die entsprechenden Typdeklarationsdateien (.d.ts) manuell in Ihr Projekt einbinden, um Typfehler zu vermeiden.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`es-module`,children:[`ES-Module`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`-erweiterte-optionen-für-timezonename`,children:[`✅ Erweiterte Optionen für timeZoneName`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-erweiterte-optionen-für-timezonename`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Bei historischen Zeitzonen bleiben direkte CLDR-Namen für die Zeit vor 1970 erhalten. Beim
Rückgriff auf lokalisierte GMT-Namen werden auch die Sekunden des Zeitversatzes angegeben.`}),`
`,(0,n.jsxs)(r.p,{children:[`Alle 6 Werte für `,(0,n.jsx)(r.code,{children:`timeZoneName`}),` werden unterstützt:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),` – Kurzes Standardformat (z. B. „EST“, „PST“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` – Langes Standardformat (z. B. „Eastern Standard Time“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortOffset'`})}),` – Kurzformat mit UTC-Versatz (z. B. „GMT-5“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longOffset'`})}),` – Langformat mit UTC-Versatz (z. B. „GMT-05:00“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortGeneric'`})}),` – Kurzes generisches Format ohne Ortsbezug (z. B. „ET“, „PT“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longGeneric'`})}),` – Langes generisches Format ohne Ortsbezug (z. B. „Eastern Time“)`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`-weitere-funktionen`,children:[`✅ Weitere Funktionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-weitere-funktionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`dayPeriod`}),` – Tageszeiten formatieren (`,(0,n.jsx)(r.code,{children:`'narrow'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`fractionalSecondDigits`}),` – Nachkommastellen für Sekunden festlegen (1–3 Stellen)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`era`}),` – Ära formatieren (`,(0,n.jsx)(r.code,{children:`'narrow'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`hour12`}),` und `,(0,n.jsx)(r.strong,{children:`hourCycle`}),` – Zwischen 12- und 24-Stunden-Format wählen`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Vollständige Unterstützung für IANA-Zeitzonen`}),` – Über 600 Zeitzonen mit präzisen Sommerzeitumstellungen`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Zeitzonen mit UTC-Versatz`}),` – Direkte Angabe des Versatzes (z. B. `,(0,n.jsx)(r.code,{children:`'+01:00'`}),`, `,(0,n.jsx)(r.code,{children:`'-05:30'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`nicht-implementiert-vorschläge-in-stage-27--noch-nicht-endgültig-verabschiedet`,children:[`Nicht implementiert (Vorschläge in Stage 2.7 – noch nicht endgültig verabschiedet)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nicht-implementiert-vorschläge-in-stage-27--noch-nicht-endgültig-verabschiedet`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Option eraDisplay`}),` – Sichtbarkeit der Ära steuern (`,(0,n.jsx)(r.code,{children:`'always'`}),`, `,(0,n.jsx)(r.code,{children:`'never'`}),`, `,(0,n.jsx)(r.code,{children:`'auto'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Unterstützung für monthCode`}),` – Monatscodes nach ISO 8601 für nicht gregorianische Kalender`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`funktionen`,children:[`Funktionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funktionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`voraussetzungen`,children:[`Voraussetzungen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#voraussetzungen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Dieses Paket benötigt folgende Funktionen:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`Polyfill`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`Polyfill`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` mit `,(0,n.jsx)(r.code,{children:`formatToParts`}),` und Unterstützung für das gewählte Zahlensystem oder das `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`NumberFormat-Polyfill`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Option `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` und die Erweiterung `,(0,n.jsx)(r.code,{children:`nu`}),` des Gebietsschemas unterstützen numerische
CLDR-Zahlensysteme, einschließlich Ziffern außerhalb der mehrsprachigen Basisebene wie bei Adlam.
Zweistellige Felder behalten zwei vollständige Ziffern bei. Laden Sie das NumberFormat-Polyfill,
wenn die Hostumgebung das gewünschte Zahlensystem nicht unterstützt.`]}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`über-polyfill-fastlyio`,children:[`Über polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#über-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mit dem `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`URL-Generator von polyfill-fastly.io`}),` können Sie ein Skript-Tag für das Polyfill von `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` erstellen. Die erzeugte URL enthält standardmäßig keine Gebietsschemadaten. Um diese einzubinden, ergänzen Sie die Liste der Funktionen um `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),` und die Gebietsschemadaten aller erforderlichen Polyfills. Beispiel:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Das Polyfill ersetzt außerdem `,(0,n.jsx)(r.code,{children:`Date.prototype.toLocaleString`}),`, `,(0,n.jsx)(r.code,{children:`toLocaleDateString`}),` und
`,(0,n.jsx)(r.code,{children:`toLocaleTimeString`}),` durch Implementierungen gemäß ECMA-402. Dazu gehören die Standardvorgaben
für Datum und Uhrzeit, wenn nur `,(0,n.jsx)(r.code,{children:`timeZone`}),` gesetzt ist. Ungültige Datumsangaben ergeben
`,(0,n.jsx)(r.code,{children:`"Invalid Date"`}),`. Bei gültigen Datumsangaben lösen ungültige Gebietsschemata und Optionen
Ausnahmen aus.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Ersetzen von `,(0,n.jsx)(r.code,{children:`Object.prototype.isPrototypeOf`}),` hat keinen Einfluss auf die Erstellung von Formatierern.`]}),`
`,(0,n.jsxs)(r.h3,{id:`temporal-namespaces`,children:[`Temporal-Namespaces`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal-namespaces`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat erkennt intrinsische Temporal-Typmarkierungen auch in separat gebündelten
Namespaces. Wenn Sie einen isolierten Namespace laden, registrieren Sie ihn vor der Formatierung
einmalig:`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsx)(r.code,{className:`language-js code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Temporal`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:`Die Installationsroutine von FormatJS Temporal übernimmt diese Registrierung automatisch. Die
Lesefunktionen werden bei der Registrierung gespeichert. Das Verdecken von Instanzfeldern ändert
den formatierten Wert nicht. Die gebietsspezifischen Temporal-Methoden verwenden die bereits
geladenen Gebietsschema-, Kalender- und Zeitzonendaten des Formatierers.`}),`
`,(0,n.jsxs)(r.h3,{id:`optionale-kalender`,children:[`Optionale Kalender`,(0,n.jsx)(r.a,{className:`header-link`,href:`#optionale-kalender`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Basis-Polyfill und `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),` enthalten den gregorianischen Kalender und ISO 8601.
ISO 8601 verwendet eigene CLDR-Muster, darunter numerische Datumsangaben mit vorangestelltem Jahr
wie `,(0,n.jsx)(r.code,{children:`2024-01-15`}),`. Die gregorianische Formatierung folgt der Datumsreihenfolge des Gebietsschemas.
Ältere Pakete ohne ISO-Muster verwenden ihre gregorianischen Muster. Andere Kalender benötigen
sowohl das jeweilige Berechnungsmodul als auch lokalisierte Namen und Muster. Laden Sie diese vor
dem Erstellen eines Formatierers:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`calendar`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`Kalendermodule registrieren sich automatisch und können bereits vor der Installation des
Polyfills in die Warteschlange aufgenommen werden. Berechnungsmodul und gebietsspezifische Muster
können in beliebiger Reihenfolge geladen werden. Bei der Kalenderauswahl werden nur Kalender
berücksichtigt, für die beides geladen wurde. Bei Anfragen für nicht geladene Kalender wird ein
geladener Kalender verwendet. Bestehende Formatierer behalten den bei ihrer Erstellung
ausgewählten Kalender bei.`}),`
`,(0,n.jsxs)(r.p,{children:[`Installieren Sie für jeden benötigten Kalender
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`. Importieren Sie wie oben gezeigt das Paket
und seinen Einstiegspunkt `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),`. Erforderlich ist
`,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat`}),` ab Version 7.7.0.`]}),`
`,(0,n.jsx)(r.p,{children:`Ersetzen Sie beim Upgrade von 7.7.x folgende Importe:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),` durch `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),` durch `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`add-all-calendars.js`}),` wurde entfernt. Importieren Sie jedes benötigte Kalenderpaket einzeln.
Diese Pakete installieren `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),` nicht.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Eigene Provider können dieselben Registrierungs-APIs verwenden. `,(0,n.jsx)(r.code,{children:`__addCalendarData`}),` akzeptiert
`,(0,n.jsx)(r.code,{children:`{calendar, dateFromTime}`}),`. Der Callback erhält um die Zeitzone korrigierte Millisekunden und
gibt `,(0,n.jsx)(r.code,{children:`{era, year, month, day}`}),` zurück (Monat ab null, Tag ab eins, Jahr innerhalb der Ära).
`,(0,n.jsx)(r.code,{children:`__addCalendarLocaleData`}),` akzeptiert `,(0,n.jsx)(r.code,{children:`{locale, calendar, data, formats}`}),` mit den Namen und
Mustern des Kalenders im CLDR-Stil. Beide Datensätze müssen geladen sein, bevor der Kalender
ausgewählt werden kann. Diese Provider-API ist eine Erweiterung von FormatJS.`]}),`
`,(0,n.jsx)(r.p,{children:`Die Berechnungsmodule exportieren ihren Registrierungsdatensatz auch zur Verwendung als Ponyfill:`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:`hebrew`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`iana-zeitzonendatenbank-hinzufügen`,children:[`IANA-Zeitzonendatenbank hinzufügen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#iana-zeitzonendatenbank-hinzufügen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Die Zeitzonendaten basieren auf IANA tzdb 2026f. Kuba bleibt bis einschließlich 7. November 2027 bei UTC-04. Diese Version korrigiert außerdem die Zeitumstellungen in Brasilien für 1965 und 1966.`}),`
`,(0,n.jsx)(r.p,{children:`Wir stellen 2 aufbereitete IANA-Zeitzonenpakete bereit:`}),`
`,(0,n.jsxs)(r.h4,{id:`full-enthält-alle-zeitzonen-der-iana-datenbank`,children:[`Full: enthält ALLE Zeitzonen der IANA-Datenbank`,(0,n.jsx)(r.a,{className:`header-link`,href:`#full-enthält-alle-zeitzonen-der-iana-datenbank`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`golden-enthält-eine-auswahl-häufig-verwendeter-zeitzonen-der-iana-datenbank`,children:[`Golden: enthält eine Auswahl häufig verwendeter Zeitzonen der IANA-Datenbank`,(0,n.jsx)(r.a,{className:`header-link`,href:`#golden-enthält-eine-auswahl-häufig-verwendeter-zeitzonen-der-iana-datenbank`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Verwenden Sie Datumsfelder zusammen mit `,(0,n.jsx)(r.code,{children:`timeZoneName`}),`, um eine Angabe wie `,(0,n.jsx)(r.code,{children:`Jan 15, 2026, EST`}),` zu
erhalten. Explizit benannte Zeitzonen mit Zeitumstellungen erfordern das passende Datenpaket. Ein
nicht verfügbarer Name oder Alias löst einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus.`]}),`
`,(0,n.jsxs)(r.h3,{id:`zeitzonen-mit-utc-versatz`,children:[`Zeitzonen mit UTC-Versatz`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zeitzonen-mit-utc-versatz`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Option `,(0,n.jsx)(r.code,{children:`timeZone`}),` akzeptiert IANA-Namen und minutengenaue UTC-Versätze. `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,(0,n.jsxs)(r.h4,{id:`unterstützte-formate`,children:[`Unterstützte Formate`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unterstützte-formate`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Folgende Formate für den UTC-Versatz werden unterstützt:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH:MM`}),` – z. B. `,(0,n.jsx)(r.code,{children:`"+01:00"`}),`, `,(0,n.jsx)(r.code,{children:`"-05:00"`}),` (empfohlenes Format)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HHMM`}),` – z. B. `,(0,n.jsx)(r.code,{children:`"+0100"`}),`, `,(0,n.jsx)(r.code,{children:`"-0500"`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH`}),` – z. B. `,(0,n.jsx)(r.code,{children:`"+01"`}),`, `,(0,n.jsx)(r.code,{children:`"-05"`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),` normalisiert Zeitversätze auf `,(0,n.jsx)(r.code,{children:`±HH:MM`}),`. Versätze mit Sekundenangaben lösen einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus.`]}),`
`,(0,n.jsxs)(r.h4,{id:`anwendungsbeispiel`,children:[`Anwendungsbeispiel`,(0,n.jsx)(r.a,{className:`header-link`,href:`#anwendungsbeispiel`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  year`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  month`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  day`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dtf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZoneName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'longOffset'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`kompatibilität`,children:[`Kompatibilität`,(0,n.jsx)(r.a,{className:`header-link`,href:`#kompatibilität`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`UTC-Versätze und IANA-Zeitzonen der Form `,(0,n.jsx)(r.code,{children:`Etc/GMT±N`}),` funktionieren auch ohne geladene Zeitzonendaten.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Kompatibel mit Bibliotheken wie `,(0,n.jsx)(r.code,{children:`@date-fns/tz`}),` in React-Native-/Hermes-Umgebungen`]}),`
`,(0,n.jsx)(r.li,{children:`Gleiches Verhalten wie die nativen Implementierungen in Chrome und Node.js 22+`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`standardzeitzone`,children:[`Standardzeitzone`,(0,n.jsx)(r.a,{className:`header-link`,href:`#standardzeitzone`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Polyfill bevorzugt den primären Namen der Intl-Zeitzone der Hostumgebung. Enthält das Paket
nur den Alias der Hostumgebung, wird dieser verwendet. Fehlt beides, wird `,(0,n.jsx)(r.code,{children:`UTC`}),` verwendet.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Übergeben Sie `,(0,n.jsx)(r.code,{children:`timeZone`}),`, um die Zeitzone für einen einzelnen Formatierer auszuwählen, oder rufen
Sie `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` auf, um den Standard zu überschreiben. Enthält ein neues Datenpaket
diese Zeitzone nicht mehr, verwenden neue Formatierer die Zeitzone der Hostumgebung oder UTC, bis
die Zeitzone wieder verfügbar ist.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Da `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` nicht Teil der Spezifikation ist, sollten Sie nach dem Laden der Zeitzonendaten und vor dem Aufruf prüfen, ob die Methode vorhanden ist. Beispiel:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`in`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`tests`,children:[`Tests`,(0,n.jsx)(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Bazel-Target `,(0,n.jsx)(r.code,{children:`:test262`}),` gleicht die Ergebnisse der Upstream-Testsuite mit einer geprüften Liste bekannter Fehler ab. Ein erfolgreicher Abgleich bedeutet nicht, dass alle Tests bestanden wurden. Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`. Führen Sie `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),` aus, wenn kein Fehler zulässig sein soll.`]}),`
`,(0,n.jsxs)(r.h2,{id:`zeitzonen-mit-zeitversatz`,children:[`Zeitzonen mit Zeitversatz`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zeitzonen-mit-zeitversatz`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Option `,(0,n.jsx)(r.code,{children:`timeZone`}),` akzeptiert Versätze in den Formaten `,(0,n.jsx)(r.code,{children:`±HH`}),`, `,(0,n.jsx)(r.code,{children:`±HHMM`}),` und `,(0,n.jsx)(r.code,{children:`±HH:MM`}),`. Versätze
mit Sekunden oder Sekundenbruchteilen lösen einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus, auch wenn explizit null
Sekunden angegeben sind.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Beim Laden der Gebietsschemadaten für `,(0,n.jsx)(r.code,{children:`und`}),` bleiben vorhandene englische Daten erhalten.
Basismuster bleiben unabhängig von der Registrierungsreihenfolge von sprachspezifischen Mustern
getrennt.`]}),`
`,(0,n.jsxs)(r.h2,{id:`zeitstempel-mit-nachkommastellen`,children:[`Zeitstempel mit Nachkommastellen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zeitstempel-mit-nachkommastellen`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Vor der Kalenderumrechnung schneidet die Formatierung die Nachkommastellen von
Millisekunden-Zeitstempeln in Richtung null ab. So wird `,(0,n.jsx)(r.code,{children:`-0.9`}),` wie `,(0,n.jsx)(r.code,{children:`0`}),` als Beginn der Unix-Epoche
formatiert. Dieselbe Regel gilt für beide Endpunkte eines Zeitraums. Numerische Argumente werden
einmal gemäß dem Standardverfahren `,(0,n.jsx)(r.code,{children:`ToNumber`}),` konvertiert. BigInt- und Symbol-Werte lösen einen
`,(0,n.jsx)(r.code,{children:`TypeError`}),` aus. Ohne Datumsangabe verwenden `,(0,n.jsx)(r.code,{children:`format()`}),` und `,(0,n.jsx)(r.code,{children:`formatToParts()`}),` die aktuelle
Uhrzeit.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Beim Formatieren von Temporal Instant wird auch dann auf Nanosekunden abgerundet, wenn nach der
Initialisierung das globale `,(0,n.jsx)(r.code,{children:`Number`}),` oder `,(0,n.jsx)(r.code,{children:`Number.isSafeInteger`}),` ersetzt wurde.`]}),`
`,(0,n.jsxs)(r.h2,{id:`integrierte-methoden`,children:[`Integrierte Methoden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integrierte-methoden`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Methoden von DateTimeFormat können nicht mit `,(0,n.jsx)(r.code,{children:`new`}),` als Konstruktoren aufgerufen werden und
haben keine eigene `,(0,n.jsx)(r.code,{children:`prototype`}),`-Eigenschaft. Beim Konstruktor ist `,(0,n.jsx)(r.code,{children:`length`}),` gleich `,(0,n.jsx)(r.code,{children:`0`}),`, bei
`,(0,n.jsx)(r.code,{children:`supportedLocalesOf.length`}),` beträgt der Wert `,(0,n.jsx)(r.code,{children:`1`}),`. Das entspricht der jeweiligen Anzahl
erforderlicher Argumente.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Datumsangaben außerhalb der exakten TimeClip-Grenzen von ±8.640.000.000.000.000 Millisekunden
lösen einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus, selbst wenn die Abweichung nur eine Millisekunde beträgt. Die
Jahresberechnung verwendet gregorianische Arithmetik. Dadurch lassen sich gültige Endpunkte auch
dann formatieren, wenn sie durch den lokalen Zeitversatz außerhalb des nativen Date-Bereichs
liegen.`]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat-Methoden erfordern einen initialisierten Empfänger, bevor sie Datumsargumente
konvertieren. Die Vererbung des Prototyps allein erzeugt keine DateTimeFormat-Instanz.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die ermittelten Optionen folgen der in der Spezifikation vorgegebenen Eigenschaftsreihenfolge:
`,(0,n.jsx)(r.code,{children:`hour12`}),` steht nach `,(0,n.jsx)(r.code,{children:`hourCycle`}),` und die Stileigenschaften folgen auf die
Komponenteneigenschaften.`]}),`
`,(0,n.jsx)(r.p,{children:`Das astronomische Jahr null des gregorianischen Kalenders wird als Jahr 1 v. Chr. formatiert. Mit dem Jahr 1 beginnt die Zeitrechnung n. Chr.`}),`
`,(0,n.jsxs)(r.p,{children:[`UTC-Versätze von null werden zu `,(0,n.jsx)(r.code,{children:`+00:00`}),` normalisiert. Beim Vergleich von Zeitzonennamen wird die
Groß- und Kleinschreibung nur für ASCII-Buchstaben ignoriert. Ähnlich aussehende
Nicht-ASCII-Zeichen werden abgelehnt.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Gemäß dem in Stage 4 festgelegten Zeitzonenverhalten von Temporal behält
`,(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),` benannte Kennungen in der IANA-Schreibweise bei: Aus `,(0,n.jsx)(r.code,{children:`asia/calcutta`}),`
wird `,(0,n.jsx)(r.code,{children:`Asia/Calcutta`}),` und `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),` bleibt `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),`. Die Formatierung verwendet die
Zeitumstellungsdaten und lokalisierten Namen der verknüpften Zeitzone. Auch
`,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` behält die Namen bei. `,(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` akzeptiert die native
Kanonisierung von Aliasen, etwa von `,(0,n.jsx)(r.code,{children:`Etc/UTC`}),` zu `,(0,n.jsx)(r.code,{children:`UTC`}),`. Die Funktion prüft numerische Versätze
sowie die Aufrufbarkeit der Methoden für Gebietsschemata, Zeiträume und Bestandteile. Löst eine
solche Funktionsprüfung eine Ausnahme aus, wird ebenfalls das Polyfill ausgewählt. Diese Prüfung
bestätigt nicht die Konformität der Temporal-Integration, insbesondere nicht die Unterstützung
für Temporal-Eingaben und die Beibehaltung von Kennungen.`]}),`
`,(0,n.jsx)(r.p,{children:`Konstruktoroptionen werden einmal in der von der Spezifikation vorgegebenen Reihenfolge gelesen.
Standarddatumsfelder werden auf interne Datensätze angewendet, ohne die vom Aufrufer übergebenen
Optionen zu ändern.`}),`
`,(0,n.jsx)(r.p,{children:`Ältere Gebietsschemapakete ohne spezielles Verbindungselement für „um“ verwenden ihr
Standardverbindungselement für Datum und Uhrzeit.`}),`
`,(0,n.jsxs)(r.p,{children:[`Alle Gebietsschemata unterstützen die explizite Auswahl der Stundenzyklen `,(0,n.jsx)(r.code,{children:`h11`}),`, `,(0,n.jsx)(r.code,{children:`h12`}),`, `,(0,n.jsx)(r.code,{children:`h23`}),` und
`,(0,n.jsx)(r.code,{children:`h24`}),` über Optionen und Unicode-Erweiterungen. Den Standard bestimmen weiterhin die Präferenzen
des Gebietsschemas.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Option `,(0,n.jsx)(r.code,{children:`hour12`}),` wählt die jeweilige Präferenz des Gebietsschemas für die 12- oder
24-Stunden-Anzeige aus. So verwendet Englisch `,(0,n.jsx)(r.code,{children:`h12`}),` oder `,(0,n.jsx)(r.code,{children:`h23`}),`, Japanisch hingegen `,(0,n.jsx)(r.code,{children:`h11`}),` oder
`,(0,n.jsx)(r.code,{children:`h23`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat verwendet die bei der Registrierung des Gebietsschemas geparsten Musterfelder
erneut. Damit bleiben die statischen Eigenschaften der älteren RegExp-API beim Formatabgleich im
Konstruktor erhalten.`}),`
`,(0,n.jsx)(r.p,{children:`Präferenzen für den Stundenzyklus beeinflussen den Abgleich nur, wenn eine Stunde angefordert
wird. Formate, die nur Minuten und Sekunden enthalten, behalten ihre angeforderten Felder bei.`}),`
`,(0,n.jsx)(r.p,{children:`Bei der Formatierung von Zeiträumen werden die Endpunkte mit der angezeigten Genauigkeit
verglichen. Gemeinsame Fallback-Muster des Gebietsschemas bleiben über Formatiererinstanzen
hinweg unverändert.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die Option `,(0,n.jsx)(r.code,{children:`dayPeriod`}),` verwendet lokalisierte CLDR-Tageszeiten, darunter Mittag und variable
Zeiträume wie „abends“. Die Bezeichnungen richten sich nach der gewünschten Breite.`]}),`
`,(0,n.jsx)(r.p,{children:`Die Abstände bei AM/PM folgen den CLDR-Standardmustern des Gebietsschemas, einschließlich
schmaler geschützter Leerzeichen, wo diese vorgesehen sind.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die Gebietsschemadaten registrieren die CLDR-Varianten mit Standardinhalten, z. B. `,(0,n.jsx)(r.code,{children:`en-US`}),` für
Englisch. Beim Laden regionaler Daten bleiben explizit geladene Sprachdaten erhalten.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatRangeToParts`}),` kennzeichnet jeden Teil mit `,(0,n.jsx)(r.code,{children:`startRange`}),`, `,(0,n.jsx)(r.code,{children:`endRange`}),` oder `,(0,n.jsx)(r.code,{children:`shared`}),`. Steht
kein Intervallmuster zur Verfügung, behält jeder Endpunkt seine Literale bei und das Trennzeichen
gilt als gemeinsamer Bestandteil.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Mit explizitem `,(0,n.jsx)(r.code,{children:`hourCycle: "h24"`}),` wird Mitternacht sowohl bei einzelnen Datumsangaben als auch
bei Zeiträumen als `,(0,n.jsx)(r.code,{children:`24`}),` formatiert. Verwenden Sie `,(0,n.jsx)(r.code,{children:`h23`}),` für die Darstellung als `,(0,n.jsx)(r.code,{children:`00`}),`.
`,(0,n.jsx)(r.code,{children:`hour12: false`}),` wählt `,(0,n.jsx)(r.code,{children:`h23`}),` aus.`]}),`
`,(0,n.jsx)(r.p,{children:`Bei der Formatierung von Zeiträumen werden nicht angezeigte Wechsel zwischen AM und PM sowie
Grenzen flexibler Tageszeiten ignoriert. Bei Zeiträumen am selben Tag im 24-Stunden-Format führt
ein nicht angezeigter Wechsel von Abend zu Nacht nicht mehr dazu, dass das Datum wiederholt wird.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die Feldbreiten für Zeiträume richten sich nach dem ausgewählten Intervallmuster des
Gebietsschemas. So können 12-Stunden-Intervalle Stunden ohne führende Null verwenden, während
`,(0,n.jsx)(r.code,{children:`format()`}),` und `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` die Einstellung `,(0,n.jsx)(r.code,{children:`hour: '2-digit'`}),` beibehalten. Kombinierte
Datums- und Uhrzeitstile geben das Datum bei Zeitintervallen am selben Tag nur einmal aus, wenn
die Gebietsschemadaten ein passendes Muster enthalten.`]}),`
`,(0,n.jsxs)(r.h2,{id:`benchmarks`,children:[`Benchmarks`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Führen Sie im Repository `,(0,n.jsx)(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),` aus. Der Benchmark
verwendet feste UTC-Eingaben und native Vergleichsmessungen für `,(0,n.jsx)(r.code,{children:`format`}),`, `,(0,n.jsx)(r.code,{children:`formatRange`}),` und
`,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`. Er umfasst Zeiträume am selben Tag, über Tagesgrenzen hinweg und mit
identischen Endpunkten. Jede gemessene Aufgabe bündelt 16 Aufrufe. Die Konstruktion und die
Registrierung der Gebietsschemadaten sind ausgenommen.`]}),`
`,(0,n.jsxs)(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Datum formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`849,803`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`772,347`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`822,550`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`727,054`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`996,306`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`306,935`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,979`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`90,907`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`296,790`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,306`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`81,258`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Datum und Uhrzeit formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`600,028`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`507,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Sekundenbruchteile formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`673,757`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`586,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Zeitzonennamen formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`448,480`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`394,450`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`990,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Konstruktion + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,837`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,085`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation im Rust-Kern`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Datum formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.151`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`868,526`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.153`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`867,064`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.349`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`298,607`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.245`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`308,131`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Datum und Uhrzeit formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.283`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`438,087`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Sekundenbruchteile formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.978`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`505,553`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Zeitzonennamen formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.599`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`384,765`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Konstruktion + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`44.814`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};