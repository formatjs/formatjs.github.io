import{n as e,t}from"./index-awfBsjAX.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Parst `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtentexte`}),` mit JavaScript zu einem AST.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`size`})})]}),`
`,(0,n.jsxs)(r.h2,{id:`überblick`,children:[`Überblick`,(0,n.jsx)(r.a,{className:`header-link`,href:`#überblick`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Dieses Paket implementiert einen JavaScript-Parser, der `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtentexte`}),` – einen Branchenstandard für die Internationalisierung – in einen AST überführt. Ein Compiler wie `,(0,n.jsx)(r.a,{href:`/docs/intl-messageformat`,children:(0,n.jsx)(r.code,{children:`intl-messageformat`})}),` kann daraus anschließend lokalisierte, formatierte Zeichenketten zur Anzeige für Benutzer erzeugen.`]}),`
`,(0,n.jsx)(r.p,{children:`Beim Start prüft der Parser, ob Escape-Sequenzen für Unicode-Eigenschaften unterstützt werden.
Andernfalls greift er auf generierte Zeichenbereiche zurück. Zum Parsen von Bezeichnern ist kein
Polyfill für reguläre Ausdrücke erforderlich.`}),`
`,(0,n.jsxs)(r.p,{children:[`Rich-Text-Tags und ICU-Argumente funktionieren auch auf Seiten mit ASP.NET ScriptManager, auf
denen MicrosoftAjax `,(0,n.jsx)(r.code,{children:`String.prototype.startsWith`}),` überschreibt.`]}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  one{# dog}
`})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token template-string`,children:(0,n.jsx)(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token string`,children:`}`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`escape-sequenzen-beibehalten`,children:[`Escape-Sequenzen beibehalten`,(0,n.jsx)(r.a,{className:`header-link`,href:`#escape-sequenzen-beibehalten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Verwenden Sie `,(0,n.jsx)(r.code,{children:`captureEscapes: true`}),` beim Parsen von Nachrichten, die später ausgegeben oder
transformiert werden. Literalknoten behalten ihren dekodierten `,(0,n.jsx)(r.code,{children:`value`}),` und erhalten zusätzlich
eine Zeichenkette namens `,(0,n.jsx)(r.code,{children:`rawValue`}),` mit der ursprünglichen ICU-Schreibweise:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parse`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`printAST`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` ast `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`printAST`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`ast`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`rawValue`}),` bleibt bei der JSON-Serialisierung erhalten. Zum Formatieren wird weiterhin der
dekodierte Wert verwendet. Vor der Wiederverwendung prüft die Ausgaberoutine, ob `,(0,n.jsx)(r.code,{children:`rawValue`}),` zum
aktuellen Wert und Kontext passt. Veraltete oder ungeeignete Schreibweisen werden erneut
maskiert. Beim Verschieben eines Literals in einen anderen Kontext kann eine andere Verwendung
von Anführungszeichen erforderlich sein. Die Reihenfolge der Selektoren und die Formatierung der
Argumente bleiben normalisiert. Ohne `,(0,n.jsx)(r.code,{children:`rawValue`}),` gibt die Ausgaberoutine gleichwertige kanonische
Escape-Sequenzen aus, statt die ursprüngliche Schreibweise beizubehalten.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Damit die ASTs zur Laufzeit kompakt bleiben, ist die Erfassung standardmäßig deaktiviert. Das
Babel-Plugin, der TypeScript-Transformer, unplugin und die Rust-CLI aktivieren sie beim Abflachen
von Nachrichten. Verwenden Sie in Rust
`,(0,n.jsx)(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Beim Vorziehen von Selektoren bleiben der Gültigkeitsbereich von `,(0,n.jsx)(r.code,{children:`#`}),` in Pluralausdrücken und die
Offsets erhalten. Würde sich durch das Verschieben eines um einen Offset korrigierten `,(0,n.jsx)(r.code,{children:`#`}),` dessen
Bedeutung ändern, bleibt dieser Nachrichtenteil beim Abflachen im ursprünglichen Pluralausdruck.`]}),`
`,(0,n.jsxs)(r.h3,{id:`beispiel`,children:[`Beispiel`,(0,n.jsx)(r.a,{className:`header-link`,href:`#beispiel`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<pre>
  {JSON.stringify(
    IcuMessageFormatParser.parse(
      \`On {takenDate, date, short} <bold>{name}</bold> took {numPhotos, plural,
          =0 {no photos.}
          =1 {one photo.}
          other {# photos.}
        }\`
    ),
    undefined,
    2
  )}
</pre>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`unterstützte-datums--und-zeitskelette`,children:[`Unterstützte Datums- und Zeitskelette`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unterstützte-datums--und-zeitskelette`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ICU bietet `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`zahlreiche Muster`}),` zur Anpassung von Datums- und Uhrzeitformaten. Nicht alle sind über die Intl-API von ECMA402 verfügbar. Daher unterstützt unser Parser nur folgende Muster:`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Symbol`}),(0,n.jsx)(r.th,{children:`Bedeutung`}),(0,n.jsx)(r.th,{children:`Hinweise`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`Bezeichnung der Ära`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`Jahr`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`Monat im Jahr`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`Monat im Jahr (allein stehend)`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`Tag im Monat`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`Wochentag`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`Lokaler Wochentag`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`e..eee`}),` wird nicht unterstützt`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`Lokaler Wochentag (allein stehend)`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`c..ccc`}),` wird nicht unterstützt`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`AM/PM-Kennzeichnung`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`Stunde [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`Stunde [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`Stunde [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`Stunde [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`Minute`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`Sekunde`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`Zeitzone`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mit der Parseroption `,(0,n.jsx)(r.code,{children:`locale`}),` verwendet `,(0,n.jsx)(r.code,{children:`j`}),` den bevorzugten Stundenzyklus des Gebietsschemas. Explizite `,(0,n.jsx)(r.code,{children:`hourCycle`}),`-Optionen und `,(0,n.jsx)(r.code,{children:`u-hc`}),`-Erweiterungen haben Vorrang. Der Parser unterstützt sowohl `,(0,n.jsx)(r.code,{children:`Intl.Locale.getHourCycles()`}),` als auch die ältere Eigenschaft `,(0,n.jsx)(r.code,{children:`hourCycles`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`strukturvergleich`,children:[`Strukturvergleich`,(0,n.jsx)(r.a,{className:`header-link`,href:`#strukturvergleich`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`isStructurallySame`}),` aus `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),` akzeptiert
gemeinsame Argumente für Datum und Uhrzeit wie in
`,(0,n.jsx)(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),` Übersetzungen dürfen die
Reihenfolge dieser Formate ändern, müssen aber beide Funktionen des Arguments beibehalten.`]}),`
`,(0,n.jsxs)(r.h2,{id:`benchmarks`,children:[`Benchmarks`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};