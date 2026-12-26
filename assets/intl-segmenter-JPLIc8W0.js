import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Ein Polyfill für `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-segmenter`,children:n.jsx(r.code,{children:`Intl.Segmenter`})}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-segmenter`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-segmenter.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-segmenter`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`konformität-mit-der-ecma-402-spezifikation`,children:[`Konformität mit der ECMA-402-Spezifikation`,n.jsx(r.a,{className:`header-link`,href:`#konformität-mit-der-ecma-402-spezifikation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Dieses Paket implementiert `,n.jsx(r.code,{children:`Intl.Segmenter`}),`. Angaben zur Testabdeckung und zu bekannten Einschränkungen finden Sie im `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`Konformitätsbericht`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Die Rust- und TypeScript-Implementierungen verwenden eine gemeinsame, unabhängige
ICU4C-/ICU4J-Testmatrix für UTF-16-Grenzen und Wortklassifikation. Hermes führt beide
Implementierungen im Quelltext- und im Bytecode-Modus aus und prüft dabei auch `,n.jsx(r.code,{children:`containing()`}),` und
die Eigenschaften der Datensätze. Die wörterbuchbasierte Segmentierung und die Unterdrückung von
Satzgrenzen bei Abkürzungen können sich zwischen den Implementierungen unterscheiden.`]}),`
`,n.jsxs(r.h3,{id:`details-zur-spezifikation`,children:[`Details zur Spezifikation`,n.jsx(r.a,{className:`header-link`,href:`#details-zur-spezifikation`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`TC39-Vorschlag`}),`: `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-segmenter`,children:`Intl.Segmenter`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Stufe`}),`: Stage 4 (endgültig verabschiedet)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Spezifikation`}),`: `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#segmenter-objects`,children:`ECMA-402 Intl.Segmenter`})]}),`
`]}),`
`,n.jsxs(r.h3,{id:`-implementierte-funktionen`,children:[`✅ Implementierte Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#-implementierte-funktionen`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`kernmethoden`,children:[`Kernmethoden`,n.jsx(r.a,{className:`header-link`,href:`#kernmethoden`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`segment(string)`})}),` – Gibt ein iterierbares `,n.jsx(r.code,{children:`Segments`}),`-Objekt für die Zeichenkette zurück.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` – Gibt die ermittelten Optionen zurück.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`supportedLocalesOf(locales)`})}),` – Gibt die unterstützten Gebietsschemata zurück.`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`optionen-für-die-granularität`,children:[`Optionen für die Granularität`,n.jsx(r.a,{className:`header-link`,href:`#optionen-für-die-granularität`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Alle 3 Granularitätsstufen der Segmentierung werden unterstützt:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'grapheme'`})}),` – Grenzen von Graphemclustern (vom Benutzer als einzelne Zeichen wahrgenommen)`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Berücksichtigt kombinierende Zeichen, Emojis usw.`}),`
`,n.jsx(r.li,{children:`Beispiel: „👨‍👩‍👧‍👦“ ist ein Graphem.`}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'word'`})}),` – Wortgrenzen mit Unterscheidung zwischen Wörtern und Satzzeichen`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Erkennt Wörter, Leerzeichen und Satzzeichen.`}),`
`,n.jsxs(r.li,{children:[`Stellt die Eigenschaft `,n.jsx(r.code,{children:`isWordLike`}),` bereit.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'sentence'`})}),` – Satzgrenzen`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Berücksichtigt Abkürzungen, Zahlen und Anführungszeichen.`}),`
`,n.jsx(r.li,{children:`Erkennt Satzgrenzen gemäß dem Gebietsschema.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`segments-objekt`,children:[`Segments-Objekt`,n.jsx(r.a,{className:`header-link`,href:`#segments-objekt`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das `,n.jsx(r.code,{children:`Segments`}),`-Objekt, das `,n.jsx(r.code,{children:`segment()`}),` zurückgibt, bietet Folgendes:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Iterierbarkeit`}),` – Kann in `,n.jsx(r.code,{children:`for...of`}),`-Schleifen verwendet werden.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`containing(index)`})}),` – Findet das Segment, das den angegebenen Index einer UTF-16-Codeeinheit enthält.`]}),`
`]}),`
`,n.jsx(r.p,{children:`Segmentdatensätze behalten den ursprünglichen UTF-16-Text einschließlich einzelner Surrogate bei.`}),`
`,n.jsxs(r.h4,{id:`eigenschaften-des-segmentobjekts`,children:[`Eigenschaften des Segmentobjekts`,n.jsx(r.a,{className:`header-link`,href:`#eigenschaften-des-segmentobjekts`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Jedes Segment hat folgende Eigenschaften:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`segment`})}),` – Text des Segments`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`index`})}),` – Startindex in der ursprünglichen Zeichenkette`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`input`})}),` – Ursprüngliche Eingabezeichenkette`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`isWordLike`})}),` – Gibt an, ob das Segment ein Wort ist (nur bei Segmentierung nach Wörtern).`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`anwendungsbeispiel`,children:[`Anwendungsbeispiel`,n.jsx(r.a,{className:`header-link`,href:`#anwendungsbeispiel`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`globaler-import`,children:[`Globaler Import`,n.jsx(r.a,{className:`header-link`,href:`#globaler-import`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Grapheme segmentation (user-perceived characters)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemeSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemes `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`graphemeSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello👋'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'H', index: 0, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'e', index: 1, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'l', index: 2, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'l', index: 3, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'o', index: 4, input: 'Hello👋'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '👋', index: 5, input: 'Hello👋'}  // Emoji as one grapheme`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Word segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` wordSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'word'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` words `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`wordSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello, world!'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'Hello', index: 0, isWordLike: true},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: ',', index: 5, isWordLike: false},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: ' ', index: 6, isWordLike: false},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'world', index: 7, isWordLike: true},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '!', index: 12, isWordLike: false}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Filter to only word-like segments`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` onlyWords `,n.jsx(r.span,{className:`token operator`,children:`=`}),` words`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`filter`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token parameter`,children:`s`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` s`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`isWordLike`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [{segment: 'Hello', ...}, {segment: 'world', ...}]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Sentence segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sentenceSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'sentence'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` sentences `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token spread operator`,children:`...`}),`sentenceSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello! How are you? I am fine.'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'Hello! ', index: 0, input: '...'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'How are you? ', index: 7, input: '...'},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: 'I am fine.', index: 20, input: '...'}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// containing() method - find segment at specific index`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` segments `,n.jsx(r.span,{className:`token operator`,children:`=`}),` wordSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello, world!'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`segments`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`containing`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// {segment: 'world', index: 7, isWordLike: true}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Locale-aware segmentation`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` thaiSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'th'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'word'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` thaiWords `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`thaiSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'สวัสดีครับ'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Correctly segments Thai text without spaces`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Complex emoji handling`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` emojiSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Segmenter`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` emojis `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`emojiSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'👨‍👩‍👧‍👦🏴󠁧󠁢󠁳󠁣󠁴󠁿'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '👨‍👩‍👧‍👦', index: 0},  // Family emoji (ZWJ sequence)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {segment: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', index: ...}   // Scotland flag`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`Der globale Import enthält keine TypeScript-Typdeklarationen.
Für TypeScript-Projekte empfehlen wir stattdessen ES-Modul-Importe.`}),n.jsx(r.p,{children:`Wenn Sie den globalen Import verwenden, müssen Sie die entsprechenden Typdeklarationsdateien (.d.ts) manuell in Ihr Projekt einbinden, um Typfehler zu vermeiden.`})]}),`
`,n.jsxs(r.h4,{id:`es-module`,children:[`ES-Module`,n.jsx(r.a,{className:`header-link`,href:`#es-module`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Segmenter`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Grapheme segmentation (user-perceived characters)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemeSegmenter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Segmenter`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`granularity`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'grapheme'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` graphemes `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`graphemeSegmenter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`segment`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'Hello👋'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`anwendungsfälle`,children:[`Anwendungsfälle`,n.jsx(r.a,{className:`header-link`,href:`#anwendungsfälle`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Zeichen zählen`}),`: Die genaue Zeichenanzahl einschließlich komplexer Emojis ermitteln`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Wörter zählen`}),`: Wörter in verschiedenen Schriften und Sprachen zählen`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Text kürzen`}),`: Text sicher an Graphemgrenzen abschneiden`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Syntaxhervorhebung`}),`: Code in Wortsegmente zerlegen`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Suchindexierung`}),`: Text für die Volltextsuche segmentieren`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Textanalyse`}),`: Satzstruktur analysieren`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`installation`,children:[`Installation`,n.jsx(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-segmenter
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-segmenter
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-segmenter
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`funktionen`,children:[`Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#funktionen`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Alle Funktionen des `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-segmenter`,children:`Vorschlags für intl-segmenter`})]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`einfache-verwendung`,children:[`Einfache Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#einfache-verwendung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`dynamischer-import-mit-funktionsprüfung`,children:[`Dynamischer Import mit Funktionsprüfung`,n.jsx(r.a,{className:`header-link`,href:`#dynamischer-import-mit-funktionsprüfung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-segmenter/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`iteration-und-standardgebietsschema`,children:[`Iteration und Standardgebietsschema`,n.jsx(r.a,{className:`header-link`,href:`#iteration-und-standardgebietsschema`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`segment()`}),` gibt ein wiederverwendbares iterierbares Objekt mit `,n.jsx(r.code,{children:`containing()`}),` zurück. Jeder
Aufruf seiner Methode `,n.jsx(r.code,{children:`Symbol.iterator`}),` erstellt einen unabhängigen Iterator. Ein Iterator gibt
bei `,n.jsx(r.code,{children:`Symbol.iterator`}),` sich selbst zurück und setzt die Iteration an seiner aktuellen Position
fort. `,n.jsx(r.code,{children:`next()`}),` gehört zum Iterator, nicht zum iterierbaren Objekt, das `,n.jsx(r.code,{children:`segment()`}),` zurückgibt.
Das Fallback-Gebietsschema ist `,n.jsx(r.code,{children:`en`}),` und verwendet die grundlegenden Segmentierungsregeln.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`containing(index)`}),` wandelt den Index in eine Zahl um und schneidet die Nachkommastellen in
Richtung null ab. BigInt-Werte lösen einen `,n.jsx(r.code,{children:`TypeError`}),` aus, auch in Objekte verpackte BigInts und
Objekte, die in BigInt konvertiert werden. Fehler während der Konvertierung werden unverändert
weitergegeben.`]}),`
`,n.jsx(r.p,{children:`Gebietsschemata ohne eigene CLDR-Anpassungen verwenden die grundlegenden
Unicode-Segmentierungsregeln. Regionale Gebietsschemata behalten die Anpassungen ihrer Sprache
bei, einschließlich der Ausnahmen für Satzgrenzen.`}),`
`,n.jsxs(r.h2,{id:`rust-erweiterung-für-hermes`,children:[`Rust-Erweiterung für Hermes`,n.jsx(r.a,{className:`header-link`,href:`#rust-erweiterung-für-hermes`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die experimentelle Rust-Portierung verwendet die Graphem-, Wort- und Satzmodelle von ICU4X.
Installieren Sie das SDK-Target `,n.jsx(r.code,{children:`:segmenter`}),` nach der Kanonisierung gemäß dem
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Leitfaden zum nativen SDK`}),`. Registrieren Sie `,n.jsx(r.code,{children:`js/36-IntlSegmenter.js`}),`
für die vorkompilierte Einrichtung der Hermes-Erweiterung. Das SDK enthält öffentliche Header,
den Quelltext des Adapters, kompilierte ICU-Daten und ein typisiertes Anwendungsbeispiel. Die
Archive für Desktop und Android werden im `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK-Leitfaden`}),` beschrieben.`]}),`
`,n.jsxs(r.p,{children:[`Die Wörterbuch- und LSTM-Modelle von ICU erkennen Wörter in komplexen Schriften. Die
ursprüngliche UTF-16-Eingabe und die Indizes bleiben exakt erhalten. Die Cursor bewegen sich
unabhängig voneinander. `,n.jsx(r.code,{children:`containing`}),` schneidet die Nachkommastellen vor der Bereichsprüfung ab,
sodass `,n.jsx(r.code,{children:`-0.5`}),` den Index null auswählt. BigInt löst einen `,n.jsx(r.code,{children:`TypeError`}),` aus.`]}),`
`,n.jsx(r.p,{children:`Wort- und Satzgrenzen sowie die Einstufung als wortähnlich hängen von der Implementierung ab. Im
Vergleich zu TypeScript fasst ICU Wörterbucheinträge zusammen, verwendet andere Abkürzungsprofile
und schließt isolierte kombinierende Zeichen und Emojis von wortähnlichen Segmenten aus. Die
Tests vergleichen ICU4C/J/X, beide Implementierungen und die vollständigen Graphem-, Wort- und
Satzkorpora von Unicode 17 miteinander. Segmenter verwendet entsprechend dem Lademodell des
bestehenden Pakets weiterhin statische Daten.`}),`
`,n.jsxs(r.h2,{id:`gemessene-performance`,children:[`Gemessene Performance`,n.jsx(r.a,{className:`header-link`,href:`#gemessene-performance`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-und-natives-javascript`,children:[`TypeScript und natives JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-und-natives-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Gemessen am 2026-10-31 auf einem Apple M4 Max mit macOS arm64, Node 24.14.0 / ICU 78.2, Quellstand `,n.jsx(r.code,{children:`56d15e997`}),`. Median aus sieben Durchläufen nach der Aufwärmphase.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS mit allen Hilfsfunktionen: Vorgänge/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Natives JS: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Grapheme durchlaufen`}),n.jsx(r.td,{style:{textAlign:`right`},children:`124,953`}),n.jsx(r.td,{style:{textAlign:`right`},children:`125,293`}),n.jsx(r.td,{style:{textAlign:`right`},children:`408,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Graphem am Index`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,249,213†`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,012,022†`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,690,622†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Wörter durchlaufen`}),n.jsx(r.td,{style:{textAlign:`right`},children:`83,901`}),n.jsx(r.td,{style:{textAlign:`right`},children:`80,581`}),n.jsx(r.td,{style:{textAlign:`right`},children:`415,554†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Wort am Index`}),n.jsx(r.td,{style:{textAlign:`right`},children:`462,305`}),n.jsx(r.td,{style:{textAlign:`right`},children:`451,576`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,123,222†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Sätze durchlaufen`}),n.jsx(r.td,{style:{textAlign:`right`},children:`49,657`}),n.jsx(r.td,{style:{textAlign:`right`},children:`50,576`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,085,707†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Satz am Index`}),n.jsx(r.td,{style:{textAlign:`right`},children:`99,709`}),n.jsx(r.td,{style:{textAlign:`right`},children:`100,245`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,950,412†`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,380`}),n.jsx(r.td,{style:{textAlign:`right`},children:`11,391`}),n.jsx(r.td,{style:{textAlign:`right`},children:`221,330`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS nutzt die Intl-Hilfsfunktionen der Hostumgebung. Bei TS mit allen Hilfsfunktionen sind sämtliche Intl-APIs von FormatJS installiert.
Das Laden der Module und die Registrierung der Daten sind ausgenommen. Die Messungen zur Konstruktion umfassen
`,n.jsx(r.code,{children:`resolvedOptions()`}),`. Es handelt sich um Desktop-Mikrobenchmarks. Native Gebietsschemadaten können abweichen.
† kennzeichnet Zeilen mit starken Schwankungen (Maximum/Minimum der Durchläufe > 1,5). Siehe `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`Testszenarien, Befehle und Rohdaten`}),`.`]}),`
`,n.jsxs(r.h3,{id:`rust-kern`,children:[`Rust-Kern`,n.jsx(r.a,{className:`header-link`,href:`#rust-kern`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operation im Rust-Kern`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/Aufruf`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust-Kern: Vorgänge/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Grapheme durchlaufen`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.603`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,659,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Graphem am Index`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.547`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,828,818`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Wörter durchlaufen`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.669`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,493,850`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Wort am Index`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.643`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,556,216`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Sätze durchlaufen`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.222`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,503,509`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Satz am Index`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.216`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,622,556`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Konstruktion + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.749`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,335,186`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Gleicher Rechner und Quellstand, optimierter Rust-Build, sieben Durchläufe nach der Aufwärmphase.
Die Messungen des Rust-Kerns schließen Hermes/JSI und den Übergang zu JavaScript aus.
Eingaben sind vorbereitete Rust-Zeichenketten bzw. UTF-16-Daten. Unterschiede bei Daten und API-Grenzen
lassen keine direkten Aussagen zum Geschwindigkeitsvorteil gegenüber TS/nativem JS zu. † kennzeichnet ein Verhältnis von Maximum zu Minimum > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Details zu den Testszenarien und Rohdaten`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};