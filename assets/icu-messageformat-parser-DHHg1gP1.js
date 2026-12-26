import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Parst `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtentexte`}),` mit JavaScript zu einem AST.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm Version`})}),`
`,n.jsx(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`size`})})]}),`
`,n.jsxs(r.h2,{id:`überblick`,children:[`Überblick`,n.jsx(r.a,{className:`header-link`,href:`#überblick`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Dieses Paket implementiert einen JavaScript-Parser, der `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtentexte`}),` – einen Branchenstandard für die Internationalisierung – in einen AST überführt. Ein Compiler wie `,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` kann daraus anschließend lokalisierte, formatierte Zeichenketten zur Anzeige für Benutzer erzeugen.`]}),`
`,n.jsx(r.p,{children:`Beim Start prüft der Parser, ob Escape-Sequenzen für Unicode-Eigenschaften unterstützt werden.
Andernfalls greift er auf generierte Zeichenbereiche zurück. Zum Parsen von Bezeichnern ist kein
Polyfill für reguläre Ausdrücke erforderlich.`}),`
`,n.jsxs(r.p,{children:[`Rich-Text-Tags und ICU-Argumente funktionieren auch auf Seiten mit ASP.NET ScriptManager, auf
denen MicrosoftAjax `,n.jsx(r.code,{children:`String.prototype.startsWith`}),` überschreibt.`]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  one{# dog}
`})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token string`,children:`}`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`escape-sequenzen-beibehalten`,children:[`Escape-Sequenzen beibehalten`,n.jsx(r.a,{className:`header-link`,href:`#escape-sequenzen-beibehalten`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie `,n.jsx(r.code,{children:`captureEscapes: true`}),` beim Parsen von Nachrichten, die später ausgegeben oder
transformiert werden. Literalknoten behalten ihren dekodierten `,n.jsx(r.code,{children:`value`}),` und erhalten zusätzlich
eine Zeichenkette namens `,n.jsx(r.code,{children:`rawValue`}),` mit der ursprünglichen ICU-Schreibweise:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parse`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`printAST`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`printAST`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`ast`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`rawValue`}),` bleibt bei der JSON-Serialisierung erhalten. Zum Formatieren wird weiterhin der
dekodierte Wert verwendet. Vor der Wiederverwendung prüft die Ausgaberoutine, ob `,n.jsx(r.code,{children:`rawValue`}),` zum
aktuellen Wert und Kontext passt. Veraltete oder ungeeignete Schreibweisen werden erneut
maskiert. Beim Verschieben eines Literals in einen anderen Kontext kann eine andere Verwendung
von Anführungszeichen erforderlich sein. Die Reihenfolge der Selektoren und die Formatierung der
Argumente bleiben normalisiert. Ohne `,n.jsx(r.code,{children:`rawValue`}),` gibt die Ausgaberoutine gleichwertige kanonische
Escape-Sequenzen aus, statt die ursprüngliche Schreibweise beizubehalten.`]}),`
`,n.jsxs(r.p,{children:[`Damit die ASTs zur Laufzeit kompakt bleiben, ist die Erfassung standardmäßig deaktiviert. Das
Babel-Plugin, der TypeScript-Transformer, unplugin und die Rust-CLI aktivieren sie beim Abflachen
von Nachrichten. Verwenden Sie in Rust
`,n.jsx(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Beim Vorziehen von Selektoren bleiben der Gültigkeitsbereich von `,n.jsx(r.code,{children:`#`}),` in Pluralausdrücken und die
Offsets erhalten. Würde sich durch das Verschieben eines um einen Offset korrigierten `,n.jsx(r.code,{children:`#`}),` dessen
Bedeutung ändern, bleibt dieser Nachrichtenteil beim Abflachen im ursprünglichen Pluralausdruck.`]}),`
`,n.jsxs(r.h3,{id:`beispiel`,children:[`Beispiel`,n.jsx(r.a,{className:`header-link`,href:`#beispiel`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<pre>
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
`,n.jsxs(r.h2,{id:`unterstützte-datums--und-zeitskelette`,children:[`Unterstützte Datums- und Zeitskelette`,n.jsx(r.a,{className:`header-link`,href:`#unterstützte-datums--und-zeitskelette`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ICU bietet `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`zahlreiche Muster`}),` zur Anpassung von Datums- und Uhrzeitformaten. Nicht alle sind über die Intl-API von ECMA402 verfügbar. Daher unterstützt unser Parser nur folgende Muster:`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Symbol`}),n.jsx(r.th,{children:`Bedeutung`}),n.jsx(r.th,{children:`Hinweise`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`Bezeichnung der Ära`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`Jahr`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`Monat im Jahr`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`Monat im Jahr (allein stehend)`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`Tag im Monat`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`Wochentag`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`Lokaler Wochentag`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` wird nicht unterstützt`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`Lokaler Wochentag (allein stehend)`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` wird nicht unterstützt`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`AM/PM-Kennzeichnung`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`Stunde [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`Stunde [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`Stunde [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`Stunde [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`Minute`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`Sekunde`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`Zeitzone`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.p,{children:[`Mit der Parseroption `,n.jsx(r.code,{children:`locale`}),` verwendet `,n.jsx(r.code,{children:`j`}),` den bevorzugten Stundenzyklus des Gebietsschemas. Explizite `,n.jsx(r.code,{children:`hourCycle`}),`-Optionen und `,n.jsx(r.code,{children:`u-hc`}),`-Erweiterungen haben Vorrang. Der Parser unterstützt sowohl `,n.jsx(r.code,{children:`Intl.Locale.getHourCycles()`}),` als auch die ältere Eigenschaft `,n.jsx(r.code,{children:`hourCycles`}),`.`]}),`
`,n.jsxs(r.h2,{id:`strukturvergleich`,children:[`Strukturvergleich`,n.jsx(r.a,{className:`header-link`,href:`#strukturvergleich`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`isStructurallySame`}),` aus `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),` akzeptiert
gemeinsame Argumente für Datum und Uhrzeit wie in
`,n.jsx(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),` Übersetzungen dürfen die
Reihenfolge dieser Formate ändern, müssen aber beide Funktionen des Arguments beibehalten.`]}),`
`,n.jsxs(r.h2,{id:`benchmarks`,children:[`Benchmarks`,n.jsx(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};