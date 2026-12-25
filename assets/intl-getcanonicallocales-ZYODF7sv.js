import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Ein Polyfill/Ponyfill für `,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),`, getestet mit der `,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`offiziellen ECMAScript-Konformitäts-Testsuite`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-getcanonicallocales`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-getcanonicallocales.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-getcanonicallocales`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-getcanonicallocales
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Bei arrayähnlichen Listen von Gebietsschemata wird `,n.jsx(r.code,{children:`length`}),` einmal gelesen und konvertiert. Bei
Objekteinträgen, die keine Locale-Instanzen sind, wird die Zeichenkettenkonvertierung
angefordert. Das gilt auch für Hostobjekte wie `,n.jsx(r.code,{children:`document.all`}),`. Längen vom Typ BigInt oder Symbol
lösen einen `,n.jsx(r.code,{children:`TypeError`}),` aus. NaN und negative Längen ergeben eine leere Liste.`]}),`
`,n.jsxs(r.h3,{id:`über-polyfill-fastlyio`,children:[`Über polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#über-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Mit dem `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`URL-Generator von polyfill-fastly.io`}),` können Sie ein Skript-Tag für das Polyfill von `,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),` erstellen. Beispiel:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.getCanonicalLocales & its dependencies -->`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.getCanonicalLocales`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,n.jsx(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`shouldPolyfill()`}),` erkennt fehlende Implementierungen und bekannte Fehler bei der Kanonisierung.
Die normale Installation ersetzt Implementierungen, die `,n.jsx(r.code,{children:`yes`}),` bei nicht betroffenen Schlüsseln
entfernen (`,n.jsx(r.code,{children:`en-u-aa-yes`}),`) oder boolesche Aliase nicht kanonisieren (`,n.jsx(r.code,{children:`en-u-kn-yes`}),` zu `,n.jsx(r.code,{children:`en-u-kn`}),`).`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`natives-hermes-sdk`,children:[`Natives Hermes-SDK`,n.jsx(r.a,{className:`header-link`,href:`#natives-hermes-sdk`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Wenn Sie Hermes einbetten, können Sie die Rust-basierte Implementierung über JSI verwenden. Der
Leitfaden zum `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),` behandelt vorkompilierte Archive für
Desktop und Android, die Installation mit einem einzigen Aufruf und kompilierte
Gebietsschemadaten. Einzelne Anwendungen können weiterhin
`,n.jsx(r.code,{children:`formatjs::installCanonicalLocales(runtime)`}),` aufrufen.`]}),`
`,n.jsxs(r.h2,{id:`tests`,children:[`Tests`,n.jsx(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Bazel-Target `,n.jsx(r.code,{children:`:test262`}),` gleicht die Ergebnisse der Upstream-Testsuite mit einer geprüften Liste bekannter Fehler ab. Ein erfolgreicher Abgleich bedeutet nicht, dass alle Tests bestanden wurden. Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`. Führen Sie `,n.jsx(r.code,{children:`bazel test //packages/intl-getcanonicallocales:test262-strict`}),` aus, wenn kein Fehler zulässig sein soll.`]}),`
`,n.jsxs(r.h2,{id:`typkonvertierung-bei-listen-von-gebietsschemata`,children:[`Typkonvertierung bei Listen von Gebietsschemata`,n.jsx(r.a,{className:`header-link`,href:`#typkonvertierung-bei-listen-von-gebietsschemata`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getCanonicalLocales`}),` weist `,n.jsx(r.code,{children:`null`}),` zurück, konvertiert die Länge arrayähnlicher Objekte einmal
mit `,n.jsx(r.code,{children:`ToLength`}),` und akzeptiert Objekteinträge, die in Zeichenketten konvertiert werden können.
Native Locale-Werte und Werte aus dem installierten Locale-Polyfill verwenden ihr intrinsisches
Gebietsschema-Tag und ignorieren überschriebene Instanzeigenschaften. Die Lesefunktionen für
Typmarkierungen werden bei der Paketinitialisierung eingebunden, auch über separat gebündelte
FormatJS-Kopien hinweg. Das spätere Ersetzen von `,n.jsx(r.code,{children:`Intl.Locale`}),` oder seiner Prototypmethoden
ändert diese Typprüfungen nicht. Objekte, die lediglich `,n.jsx(r.code,{children:`language`}),` und `,n.jsx(r.code,{children:`baseName`}),` bereitstellen,
werden als gewöhnliche arrayähnliche Eingaben behandelt.`]}),`
`,n.jsx(r.p,{children:`Vor der Suche nach CLDR-Aliasen wird die Groß- und Kleinschreibung der Gebietsschemakennung
normalisiert, einschließlich der Subtags für Sprache, Schrift, Region und Variante.`}),`
`,n.jsxs(r.p,{children:[`Unicode-Erweiterungen und Transformationserweiterungen verwenden BCP-47-Aliase aus CLDR.
Transformationserweiterungen akzeptieren eine Sprache, Felder oder beides und behalten Feldwerte
von `,n.jsx(r.code,{children:`true`}),` bei.`]}),`
`,n.jsxs(r.p,{children:[`Die Unicode-Schlüssel `,n.jsx(r.code,{children:`rg`}),` und `,n.jsx(r.code,{children:`sd`}),` lösen CLDR-Aliase für Gebietseinheiten auf. Ersatzwerte für
Territorien erhalten das erforderliche Suffix `,n.jsx(r.code,{children:`zzzz`}),`. Bei mehreren Ersatzwerten wird der erste
verwendet.`]}),`
`,n.jsx(r.p,{children:`Bei zusammengesetzten CLDR-Aliasen werden übereinstimmende Subtags entfernt und unbeteiligte
Felder beibehalten. Die spezifischste Regel wird zuerst angewendet, auch bei sprachunabhängigen
Varianten.`}),`
`,n.jsxs(r.p,{children:[`Die Kanonisierung erstellt Listenelemente direkt, ohne eine überschriebene Methode
`,n.jsx(r.code,{children:`Array.prototype.push`}),` aufzurufen. Das gilt auch beim Parsen und Ausgeben von Erweiterungen.`]}),`
`,n.jsx(r.p,{children:`Beim Parsen von Gebietsschemata werden ASCII-Subtags direkt geprüft und die statischen
Eigenschaften der älteren RegExp-API beibehalten. Beim Abgleich einstelliger
Erweiterungskennungen spielt die Groß- und Kleinschreibung keine Rolle, auch nicht bei der
Duplikaterkennung.`}),`
`,n.jsxs(r.p,{children:[`Sequenzen für den privaten Gebrauch bleiben beim Sortieren der übrigen Erweiterungen am Ende.
Beispielsweise wird aus `,n.jsx(r.code,{children:`en-z-foo-u-kn-x-private`}),` die Kennung `,n.jsx(r.code,{children:`en-u-kn-z-foo-x-private`}),`. Der
Inhalt für den privaten Gebrauch bleibt bis auf die Groß- und Kleinschreibung unverändert.`]}),`
`,n.jsxs(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,n.jsx(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,n.jsx(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),n.jsx(r.tbody,{children:n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Aliase und Deduplizierung`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,249`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,423`}),n.jsx(r.td,{style:{textAlign:`right`},children:`200,113`})]})})]}),`
`,n.jsxs(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,n.jsxs(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,n.jsx(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation im Rust-Kern`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),n.jsx(r.tbody,{children:n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Aliase`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.758`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,319,086`})]})})]}),`
`,n.jsxs(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};