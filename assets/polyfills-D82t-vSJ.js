import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Eines unserer Ziele ist es, Entwicklern Zugang zu den neuesten ECMA-402-Intl-APIs zu bieten. Daher stellt die FormatJS-Suite auch mehrere hochwertige Polyfills bereit, die vollständig mit der `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`offiziellen ECMAScript-Konformitäts-Testsuite`}),` getestet werden.`]}),`
`,n.jsx(r.p,{children:`Unsere aktuelle Liste an Polyfills umfasst:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),` für Datumsangaben, Uhrzeiten, Kalender und Zeitzonen`]}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),` (ES2020)`]}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),` (ES2020)`]}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/polyfills.svg`,alt:`Polyfill-Hierarchie`})}),`
`,n.jsxs(r.h1,{id:`gebietsschemadaten`,children:[`Gebietsschemadaten`,n.jsx(r.a,{className:`header-link`,href:`#gebietsschemadaten`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die Polyfill-Daten verwenden `,n.jsx(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),`.
DateTimeFormat, NumberFormat, DisplayNames, ListFormat und RelativeTimeFormat
stellen 657 Gebietsschemadaten-Dateien bereit. Im Vergleich zu CLDR 48.2 wurden fünf Gebietsschemata hinzugefügt
und 114 im Upstream entfernt; Importe für entfernte Gebietsschemata wie `,n.jsx(r.code,{children:`locale-data/aa`}),`
sind nicht mehr verfügbar. Prüfen Sie beim Upgrade die verfügbaren Gebietsschemadaten-Dateien.
Lokalisierte Namen und Formatierungsmuster können sich mit CLDR-Releases ebenfalls ändern.`]}),`
`,n.jsx(r.p,{children:`Gebietsschema-Skripte registrieren Daten sofort, sobald das Polyfill installiert ist, oder reihen
sie bis zur Installation in eine Warteschlange ein. Jedes Skript enthält seine Nutzlast nur einmal und hält temporäre
Variablen im eigenen Gültigkeitsbereich, sodass mehrere Gebietsschema-Skripte gemeinsam geladen werden können.`}),`
`,n.jsxs(r.h1,{id:`numerische-eingaben`,children:[`Numerische Eingaben`,n.jsx(r.a,{className:`header-link`,href:`#numerische-eingaben`,children:`#`})]}),`
`,n.jsx(r.p,{children:`DateTimeFormat, RelativeTimeFormat, Dauerfelder und numerische Optionen verwenden die
ECMAScript-Number-Konvertierung und lehnen BigInt-Eingaben ab. Formatierungswerte von NumberFormat und
PluralRules unterstützen BigInt über ihre separate
Konvertierung in mathematische Werte.`}),`
`,n.jsxs(r.h1,{id:`polyfill-fastlyio-integration`,children:[`polyfill-fastly.io-Integration`,n.jsx(r.a,{className:`header-link`,href:`#polyfill-fastlyio-integration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Für grundlegende Anwendungsfälle empfehlen wir `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` oder `,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),` zur Erzeugung eines Polyfill-Bundles, da die oben genannten Abhängigkeiten dabei automatisch für Sie aufgelöst werden.`]}),`
`,n.jsxs(r.h2,{id:`konformitätstests`,children:[`Konformitätstests`,n.jsx(r.a,{className:`header-link`,href:`#konformitätstests`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Das Repository führt Test262 sowohl mit jedem einzeln installierten Polyfill als auch
mit allen zwölf gemeinsam installierten Polyfills aus. Kombinierte Tests decken Wechselwirkungen ab, die ein
isolierter Test andernfalls an native Intl-Implementierungen delegieren könnte.`}),`
`,n.jsxs(r.p,{children:[`Führen Sie `,n.jsx(r.code,{children:`bazel test //tools/test262:combined`}),` für die kombinierten Regressionsprüfungen aus.
Eine geprüfte Fehler-Baseline entspricht keiner vollständigen Konformität; verwenden Sie das
`,n.jsx(r.code,{children:`test262-strict`}),`-Target eines Pakets oder `,n.jsx(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),` für eine
Prüfung ohne jegliche Fehlschläge. Anzahl und verbleibende Fehlschläge werden in
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:n.jsx(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),` dokumentiert.`]}),`
`,n.jsx(r.p,{children:`Kombinierte Suiten nutzen vier Harness-Worker mit passenden CPU-Reservierungen. Dies
hält die Ausführung der gesamten Suite innerhalb der CI-Zeitlimits und bewahrt gleichzeitig die
Prozessisolation pro Test sowie die vollständige Testauswahl.`}),`
`,n.jsx(r.p,{children:`Test262-Präludien laden gemeinsame Gebietsschema-Fixtures für die Upstream-Gebietsschema-Metadaten,
einschließlich der Abhängigkeiten, die verwendet werden, wenn alle Polyfills gemeinsam installiert sind.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};