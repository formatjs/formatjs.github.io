import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Neben der Vereinfachung der i18n-Produktionspipeline möchte `,n.jsx(r.code,{children:`formatjs`}),` mit unserem `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` auch die Arbeit an der Internationalisierung während der Entwicklung erleichtern.`]}),`
`,n.jsxs(r.h2,{id:`installation-des-linters`,children:[`Installation des Linters`,n.jsx(r.a,{className:`header-link`,href:`#installation-des-linters`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,n.jsx(r.p,{children:`Ergänzen Sie dann Ihre ESLint-Konfiguration:`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"plugins"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"formatjs"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"rules"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"error"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Weitere Informationen zu unseren Regeln finden Sie unter `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`.`]}),`
`,n.jsxs(r.h2,{id:`source-maps`,children:[`Source Maps`,n.jsx(r.a,{className:`header-link`,href:`#source-maps`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die veröffentlichten JavaScript-Bundles enthalten Source Maps mit eingebettetem Quelltext. Die
Pfade unter `,n.jsx(r.code,{children:`sources/`}),` verweisen auf die Originaldateien des Workspace und der Abhängigkeiten.
Separate TypeScript-Quelldateien sind nicht erforderlich. Bundler können diese Source Maps
verketten, ohne Pfade außerhalb des installierten Pakets aufzulösen.`]}),`
`,n.jsxs(r.h2,{id:`fehlercodes`,children:[`Fehlercodes`,n.jsx(r.a,{className:`header-link`,href:`#fehlercodes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`react-intl`}),` ist so konzipiert, dass es bei Konfigurationsproblemen sofort abbricht, bei Übersetzungsproblemen jedoch auf `,n.jsx(r.code,{children:`defaultLocale`}),` zurückgreift. Die folgenden Fehler können Sie beim Testen abfangen:`]}),`
`,n.jsxs(r.h3,{id:`format_error`,children:[n.jsx(r.code,{children:`FORMAT_ERROR`}),n.jsx(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Beim Formatieren eines Satzes haben einige Platzhalterwerte das falsche Format, etwa wenn Sie statt eines `,n.jsx(r.code,{children:`Date`}),` einen `,n.jsx(r.code,{children:`string`}),` übergeben.`]}),`
`,n.jsxs(r.h3,{id:`unsupported_formatter`,children:[n.jsx(r.code,{children:`UNSUPPORTED_FORMATTER`}),n.jsx(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Wir lösen diesen Fehler aus, wenn für ein benutzerdefiniertes Format kein entsprechender Formatierer vorhanden ist. Das passiert beispielsweise bei folgendem Code,`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`wenn es keinen Formatierer für `,n.jsx(r.code,{children:`customCurrency`}),` gibt.`]}),`
`,n.jsxs(r.h3,{id:`invalid_config`,children:[n.jsx(r.code,{children:`INVALID_CONFIG`}),n.jsx(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Einige Konfigurationswerte sind fehlerhaft, z. B. fehlt `,n.jsx(r.code,{children:`locale`}),`.`]}),`
`,n.jsxs(r.h3,{id:`missing_data`,children:[n.jsx(r.code,{children:`MISSING_DATA`}),n.jsx(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Einige native Intl-APIs unterstützen bestimmte Gebietsschemata nicht oder bei der Einrichtung von Polyfills fehlen `,n.jsx(r.code,{children:`locale-data`}),`. Das passiert meist in älteren Browsern oder Node-Versionen oder wenn Sie neuere APIs in Browsern verwenden, die diese noch nicht unterstützen.`]}),`
`,n.jsxs(r.h3,{id:`missing_translation`,children:[n.jsx(r.code,{children:`MISSING_TRANSLATION`}),n.jsx(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Dieser Fehler wird ausgelöst, wenn wir in `,n.jsx(r.code,{children:`messages`}),` für eine bestimmte `,n.jsx(r.code,{children:`id`}),` keine übersetzte Nachricht finden und für diese `,n.jsx(r.code,{children:`id`}),` auch keine `,n.jsx(r.code,{children:`defaultMessage`}),` als Fallback vorhanden ist.`]}),`
`,n.jsx(i,{type:`caution`,title:`Umfang der Protokollierung`,children:n.jsx(r.p,{children:`Dieser Fehler tritt sehr häufig auf, da er bei jeder Nachricht ohne
Übersetzung ausgelöst wird. Wenn Sie ihn auf einem entfernten Server
protokollieren, sollten Sie daher die Übertragungsrate begrenzen.`})}),`
`,n.jsxs(r.h3,{id:`missing_other_clause`,children:[n.jsx(r.code,{children:`MISSING_OTHER_CLAUSE`}),n.jsx(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Dieser Fehler tritt beim Kompilieren einer Nachricht auf, wenn bei einem `,n.jsx(r.code,{children:`plural`}),`- oder `,n.jsx(r.code,{children:`select`}),`-Argument die erforderliche `,n.jsx(r.code,{children:`other`}),`-Klausel fehlt. Laut ICU-MessageFormat-Spezifikation müssen Plural- und Auswahlargumente immer eine `,n.jsx(r.code,{children:`other`}),`-Option als Fallback enthalten.`]}),`
`,n.jsx(r.p,{children:`Die folgende Nachricht würde beispielsweise diesen Fehler auslösen:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Fügen Sie zur Behebung die `,n.jsx(r.code,{children:`other`}),`-Klausel hinzu:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`test262-abdeckung-der-polyfills`,children:[`Test262-Abdeckung der Polyfills`,n.jsx(r.a,{className:`header-link`,href:`#test262-abdeckung-der-polyfills`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Für jedes Intl-Polyfill gibt es drei Bazel-Targets:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262`}),` führt die vollständige Testsuite in der festgelegten Version aus und vergleicht die Ergebnisse mit einer geprüften Liste bekannter Fehler.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262-strict`}),` setzt voraus, dass jeder Testlauf erfolgreich ist.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262-native`}),` führt dieselbe Testsuite mit der festgelegten Node-Laufzeitumgebung ohne Polyfill aus.`]}),`
`]}),`
`,n.jsx(r.p,{children:`Der Abgleich mit der Referenz meldet Fehler separat und schlägt bei neuen Fehlern, geänderten
Diagnosemeldungen, fehlenden Testläufen und unerwartet bestandenen Tests fehl. Ein erfolgreicher
Abgleich belegt keine vollständige Konformität. Untergeordnete Realms erhalten das Polyfill
ebenfalls. Alle Modi der Testumgebung verwenden die festgelegte Version Node 26.8.1 mit stabiler
Temporal-Unterstützung. Die Build-Tools bleiben bei Node 24.14.0. Tests für die gemeinsame
Installation mehrerer Polyfills sind eine separate Aufgabe.`}),`
`,n.jsxs(r.p,{children:[`Die Strict- und Native-Targets von Test262 verwenden die von rules_js generierte Testregel für
die Testumgebung. Die Referenztests rufen die generierte Binärdatei der Testumgebung auf und
prüfen deren JSON-Ausgabe und Exit-Code im selben Test. Berichte sind Testausgaben. Verwenden Sie
`,n.jsx(r.code,{children:`--nocache_test_results`}),`, um die Testumgebung erneut auszuführen. Die Initialisierungsskripte der
Realms bleiben generierte Eingaben.`]}),`
`,n.jsxs(r.h2,{id:`fehlgeschlagene-npm-releases-nachholen`,children:[`Fehlgeschlagene npm-Releases nachholen`,n.jsx(r.a,{className:`header-link`,href:`#fehlgeschlagene-npm-releases-nachholen`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Nach jedem Lauf gleicht Release Please die aktuelle Version jedes öffentlichen Pakets mit npm ab.
Fehlende Versionen aus früheren fehlgeschlagenen Releases werden auch dann berücksichtigt, wenn
der letzte Commit sie nicht geändert hat. Beim Nachholen werden die Metadaten der Registry erneut
geprüft. Fehlende Versionen werden erneut zur Veröffentlichung eingereicht, bei Registry-Fehlern
bricht der Vorgang ab.`}),`
`,n.jsxs(r.p,{children:[`Der Release-Workflow erstellt nur ausgewählte Paketartefakte, veröffentlicht zuerst die
Abhängigkeiten aus dem Workspace und überprüft deren Versionen auf npm, bevor er die davon
abhängigen Pakete veröffentlicht. Vorhandene Versionen werden übersprungen. Nach Behebung eines
Veröffentlichungsfehlers können Maintainer daher `,n.jsx(r.code,{children:`release.yml`}),` mit den betroffenen `,n.jsx(r.code,{children:`npm_paths`}),`
erneut ausführen.`]}),`
`,n.jsxs(r.h2,{id:`fehlgeschlagene-rust-releases-nachholen`,children:[`Fehlgeschlagene Rust-Releases nachholen`,n.jsx(r.a,{className:`header-link`,href:`#fehlgeschlagene-rust-releases-nachholen`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Bei einem Crate-Release werden fehlende lokale Abhängigkeiten vor den davon abhängigen Crates
veröffentlicht. Bereits veröffentlichte Versionen werden übersprungen. Nach jedem Upload muss der
Eintrag im Index von crates.io erscheinen, bevor die Veröffentlichung fortgesetzt wird. Bei
Registry-Fehlern bricht der Lauf ab.`}),`
`,n.jsxs(r.p,{children:[`Wählen Sie das betroffene Crate in `,n.jsx(r.code,{children:`crates-release.yml`}),` aus, um einen fehlgeschlagenen Release zu
wiederholen. Lassen Sie `,n.jsx(r.code,{children:`dry_run`}),` aktiviert, um fehlende Crates ohne Upload zu prüfen.
Deaktivieren Sie die Option für die Veröffentlichung. Generierte Daten stammen weiterhin aus der
Paketerstellung mit Bazel.`]}),`
`,n.jsxs(r.h2,{id:`pflege-der-build-dateien-für-rust`,children:[`Pflege der BUILD-Dateien für Rust`,n.jsx(r.a,{className:`header-link`,href:`#pflege-der-build-dateien-für-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Generieren Sie nach Änderungen an Rust-Modulen oder Importen die BUILD-Dateien neu:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-mode`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`diff
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,n.jsxs(r.p,{children:[`Legen Sie die Stammdateien der Rust-Crates (`,n.jsx(r.code,{children:`lib.rs`}),`, `,n.jsx(r.code,{children:`main.rs`}),`) neben den BUILD-Dateien ab.
Schreiben Sie Tests in eigenständige `,n.jsx(r.code,{children:`*.test.rs`}),`-Dateien und importieren Sie die öffentliche API
der Bibliothek. Gazelle erkennt diese Dateien. Das Testmakro generiert pro Target eine gemeinsame
main-Funktion. Legen Sie Testhilfen in benachbarten Testmodulen ab, ohne öffentliche APIs nur für
Tests hinzuzufügen.`]}),`
`,n.jsx(r.p,{children:`Interne Importe werden anhand des Crate-Namens aufgelöst. Die Cargo-Abhängigkeitsdeklarationen im
Stammverzeichnis und die Lockdatei bestimmen die Kurzaliase für externe Abhängigkeiten. Belassen
Sie Feature-Flags, native Linker-Einstellungen, Release-Targets und Testdaten in den
BUILD-Dateien. Cargo-Manifeste beschreiben weiterhin die veröffentlichten Crates. Bazel steuert
Builds und Tests im Repository.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};