import{n as e,t}from"./index-BhHSN4Wq.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Ein Polyfill/Ponyfill für `,(0,n.jsx)(r.code,{children:`Intl.supportedValuesOf`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-supportedvaluesof`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-supportedvaluesof.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-supportedvaluesof`,alt:`size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-supportedvaluesof
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`voraussetzungen`,children:[`Voraussetzungen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#voraussetzungen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator`,children:(0,n.jsx)(r.code,{children:`Intl.Collator`})})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-datetimeformat`,children:`Polyfill`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`Polyfill`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Auflistung der Zeitzonen verwendet die primären Kennungen der festgelegten
IANA-/CLDR-Versionen, darunter länderspezifische Kennungen wie `,(0,n.jsx)(r.code,{children:`Africa/Accra`}),`. Aliase wie
`,(0,n.jsx)(r.code,{children:`America/Yellowknife`}),` werden ausgelassen. Die Liste enthält immer `,(0,n.jsx)(r.code,{children:`UTC`}),`. Mit FormatJS
DateTimeFormat berücksichtigt sie auch das geladene Zeitzonenpaket und die integrierten festen
IANA-Zeitzonen. Die Auflistung funktioniert bereits vor dem Laden der Gebietsschemadaten. Ältere
Hostumgebungen lösen eine primäre Kennung unter Umständen zu einer älteren Schreibweise auf.`]}),`
`,(0,n.jsxs)(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/should-polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`natives-hermes-sdk`,children:[`Natives Hermes-SDK`,(0,n.jsx)(r.a,{className:`header-link`,href:`#natives-hermes-sdk`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales#natives-hermes-sdk`,children:`gemeinsame Hermes-SDK`}),` stellt auch
`,(0,n.jsx)(r.code,{children:`Intl.supportedValuesOf`}),` bereit. Erstellen und entpacken Sie es unter Linux und binden Sie dann
`,(0,n.jsx)(r.code,{children:`@formatjs_intl_getcanonicallocales_hermes//:supported_values`}),` in die nutzende Anwendung ein. Es
enthält ein vorkompiliertes Rust-Archiv. Anwendungen benötigen Hermes und eine C++-Toolchain,
aber keinen Rust-Compiler. Informationen zu Desktop- und Android-Paketen sowie zur Installation
aller zwölf APIs finden Sie im `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK-Leitfaden`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Installieren Sie zunächst vertrauenswürdige Implementierungen von `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`,
`,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` und `,(0,n.jsx)(r.code,{children:`Intl.Collator`}),`. Rust filtert CLDR-/IANA-Kandidaten anhand der
tatsächlich unterstützten Funktionen dieser Formatierer. Die Installationsroutine stellt `,(0,n.jsx)(r.code,{children:`UTC`}),`,
`,(0,n.jsx)(r.code,{children:`iso8601`}),` und die erforderlichen Einheiten und Zahlensysteme ohne Abhängigkeit von Formatierern
bereit.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-cpp`,children:(0,n.jsxs)(r.code,{className:`language-cpp code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token macro property`,children:[(0,n.jsx)(r.span,{className:`token directive-hash`,children:`#`}),(0,n.jsx)(r.span,{className:`token directive keyword`,children:`include`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`<formatjs/hermes/supported_values.h>`})]}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatjs`,(0,n.jsx)(r.span,{className:`token double-colon punctuation`,children:`::`}),(0,n.jsx)(r.span,{className:`token function`,children:`installSupportedValuesOf`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`*`}),`runtime`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Für den Start der Erweiterung nur mit Bytecode kompilieren Sie die SDK-Datei `,(0,n.jsx)(r.code,{children:`js/extensions.js`}),`
mit dem passenden `,(0,n.jsx)(r.code,{children:`hermesc`}),`. Werten Sie sie aus, um `,(0,n.jsx)(r.code,{children:`extensions`}),` zu erhalten, und rufen Sie dann
Folgendes auf:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-cpp`,children:(0,n.jsx)(r.code,{className:`language-cpp code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatjs`,(0,n.jsx)(r.span,{className:`token double-colon punctuation`,children:`::`}),(0,n.jsx)(r.span,{className:`token function`,children:`installSupportedValuesOf`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`*`}),`runtime`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` extensions`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`;`}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`Für die Registrierung über Hermes core/contrib fügen Sie `,(0,n.jsx)(r.code,{children:`js/31-IntlSupportedValuesOf.js`}),` zur
Liste der Quelldateien der Erweiterung hinzu und rufen dieselbe Installationsroutine mit zwei
Argumenten über den C++-Dispatcher auf. Siehe
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`SDK-Anleitung`}),`
und
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`eigenständige Beispielanwendung`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`tests`,children:[`Tests`,(0,n.jsx)(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Bazel-Target `,(0,n.jsx)(r.code,{children:`:test262`}),` gleicht die Ergebnisse der Upstream-Testsuite mit einer geprüften Liste bekannter Fehler ab. Ein erfolgreicher Abgleich bedeutet nicht, dass alle Tests bestanden wurden. Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`. Führen Sie `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-supportedvaluesof:test262-strict`}),` aus, wenn kein Fehler zulässig sein soll.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`//packages/intl-supportedvaluesof:rust_conformance_test`}),` vergleicht jede Rust-Ausgabeliste mit
TypeScript anhand des tatsächlichen Verhaltens der Formatierer der Hostumgebung.
`,(0,n.jsx)(r.code,{children:`//native/hermes/tests:supported_values_conformance_test`}),` wiederholt den Vergleich in Hermes mit
echten TypeScript-Formatierern und prüft die Typkonvertierung, die Identität von Ausnahmen,
Funktionsdeskriptoren und die Neuerstellung der Ergebnisarrays. BuildBuddy erstellt und testet
das SDK unter Linux und kompiliert die eigenständige Beispielanwendung für die Zielplattform.
Unter macOS werden nur die heruntergeladene ausführbare Datei und der Bytecode ausgeführt.`]}),`
`,(0,n.jsxs)(r.h2,{id:`typkonvertierung-von-schlüsseln`,children:[`Typkonvertierung von Schlüsseln`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typkonvertierung-von-schlüsseln`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Intl.supportedValuesOf`}),` wandelt den Schlüssel vor der Validierung der Kategorie in eine
Zeichenkette um. String-Wrapper-Objekte werden akzeptiert, Symbole lösen einen `,(0,n.jsx)(r.code,{children:`TypeError`}),` aus.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Intl.supportedValuesOf`}),` ist aufrufbar, kann aber nicht als Konstruktor verwendet werden.`]}),`
`,(0,n.jsx)(r.p,{children:`Bei FormatJS DateTimeFormat berücksichtigen die Kalenderergebnisse die für alle Gebietsschemata
geladenen Kalenderdaten und verwenden kanonische Kennungen.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die Kategorie `,(0,n.jsx)(r.code,{children:`unit`}),` gibt unabhängig von der Unterstützung durch Formatierer alle zugelassenen
Einheiten zurück. `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalunits`,children:`ECMA-402 §6.6.3`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Kategorie `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` umfasst alle Systeme aus Tabelle 30. Weitere Systeme erfordern
Unterstützung durch NumberFormat, DateTimeFormat und RelativeTimeFormat. Das Polyfill prüft
Englisch und die in CLDR mit dem jeweiligen System verknüpften Gebietsschemata.
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalnumberingsystems`,children:`ECMA-402 §6.7.1`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Währungscodes werden mit NumberFormat und, sofern installiert, DisplayNames geprüft. Fehlt in
CLDR ein englischer Name, prüft das Polyfill andere CLDR-Gebietsschemata. FormatJS stellt auch
den registrierten englischen Namen für `,(0,n.jsx)(r.code,{children:`XAD`}),` bereit.
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalcurrencies`,children:`ECMA-402 §6.4`}),`
`,(0,n.jsx)(r.a,{href:`https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/amendments/dl-currency-iso-amendment-179.pdf`,children:`ISO 4217, Änderung 179`})]}),`
`,(0,n.jsxs)(r.p,{children:[`FormatJS DateTimeFormat stellt die Liste geladener Kalender direkt bereit. Bei anderen
Formatierern werden Englisch und die in CLDR mit jedem Kalender verknüpften Gebietsschemata
geprüft. `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-availablecalendars`,children:`ECMA-402 §6.9.1`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Zusätzlich zu den kontinentalen Zeitzonen mit Zeitumstellungen kommen die Zone-Einträge aus
`,(0,n.jsx)(r.code,{children:`etcetera`}),` der festgelegten IANA-Version und `,(0,n.jsx)(r.code,{children:`UTC`}),` infrage. Die Filterung zur Laufzeit behält
primäre Kennungen bei und lässt Aliase wie `,(0,n.jsx)(r.code,{children:`Etc/UTC`}),` aus.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei der Auflistung der Sortierfolgen werden für jeden Typ die aus CLDR abgeleiteten
Gebietsschemata geprüft, auch bei gebietsspezifischen Sortierfolgen wie `,(0,n.jsx)(r.code,{children:`phonebk`}),` für Deutsch und
`,(0,n.jsx)(r.code,{children:`trad`}),` für Spanisch. Zurückgegeben werden nur Sortierfolgen, die der installierte Collator
akzeptiert.`]}),`
`,(0,n.jsxs)(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`calendar`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`29,875`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`45,964`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`319,540†`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`timeZone`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,193`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,702`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`16,757`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`unit`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`10,122`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`39,207`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`519,946`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation im Rust-Kern`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`calendar`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`878.891`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,138`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`timeZone`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`20653.490`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`48`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`unit`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`60.491`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`16,531`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};