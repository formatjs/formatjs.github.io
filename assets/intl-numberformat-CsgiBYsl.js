import{n as e,t}from"./index-B_1AdvS_.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Ein Polyfill für `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` und `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString`,children:(0,n.jsx)(r.code,{children:`Number.prototype.toLocaleString`})}),` aus ESNext.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-numberformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-numberformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-numberformat`,alt:`size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`konformität-mit-der-ecma-402-spezifikation`,children:[`Konformität mit der ECMA-402-Spezifikation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#konformität-mit-der-ecma-402-spezifikation`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Der Zugriff auf private Slots und die Caches für Standardzahlenmuster verwenden
WeakMap-Operationen, die beim Laden der Module gespeichert werden.`}),`
`,(0,n.jsxs)(r.p,{children:[`Dieses Paket implementiert `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),`. Angaben zur Testabdeckung und zu bekannten Einschränkungen finden Sie im `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Ergebnisse von `,(0,n.jsx)(r.code,{children:`formatToParts`}),` für Einzelwerte enthalten neue Objekte mit eigenen
schreibbaren, aufzählbaren und konfigurierbaren Dateneigenschaften `,(0,n.jsx)(r.code,{children:`type`}),` und `,(0,n.jsx)(r.code,{children:`value`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`-alle-funktionen-implementiert`,children:[`✅ Alle Funktionen implementiert`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-alle-funktionen-implementiert`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`kernmethoden`,children:[`Kernmethoden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#kernmethoden`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(number)`})}),` – Formatiert eine einzelne Zahl.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(number)`})}),` – Formatiert eine Zahl und gibt ein Array der Bestandteile zurück.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(start, end)`})}),` – Formatiert einen Zahlenbereich (`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`NumberFormat v3`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(start, end)`})}),` – Formatiert einen Zahlenbereich und gibt ein Array der Bestandteile mit Herkunftsangaben zurück.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` – Gibt die ermittelten Formatierungsoptionen zurück.`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`ältere-konstruktoraufrufe`,children:[`Ältere Konstruktoraufrufe`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ältere-konstruktoraufrufe`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ein Aufruf von `,(0,n.jsx)(r.code,{children:`NumberFormat.call(receiver, locales, options)`}),` mit einem Empfänger, der von
`,(0,n.jsx)(r.code,{children:`NumberFormat.prototype`}),` erbt, gibt diesen Empfänger mit einem verborgenen Formatierer zurück.
Seine Methoden `,(0,n.jsx)(r.code,{children:`format`}),` und `,(0,n.jsx)(r.code,{children:`resolvedOptions`}),` verwenden den verborgenen Formatierer.
`,(0,n.jsx)(r.code,{children:`formatToParts`}),`, `,(0,n.jsx)(r.code,{children:`formatRange`}),` und `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),` erfordern einen initialisierten
Formatierer und lösen bei diesen Wrappern eine Ausnahme aus. Eine wiederholte Initialisierung
nach dem älteren Verfahren löst eine Ausnahme aus. Der Aufruf eines bereits initialisierten
Formatierers behält dessen ursprüngliche Optionen bei.`]}),`
`,(0,n.jsx)(r.p,{children:`Die installierten gebietsspezifischen Methoden von Number und BigInt akzeptieren primitive und in
Objekte verpackte Werte ihres jeweiligen Typs. Ungültige Empfänger lösen eine Ausnahme aus, bevor
die Optionen gelesen werden.`}),`
`,(0,n.jsxs)(r.h4,{id:`formatierungsstile`,children:[`Formatierungsstile`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatierungsstile`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'decimal'`})}),` – Einfaches Zahlenformat (Standard)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'currency'`})}),` – Währungsformat (z. B. „$1,234.56“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'percent'`})}),` – Prozentformat (z. B. „12.34%“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'unit'`})}),` – Format mit Einheit (z. B. „12.34 meters“)`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`funktionen-von-numberformat-v3`,children:[`Funktionen von NumberFormat v3`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funktionen-von-numberformat-v3`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Alle Funktionen des `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`Vorschlags für Intl.NumberFormat v3`}),` sind implementiert:`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`1. formatRange und formatRangeToParts`})}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` nf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`200`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "$100.00 – $200.00"`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`2. Erweitertes useGrouping`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'always'`}),` – Immer Gruppierungstrennzeichen verwenden`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (Standard) – Gemäß dem Gebietsschema gruppieren`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'min2'`}),` – Nur bei mindestens 2 Ziffern gruppieren`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`false`}),` – Nie gruppieren`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`3. Umfassende Rundungsoptionen`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingIncrement`}),` – Auf bestimmte Schrittweiten runden (1, 2, 5, 10, 20, 25, 50, 100, …)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingMode`}),` – Neun Rundungsmodi:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'ceil'`}),`, `,(0,n.jsx)(r.code,{children:`'floor'`}),`, `,(0,n.jsx)(r.code,{children:`'expand'`}),`, `,(0,n.jsx)(r.code,{children:`'trunc'`}),`, `,(0,n.jsx)(r.code,{children:`'halfCeil'`}),`, `,(0,n.jsx)(r.code,{children:`'halfFloor'`}),`, `,(0,n.jsx)(r.code,{children:`'halfExpand'`}),`, `,(0,n.jsx)(r.code,{children:`'halfTrunc'`}),`, `,(0,n.jsx)(r.code,{children:`'halfEven'`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`roundingPriority`}),` – Vorrang beim Runden nach signifikanten Stellen oder Nachkommastellen festlegen`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),`, `,(0,n.jsx)(r.code,{children:`'morePrecision'`}),`, `,(0,n.jsx)(r.code,{children:`'lessPrecision'`})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`trailingZeroDisplay`}),` – Nachgestellte Nullen steuern`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (Standard), `,(0,n.jsx)(r.code,{children:`'stripIfInteger'`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`4. Unterstützung für Dezimalzahlen als Zeichenketten`})}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Preserve precision for very large/small numbers`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'12345678901234567890'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`5. Erweitertes signDisplay`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'auto'`}),` (Standard), `,(0,n.jsx)(r.code,{children:`'always'`}),`, `,(0,n.jsx)(r.code,{children:`'never'`}),`, `,(0,n.jsx)(r.code,{children:`'exceptZero'`}),`, `,(0,n.jsx)(r.code,{children:`'negative'`})]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`nachgestellte-nullen-beibehalten-stage-3`,children:[`Nachgestellte Nullen beibehalten (Stage 3)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachgestellte-nullen-beibehalten-stage-3`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Implementiert den
`,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-keep-trailing-zeros/`,children:`Entwurf „Keep trailing zeros“`}),`. Numerische
Zeichenketten behalten ihre Genauigkeit innerhalb der konfigurierten Stellengrenzen bei. In
wissenschaftlicher und technischer Schreibweise wird der Exponent anhand des exakten Dezimalwerts
gewählt. Für Eingaben vom Typ Number und BigInt bleibt das bisherige Verhalten erhalten.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` nf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.00"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.0000'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.000" (default maximumFractionDigits: 3)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`nf`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'1.0'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1.0–1.00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`trailingZeroDisplay`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'stripToMinimum'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'1.00'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "1"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`stripToMinimum`}),` entfernt nachgestellte Nullen der Eingabe, die über die konfigurierte
Mindestanzahl an Nachkommastellen bzw. signifikanten Stellen hinausgehen. `,(0,n.jsx)(r.code,{children:`stripIfInteger`}),`
entfernt den Nachkommateil nur, wenn das gerundete Ergebnis eine Ganzzahl ist. Auch
Eingabezeichenketten in Exponentialschreibweise behalten ihre ursprüngliche Genauigkeit:
`,(0,n.jsx)(r.code,{children:`nf.format('1.20e1')`}),` ergibt `,(0,n.jsx)(r.code,{children:`"12.0"`}),`. Da sich der Vorschlag in Stage 3 befindet, setzt
`,(0,n.jsx)(r.code,{children:`shouldPolyfill(locale)`}),` diese Funktion standardmäßig nicht voraus. Verwenden Sie
`,(0,n.jsx)(r.code,{children:`shouldPolyfill(locale, {stage3: true})`}),`, um fehlende native Unterstützung zu erkennen, oder
importieren Sie `,(0,n.jsx)(r.code,{children:`@formatjs/intl-numberformat/polyfill-force.js`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`schreibweisen`,children:[`Schreibweisen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#schreibweisen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'standard'`})}),` – Einfache Schreibweise (Standard)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'scientific'`})}),` – Wissenschaftliche Schreibweise (z. B. „1.234E3“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'engineering'`})}),` – Technische Schreibweise (z. B. „1.234E3“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'compact'`})}),` – Kompakte Schreibweise (z. B. „1.2K“, „1.2M“)`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`compactDisplay`}),`: `,(0,n.jsx)(r.code,{children:`'short'`}),` oder `,(0,n.jsx)(r.code,{children:`'long'`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die kompakte Schreibweise behält Prozentzeichen sowie Währungs- und Buchhaltungsformate bei.
`,(0,n.jsx)(r.code,{children:`useGrouping`}),` gilt weiterhin. Prozentzeichen bleiben vom Typ `,(0,n.jsx)(r.code,{children:`percentSign`}),`. Einige native
ICU-Darstellungen weichen vom aktuellen Modell von ECMA-402 ab. Siehe
`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402/pull/1117`,children:`PR #1117 zur Spezifikation`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`währungsoptionen`,children:[`Währungsoptionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#währungsoptionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`currencyDisplay`}),`: `,(0,n.jsx)(r.code,{children:`'symbol'`}),`, `,(0,n.jsx)(r.code,{children:`'narrowSymbol'`}),`, `,(0,n.jsx)(r.code,{children:`'code'`}),`, `,(0,n.jsx)(r.code,{children:`'name'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`currencySign`}),`: `,(0,n.jsx)(r.code,{children:`'standard'`}),`, `,(0,n.jsx)(r.code,{children:`'accounting'`})]}),`
`,(0,n.jsx)(r.li,{children:`Alle Währungscodes nach ISO 4217 werden unterstützt (über 150 Währungen).`}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`unterstützung-für-einheiten`,children:[`Unterstützung für Einheiten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unterstützung-für-einheiten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Alle `,(0,n.jsx)(r.strong,{children:`45 von ECMA-402 zugelassenen Einheiten`}),` werden vollständig unterstützt:`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Datenmenge (11 Einheiten)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`bit`}),`, `,(0,n.jsx)(r.code,{children:`byte`}),`, `,(0,n.jsx)(r.code,{children:`kilobit`}),`, `,(0,n.jsx)(r.code,{children:`kilobyte`}),`, `,(0,n.jsx)(r.code,{children:`megabit`}),`, `,(0,n.jsx)(r.code,{children:`megabyte`}),`, `,(0,n.jsx)(r.code,{children:`gigabit`}),`, `,(0,n.jsx)(r.code,{children:`gigabyte`}),`, `,(0,n.jsx)(r.code,{children:`terabit`}),`, `,(0,n.jsx)(r.code,{children:`terabyte`}),`, `,(0,n.jsx)(r.code,{children:`petabyte`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Zeitdauer (10 Einheiten)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`year`}),`, `,(0,n.jsx)(r.code,{children:`month`}),`, `,(0,n.jsx)(r.code,{children:`week`}),`, `,(0,n.jsx)(r.code,{children:`day`}),`, `,(0,n.jsx)(r.code,{children:`hour`}),`, `,(0,n.jsx)(r.code,{children:`minute`}),`, `,(0,n.jsx)(r.code,{children:`second`}),`, `,(0,n.jsx)(r.code,{children:`millisecond`}),`, `,(0,n.jsx)(r.code,{children:`microsecond`}),`, `,(0,n.jsx)(r.code,{children:`nanosecond`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Länge (9 Einheiten)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`centimeter`}),`, `,(0,n.jsx)(r.code,{children:`meter`}),`, `,(0,n.jsx)(r.code,{children:`kilometer`}),`, `,(0,n.jsx)(r.code,{children:`millimeter`}),`, `,(0,n.jsx)(r.code,{children:`foot`}),`, `,(0,n.jsx)(r.code,{children:`inch`}),`, `,(0,n.jsx)(r.code,{children:`yard`}),`, `,(0,n.jsx)(r.code,{children:`mile`}),`, `,(0,n.jsx)(r.code,{children:`mile-scandinavian`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Masse (5 Einheiten)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`gram`}),`, `,(0,n.jsx)(r.code,{children:`kilogram`}),`, `,(0,n.jsx)(r.code,{children:`ounce`}),`, `,(0,n.jsx)(r.code,{children:`pound`}),`, `,(0,n.jsx)(r.code,{children:`stone`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Volumen (4 Einheiten)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`liter`}),`, `,(0,n.jsx)(r.code,{children:`milliliter`}),`, `,(0,n.jsx)(r.code,{children:`gallon`}),`, `,(0,n.jsx)(r.code,{children:`fluid-ounce`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Fläche (2 Einheiten)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`acre`}),`, `,(0,n.jsx)(r.code,{children:`hectare`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Temperatur (2 Einheiten)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`celsius`}),`, `,(0,n.jsx)(r.code,{children:`fahrenheit`})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Winkel (1 Einheit)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`degree`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Konzentration (1 Einheit)`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`percent`})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Zusammengesetzte Einheiten`}),` werden ebenfalls unterstützt (z. B. `,(0,n.jsx)(r.code,{children:`'meter-per-second'`}),`, `,(0,n.jsx)(r.code,{children:`'kilogram-per-square-meter'`}),`).`]}),`
`,(0,n.jsxs)(r.h4,{id:`anzeigeoptionen-für-einheiten`,children:[`Anzeigeoptionen für Einheiten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#anzeigeoptionen-für-einheiten`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'long'`}),` – Vollständiger Einheitenname (z. B. „12.34 meters“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'short'`}),` – Abgekürzte Einheit (z. B. „12.34 m“)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'narrow'`}),` – Kompakteste Form (z. B. „12.34m“)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`anwendungsbeispiel`,children:[`Anwendungsbeispiel`,(0,n.jsx)(r.a,{className:`header-link`,href:`#anwendungsbeispiel`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`globaler-import`,children:[`Globaler Import`,(0,n.jsx)(r.a,{className:`header-link`,href:`#globaler-import`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` currency `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currencySign`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'accounting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`currency`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`-`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Unit formatting`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unit `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'unit'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`unit`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilometer-per-hour'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`unitDisplay`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`unit`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "100 kilometers per hour"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Rounding with increment`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rounded `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`roundingIncrement`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`5`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minimumFractionDigits`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`maximumFractionDigits`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`rounded`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`10.03`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "$10.05" (rounded to nearest 0.05)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Format range`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` range `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'percent'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`range`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatRange`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`20`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "20%–30%"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`Der globale Import enthält keine TypeScript-Typdeklarationen.
Für TypeScript-Projekte empfehlen wir stattdessen ES-Modul-Importe.`}),(0,n.jsx)(r.p,{children:`Wenn Sie den globalen Import verwenden, müssen Sie die entsprechenden Typdeklarationsdateien (.d.ts) manuell in Ihr Projekt einbinden, um Typfehler zu vermeiden.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`es-module`,children:[`ES-Module`,(0,n.jsx)(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` currency `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'currency'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currency`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'USD'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`currencySign`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'accounting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`currency`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`-`}),(0,n.jsx)(r.span,{className:`token number`,children:`100`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-numberformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`voraussetzungen`,children:[`Voraussetzungen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#voraussetzungen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Dieses Paket benötigt folgende Funktionen:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Native Unterstützung für `,(0,n.jsx)(r.code,{children:`Proxy`}),` zur Umsetzung des Konstruktorverhaltens.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`Polyfill`})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`Polyfill`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:(0,n.jsx)(r.code,{children:`Intl.PluralRules`})}),` oder `,(0,n.jsx)(r.a,{href:`intl-pluralrules`,children:`Polyfill`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`funktionen`,children:[`Funktionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funktionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Alle Funktionen der ES2020-Spezifikation der Internationalisierungs-API (`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402`,children:`https://tc39.es/ecma402`}),`).`]}),`
`,(0,n.jsxs)(r.p,{children:[`Numerische CLDR-Zahlensysteme werden über die Option `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` oder die Erweiterung `,(0,n.jsx)(r.code,{children:`nu`}),`
des Gebietsschemas unterstützt. Die Formatierung verwendet die Ziffern, Symbole und
gebietsspezifischen Muster des jeweiligen Systems, auch bei Ziffern außerhalb der mehrsprachigen
Basisebene wie bei Adlam:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`numberingSystem`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'adlm'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`12345.67`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '𞥑𞥒,𞥓𞥔𞥕.𞥖𞥗'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`über-polyfill-fastlyio`,children:[`Über polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#über-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mit dem `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`URL-Generator von polyfill-fastly.io`}),` können Sie ein Skript-Tag für das Polyfill von `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` erstellen. Die erzeugte URL enthält standardmäßig keine Gebietsschemadaten. Um diese einzubinden, ergänzen Sie die Liste der Funktionen um `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.~locale.<locale>`}),` und die Gebietsschemadaten aller erforderlichen Polyfills. Beispiel:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Falls Sie auch für `,(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),` ein Polyfill benötigen:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en,Intl.PluralRules.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` prüft die native Unterstützung für Gebietsschemaabfragen sowie die
Formatierung von Bereichen und Bestandteilen. Löst die Prüfung der Hostumgebung eine Ausnahme
aus, wird ebenfalls das Polyfill ausgewählt.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-numberformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`unterstützte-einheiten`,children:[`Unterstützte Einheiten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unterstützte-einheiten`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`einfache-einheiten`,children:[`Einfache Einheiten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#einfache-einheiten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-issanctionedsimpleunitidentifier`,children:`Spezifikation`}),` legt derzeit folgende zulässige Einheiten fest:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Unit`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'acre'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'bit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'byte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'celsius'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'centimeter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'day'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'degree'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fahrenheit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fluid-ounce'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'foot'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gallon'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gigabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gigabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'gram'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hectare'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hour'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'inch'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilobit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilobyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilogram'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'kilometer'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'liter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'megabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'megabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'meter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'microsecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'mile'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'mile-scandinavian'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'millimeter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'milliliter'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'millisecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'minute'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'month'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'nanosecond'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'ounce'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'percent'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'petabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'pound'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'second'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'stone'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'terabit'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'terabyte'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'week'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'yard'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'year'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`zusammengesetzte-einheiten`,children:[`Zusammengesetzte Einheiten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zusammengesetzte-einheiten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Sie können eine Einheit der Form `,(0,n.jsx)(r.code,{children:`X-per-Y`}),` angeben, wobei `,(0,n.jsx)(r.code,{children:`X`}),` und `,(0,n.jsx)(r.code,{children:`Y`}),` zugelassene einfache
Einheiten sind (z. B. `,(0,n.jsx)(r.code,{children:`kilometer-per-hour`}),`). Die Bibliothek wählt das am besten passende
lokalisierte Muster zur Formatierung dieser zusammengesetzten Einheit.`]}),`
`,(0,n.jsxs)(r.h2,{id:`zahlensystem-validieren`,children:[`Zahlensystem validieren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zahlensystem-validieren`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei einer syntaktisch gültigen, aber nicht unterstützten Option `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` wird das vom
Gebietsschema unterstützte Zahlensystem verwendet. Nur fehlerhafte Unicode-Typkennungen lösen
einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus.`]}),`
`,(0,n.jsxs)(r.h2,{id:`aufrufbare-optionen`,children:[`Aufrufbare Optionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#aufrufbare-optionen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Sie können Funktionsobjekte mit Formatierungseigenschaften als Optionen verwenden. Der
Konstruktor liest diese Eigenschaften, ohne die Funktion aufzurufen.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` options `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Object`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`assign`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`maximumFractionDigits`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`NumberFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` options`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1.234`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// '1.23'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`konformitätstests`,children:[`Konformitätstests`,(0,n.jsx)(r.a,{className:`header-link`,href:`#konformitätstests`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das Target `,(0,n.jsx)(r.code,{children:`:test262`}),` des Repositorys führt die Upstream-Tests aus und gleicht die Ergebnisse mit
einer expliziten Liste bekannter Fehler ab. Ein erfolgreicher Abgleich bedeutet nicht, dass alle
Tests bestanden wurden. Führen Sie `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-numberformat:test262-strict`}),` aus,
wenn kein Fehler zulässig sein soll. Beide Modi melden die Anzahl erfolgreicher und
fehlgeschlagener Testläufe getrennt.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei `,(0,n.jsx)(r.code,{children:`signDisplay: "exceptZero"`}),` hat NaN kein Vorzeichen (im Englischen `,(0,n.jsx)(r.code,{children:`"NaN"`}),`). Bei
`,(0,n.jsx)(r.code,{children:`signDisplay: "always"`}),` bleibt das Pluszeichen erhalten (`,(0,n.jsx)(r.code,{children:`"+NaN"`}),`).`]}),`
`,(0,n.jsxs)(r.h3,{id:`argumente-für-zahlenbereiche`,children:[`Argumente für Zahlenbereiche`,(0,n.jsx)(r.a,{className:`header-link`,href:`#argumente-für-zahlenbereiche`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatRange(start, end)`}),` und `,(0,n.jsx)(r.code,{children:`formatRangeToParts(start, end)`}),` erfordern beide Endpunkte. Fehlt
ein Endpunkt oder ist er `,(0,n.jsx)(r.code,{children:`undefined`}),`, wird ein `,(0,n.jsx)(r.code,{children:`TypeError`}),` ausgelöst, bevor einer der Werte
konvertiert wird. Endpunkte mit dem Wert NaN lösen einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Formatierungsmethoden lösen bei Symbol-Werten einen `,(0,n.jsx)(r.code,{children:`TypeError`}),` aus, auch bei Objekten, die
in ein Symbol konvertiert werden. Ungültige numerische Zeichenketten werden weiterhin als NaN
formatiert.`]}),`
`,(0,n.jsxs)(r.h3,{id:`optionen-validieren`,children:[`Optionen validieren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#optionen-validieren`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei Einheitenkennungen ist die Groß- und Kleinschreibung relevant: `,(0,n.jsx)(r.code,{children:`mile`}),` ist gültig, `,(0,n.jsx)(r.code,{children:`MILE`}),` löst
einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus, auch wenn der gewählte Stil keine Einheiten anzeigt. Nicht unterstützte
Rundungsschritte lösen ebenfalls einen `,(0,n.jsx)(r.code,{children:`RangeError`}),` aus.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`microsecond`}),` und `,(0,n.jsx)(r.code,{children:`nanosecond`}),` werden als Einheiten unterstützt, auch in zusammengesetzten
Einheiten und in der Liste `,(0,n.jsx)(r.code,{children:`Intl.supportedValuesOf("unit")`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Beim Laden der Gebietsschemadaten für `,(0,n.jsx)(r.code,{children:`und`}),` bleiben vorhandene englische Daten erhalten.
Basismuster bleiben unabhängig von der Registrierungsreihenfolge von sprachspezifischen Mustern
getrennt.`]}),`
`,(0,n.jsxs)(r.h3,{id:`integrierte-methoden`,children:[`Integrierte Methoden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integrierte-methoden`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`NumberFormat-Methoden sind aufrufbar, können aber nicht mit `,(0,n.jsx)(r.code,{children:`new`}),` als Konstruktoren verwendet
werden. Sie haben keine eigene `,(0,n.jsx)(r.code,{children:`prototype`}),`-Eigenschaft.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rundungspriorität`,children:[`Rundungspriorität`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rundungspriorität`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`roundingPriority`}),` vergleicht die Rundungsgenauigkeit, bevor nachgestellte Nullen entfernt
werden. Bei `,(0,n.jsx)(r.code,{children:`minimumSignificantDigits: 2`}),` und `,(0,n.jsx)(r.code,{children:`minimumFractionDigits: 2`}),` ergibt die Formatierung
von `,(0,n.jsx)(r.code,{children:`1`}),` den Wert `,(0,n.jsx)(r.code,{children:`"1.0"`}),` für `,(0,n.jsx)(r.code,{children:`"morePrecision"`}),` und `,(0,n.jsx)(r.code,{children:`"1.00"`}),` für `,(0,n.jsx)(r.code,{children:`"lessPrecision"`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`empfänger-validieren`,children:[`Empfänger validieren`,(0,n.jsx)(r.a,{className:`header-link`,href:`#empfänger-validieren`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Formatierungsmethoden erfordern einen initialisierten NumberFormat-Empfänger. Einfache
Objekte, Objekte, die von NumberFormat.prototype erben, und Proxys um Instanzen lösen vor der
Argumentkonvertierung einen `,(0,n.jsx)(r.code,{children:`TypeError`}),` aus. Das Ändern des Prototyps einer echten Instanz
entfernt deren interne Typmarkierung nicht.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` gibt die Eigenschaften in der Reihenfolge der Spezifikation zurück. Dabei
steht `,(0,n.jsx)(r.code,{children:`roundingPriority`}),` vor `,(0,n.jsx)(r.code,{children:`trailingZeroDisplay`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Die interne Pluralauswahl verwendet Optionen mit einem null-Prototyp. Dadurch beeinflussen
geerbte Options-Getter weder NumberFormat noch die darauf aufbauenden
RelativeTimeFormat-Instanzen.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`useGrouping: "auto"`}),` berücksichtigt die Mindestanzahl an Ziffern für die Gruppierung nach CLDR.
Im Polnischen bleiben vierstellige Zahlen ungruppiert. Mit `,(0,n.jsx)(r.code,{children:`"always"`}),` wird die Gruppierung
weiterhin angefordert.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Gebietsschemadaten registrieren die CLDR-Varianten mit Standardinhalten, z. B. `,(0,n.jsx)(r.code,{children:`en-US`}),` für
Englisch. Beim Laden regionaler Daten bleiben explizit geladene Sprachdaten erhalten.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Zahlenbereiche behalten die gebietsspezifischen Trennzeichen bei. Gemeinsame Affixe erhalten die
Kennzeichnung `,(0,n.jsx)(r.code,{children:`shared`}),` durch `,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`. Unterschiedliche Vorzeichen der Endpunkte
bleiben getrennt.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei Bereichen, deren Endpunkte identisch formatiert werden, erscheint ein gebietsspezifisches
Näherungszeichen, z. B. `,(0,n.jsx)(r.code,{children:`~$3`}),` im Englischen. Seine Position richtet sich nach dem
Vorzeichenmuster des Gebietsschemas.`]}),`
`,(0,n.jsx)(r.p,{children:`Bei gleichen Vorzeichen kann ein Bereich ein gemeinsames Währungs- oder Einheitenaffix verwenden.
Unterschiedliche Vorzeichen bleiben getrennt.`}),`
`,(0,n.jsxs)(r.h2,{id:`gebietsspezifische-muster-vorverarbeiten`,children:[`Gebietsspezifische Muster vorverarbeiten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gebietsspezifische-muster-vorverarbeiten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Generierte Gebietsschemabundles enthalten aufbereitete Zahlenmuster, die auch das Rust-SDK
verwendet. Bereits vorhandene Gebietsschemadaten ohne aufbereitete Muster werden weiterhin von
`,(0,n.jsx)(r.code,{children:`NumberFormat.__addLocaleData()`}),` unterstützt. Importe pro Gebietsschema eignen sich weiterhin für
Tree-Shaking.`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-erweiterung-für-hermes`,children:[`Rust-Erweiterung für Hermes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-erweiterung-für-hermes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das experimentelle Crate `,(0,n.jsx)(r.code,{children:`formatjs_intl_numberformat`}),` implementiert die Formatierung, die Ausgabe
von Bestandteilen, Zahlenbereiche und die Auflösung von Optionen mit denselben generierten
CLDR-Daten wie das TypeScript-Polyfill. Es unterstützt Dezimal-, Prozent-, Währungs- und
Einheitenformate einschließlich kompakter, wissenschaftlicher und technischer Schreibweise.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Das `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),` kompiliert ausgewählte Gebietsschemadaten in den
Rust-Code ein. Erstellen Sie für eigene Rust-Provider das Target
`,(0,n.jsx)(r.code,{children:`//crates/intl_numberformat:locale_data`}),` und verwenden Sie `,(0,n.jsx)(r.code,{children:`Registry::add_locale_data`}),`. Ohne
einkompilierte Daten ist die Registry zunächst leer. Vorhandene Formatierer behalten ihre
Gebietsschemadatensätze, wenn ein Ersatzpaket registriert wird. `,(0,n.jsx)(r.code,{children:`add_unit_data`}),` aktualisiert
gemeinsame Einheitenmuster explizit.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Registry::create`}),` akzeptiert Gebietsschema-Tags und typisierte Optionen. Die
Formatierungsmethoden akzeptieren die normalisierten ToIntlMathematicalValue-Zeichenketten der
Hostumgebung und bewahren exakte BigInt-Ganzzahlen. Die Hermes-Fassade übernimmt die beobachtbare
JavaScript-Typkonvertierung und die Reihenfolge der Options-Getter. Die C-ABI verwaltet ihre
Daten selbst und erfasst die Auflösung des Gebietsschemas getrennt von den späteren
Formatierungsoptionen. Dadurch bleiben vorhandene Instanzen auch beim Ersetzen oder Löschen der
Registry erhalten. Binden Sie das SDK-Target `,(0,n.jsx)(r.code,{children:`:numberformat`}),` ein und rufen Sie nach der
Kanonisierung `,(0,n.jsx)(r.code,{children:`formatjs::installNumberFormat`}),` auf. Verwenden Sie für die vorkompilierte
Einrichtung `,(0,n.jsx)(r.code,{children:`js/38-IntlNumberFormat.js`}),` und die Überladung der Installationsroutine, die das
Einrichtungsobjekt entgegennimmt. Für explizite Überschreibungen zur Laufzeit verwenden Sie
`,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.__addLocaleData(jsonText)`}),`. Deren eigene Pluralregeln erfordern keine
Installation von PluralRules in JavaScript. Das SDK enthält Linux-/macOS-Archive, öffentliche
Header, den Quelltext des Adapters und einen unabhängigen typisierten Smoke-Test aus
Anwendersicht. Siehe `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Leitfaden zum Hermes-SDK`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Exponenten in wissenschaftlicher Schreibweise verwenden unabhängig von den Rundungsschritten der
Mantisse lokalisierte Ziffern. Bei fehlenden Übersetzungen für Währungsnamen wird auf den
Währungscode zurückgegriffen.`}),`
`,(0,n.jsxs)(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Dezimalzahl formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,599,170`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,587,734`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,831,639`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,485,792`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,448,501`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`830,322`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`585,925`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`584,530`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`63,138`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`621,251`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`627,891`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`55,439`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Zeitwerte × 60`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`79,629`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`80,705`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`98,065`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Währung formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,212,590`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,200,218`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,460,517`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Einheit formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`847,284`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`510,565`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,103,808`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Prozentwert formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,484,939`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,473,882`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,439,826`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Wissenschaftliche Schreibweise`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`821,324`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`831,359`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,729,988`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Kompakte Schreibweise`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`320,403`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`271,129`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,385,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Signifikante Stellen formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`728,792`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`760,763`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,430,845`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Konstruktion + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`414,271`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`388,558`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`212,664`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operation im Rust-Kern`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Dezimalzahl formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.430`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,326,815`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.409`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,442,026`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.035`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`966,362`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.950`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,052,147`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Zeitwerte × 60`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`14.991`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`66,706`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Währung formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.675`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,480,993`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Einheit formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.022`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`978,777`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Prozentwert formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.549`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,820,686`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Wissenschaftliche Schreibweise`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.565`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,770,631`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Kompakte Schreibweise`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.717`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,394,030`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Signifikante Stellen formatieren`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.483`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,068,331`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Konstruktion + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.057`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`945,655`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};