import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Ein Polyfill/Ponyfill für `,n.jsx(r.code,{children:`Intl.Collator`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-collator`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-collator.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-collator`,alt:`size`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.Collator`}),` vergleicht Zeichenketten beim Sortieren und Suchen gemäß den Regeln des
jeweiligen Gebietsschemas. Das FormatJS-Polyfill implementiert die API von ECMA-402 und nutzt für
Vergleiche zur Laufzeit generierte Sortierdaten aus dem Unicode Collation Algorithm (UCA) und
CLDR.`]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-collator
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`globales-polyfill`,children:[`Globales Polyfill`,n.jsx(r.a,{className:`header-link`,href:`#globales-polyfill`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Der bedingte Einstiegspunkt behält die `,n.jsx(r.code,{children:`Intl.Collator`}),`-Implementierung der Hostumgebung bei, sofern sie aufrufbar ist.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` collator `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`Collator`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'sv'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sorted `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`'ä'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'z'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'å'`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`sort`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`collator`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`compare`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`polyfill-erzwingen`,children:[`Polyfill erzwingen`,n.jsx(r.a,{className:`header-link`,href:`#polyfill-erzwingen`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill-force.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`es-module`,children:[`ES-Module`,n.jsx(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Collator`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-collator'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` collator `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Collator`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'zh-u-co-pinyin'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  sensitivity`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'variant'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`unterstützte-funktionen`,children:[`Unterstützte Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#unterstützte-funktionen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator(locales, options)`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.supportedLocalesOf(locales, options)`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.prototype.compare`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`Intl.Collator.prototype.resolvedOptions()`})}),`
`,n.jsxs(r.li,{children:[`Unicode-Erweiterungsschlüssel `,n.jsx(r.code,{children:`co`}),`, `,n.jsx(r.code,{children:`kn`}),` und `,n.jsx(r.code,{children:`kf`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`numeric`}),`, `,n.jsx(r.code,{children:`caseFirst`}),`, `,n.jsx(r.code,{children:`sensitivity`}),`, `,n.jsx(r.code,{children:`usage`}),` und `,n.jsx(r.code,{children:`ignorePunctuation`})]}),`
`,n.jsx(r.li,{children:`CLDR-Basissortierdaten sowie generierte Metadaten und Anpassungen für die Sortierung nach Gebietsschema`}),`
`,n.jsxs(r.li,{children:[`Akzentreihenfolge des kanadischen Französisch für `,n.jsx(r.code,{children:`fr-CA`})]}),`
`,n.jsx(r.li,{children:`CLDR-Schriftreihenfolge, in der unter anderem die griechische, kyrillische und arabische Schrift im jeweiligen Gebietsschema vor der lateinischen stehen`}),`
`]}),`
`,n.jsxs(r.h2,{id:`datenmodell`,children:[`Datenmodell`,n.jsx(r.a,{className:`header-link`,href:`#datenmodell`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Paket verwendet generierte CLDR-Sortierdaten aus `,n.jsx(r.code,{children:`@formatjs_generated/cldr.collation`}),`.
Skripte parsen beim Build die gemeinsamen UCA-Daten von CLDR und die LDML-XML-Dateien mit
Sortierregeln, damit Anwendungen zur Laufzeit kein XML parsen müssen.`]}),`
`,n.jsxs(r.h2,{id:`tests`,children:[`Tests`,n.jsx(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das Paket wird mit den Unit- und Parser-Tests von FormatJS sowie mit Konformitätsdaten getestet,
die aus ICU4J und dem nativen `,n.jsx(r.code,{children:`Intl.Collator`}),` generiert werden.`]}),`
`,n.jsxs(r.p,{children:[`Das Bazel-Target `,n.jsx(r.code,{children:`:test262`}),` gleicht die Ergebnisse der Upstream-Testsuite mit einer geprüften
Liste bekannter Fehler ab. Bekannte Einschränkungen sind im
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`
aufgeführt. `,n.jsx(r.code,{children:`bazel test //packages/intl-collator:test262-strict`}),` lässt keine Fehler zu.`]}),`
`,n.jsxs(r.h2,{id:`eingabevalidierung`,children:[`Eingabevalidierung`,n.jsx(r.a,{className:`header-link`,href:`#eingabevalidierung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Syntaktisch fehlerhafte `,n.jsx(r.code,{children:`collation`}),`-Optionen lösen einen `,n.jsx(r.code,{children:`RangeError`}),` aus. Bei gültigen, aber
nicht unterstützten Werten greift während der Aushandlung des Gebietsschemas ein Fallback.
`,n.jsx(r.code,{children:`compare`}),` wandelt Argumente von links nach rechts in Zeichenketten um und weist Symbole mit einem
`,n.jsx(r.code,{children:`TypeError`}),` zurück.`]}),`
`,n.jsxs(r.h3,{id:`integrierte-deskriptoren`,children:[`Integrierte Deskriptoren`,n.jsx(r.a,{className:`header-link`,href:`#integrierte-deskriptoren`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Collator()`}),` erstellt bei jedem Aufruf eine neue Instanz, mit oder ohne `,n.jsx(r.code,{children:`new`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions`}),` und `,n.jsx(r.code,{children:`supportedLocalesOf`}),` sind schreibbare, konfigurierbare Methoden, die jedoch
nicht mit `,n.jsx(r.code,{children:`new`}),` als Konstruktoren aufgerufen werden können. Die Eigenschaft `,n.jsx(r.code,{children:`prototype`}),` des
Konstruktors ist schreibgeschützt. Der Getter für compare und die gebundene Funktion haben die
standardmäßig vorgesehenen Namen.`]}),`
`,n.jsxs(r.p,{children:[`Das ermittelte Gebietsschema und `,n.jsx(r.code,{children:`usage`}),` bestimmen die Standardwerte für `,n.jsx(r.code,{children:`caseFirst`}),` und
`,n.jsx(r.code,{children:`ignorePunctuation`}),`. Im Thailändischen werden Satzzeichen standardmäßig ignoriert. Mit
`,n.jsx(r.code,{children:`ignorePunctuation: false`}),` berücksichtigen Sie sie.`]}),`
`,n.jsxs(r.p,{children:[`Die CLDR-Daten für `,n.jsx(r.code,{children:`root`}),` stehen weiterhin für die Vererbung von Sortierregeln zur Verfügung, die
Kennung ist aber von der Aushandlung des Gebietsschemas ausgeschlossen.`]}),`
`,n.jsxs(r.p,{children:[`Die Sortiermetadaten und die Schlüssel für Anpassungen verwenden kanonische BCP-47-Typen aus CLDR
wie `,n.jsx(r.code,{children:`phonebk`}),`, `,n.jsx(r.code,{children:`trad`}),` und `,n.jsx(r.code,{children:`dict`}),` statt der älteren LDML-Namen.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`usage: "search"`}),` wählt die CLDR-Anpassungen für die Suche unabhängig von den Schlüsselwörtern
für die Sortierung aus. Die ermittelte Sortierfolge ist `,n.jsx(r.code,{children:`default`}),`. Suchvergleiche dienen der
Ermittlung von Treffern, nicht einer stabilen Sortierreihenfolge.`]}),`
`,n.jsxs(r.h2,{id:`benchmarks`,children:[`Benchmarks`,n.jsx(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
`,n.jsx(r.p,{children:`In einer lokalen Arbeitskopie des Repositorys:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`bazel run //packages/intl-collator/benchmark:run
`})})}),`
`,n.jsxs(r.p,{children:[`Der Benchmark vergleicht Fälle mit lateinischen Zeichen, Akzenten, Zahlen, Normalisierung,
schwedischen Anpassungen und CJK-Zeichen mit dem nativen `,n.jsx(r.code,{children:`Intl.Collator`}),`. Jede gemessene Aufgabe
führt 32 Vergleiche aus. Die Erstellung des Formatierers und die Modulinitialisierung werden
nicht mitgemessen.`]}),`
`,n.jsxs(r.h2,{id:`konsistenz-der-vergleiche`,children:[`Konsistenz der Vergleiche`,n.jsx(r.a,{className:`header-link`,href:`#konsistenz-der-vergleiche`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Bei `,n.jsx(r.code,{children:`numeric: true`}),` bleiben Ziffernfolgen ohne Gegenstück relevant (`,n.jsx(r.code,{children:`x < x1 < x2`}),`).
`,n.jsx(r.code,{children:`sensitivity: 'case'`}),` verwendet primäre Gewichte und Gewichte für die Groß- und Kleinschreibung.
Daher gelten Breiten- und Ligaturvarianten mit gleicher Schreibung als gleich. Bei der
Empfindlichkeitsstufe variant gibt ein explizites `,n.jsx(r.code,{children:`caseFirst`}),` der Groß- und Kleinschreibung
Vorrang vor anderen tertiären Unterschieden wie eingekreisten Zeichen. `,n.jsx(r.code,{children:`ignorePunctuation`}),` behält
Buchstaben und Ziffern bei und ignoriert Akzente auf ignorierten Satzzeichen. Kanonisch
äquivalente Zeichenketten gelten als gleich, auch vorkomponierte und zerlegte Buchstaben mit
Akzenten. Ein kombinierendes Zeichen kann eine Kontraktion intakt lassen und dennoch sein eigenes
Akzentgewicht beitragen. Die Empfindlichkeit bestimmt nach der Anpassung an das Gebietsschema die
berücksichtigten UCA-Ebenen. Im Schwedischen haben `,n.jsx(r.code,{children:`ä`}),` und `,n.jsx(r.code,{children:`æ`}),` dasselbe primäre Gewicht und
unterscheiden sich bei Berücksichtigung der Akzente.`]}),`
`,n.jsxs(r.h2,{id:`rust-erweiterung-für-hermes`,children:[`Rust-Erweiterung für Hermes`,n.jsx(r.a,{className:`header-link`,href:`#rust-erweiterung-für-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`crates/intl_collator`}),` überträgt das CLDR-Vergleichsprofil für Sortierung und Suche auf Rust.
ICU4X übernimmt die Normalisierung. Die generierten Daten bleiben wie in diesem Paket statisch.
Beide Implementierungen verwenden für Han-Zeichen die CLDR-Reihenfolge nach Radikal und
Strichzahl und sortieren nicht zugewiesene Codepunkte vor nachgestellten Zeichen ein. Die
japanische Standardsortierung ordnet zuerst lateinische Zeichen, dann Kana und dann Han-Zeichen
ein. Japanische Vokallängungszeichen werden anhand des vorangehenden Kana verglichen. Im
Bretonischen lautet die Reihenfolge `,n.jsx(r.code,{children:`ch`}),`, `,n.jsx(r.code,{children:`c’h`}),`, dann `,n.jsx(r.code,{children:`d`}),`. Suchvergleiche verwenden die
CLDR-Suchregeln, einschließlich des Abgleichs in logischer Reihenfolge für thailändische und
laotische Vokale. Im Dänischen und Maltesischen stehen Großbuchstaben standardmäßig zuerst. Im
Thailändischen werden Satzzeichen standardmäßig bei der Sortierung ignoriert, bei der Suche aber
berücksichtigt. Explizite Optionen überschreiben diese Vorgaben. Greift ein Gebietsschema der
Hostumgebung auf die mitgelieferten Daten eines übergeordneten Gebietsschemas zurück, gelten beim
Vergleich dessen Sortierregeln. `,n.jsx(r.code,{children:`resolvedOptions().locale`}),` behält das Gebietsschema der
Hostumgebung bei. Die ICU-Ergebnisse können je nach Unicode-Version und Anpassungen für das
Gebietsschema variieren.`]}),`
`,n.jsxs(r.p,{children:[`Folgen Sie dem `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Leitfaden zum nativen SDK`}),`: Binden Sie `,n.jsx(r.code,{children:`:collator`}),` ein
und installieren Sie die Erweiterung nach der Kanonisierung oder registrieren Sie
`,n.jsx(r.code,{children:`js/37-IntlCollator.js`}),` und rufen Sie die vorkompilierte Installationsroutine auf. Das SDK
enthält öffentliche Header, den Quelltext des C++-Adapters, Rust-Archive für Linux und macOS
sowie ein eigenständiges typisiertes Beispiel für einen Smoke-Test aus Anwendersicht. Der
SDK-Leitfaden behandelt auch Android-Archive und das React-Native-Beispiel.`]}),`
`,n.jsx(r.p,{children:`Die Tests decken alle als unterstützt angegebenen Gebietsschemata und Sortierfolgen ab, außerdem
den vorhandenen Testkorpus für die native und die TypeScript-Implementierung,
Optionskombinationen, die Konsistenz der Vergleichsfunktion, UTF-16-Eingaben und die
Hermes-Integration mit Quelltext und optimiertem Bytecode.`}),`
`,n.jsxs(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,n.jsx(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,n.jsx(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: lateinische Schrift`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,737,941`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,730,040`}),n.jsx(r.td,{style:{textAlign:`right`},children:`24,294,971`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: Akzente`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,518,781`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,571,911`}),n.jsx(r.td,{style:{textAlign:`right`},children:`15,283,545`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Numerischer Vergleich`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,056,659`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,087,461`}),n.jsx(r.td,{style:{textAlign:`right`},children:`10,675,164`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: Normalisierung`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,225,996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,260,143`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,569,382`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: Schwedisch`}),n.jsx(r.td,{style:{textAlign:`right`},children:`844,532`}),n.jsx(r.td,{style:{textAlign:`right`},children:`833,611`}),n.jsx(r.td,{style:{textAlign:`right`},children:`17,516,847`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: CJK`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,823`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,840`}),n.jsx(r.td,{style:{textAlign:`right`},children:`21,267,978`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`751,190`}),n.jsx(r.td,{style:{textAlign:`right`},children:`623,669`}),n.jsx(r.td,{style:{textAlign:`right`},children:`477,774`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,n.jsxs(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,n.jsx(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation im Rust-Kern`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: lateinische Schrift`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.039`}),n.jsx(r.td,{style:{textAlign:`right`},children:`962,836`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: Akzente`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.923`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,083,543`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Numerischer Vergleich`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.358`}),n.jsx(r.td,{style:{textAlign:`right`},children:`736,517`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: Normalisierung`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.213`}),n.jsx(r.td,{style:{textAlign:`right`},children:`824,714`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: Schwedisch`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.905`}),n.jsx(r.td,{style:{textAlign:`right`},children:`524,860`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Vergleich: CJK`}),n.jsx(r.td,{style:{textAlign:`right`},children:`124.791`}),n.jsx(r.td,{style:{textAlign:`right`},children:`8,013`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.910`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,098,627`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};