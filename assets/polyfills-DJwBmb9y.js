import{n as e,t}from"./index-CP3Ic-jn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Eines unserer Ziele ist es, Entwicklern Zugang zu den neuesten ECMA-402-Intl-APIs zu bieten. Daher stellt die FormatJS-Suite auch mehrere hochwertige Polyfills bereit, die vollständig mit der `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`offiziellen ECMAScript-Konformitäts-Testsuite`}),` getestet werden.`]}),`
`,(0,n.jsx)(r.p,{children:`Unsere aktuelle Liste an Polyfills umfasst:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),` für Datumsangaben, Uhrzeiten, Kalender und Zeitzonen`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/polyfills.svg`,alt:`Polyfill-Hierarchie`})}),`
`,(0,n.jsxs)(r.h1,{id:`gebietsschemadaten`,children:[`Gebietsschemadaten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gebietsschemadaten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Polyfill-Daten verwenden `,(0,n.jsx)(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),`.
DateTimeFormat, NumberFormat, DisplayNames, ListFormat und RelativeTimeFormat
stellen 657 Gebietsschemadaten-Dateien bereit. Im Vergleich zu CLDR 48.2 wurden fünf Gebietsschemata hinzugefügt
und 114 im Upstream entfernt; Importe für entfernte Gebietsschemata wie `,(0,n.jsx)(r.code,{children:`locale-data/aa`}),`
sind nicht mehr verfügbar. Prüfen Sie beim Upgrade die verfügbaren Gebietsschemadaten-Dateien.
Lokalisierte Namen und Formatierungsmuster können sich mit CLDR-Releases ebenfalls ändern.`]}),`
`,(0,n.jsx)(r.p,{children:`Gebietsschema-Skripte registrieren Daten sofort, sobald das Polyfill installiert ist, oder reihen
sie bis zur Installation in eine Warteschlange ein. Jedes Skript enthält seine Nutzlast nur einmal und hält temporäre
Variablen im eigenen Gültigkeitsbereich, sodass mehrere Gebietsschema-Skripte gemeinsam geladen werden können.`}),`
`,(0,n.jsxs)(r.h1,{id:`numerische-eingaben`,children:[`Numerische Eingaben`,(0,n.jsx)(r.a,{className:`header-link`,href:`#numerische-eingaben`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat, RelativeTimeFormat, Dauerfelder und numerische Optionen verwenden die
ECMAScript-Number-Konvertierung und lehnen BigInt-Eingaben ab. Formatierungswerte von NumberFormat und
PluralRules unterstützen BigInt über ihre separate
Konvertierung in mathematische Werte.`}),`
`,(0,n.jsxs)(r.h1,{id:`polyfill-fastlyio-integration`,children:[`polyfill-fastly.io-Integration`,(0,n.jsx)(r.a,{className:`header-link`,href:`#polyfill-fastlyio-integration`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Für grundlegende Anwendungsfälle empfehlen wir `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` oder `,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),` zur Erzeugung eines Polyfill-Bundles, da die oben genannten Abhängigkeiten dabei automatisch für Sie aufgelöst werden.`]}),`
`,(0,n.jsxs)(r.h2,{id:`konformitätstests`,children:[`Konformitätstests`,(0,n.jsx)(r.a,{className:`header-link`,href:`#konformitätstests`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Das Repository führt Test262 sowohl mit jedem einzeln installierten Polyfill als auch
mit allen zwölf gemeinsam installierten Polyfills aus. Kombinierte Tests decken Wechselwirkungen ab, die ein
isolierter Test andernfalls an native Intl-Implementierungen delegieren könnte.`}),`
`,(0,n.jsxs)(r.p,{children:[`Führen Sie `,(0,n.jsx)(r.code,{children:`bazel test //tools/test262:combined`}),` für die kombinierten Regressionsprüfungen aus.
Eine geprüfte Fehler-Baseline entspricht keiner vollständigen Konformität; verwenden Sie das
`,(0,n.jsx)(r.code,{children:`test262-strict`}),`-Target eines Pakets oder `,(0,n.jsx)(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),` für eine
Prüfung ohne jegliche Fehlschläge. Anzahl und verbleibende Fehlschläge werden in
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:(0,n.jsx)(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),` dokumentiert.`]}),`
`,(0,n.jsx)(r.p,{children:`Kombinierte Suiten nutzen vier Harness-Worker mit passenden CPU-Reservierungen. Dies
hält die Ausführung der gesamten Suite innerhalb der CI-Zeitlimits und bewahrt gleichzeitig die
Prozessisolation pro Test sowie die vollständige Testauswahl.`}),`
`,(0,n.jsx)(r.p,{children:`Test262-Präludien laden gemeinsame Gebietsschema-Fixtures für die Upstream-Gebietsschema-Metadaten,
einschließlich der Abhängigkeiten, die verwendet werden, wenn alle Polyfills gemeinsam installiert sind.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};