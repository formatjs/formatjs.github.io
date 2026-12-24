import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Ein Polyfill/Ponyfill für `,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-supportedvaluesof`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-supportedvaluesof.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-supportedvaluesof`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-supportedvaluesof
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-supportedvaluesof
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`voraussetzungen`,children:[`Voraussetzungen`,n.jsx(r.a,{className:`header-link`,href:`#voraussetzungen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator`,children:n.jsx(r.code,{children:`Intl.Collator`})})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` oder `,n.jsx(r.a,{href:`intl-datetimeformat`,children:`Polyfill`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` oder `,n.jsx(r.a,{href:`intl-numberformat`,children:`Polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die Auflistung der Zeitzonen verwendet die primären Kennungen der festgelegten
IANA-/CLDR-Versionen, darunter länderspezifische Kennungen wie `,n.jsx(r.code,{children:`Africa/Accra`}),`. Aliase wie
`,n.jsx(r.code,{children:`America/Yellowknife`}),` werden ausgelassen. Die Liste enthält immer `,n.jsx(r.code,{children:`UTC`}),`. Mit FormatJS
DateTimeFormat berücksichtigt sie auch das geladene Zeitzonenpaket und die integrierten festen
IANA-Zeitzonen. Die Auflistung funktioniert bereits vor dem Laden der Gebietsschemadaten. Ältere
Hostumgebungen lösen eine primäre Kennung unter Umständen zu einer älteren Schreibweise auf.`]}),`
`,n.jsxs(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,n.jsx(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-supportedvaluesof/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`natives-hermes-sdk`,children:[`Natives Hermes-SDK`,n.jsx(r.a,{className:`header-link`,href:`#natives-hermes-sdk`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das `,n.jsx(r.a,{href:`intl-getcanonicallocales#natives-hermes-sdk`,children:`gemeinsame Hermes-SDK`}),` stellt auch
`,n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` bereit. Erstellen und entpacken Sie es unter Linux und binden Sie dann
`,n.jsx(r.code,{children:`@formatjs_intl_getcanonicallocales_hermes//:supported_values`}),` in die nutzende Anwendung ein. Es
enthält ein vorkompiliertes Rust-Archiv. Anwendungen benötigen Hermes und eine C++-Toolchain,
aber keinen Rust-Compiler. Informationen zu Desktop- und Android-Paketen sowie zur Installation
aller zwölf APIs finden Sie im `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK-Leitfaden`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Installieren Sie zunächst vertrauenswürdige Implementierungen von `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`,
`,n.jsx(r.code,{children:`Intl.NumberFormat`}),` und `,n.jsx(r.code,{children:`Intl.Collator`}),`. Rust filtert CLDR-/IANA-Kandidaten anhand der
tatsächlich unterstützten Funktionen dieser Formatierer. Die Installationsroutine stellt `,n.jsx(r.code,{children:`UTC`}),`,
`,n.jsx(r.code,{children:`iso8601`}),` und die erforderlichen Einheiten und Zahlensysteme ohne Abhängigkeit von Formatierern
bereit.`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/supported_values.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Für den Start der Erweiterung nur mit Bytecode kompilieren Sie die SDK-Datei `,n.jsx(r.code,{children:`js/extensions.js`}),`
mit dem passenden `,n.jsx(r.code,{children:`hermesc`}),`. Werten Sie sie aus, um `,n.jsx(r.code,{children:`extensions`}),` zu erhalten, und rufen Sie dann
Folgendes auf:`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsx(r.code,{className:`language-cpp code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` extensions`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`Für die Registrierung über Hermes core/contrib fügen Sie `,n.jsx(r.code,{children:`js/31-IntlSupportedValuesOf.js`}),` zur
Liste der Quelldateien der Erweiterung hinzu und rufen dieselbe Installationsroutine mit zwei
Argumenten über den C++-Dispatcher auf. Siehe
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`SDK-Anleitung`}),`
und
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`eigenständige Beispielanwendung`}),`.`]}),`
`,n.jsxs(r.h2,{id:`tests`,children:[`Tests`,n.jsx(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Bazel-Target `,n.jsx(r.code,{children:`:test262`}),` gleicht die Ergebnisse der Upstream-Testsuite mit einer geprüften Liste bekannter Fehler ab. Ein erfolgreicher Abgleich bedeutet nicht, dass alle Tests bestanden wurden. Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`. Führen Sie `,n.jsx(r.code,{children:`bazel test //packages/intl-supportedvaluesof:test262-strict`}),` aus, wenn kein Fehler zulässig sein soll.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`//packages/intl-supportedvaluesof:rust_conformance_test`}),` vergleicht jede Rust-Ausgabeliste mit
TypeScript anhand des tatsächlichen Verhaltens der Formatierer der Hostumgebung.
`,n.jsx(r.code,{children:`//native/hermes/tests:supported_values_conformance_test`}),` wiederholt den Vergleich in Hermes mit
echten TypeScript-Formatierern und prüft die Typkonvertierung, die Identität von Ausnahmen,
Funktionsdeskriptoren und die Neuerstellung der Ergebnisarrays. BuildBuddy erstellt und testet
das SDK unter Linux und kompiliert die eigenständige Beispielanwendung für die Zielplattform.
Unter macOS werden nur die heruntergeladene ausführbare Datei und der Bytecode ausgeführt.`]}),`
`,n.jsxs(r.h2,{id:`typkonvertierung-von-schlüsseln`,children:[`Typkonvertierung von Schlüsseln`,n.jsx(r.a,{className:`header-link`,href:`#typkonvertierung-von-schlüsseln`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` wandelt den Schlüssel vor der Validierung der Kategorie in eine
Zeichenkette um. String-Wrapper-Objekte werden akzeptiert, Symbole lösen einen `,n.jsx(r.code,{children:`TypeError`}),` aus.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.supportedValuesOf`}),` ist aufrufbar, kann aber nicht als Konstruktor verwendet werden.`]}),`
`,n.jsx(r.p,{children:`Bei FormatJS DateTimeFormat berücksichtigen die Kalenderergebnisse die für alle Gebietsschemata
geladenen Kalenderdaten und verwenden kanonische Kennungen.`}),`
`,n.jsxs(r.p,{children:[`Die Kategorie `,n.jsx(r.code,{children:`unit`}),` gibt unabhängig von der Unterstützung durch Formatierer alle zugelassenen
Einheiten zurück. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalunits`,children:`ECMA-402 §6.6.3`})]}),`
`,n.jsxs(r.p,{children:[`Die Kategorie `,n.jsx(r.code,{children:`numberingSystem`}),` umfasst alle Systeme aus Tabelle 30. Weitere Systeme erfordern
Unterstützung durch NumberFormat, DateTimeFormat und RelativeTimeFormat. Das Polyfill prüft
Englisch und die in CLDR mit dem jeweiligen System verknüpften Gebietsschemata.
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalnumberingsystems`,children:`ECMA-402 §6.7.1`})]}),`
`,n.jsxs(r.p,{children:[`Währungscodes werden mit NumberFormat und, sofern installiert, DisplayNames geprüft. Fehlt in
CLDR ein englischer Name, prüft das Polyfill andere CLDR-Gebietsschemata. FormatJS stellt auch
den registrierten englischen Namen für `,n.jsx(r.code,{children:`XAD`}),` bereit.
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecanonicalcurrencies`,children:`ECMA-402 §6.4`}),`
`,n.jsx(r.a,{href:`https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/amendments/dl-currency-iso-amendment-179.pdf`,children:`ISO 4217, Änderung 179`})]}),`
`,n.jsxs(r.p,{children:[`FormatJS DateTimeFormat stellt die Liste geladener Kalender direkt bereit. Bei anderen
Formatierern werden Englisch und die in CLDR mit jedem Kalender verknüpften Gebietsschemata
geprüft. `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-availablecalendars`,children:`ECMA-402 §6.9.1`})]}),`
`,n.jsxs(r.p,{children:[`Zusätzlich zu den kontinentalen Zeitzonen mit Zeitumstellungen kommen die Zone-Einträge aus
`,n.jsx(r.code,{children:`etcetera`}),` der festgelegten IANA-Version und `,n.jsx(r.code,{children:`UTC`}),` infrage. Die Filterung zur Laufzeit behält
primäre Kennungen bei und lässt Aliase wie `,n.jsx(r.code,{children:`Etc/UTC`}),` aus.`]}),`
`,n.jsxs(r.p,{children:[`Bei der Auflistung der Sortierfolgen werden für jeden Typ die aus CLDR abgeleiteten
Gebietsschemata geprüft, auch bei gebietsspezifischen Sortierfolgen wie `,n.jsx(r.code,{children:`phonebk`}),` für Deutsch und
`,n.jsx(r.code,{children:`trad`}),` für Spanisch. Zurückgegeben werden nur Sortierfolgen, die der installierte Collator
akzeptiert.`]}),`
`,n.jsxs(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,n.jsx(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,n.jsx(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`calendar`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,875`}),n.jsx(r.td,{style:{textAlign:`right`},children:`45,964`}),n.jsx(r.td,{style:{textAlign:`right`},children:`319,540†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`timeZone`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,193`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,702`}),n.jsx(r.td,{style:{textAlign:`right`},children:`16,757`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`10,122`}),n.jsx(r.td,{style:{textAlign:`right`},children:`39,207`}),n.jsx(r.td,{style:{textAlign:`right`},children:`519,946`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,n.jsxs(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,n.jsx(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation im Rust-Kern`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`calendar`}),n.jsx(r.td,{style:{textAlign:`right`},children:`878.891`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,138`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`timeZone`}),n.jsx(r.td,{style:{textAlign:`right`},children:`20653.490`}),n.jsx(r.td,{style:{textAlign:`right`},children:`48`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`unit`}),n.jsx(r.td,{style:{textAlign:`right`},children:`60.491`}),n.jsx(r.td,{style:{textAlign:`right`},children:`16,531`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};