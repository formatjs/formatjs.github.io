import{n as e,t}from"./index-DCO4QAGT.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Ein Polyfill/Ponyfill für `,(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`}),`, getestet mit der `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`offiziellen ECMAScript-Konformitäts-Testsuite`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-getcanonicallocales`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-getcanonicallocales.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-getcanonicallocales`,alt:`size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-getcanonicallocales
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-getcanonicallocales
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei arrayähnlichen Listen von Gebietsschemata wird `,(0,n.jsx)(r.code,{children:`length`}),` einmal gelesen und konvertiert. Bei
Objekteinträgen, die keine Locale-Instanzen sind, wird die Zeichenkettenkonvertierung
angefordert. Das gilt auch für Hostobjekte wie `,(0,n.jsx)(r.code,{children:`document.all`}),`. Längen vom Typ BigInt oder Symbol
lösen einen `,(0,n.jsx)(r.code,{children:`TypeError`}),` aus. NaN und negative Längen ergeben eine leere Liste.`]}),`
`,(0,n.jsxs)(r.h3,{id:`über-polyfill-fastlyio`,children:[`Über polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#über-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mit dem `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`URL-Generator von polyfill-fastly.io`}),` können Sie ein Skript-Tag für das Polyfill von `,(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`}),` erstellen. Beispiel:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.getCanonicalLocales & its dependencies -->`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.getCanonicalLocales`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` erkennt fehlende Implementierungen und bekannte Fehler bei der Kanonisierung.
Die normale Installation ersetzt Implementierungen, die `,(0,n.jsx)(r.code,{children:`yes`}),` bei nicht betroffenen Schlüsseln
entfernen (`,(0,n.jsx)(r.code,{children:`en-u-aa-yes`}),`) oder boolesche Aliase nicht kanonisieren (`,(0,n.jsx)(r.code,{children:`en-u-kn-yes`}),` zu `,(0,n.jsx)(r.code,{children:`en-u-kn`}),`).`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/should-polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-getcanonicallocales/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`natives-hermes-sdk`,children:[`Natives Hermes-SDK`,(0,n.jsx)(r.a,{className:`header-link`,href:`#natives-hermes-sdk`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Wenn Sie Hermes einbetten, können Sie die Rust-basierte Implementierung über JSI verwenden. Der
Leitfaden zum `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),` behandelt vorkompilierte Archive für
Desktop und Android, die Installation mit einem einzigen Aufruf und kompilierte
Gebietsschemadaten. Einzelne Anwendungen können weiterhin
`,(0,n.jsx)(r.code,{children:`formatjs::installCanonicalLocales(runtime)`}),` aufrufen.`]}),`
`,(0,n.jsxs)(r.h2,{id:`tests`,children:[`Tests`,(0,n.jsx)(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Bazel-Target `,(0,n.jsx)(r.code,{children:`:test262`}),` gleicht die Ergebnisse der Upstream-Testsuite mit einer geprüften Liste bekannter Fehler ab. Ein erfolgreicher Abgleich bedeutet nicht, dass alle Tests bestanden wurden. Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`. Führen Sie `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-getcanonicallocales:test262-strict`}),` aus, wenn kein Fehler zulässig sein soll.`]}),`
`,(0,n.jsxs)(r.h2,{id:`typkonvertierung-bei-listen-von-gebietsschemata`,children:[`Typkonvertierung bei Listen von Gebietsschemata`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typkonvertierung-bei-listen-von-gebietsschemata`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`getCanonicalLocales`}),` weist `,(0,n.jsx)(r.code,{children:`null`}),` zurück, konvertiert die Länge arrayähnlicher Objekte einmal
mit `,(0,n.jsx)(r.code,{children:`ToLength`}),` und akzeptiert Objekteinträge, die in Zeichenketten konvertiert werden können.
Native Locale-Werte und Werte aus dem installierten Locale-Polyfill verwenden ihr intrinsisches
Gebietsschema-Tag und ignorieren überschriebene Instanzeigenschaften. Die Lesefunktionen für
Typmarkierungen werden bei der Paketinitialisierung eingebunden, auch über separat gebündelte
FormatJS-Kopien hinweg. Das spätere Ersetzen von `,(0,n.jsx)(r.code,{children:`Intl.Locale`}),` oder seiner Prototypmethoden
ändert diese Typprüfungen nicht. Objekte, die lediglich `,(0,n.jsx)(r.code,{children:`language`}),` und `,(0,n.jsx)(r.code,{children:`baseName`}),` bereitstellen,
werden als gewöhnliche arrayähnliche Eingaben behandelt.`]}),`
`,(0,n.jsx)(r.p,{children:`Vor der Suche nach CLDR-Aliasen wird die Groß- und Kleinschreibung der Gebietsschemakennung
normalisiert, einschließlich der Subtags für Sprache, Schrift, Region und Variante.`}),`
`,(0,n.jsxs)(r.p,{children:[`Unicode-Erweiterungen und Transformationserweiterungen verwenden BCP-47-Aliase aus CLDR.
Transformationserweiterungen akzeptieren eine Sprache, Felder oder beides und behalten Feldwerte
von `,(0,n.jsx)(r.code,{children:`true`}),` bei.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Unicode-Schlüssel `,(0,n.jsx)(r.code,{children:`rg`}),` und `,(0,n.jsx)(r.code,{children:`sd`}),` lösen CLDR-Aliase für Gebietseinheiten auf. Ersatzwerte für
Territorien erhalten das erforderliche Suffix `,(0,n.jsx)(r.code,{children:`zzzz`}),`. Bei mehreren Ersatzwerten wird der erste
verwendet.`]}),`
`,(0,n.jsx)(r.p,{children:`Bei zusammengesetzten CLDR-Aliasen werden übereinstimmende Subtags entfernt und unbeteiligte
Felder beibehalten. Die spezifischste Regel wird zuerst angewendet, auch bei sprachunabhängigen
Varianten.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die Kanonisierung erstellt Listenelemente direkt, ohne eine überschriebene Methode
`,(0,n.jsx)(r.code,{children:`Array.prototype.push`}),` aufzurufen. Das gilt auch beim Parsen und Ausgeben von Erweiterungen.`]}),`
`,(0,n.jsx)(r.p,{children:`Beim Parsen von Gebietsschemata werden ASCII-Subtags direkt geprüft und die statischen
Eigenschaften der älteren RegExp-API beibehalten. Beim Abgleich einstelliger
Erweiterungskennungen spielt die Groß- und Kleinschreibung keine Rolle, auch nicht bei der
Duplikaterkennung.`}),`
`,(0,n.jsxs)(r.p,{children:[`Sequenzen für den privaten Gebrauch bleiben beim Sortieren der übrigen Erweiterungen am Ende.
Beispielsweise wird aus `,(0,n.jsx)(r.code,{children:`en-z-foo-u-kn-x-private`}),` die Kennung `,(0,n.jsx)(r.code,{children:`en-u-kn-z-foo-x-private`}),`. Der
Inhalt für den privaten Gebrauch bleibt bis auf die Groß- und Kleinschreibung unverändert.`]}),`
`,(0,n.jsxs)(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),(0,n.jsx)(r.tbody,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Aliase und Deduplizierung`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`49,249`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`49,423`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`200,113`})]})})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation im Rust-Kern`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),(0,n.jsx)(r.tbody,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Aliase`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.758`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,319,086`})]})})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};