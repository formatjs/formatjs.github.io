import{n as e,t}from"./index-BbIVQ1w1.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Neben der Vereinfachung der i18n-Produktionspipeline möchte `,(0,n.jsx)(r.code,{children:`formatjs`}),` mit unserem `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` auch die Arbeit an der Internationalisierung während der Entwicklung erleichtern.`]}),`
`,(0,n.jsxs)(r.h2,{id:`installation-des-linters`,children:[`Installation des Linters`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation-des-linters`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,(0,n.jsx)(r.p,{children:`Ergänzen Sie dann Ihre ESLint-Konfiguration:`}),`
`,(0,n.jsx)(r.pre,{className:`language-json`,children:(0,n.jsxs)(r.code,{className:`language-json code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"plugins"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token string`,children:`"formatjs"`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"rules"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"error"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Weitere Informationen zu unseren Regeln finden Sie unter `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`source-maps`,children:[`Source Maps`,(0,n.jsx)(r.a,{className:`header-link`,href:`#source-maps`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die veröffentlichten JavaScript-Bundles enthalten Source Maps mit eingebettetem Quelltext. Die
Pfade unter `,(0,n.jsx)(r.code,{children:`sources/`}),` verweisen auf die Originaldateien des Workspace und der Abhängigkeiten.
Separate TypeScript-Quelldateien sind nicht erforderlich. Bundler können diese Source Maps
verketten, ohne Pfade außerhalb des installierten Pakets aufzulösen.`]}),`
`,(0,n.jsxs)(r.h2,{id:`fehlercodes`,children:[`Fehlercodes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fehlercodes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`react-intl`}),` ist so konzipiert, dass es bei Konfigurationsproblemen sofort abbricht, bei Übersetzungsproblemen jedoch auf `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` zurückgreift. Die folgenden Fehler können Sie beim Testen abfangen:`]}),`
`,(0,n.jsxs)(r.h3,{id:`format_error`,children:[(0,n.jsx)(r.code,{children:`FORMAT_ERROR`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Beim Formatieren eines Satzes haben einige Platzhalterwerte das falsche Format, etwa wenn Sie statt eines `,(0,n.jsx)(r.code,{children:`Date`}),` einen `,(0,n.jsx)(r.code,{children:`string`}),` übergeben.`]}),`
`,(0,n.jsxs)(r.h3,{id:`unsupported_formatter`,children:[(0,n.jsx)(r.code,{children:`UNSUPPORTED_FORMATTER`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Wir lösen diesen Fehler aus, wenn für ein benutzerdefiniertes Format kein entsprechender Formatierer vorhanden ist. Das passiert beispielsweise bei folgendem Code,`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`wenn es keinen Formatierer für `,(0,n.jsx)(r.code,{children:`customCurrency`}),` gibt.`]}),`
`,(0,n.jsxs)(r.h3,{id:`invalid_config`,children:[(0,n.jsx)(r.code,{children:`INVALID_CONFIG`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Einige Konfigurationswerte sind fehlerhaft, z. B. fehlt `,(0,n.jsx)(r.code,{children:`locale`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`missing_data`,children:[(0,n.jsx)(r.code,{children:`MISSING_DATA`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Einige native Intl-APIs unterstützen bestimmte Gebietsschemata nicht oder bei der Einrichtung von Polyfills fehlen `,(0,n.jsx)(r.code,{children:`locale-data`}),`. Das passiert meist in älteren Browsern oder Node-Versionen oder wenn Sie neuere APIs in Browsern verwenden, die diese noch nicht unterstützen.`]}),`
`,(0,n.jsxs)(r.h3,{id:`missing_translation`,children:[(0,n.jsx)(r.code,{children:`MISSING_TRANSLATION`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Dieser Fehler wird ausgelöst, wenn wir in `,(0,n.jsx)(r.code,{children:`messages`}),` für eine bestimmte `,(0,n.jsx)(r.code,{children:`id`}),` keine übersetzte Nachricht finden und für diese `,(0,n.jsx)(r.code,{children:`id`}),` auch keine `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` als Fallback vorhanden ist.`]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Umfang der Protokollierung`,children:(0,n.jsx)(r.p,{children:`Dieser Fehler tritt sehr häufig auf, da er bei jeder Nachricht ohne
Übersetzung ausgelöst wird. Wenn Sie ihn auf einem entfernten Server
protokollieren, sollten Sie daher die Übertragungsrate begrenzen.`})}),`
`,(0,n.jsxs)(r.h3,{id:`missing_other_clause`,children:[(0,n.jsx)(r.code,{children:`MISSING_OTHER_CLAUSE`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Dieser Fehler tritt beim Kompilieren einer Nachricht auf, wenn bei einem `,(0,n.jsx)(r.code,{children:`plural`}),`- oder `,(0,n.jsx)(r.code,{children:`select`}),`-Argument die erforderliche `,(0,n.jsx)(r.code,{children:`other`}),`-Klausel fehlt. Laut ICU-MessageFormat-Spezifikation müssen Plural- und Auswahlargumente immer eine `,(0,n.jsx)(r.code,{children:`other`}),`-Option als Fallback enthalten.`]}),`
`,(0,n.jsx)(r.p,{children:`Die folgende Nachricht würde beispielsweise diesen Fehler auslösen:`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Fügen Sie zur Behebung die `,(0,n.jsx)(r.code,{children:`other`}),`-Klausel hinzu:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`test262-abdeckung-der-polyfills`,children:[`Test262-Abdeckung der Polyfills`,(0,n.jsx)(r.a,{className:`header-link`,href:`#test262-abdeckung-der-polyfills`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Für jedes Intl-Polyfill gibt es drei Bazel-Targets:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262`}),` führt die vollständige Testsuite in der festgelegten Version aus und vergleicht die Ergebnisse mit einer geprüften Liste bekannter Fehler.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262-strict`}),` setzt voraus, dass jeder Testlauf erfolgreich ist.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262-native`}),` führt dieselbe Testsuite mit der festgelegten Node-Laufzeitumgebung ohne Polyfill aus.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Der Abgleich mit der Referenz meldet Fehler separat und schlägt bei neuen Fehlern, geänderten
Diagnosemeldungen, fehlenden Testläufen und unerwartet bestandenen Tests fehl. Ein erfolgreicher
Abgleich belegt keine vollständige Konformität. Untergeordnete Realms erhalten das Polyfill
ebenfalls. Alle Modi der Testumgebung verwenden die festgelegte Version Node 26.8.1 mit stabiler
Temporal-Unterstützung. Die Build-Tools bleiben bei Node 24.14.0. Tests für die gemeinsame
Installation mehrerer Polyfills sind eine separate Aufgabe.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die Strict- und Native-Targets von Test262 verwenden die von rules_js generierte Testregel für
die Testumgebung. Die Referenztests rufen die generierte Binärdatei der Testumgebung auf und
prüfen deren JSON-Ausgabe und Exit-Code im selben Test. Berichte sind Testausgaben. Verwenden Sie
`,(0,n.jsx)(r.code,{children:`--nocache_test_results`}),`, um die Testumgebung erneut auszuführen. Die Initialisierungsskripte der
Realms bleiben generierte Eingaben.`]}),`
`,(0,n.jsxs)(r.h2,{id:`fehlgeschlagene-npm-releases-nachholen`,children:[`Fehlgeschlagene npm-Releases nachholen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fehlgeschlagene-npm-releases-nachholen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Nach jedem Lauf gleicht Release Please die aktuelle Version jedes öffentlichen Pakets mit npm ab.
Fehlende Versionen aus früheren fehlgeschlagenen Releases werden auch dann berücksichtigt, wenn
der letzte Commit sie nicht geändert hat. Beim Nachholen werden die Metadaten der Registry erneut
geprüft. Fehlende Versionen werden erneut zur Veröffentlichung eingereicht, bei Registry-Fehlern
bricht der Vorgang ab.`}),`
`,(0,n.jsxs)(r.p,{children:[`Der Release-Workflow erstellt nur ausgewählte Paketartefakte, veröffentlicht zuerst die
Abhängigkeiten aus dem Workspace und überprüft deren Versionen auf npm, bevor er die davon
abhängigen Pakete veröffentlicht. Vorhandene Versionen werden übersprungen. Nach Behebung eines
Veröffentlichungsfehlers können Maintainer daher `,(0,n.jsx)(r.code,{children:`release.yml`}),` mit den betroffenen `,(0,n.jsx)(r.code,{children:`npm_paths`}),`
erneut ausführen.`]}),`
`,(0,n.jsxs)(r.h2,{id:`fehlgeschlagene-rust-releases-nachholen`,children:[`Fehlgeschlagene Rust-Releases nachholen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fehlgeschlagene-rust-releases-nachholen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Bei einem Crate-Release werden fehlende lokale Abhängigkeiten vor den davon abhängigen Crates
veröffentlicht. Bereits veröffentlichte Versionen werden übersprungen. Nach jedem Upload muss der
Eintrag im Index von crates.io erscheinen, bevor die Veröffentlichung fortgesetzt wird. Bei
Registry-Fehlern bricht der Lauf ab.`}),`
`,(0,n.jsxs)(r.p,{children:[`Wählen Sie das betroffene Crate in `,(0,n.jsx)(r.code,{children:`crates-release.yml`}),` aus, um einen fehlgeschlagenen Release zu
wiederholen. Lassen Sie `,(0,n.jsx)(r.code,{children:`dry_run`}),` aktiviert, um fehlende Crates ohne Upload zu prüfen.
Deaktivieren Sie die Option für die Veröffentlichung. Generierte Daten stammen weiterhin aus der
Paketerstellung mit Bazel.`]}),`
`,(0,n.jsxs)(r.h2,{id:`pflege-der-build-dateien-für-rust`,children:[`Pflege der BUILD-Dateien für Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pflege-der-build-dateien-für-rust`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Generieren Sie nach Änderungen an Rust-Modulen oder Importen die BUILD-Dateien neu:`}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsxs)(r.code,{className:`language-sh code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-strict`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-mode`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`diff
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Legen Sie die Stammdateien der Rust-Crates (`,(0,n.jsx)(r.code,{children:`lib.rs`}),`, `,(0,n.jsx)(r.code,{children:`main.rs`}),`) neben den BUILD-Dateien ab.
Schreiben Sie Tests in eigenständige `,(0,n.jsx)(r.code,{children:`*.test.rs`}),`-Dateien und importieren Sie die öffentliche API
der Bibliothek. Gazelle erkennt diese Dateien. Das Testmakro generiert pro Target eine gemeinsame
main-Funktion. Legen Sie Testhilfen in benachbarten Testmodulen ab, ohne öffentliche APIs nur für
Tests hinzuzufügen.`]}),`
`,(0,n.jsx)(r.p,{children:`Interne Importe werden anhand des Crate-Namens aufgelöst. Die Cargo-Abhängigkeitsdeklarationen im
Stammverzeichnis und die Lockdatei bestimmen die Kurzaliase für externe Abhängigkeiten. Belassen
Sie Feature-Flags, native Linker-Einstellungen, Release-Targets und Testdaten in den
BUILD-Dateien. Cargo-Manifeste beschreiben weiterhin die veröffentlichten Crates. Bazel steuert
Builds und Tests im Repository.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};