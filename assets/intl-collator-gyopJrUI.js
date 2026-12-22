import{n as e,t}from"./index-CP3Ic-jn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Ein Polyfill/Ponyfill für `,(0,n.jsx)(r.code,{children:`Intl.Collator`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-collator`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-collator.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-collator`,alt:`size`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Intl.Collator`}),` vergleicht Zeichenketten beim Sortieren und Suchen gemäß den Regeln des
jeweiligen Gebietsschemas. Das FormatJS-Polyfill implementiert die API von ECMA-402 und nutzt für
Vergleiche zur Laufzeit generierte Sortierdaten aus dem Unicode Collation Algorithm (UCA) und
CLDR.`]}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-collator
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-collator
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`globales-polyfill`,children:[`Globales Polyfill`,(0,n.jsx)(r.a,{className:`header-link`,href:`#globales-polyfill`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Der bedingte Einstiegspunkt behält die `,(0,n.jsx)(r.code,{children:`Intl.Collator`}),`-Implementierung der Hostumgebung bei, sofern sie aufrufbar ist.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` collator `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Collator`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'sv'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` sorted `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token string`,children:`'ä'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'z'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'å'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`sort`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`collator`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`compare`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`polyfill-erzwingen`,children:[`Polyfill erzwingen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#polyfill-erzwingen`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-collator/polyfill-force.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`es-module`,children:[`ES-Module`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Collator`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-collator'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` collator `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Collator`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'zh-u-co-pinyin'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  sensitivity`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'variant'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`unterstützte-funktionen`,children:[`Unterstützte Funktionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unterstützte-funktionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`Intl.Collator(locales, options)`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`Intl.Collator.supportedLocalesOf(locales, options)`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`Intl.Collator.prototype.compare`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`Intl.Collator.prototype.resolvedOptions()`})}),`
`,(0,n.jsxs)(r.li,{children:[`Unicode-Erweiterungsschlüssel `,(0,n.jsx)(r.code,{children:`co`}),`, `,(0,n.jsx)(r.code,{children:`kn`}),` und `,(0,n.jsx)(r.code,{children:`kf`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`numeric`}),`, `,(0,n.jsx)(r.code,{children:`caseFirst`}),`, `,(0,n.jsx)(r.code,{children:`sensitivity`}),`, `,(0,n.jsx)(r.code,{children:`usage`}),` und `,(0,n.jsx)(r.code,{children:`ignorePunctuation`})]}),`
`,(0,n.jsx)(r.li,{children:`CLDR-Basissortierdaten sowie generierte Metadaten und Anpassungen für die Sortierung nach Gebietsschema`}),`
`,(0,n.jsxs)(r.li,{children:[`Akzentreihenfolge des kanadischen Französisch für `,(0,n.jsx)(r.code,{children:`fr-CA`})]}),`
`,(0,n.jsx)(r.li,{children:`CLDR-Schriftreihenfolge, in der unter anderem die griechische, kyrillische und arabische Schrift im jeweiligen Gebietsschema vor der lateinischen stehen`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`datenmodell`,children:[`Datenmodell`,(0,n.jsx)(r.a,{className:`header-link`,href:`#datenmodell`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Paket verwendet generierte CLDR-Sortierdaten aus `,(0,n.jsx)(r.code,{children:`@formatjs_generated/cldr.collation`}),`.
Skripte parsen beim Build die gemeinsamen UCA-Daten von CLDR und die LDML-XML-Dateien mit
Sortierregeln, damit Anwendungen zur Laufzeit kein XML parsen müssen.`]}),`
`,(0,n.jsxs)(r.h2,{id:`tests`,children:[`Tests`,(0,n.jsx)(r.a,{className:`header-link`,href:`#tests`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Paket wird mit den Unit- und Parser-Tests von FormatJS sowie mit Konformitätsdaten getestet,
die aus ICU4J und dem nativen `,(0,n.jsx)(r.code,{children:`Intl.Collator`}),` generiert werden.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Bazel-Target `,(0,n.jsx)(r.code,{children:`:test262`}),` gleicht die Ergebnisse der Upstream-Testsuite mit einer geprüften
Liste bekannter Fehler ab. Bekannte Einschränkungen sind im
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`
aufgeführt. `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-collator:test262-strict`}),` lässt keine Fehler zu.`]}),`
`,(0,n.jsxs)(r.h2,{id:`eingabevalidierung`,children:[`Eingabevalidierung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#eingabevalidierung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Syntaktisch fehlerhafte `,(0,n.jsx)(r.code,{children:`collation`}),`-Optionen lösen einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus. Bei gültigen, aber
nicht unterstützten Werten greift während der Aushandlung des Gebietsschemas ein Fallback.
`,(0,n.jsx)(r.code,{children:`compare`}),` wandelt Argumente von links nach rechts in Zeichenketten um und weist Symbole mit einem
`,(0,n.jsx)(r.code,{children:`TypeError`}),` zurück.`]}),`
`,(0,n.jsxs)(r.h3,{id:`integrierte-deskriptoren`,children:[`Integrierte Deskriptoren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integrierte-deskriptoren`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Collator()`}),` erstellt bei jedem Aufruf eine neue Instanz, mit oder ohne `,(0,n.jsx)(r.code,{children:`new`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions`}),` und `,(0,n.jsx)(r.code,{children:`supportedLocalesOf`}),` sind schreibbare, konfigurierbare Methoden, die jedoch
nicht mit `,(0,n.jsx)(r.code,{children:`new`}),` als Konstruktoren aufgerufen werden können. Die Eigenschaft `,(0,n.jsx)(r.code,{children:`prototype`}),` des
Konstruktors ist schreibgeschützt. Der Getter für compare und die gebundene Funktion haben die
standardmäßig vorgesehenen Namen.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Das ermittelte Gebietsschema und `,(0,n.jsx)(r.code,{children:`usage`}),` bestimmen die Standardwerte für `,(0,n.jsx)(r.code,{children:`caseFirst`}),` und
`,(0,n.jsx)(r.code,{children:`ignorePunctuation`}),`. Im Thailändischen werden Satzzeichen standardmäßig ignoriert. Mit
`,(0,n.jsx)(r.code,{children:`ignorePunctuation: false`}),` berücksichtigen Sie sie.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die CLDR-Daten für `,(0,n.jsx)(r.code,{children:`root`}),` stehen weiterhin für die Vererbung von Sortierregeln zur Verfügung, die
Kennung ist aber von der Aushandlung des Gebietsschemas ausgeschlossen.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Sortiermetadaten und die Schlüssel für Anpassungen verwenden kanonische BCP-47-Typen aus CLDR
wie `,(0,n.jsx)(r.code,{children:`phonebk`}),`, `,(0,n.jsx)(r.code,{children:`trad`}),` und `,(0,n.jsx)(r.code,{children:`dict`}),` statt der älteren LDML-Namen.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`usage: "search"`}),` wählt die CLDR-Anpassungen für die Suche unabhängig von den Schlüsselwörtern
für die Sortierung aus. Die ermittelte Sortierfolge ist `,(0,n.jsx)(r.code,{children:`default`}),`. Suchvergleiche dienen der
Ermittlung von Treffern, nicht einer stabilen Sortierreihenfolge.`]}),`
`,(0,n.jsxs)(r.h2,{id:`benchmarks`,children:[`Benchmarks`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`In einer lokalen Arbeitskopie des Repositorys:`}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`bazel run //packages/intl-collator/benchmark:run
`})})}),`
`,(0,n.jsxs)(r.p,{children:[`Der Benchmark vergleicht Fälle mit lateinischen Zeichen, Akzenten, Zahlen, Normalisierung,
schwedischen Anpassungen und CJK-Zeichen mit dem nativen `,(0,n.jsx)(r.code,{children:`Intl.Collator`}),`. Jede gemessene Aufgabe
führt 32 Vergleiche aus. Die Erstellung des Formatierers und die Modulinitialisierung werden
nicht mitgemessen.`]}),`
`,(0,n.jsxs)(r.h2,{id:`konsistenz-der-vergleiche`,children:[`Konsistenz der Vergleiche`,(0,n.jsx)(r.a,{className:`header-link`,href:`#konsistenz-der-vergleiche`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei `,(0,n.jsx)(r.code,{children:`numeric: true`}),` bleiben Ziffernfolgen ohne Gegenstück relevant (`,(0,n.jsx)(r.code,{children:`x < x1 < x2`}),`).
`,(0,n.jsx)(r.code,{children:`sensitivity: 'case'`}),` verwendet primäre Gewichte und Gewichte für die Groß- und Kleinschreibung.
Daher gelten Breiten- und Ligaturvarianten mit gleicher Schreibung als gleich. Bei der
Empfindlichkeitsstufe variant gibt ein explizites `,(0,n.jsx)(r.code,{children:`caseFirst`}),` der Groß- und Kleinschreibung
Vorrang vor anderen tertiären Unterschieden wie eingekreisten Zeichen. `,(0,n.jsx)(r.code,{children:`ignorePunctuation`}),` behält
Buchstaben und Ziffern bei und ignoriert Akzente auf ignorierten Satzzeichen. Kanonisch
äquivalente Zeichenketten gelten als gleich, auch vorkomponierte und zerlegte Buchstaben mit
Akzenten. Ein kombinierendes Zeichen kann eine Kontraktion intakt lassen und dennoch sein eigenes
Akzentgewicht beitragen. Die Empfindlichkeit bestimmt nach der Anpassung an das Gebietsschema die
berücksichtigten UCA-Ebenen. Im Schwedischen haben `,(0,n.jsx)(r.code,{children:`ä`}),` und `,(0,n.jsx)(r.code,{children:`æ`}),` dasselbe primäre Gewicht und
unterscheiden sich bei Berücksichtigung der Akzente.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-erweiterung-für-hermes`,children:[`Rust-Erweiterung für Hermes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-erweiterung-für-hermes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`crates/intl_collator`}),` überträgt das CLDR-Vergleichsprofil für Sortierung und Suche auf Rust.
ICU4X übernimmt die Normalisierung. Die generierten Daten bleiben wie in diesem Paket statisch.
Beide Implementierungen verwenden für Han-Zeichen die CLDR-Reihenfolge nach Radikal und
Strichzahl und sortieren nicht zugewiesene Codepunkte vor nachgestellten Zeichen ein. Die
japanische Standardsortierung ordnet zuerst lateinische Zeichen, dann Kana und dann Han-Zeichen
ein. Japanische Vokallängungszeichen werden anhand des vorangehenden Kana verglichen. Im
Bretonischen lautet die Reihenfolge `,(0,n.jsx)(r.code,{children:`ch`}),`, `,(0,n.jsx)(r.code,{children:`c’h`}),`, dann `,(0,n.jsx)(r.code,{children:`d`}),`. Suchvergleiche verwenden die
CLDR-Suchregeln, einschließlich des Abgleichs in logischer Reihenfolge für thailändische und
laotische Vokale. Im Dänischen und Maltesischen stehen Großbuchstaben standardmäßig zuerst. Im
Thailändischen werden Satzzeichen standardmäßig bei der Sortierung ignoriert, bei der Suche aber
berücksichtigt. Explizite Optionen überschreiben diese Vorgaben. Greift ein Gebietsschema der
Hostumgebung auf die mitgelieferten Daten eines übergeordneten Gebietsschemas zurück, gelten beim
Vergleich dessen Sortierregeln. `,(0,n.jsx)(r.code,{children:`resolvedOptions().locale`}),` behält das Gebietsschema der
Hostumgebung bei. Die ICU-Ergebnisse können je nach Unicode-Version und Anpassungen für das
Gebietsschema variieren.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Folgen Sie dem `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Leitfaden zum nativen SDK`}),`: Binden Sie `,(0,n.jsx)(r.code,{children:`:collator`}),` ein
und installieren Sie die Erweiterung nach der Kanonisierung oder registrieren Sie
`,(0,n.jsx)(r.code,{children:`js/37-IntlCollator.js`}),` und rufen Sie die vorkompilierte Installationsroutine auf. Das SDK
enthält öffentliche Header, den Quelltext des C++-Adapters, Rust-Archive für Linux und macOS
sowie ein eigenständiges typisiertes Beispiel für einen Smoke-Test aus Anwendersicht. Der
SDK-Leitfaden behandelt auch Android-Archive und das React-Native-Beispiel.`]}),`
`,(0,n.jsx)(r.p,{children:`Die Tests decken alle als unterstützt angegebenen Gebietsschemata und Sortierfolgen ab, außerdem
den vorhandenen Testkorpus für die native und die TypeScript-Implementierung,
Optionskombinationen, die Konsistenz der Vergleichsfunktion, UTF-16-Eingaben und die
Hermes-Integration mit Quelltext und optimiertem Bytecode.`}),`
`,(0,n.jsxs)(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: lateinische Schrift`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,737,941`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,730,040`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`24,294,971`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: Akzente`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,518,781`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,571,911`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`15,283,545`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Numerischer Vergleich`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,056,659`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,087,461`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`10,675,164`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: Normalisierung`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,225,996`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,260,143`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`11,569,382`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: Schwedisch`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`844,532`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`833,611`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`17,516,847`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: CJK`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`5,823`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`5,840`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`21,267,978`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Konstruktion + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`751,190`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`623,669`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`477,774`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation im Rust-Kern`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: lateinische Schrift`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.039`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`962,836`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: Akzente`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.923`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,083,543`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Numerischer Vergleich`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.358`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`736,517`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: Normalisierung`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.213`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`824,714`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: Schwedisch`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.905`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`524,860`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Vergleich: CJK`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`124.791`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`8,013`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Konstruktion + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.910`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,098,627`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};