import{n as e,t}from"./index-ZhhymIh6.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h1,{id:`temporal`,children:[`Temporal`,n.jsx(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/temporal`}),` stellt die acht Werttypen von Temporal, `,n.jsx(r.code,{children:`Now`}),` sowie 16
Kalender in JavaScript bereit.`]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` @formatjs/temporal
`]})})}),`
`,n.jsxs(r.p,{children:[`Für React-Native-Anwendungen unter Hermes (0.76+ mit der Neuen Architektur) verwenden Sie stattdessen den nativen
Rust-basierten Wrapper `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),`; siehe den
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`Leitfaden zu Hermes Intl und Temporal`}),`.`]}),`
`,n.jsx(r.p,{children:`Importieren Sie den Namespace, ohne globale Objekte zu verändern:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` meeting `,n.jsx(r.span,{className:`token operator`,children:`=`}),` Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ZonedDateTime`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'2020-03-07T12:00-05:00[America/New_York]'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`meeting`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`add`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`days`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '2020-03-08T12:00:00-04:00[America/New_York]'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`meeting`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`add`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`24`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '2020-03-08T13:00:00-04:00[America/New_York]'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Ein Kalendertag kann von 24 Stunden abweichen, wenn sich der Zeitversatz ändert.`}),`
`,n.jsxs(r.h2,{id:`einstiegspunkt-wählen`,children:[`Einstiegspunkt wählen`,n.jsx(r.a,{className:`header-link`,href:`#einstiegspunkt-wählen`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Einstiegspunkt`}),n.jsx(r.th,{children:`Verwendungszweck`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal`})}),n.jsx(r.td,{children:`Isolierter Namespace unter Verwendung installierter Intl-Daten`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill.js`})}),n.jsx(r.td,{children:`Globale Installation, wenn die Host-Temporal-API fehlt oder unvollständig ist`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill-force.js`})}),n.jsx(r.td,{children:`Bedingungslose globale Installation`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/standalone.js`})}),n.jsx(r.td,{children:`Isolierter Namespace mit gebündelten Kalender- und Zeitzonendaten`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Die Installations-Einstiegspunkte stellen außerdem `,n.jsx(r.code,{children:`Date.prototype.toTemporalInstant`}),` bereit.`]}),`
`,n.jsxs(r.h2,{id:`kalender-und-zeitzonendaten`,children:[`Kalender und Zeitzonendaten`,n.jsx(r.a,{className:`header-link`,href:`#kalender-und-zeitzonendaten`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Laden Sie alle Intl-Polyfills und deren Daten, `,n.jsx(r.strong,{children:`bevor Sie Temporal importieren`}),`. Der
Standard-Einstiegspunkt erfasst das installierte DateTimeFormat für benannte Zeitzonen und
Umm-al-Qura-Daten. UTC und numerische Offsets funktionieren ohne Intl.`]}),`
`,n.jsx(r.p,{children:`Natives Intl liefert Zeitversätze, weshalb der Standard-Einstiegspunkt Stichproben nimmt, um
Übergänge zu erkennen. Dicht aufeinanderfolgende Änderungen können unentdeckt bleiben, wenn die Offsets an beiden
Enden eines Stichprobenintervalls übereinstimmen. Verwenden Sie standalone für gebündelte IANA-Historie und
wiederkehrende Regeln über das Jahr 2100 hinaus. Aktualisieren Sie das Paket, wenn sich diese Regeln ändern.`}),`
`,n.jsx(r.p,{children:`Chinesische und Dangi-Kalender verwenden kompakte ICU4X-Daten für 1900–2102 und eine arithmetische
Näherung außerhalb dieses Bereichs. Der Standard-Einstiegspunkt nutzt Host-Umm-al-Qura-Daten
für AH 1300–1600. Außerhalb dieses Bereichs gelten die Rechenregeln des bürgerlichen islamischen Kalenders.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Temporal.Now`}),` verwendet die Systemzeitzone. Ohne DateTimeFormat verwendet es
den aktuellen Offset aus `,n.jsx(r.code,{children:`Date`}),`. Schlägt die Suche fehl oder ist der Bezeichner unbrauchbar,
wird UTC verwendet. Wenn eine konfigurierte Uhr eine Ausnahme wirft, nutzt Now die Systemuhr der Laufzeitumgebung.
Explizite ungültige Zonenargumente werfen weiterhin einen Fehler.`]}),`
`,n.jsxs(r.p,{children:[`Bei der Berechnung einer Gesamtdauer in Kalendereinheiten werden beide Endpunkte der Interpolation geprüft.
Nahe den Datumsgrenzen kann selbst ein exaktes Ergebnis oder eine unter Berücksichtigung der Zeitzone
berechnete Gesamtdauer von null einen `,n.jsx(r.code,{children:`RangeError`}),` auslösen.`]}),`
`,n.jsxs(r.h2,{id:`gebietsschema-formatierung`,children:[`Gebietsschema-Formatierung`,n.jsx(r.a,{className:`header-link`,href:`#gebietsschema-formatierung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`PlainDate`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2026-11-17'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toLocaleString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  dateStyle`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// 'November 17, 2026'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Datums- und Zeitwerte verwenden `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`DateTimeFormat`}),`.
Duration verwendet `,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`DurationFormat`}),`. Wenn der
Formatierer nicht verfügbar ist, gibt `,n.jsx(r.code,{children:`toLocaleString()`}),` eine ISO-Darstellung zurück.`]}),`
`,n.jsxs(r.p,{children:[`Erstellen Sie Formatierer erst nach der globalen Temporal-Installation. Um einen isolierten
Namespace mit FormatJS-Formatierern zu verwenden, registrieren Sie ihn mit
`,n.jsx(r.code,{children:`DateTimeFormat.__addTemporalNamespace(Temporal)`}),` oder
`,n.jsx(r.code,{children:`DurationFormat.__addTemporalNamespace(Temporal)`}),` auf der verwendeten FormatJS-Klasse.`]}),`
`,n.jsxs(r.h2,{id:`hermes-und-rust`,children:[`Hermes und Rust`,n.jsx(r.a,{className:`header-link`,href:`#hermes-und-rust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie TypeScript unter Hermes oder bauen Sie Ihre App mit dem
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`nativen Hermes SDK`}),` für Rust-basiertes Temporal neu.
Für native Rust-Anwendungen siehe `,n.jsx(r.a,{href:`/docs/rust/temporal`,children:`Temporal für Rust`}),`.`]}),`
`,n.jsxs(r.h2,{id:`konformität-und-verifizierung`,children:[`Konformität und Verifizierung`,n.jsx(r.a,{className:`header-link`,href:`#konformität-und-verifizierung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Test262 deckt das JavaScript-Verhalten unter Node.js und Hermes ab. Unabhängige ICU-Fixtures
decken Kalenderarithmetik, Offsets, Übergänge, Rundung und
Formatierung ab. Kalender-Fixtures verifizieren bestimmte Gültigkeitsbereiche.
Der `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/015-temporal.md`,children:`Implementierungsleitfaden`}),`
verlinkt auf Testprofile, dokumentierte Ausschlüsse bestimmter Datenversionen und Provider-Einschränkungen.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};