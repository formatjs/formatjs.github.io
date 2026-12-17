import{n as e,t}from"./index-CAESMByv.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:`temporal`,children:[`Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/temporal`}),` stellt die acht Werttypen von Temporal, `,(0,n.jsx)(r.code,{children:`Now`}),` sowie 16
Kalender in JavaScript bereit.`]}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`install`}),` @formatjs/temporal
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`Für React-Native-Anwendungen unter Hermes (0.76+ mit der Neuen Architektur) verwenden Sie stattdessen den nativen
Rust-basierten Wrapper `,(0,n.jsx)(r.code,{children:`@formatjs/react-native-hermes-temporal`}),`; siehe den
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`Leitfaden zu Hermes Intl und Temporal`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Importieren Sie den Namespace, ohne globale Objekte zu verändern:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` meeting `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ZonedDateTime`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`from`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'2020-03-07T12:00-05:00[America/New_York]'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`meeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`add`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`days`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '2020-03-08T12:00:00-04:00[America/New_York]'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`meeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`add`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`hours`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`24`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '2020-03-08T13:00:00-04:00[America/New_York]'`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`Ein Kalendertag kann von 24 Stunden abweichen, wenn sich der Zeitversatz ändert.`}),`
`,(0,n.jsxs)(r.h2,{id:`einstiegspunkt-wählen`,children:[`Einstiegspunkt wählen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#einstiegspunkt-wählen`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Einstiegspunkt`}),(0,n.jsx)(r.th,{children:`Verwendungszweck`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal`})}),(0,n.jsx)(r.td,{children:`Isolierter Namespace unter Verwendung installierter Intl-Daten`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/polyfill.js`})}),(0,n.jsx)(r.td,{children:`Globale Installation, wenn die Host-Temporal-API fehlt oder unvollständig ist`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/polyfill-force.js`})}),(0,n.jsx)(r.td,{children:`Bedingungslose globale Installation`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/standalone.js`})}),(0,n.jsx)(r.td,{children:`Isolierter Namespace mit gebündelten Kalender- und Zeitzonendaten`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Installations-Einstiegspunkte stellen außerdem `,(0,n.jsx)(r.code,{children:`Date.prototype.toTemporalInstant`}),` bereit.`]}),`
`,(0,n.jsxs)(r.h2,{id:`kalender-und-zeitzonendaten`,children:[`Kalender und Zeitzonendaten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#kalender-und-zeitzonendaten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Laden Sie alle Intl-Polyfills und deren Daten, `,(0,n.jsx)(r.strong,{children:`bevor Sie Temporal importieren`}),`. Der
Standard-Einstiegspunkt erfasst das installierte DateTimeFormat für benannte Zeitzonen und
Umm-al-Qura-Daten. UTC und numerische Offsets funktionieren ohne Intl.`]}),`
`,(0,n.jsx)(r.p,{children:`Natives Intl liefert Zeitversätze, weshalb der Standard-Einstiegspunkt Stichproben nimmt, um
Übergänge zu erkennen. Dicht aufeinanderfolgende Änderungen können unentdeckt bleiben, wenn die Offsets an beiden
Enden eines Stichprobenintervalls übereinstimmen. Verwenden Sie standalone für gebündelte IANA-Historie und
wiederkehrende Regeln über das Jahr 2100 hinaus. Aktualisieren Sie das Paket, wenn sich diese Regeln ändern.`}),`
`,(0,n.jsx)(r.p,{children:`Chinesische und Dangi-Kalender verwenden kompakte ICU4X-Daten für 1900–2102 und eine arithmetische
Näherung außerhalb dieses Bereichs. Der Standard-Einstiegspunkt nutzt Host-Umm-al-Qura-Daten
für AH 1300–1600. Außerhalb dieses Bereichs gelten die Rechenregeln des bürgerlichen islamischen Kalenders.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Temporal.Now`}),` verwendet die Systemzeitzone. Ohne DateTimeFormat verwendet es
den aktuellen Offset aus `,(0,n.jsx)(r.code,{children:`Date`}),`. Schlägt die Suche fehl oder ist der Bezeichner unbrauchbar,
wird UTC verwendet. Wenn eine konfigurierte Uhr eine Ausnahme wirft, nutzt Now die Systemuhr der Laufzeitumgebung.
Explizite ungültige Zonenargumente werfen weiterhin einen Fehler.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei der Berechnung einer Gesamtdauer in Kalendereinheiten werden beide Endpunkte der Interpolation geprüft.
Nahe den Datumsgrenzen kann selbst ein exaktes Ergebnis oder eine unter Berücksichtigung der Zeitzone
berechnete Gesamtdauer von null einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` auslösen.`]}),`
`,(0,n.jsxs)(r.h2,{id:`gebietsschema-formatierung`,children:[`Gebietsschema-Formatierung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gebietsschema-formatierung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`PlainDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`from`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'2026-11-17'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toLocaleString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  dateStyle`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// 'November 17, 2026'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Datums- und Zeitwerte verwenden `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`DateTimeFormat`}),`.
Duration verwendet `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`DurationFormat`}),`. Wenn der
Formatierer nicht verfügbar ist, gibt `,(0,n.jsx)(r.code,{children:`toLocaleString()`}),` eine ISO-Darstellung zurück.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Erstellen Sie Formatierer erst nach der globalen Temporal-Installation. Um einen isolierten
Namespace mit FormatJS-Formatierern zu verwenden, registrieren Sie ihn mit
`,(0,n.jsx)(r.code,{children:`DateTimeFormat.__addTemporalNamespace(Temporal)`}),` oder
`,(0,n.jsx)(r.code,{children:`DurationFormat.__addTemporalNamespace(Temporal)`}),` auf der verwendeten FormatJS-Klasse.`]}),`
`,(0,n.jsxs)(r.h2,{id:`hermes-und-rust`,children:[`Hermes und Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#hermes-und-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Verwenden Sie TypeScript unter Hermes oder bauen Sie Ihre App mit dem
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`nativen Hermes SDK`}),` für Rust-basiertes Temporal neu.
Für native Rust-Anwendungen siehe `,(0,n.jsx)(r.a,{href:`/docs/rust/temporal`,children:`Temporal für Rust`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`konformität-und-verifizierung`,children:[`Konformität und Verifizierung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#konformität-und-verifizierung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Test262 deckt das JavaScript-Verhalten unter Node.js und Hermes ab. Unabhängige ICU-Fixtures
decken Kalenderarithmetik, Offsets, Übergänge, Rundung und
Formatierung ab. Kalender-Fixtures verifizieren bestimmte Gültigkeitsbereiche.
Der `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/015-temporal.md`,children:`Implementierungsleitfaden`}),`
verlinkt auf Testprofile, dokumentierte Ausschlüsse bestimmter Datenversionen und Provider-Einschränkungen.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};