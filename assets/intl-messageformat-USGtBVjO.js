import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Formatiert ICU-Nachrichtentexte mit Platzhaltern für Zahlen, Datumsangaben, Pluralformen und Auswahlmöglichkeiten, um lokalisierte Nachrichten zu erzeugen.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat minzipped size`})]}),`
`,n.jsxs(r.h2,{id:`überblick`,children:[`Überblick`,n.jsx(r.a,{className:`header-link`,href:`#überblick`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`ziele`,children:[`Ziele`,n.jsx(r.a,{className:`header-link`,href:`#ziele`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Mit diesem Paket können Sie die Nachrichtentexte Ihrer JavaScript-App verwalten und für die Benutzer Ihrer App als lokalisierte Zeichenketten formatieren. Sie können das Paket im Browser und mit Node.js auf dem Server verwenden.`}),`
`,n.jsxs(r.p,{children:[`Diese Implementierung basiert auf dem `,n.jsx(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`Strawman-Vorschlag`}),`, weicht aber in einigen Punkten davon ab.`]}),`
`,n.jsx(i,{type:`info`,title:`Künftige Änderungen`,children:n.jsxs(r.p,{children:[`Die API von `,n.jsx(r.code,{children:`IntlMessageFormat`}),` kann sich ändern, um mit ECMA-402 im Einklang
zu bleiben. Das Paket wird sich jedoch an `,n.jsx(r.a,{href:`http://semver.org/`,children:`SemVer`}),` halten.`]})}),`
`,n.jsxs(r.h3,{id:`funktionsweise`,children:[`Funktionsweise`,n.jsx(r.a,{className:`header-link`,href:`#funktionsweise`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Sie übergeben dem Konstruktor die Nachricht als `,n.jsx(r.code,{children:`String`}),` oder als `,n.jsx(r.a,{href:`/docs/icu-messageformat-parser`,children:`bereits geparstes AST-Objekt`}),`.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` locales`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`formats`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`opts`,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`Die Zeichenkette `,n.jsx(r.code,{children:`message`}),` wird geparst und intern in einer kompilierten Form gespeichert. Diese ist darauf optimiert, dass die Methode `,n.jsx(r.code,{children:`format()`}),` die formatierte Zeichenkette für die Anzeige erzeugen kann.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` msg`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`values`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`typischer-anwendungsfall`,children:[`Typischer Anwendungsfall`,n.jsx(r.a,{className:`header-link`,href:`#typischer-anwendungsfall`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Ein sehr häufiger Anwendungsfall ist das Formatieren von Nachrichten, die Zahlen mit Bezeichnungen im Plural enthalten. Mit diesem Paket stellen Sie sicher, dass die Zeichenkette für das jeweilige Gebietsschema richtig formatiert wird, zum Beispiel:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,n.jsxs(r.h3,{id:`nachrichtensyntax`,children:[`Nachrichtensyntax`,n.jsx(r.a,{className:`header-link`,href:`#nachrichtensyntax`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die Nachrichtensyntax dieses Pakets ist nicht proprietär. Sie ist ein verbreiteter Standard, der über Programmiersprachen hinweg funktioniert und professionellen Übersetzern vertraut ist. Das Paket verwendet die `,n.jsx(r.strong,{children:n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtensyntax`})}),` und unterstützt alle `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR-Sprachen`}),`, für die Pluralregeln definiert sind.`]}),`
`,n.jsxs(r.h3,{id:`funktionen`,children:[`Funktionen`,n.jsx(r.a,{className:`header-link`,href:`#funktionen`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Verwendet Branchenstandards: `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtensyntax`}),` und `,n.jsx(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR-Gebietsschemadaten`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Unterstützt die Nachrichtenargumente `,n.jsx(r.strong,{children:`plural`}),`, `,n.jsx(r.strong,{children:`select`}),` und `,n.jsx(r.strong,{children:`selectordinal`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Formatiert Zahlen in Nachrichten mit `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` und Datums- und Zeitangaben mit `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Ist für wiederholte Aufrufe einer `,n.jsx(r.code,{children:`IntlMessageFormat`}),`-Instanz über deren Methode `,n.jsx(r.code,{children:`format()`}),` optimiert.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:`Unterstützt benutzerdefinierte Formatstile und -optionen.`}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Unterstützt Escape-Sequenzen für Zeichen der Nachrichtensyntax. So ergibt `,n.jsx(r.code,{children:`"'{foo}'"`}),` in der formatierten Ausgabe `,n.jsx(r.code,{children:`"{foo}"`}),`, statt als Argument `,n.jsx(r.code,{children:`foo`}),` interpretiert zu werden.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`abhängigkeit-von-einer-modernen-intl-implementierung`,children:[`Abhängigkeit von einer modernen `,n.jsx(r.code,{children:`Intl`}),`-Implementierung`,n.jsx(r.a,{className:`header-link`,href:`#abhängigkeit-von-einer-modernen-intl-implementierung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Dieses Paket setzt voraus, dass das globale Objekt `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:n.jsx(r.code,{children:`Intl`})}),` in der Laufzeitumgebung vorhanden ist. `,n.jsx(r.code,{children:`Intl`}),` ist in allen modernen Browsern und in Node (mit vollständigem ICU) verfügbar. Wir verwenden folgende `,n.jsx(r.code,{children:`Intl`}),`-Methoden:`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.NumberFormat`}),` zur Zahlenformatierung (Polyfill: `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` zur Datums- und Uhrzeitformatierung (Polyfill: `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`Intl.PluralRules`}),` zur Formatierung von Pluralformen und Ordnungszahlen (Polyfill: `,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`intl-messageformat-im-browser-laden`,children:[`Intl MessageFormat im Browser laden`,n.jsx(r.a,{className:`header-link`,href:`#intl-messageformat-im-browser-laden`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.p,{children:[`Das Skript definiert die globale Variable `,n.jsx(r.code,{children:`IntlMessageFormat`}),`, die die Exporte des Pakets enthält, sodass Sie den Konstruktor über `,n.jsx(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),` aufrufen:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`,children:`
`})})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`    `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token script`,children:n.jsxs(r.span,{className:`token language-javascript`,children:[`  `,n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`name`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Ada'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token script`,children:n.jsx(r.span,{className:`token language-javascript`})}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`intl-messageformat-in-nodejs-laden`,children:[`Intl MessageFormat in Node.js laden`,n.jsx(r.a,{className:`header-link`,href:`#intl-messageformat-in-nodejs-laden`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`HINWEIS: Ihre Node-Version muss `,n.jsx(r.a,{href:`https://nodejs.org/api/intl.html`,children:`vollständige ICU-Unterstützung`}),` bieten.`]})}),`
`,n.jsxs(r.h2,{id:`öffentliche-api`,children:[`Öffentliche API`,n.jsx(r.a,{className:`header-link`,href:`#öffentliche-api`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`konstruktor-intlmessageformat`,children:[`Konstruktor `,n.jsx(r.code,{children:`IntlMessageFormat`}),n.jsx(r.a,{className:`header-link`,href:`#konstruktor-intlmessageformat`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Erstellen Sie mit dem Konstruktor `,n.jsx(r.code,{children:`IntlMessageFormat`}),` eine Nachricht zur Formatierung. Der Konstruktor nimmt vier Parameter entgegen:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`message: string | AST`})}),` – Nachricht als Zeichenkette (oder bereits geparster AST), die als Formatierungsmuster dient.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`locales: string | string[]`})}),` – Eine Zeichenkette mit einem BCP-47-Sprachtag oder ein Array solcher Zeichenketten. Wenn Sie kein Gebietsschema angeben, wird das Standardgebietsschema verwendet. Bei einem Array von Gebietsschemata werden jeder Eintrag und seine übergeordneten Gebietsschemata geprüft. Zurückgegeben wird das erste Gebietsschema, für das Daten registriert sind. `,n.jsxs(r.strong,{children:[`Weitere Informationen finden Sie unter `,n.jsx(r.a,{href:`#aufl%C3%B6sung-des-gebietsschemas`,children:`Auflösung des Gebietsschemas`}),`.`]})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formats?: object`})}),` – Optionales Objekt mit benutzerdefinierten Optionen für Formatstile.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` – Zusätzliche, optionale Einstellungen.`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`formatters`}),`: Zuordnung mit zwischengespeicherten Formatierern zur Verbesserung der Performance.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ignoreTag`}),`: Legt fest, ob HTML-/XML-Tags als Zeichenkettenliterale behandelt werden, statt sie als Tag-Token zu parsen. Bei `,n.jsx(r.code,{children:`false`}),` sind nur einfache Tags ohne Attribute zulässig.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` msg `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'My name is {name}.'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`auflösung-des-gebietsschemas`,children:[`Auflösung des Gebietsschemas`,n.jsx(r.a,{className:`header-link`,href:`#auflösung-des-gebietsschemas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`IntlMessageFormat`}),` ermittelt mit `,n.jsx(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` anhand des an den Konstruktor übergebenen Werts von `,n.jsx(r.code,{children:`locales`}),`, welche Gebietsschemadaten verwendet werden. Das Ergebnis dieser Auflösung können Sie durch Aufruf der Prototypmethode `,n.jsx(r.code,{children:`resolvedOptions()`}),` abfragen.`]}),`
`,n.jsxs(r.h3,{id:`methode-resolvedoptions`,children:[`Methode `,n.jsx(r.code,{children:`resolvedOptions()`}),n.jsx(r.a,{className:`header-link`,href:`#methode-resolvedoptions`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Diese Methode gibt ein Objekt mit den beim Erstellen der Instanz ermittelten Optionswerten zurück. Derzeit enthält es nur die Eigenschaft `,n.jsx(r.code,{children:`locale`}),`. Ein Beispiel:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,n.jsxs(r.p,{children:[`Beachten Sie, dass das Gebietsschema vollständig in Kleinbuchstaben angegeben wurde (`,n.jsx(r.code,{children:`"en-us"`}),`), bei der Auflösung aber zu `,n.jsx(r.code,{children:`"en-US"`}),` normalisiert wurde.`]}),`
`,n.jsxs(r.h3,{id:`methode-formatvalues`,children:[`Methode `,n.jsx(r.code,{children:`format(values)`}),n.jsx(r.a,{className:`header-link`,href:`#methode-formatvalues`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Nach dem Erstellen der Nachricht formatieren Sie diese, indem Sie die Methode `,n.jsx(r.code,{children:`format()`}),` der Instanz aufrufen und eine Sammlung von Werten als `,n.jsx(r.code,{children:`values`}),` übergeben:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,n.jsx(i,{type:`danger`,title:`Platzhalter`,children:n.jsxs(r.p,{children:[`Für jedes Argument im Nachrichtenmuster, mit dem die Instanz erstellt wurde,
`,n.jsx(r.strong,{children:`müssen`}),` Sie einen Wert angeben.`]})}),`
`,n.jsxs(r.h4,{id:`unterstützung-für-rich-text`,children:[`Unterstützung für Rich Text`,n.jsx(r.a,{className:`header-link`,href:`#unterstützung-für-rich-text`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,n.jsxs(r.p,{children:[`Wir unterstützen eingebettete XML-Tags in Nachrichten, z. B. `,n.jsx(r.code,{children:`this is a <b>strong</b> tag`}),`. Damit soll nicht beliebiges HTML eingebettet werden können. Vielmehr lassen sich bestimmte Textabschnitte markieren, um Übersetzern mehr Kontext zu bieten. Daher gelten folgende Einschränkungen:`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Attribute am HTML-Tag werden ebenfalls ignoriert.`}),`
`,n.jsxs(r.li,{children:[`Selbstschließende Tags werden als Zeichenkettenliterale behandelt und nicht als Tags unterstützt. Verwenden Sie stattdessen normale ICU-Platzhalter wie `,n.jsx(r.code,{children:`{placeholder}`}),`.`]}),`
`,n.jsx(r.li,{children:`Für alle angegebenen Tags muss ein entsprechender Wert vorhanden sein. Fehlt er, wird ein Fehler ausgelöst, zum Beispiel:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,n.jsxs(r.ol,{start:`4`,children:[`
`,n.jsx(r.li,{children:`XML-/HTML-Tags werden wie andere ICU-Konstrukte mit einem Apostroph maskiert. Hier einige Beispiele:`}),`
`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,n.jsxs(r.ol,{start:`5`,children:[`
`,n.jsx(r.li,{children:`Eingebettete gültige HTML-Tags sind derzeit ein Grenzfall, da wir die HTML-/XHTML-/XML-Spezifikationen nicht vollständig unterstützen.`}),`
`]}),`
`,n.jsxs(r.h3,{id:`methode-getast`,children:[`Methode `,n.jsx(r.code,{children:`getAst`}),n.jsx(r.a,{className:`header-link`,href:`#methode-getast`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Gibt den AST zurück, der der kompilierten Nachricht zugrunde liegt.`}),`
`,n.jsxs(r.h3,{id:`datums--zeit--und-zahlenskelette`,children:[`Datums-, Zeit- und Zahlenskelette`,n.jsx(r.a,{className:`header-link`,href:`#datums--zeit--und-zahlenskelette`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Zur weiteren Anpassung von Formaten unterstützen wir ICU-Zahlenskelette und einen Teil der Datums- und Zeitskelette.`}),`
`,n.jsxs(r.h4,{id:`zahlenskelette`,children:[`Zahlenskelette`,n.jsx(r.a,{className:`header-link`,href:`#zahlenskelette`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Beispiel:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,n.jsxs(r.p,{children:[`Eine vollständige Übersicht über die Optionen und die Syntax finden Sie `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`hier`}),`.`]}),`
`,n.jsxs(r.h4,{id:`datums--und-zeitskelette`,children:[`Datums- und Zeitskelette`,n.jsx(r.a,{className:`header-link`,href:`#datums--und-zeitskelette`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ICU bietet `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`zahlreiche Muster`}),` zur Anpassung von Datums- und Uhrzeitformaten. Nicht alle sind über die Intl-API von ECMA402 verfügbar. Daher unterstützt unser Parser nur folgende Muster:`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Symbol`}),n.jsx(r.th,{children:`Bedeutung`}),n.jsx(r.th,{children:`Hinweise`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`Bezeichnung der Ära`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`Jahr`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`Monat im Jahr`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`Monat im Jahr (allein stehend)`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`Tag im Monat`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`Wochentag`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`Lokaler Wochentag`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` wird nicht unterstützt`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`Lokaler Wochentag (allein stehend)`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` wird nicht unterstützt`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`AM/PM-Kennzeichnung`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`Stunde [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`Stunde [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`Stunde [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`Stunde [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`Minute`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`Sekunde`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`Zeitzone`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsx(r.p,{children:`Beispiel:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,n.jsxs(r.h2,{id:`erweiterte-verwendung`,children:[`Erweiterte Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#erweiterte-verwendung`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`ast-übergeben`,children:[`AST übergeben`,n.jsx(r.a,{className:`header-link`,href:`#ast-übergeben`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Sie können einen bereits geparsten AST wie folgt an IntlMessageFormat übergeben:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Da sich der `,n.jsx(r.code,{children:`AST`}),` zwischenspeichern lässt, verbessert dies die Performance etwa bei SSR oder auf Plattformen, die Vorabladen oder Vorkompilieren unterstützen.`]}),`
`,n.jsxs(r.p,{children:[`Wenn alle Nachrichten als ASTs vorliegen, richten Sie für `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` einen Alias auf `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` ein, um den Parser auszuschließen. Siehe `,n.jsx(r.a,{href:`/docs/guides/advanced-usage#react-intl-ohne-parser`,children:`Bundler-Konfiguration`}),`.`]}),`
`,n.jsxs(r.h3,{id:`formatierer`,children:[`Formatierer`,n.jsx(r.a,{className:`header-link`,href:`#formatierer`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Bei komplexen Nachrichten kann die Initialisierung der `,n.jsx(r.code,{children:`Intl.*`}),`-Konstruktoren aufwendig sein. Daher können Sie über `,n.jsx(r.code,{children:`formatters`}),` zwischengespeicherte Instanzen dieser `,n.jsx(r.code,{children:`Intl`}),`-Objekte bereitstellen. In Kombination mit der `,n.jsx(r.a,{href:`#ast-%C3%BCbergeben`,children:`Übergabe eines AST`}),` und `,n.jsx(r.code,{children:`fast-memoize`}),` kann dies laut dem folgenden Benchmark die Verarbeitung um den Faktor 30 beschleunigen.`]}),`
`,n.jsx(r.p,{children:`Beispiel:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatters `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getNumberFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  getPluralRules`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token function`,children:`memoize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`PluralRules`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` opts`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'hello {number, number}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`undefined`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formatters`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`benchmark`,children:[`Benchmark`,n.jsx(r.a,{className:`header-link`,href:`#benchmark`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,n.jsxs(r.h2,{id:`typisierte-argumentverträge`,children:[`Typisierte Argumentverträge`,n.jsx(r.a,{className:`header-link`,href:`#typisierte-argumentverträge`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Die typisierten APIs erfordern TypeScript 5.4 oder neuer.`}),`
`,n.jsxs(r.p,{children:[`Übergeben Sie einen Argumentvertrag als Typparameter der Klasse, um `,n.jsx(r.code,{children:`format`}),` und `,n.jsx(r.code,{children:`formatToParts`}),`
zu prüfen. Ohne Typparameter bleibt die bisherige großzügige API erhalten: TypeScript leitet
weder die erforderlichen Argumente noch deren Typen aus dem Nachrichtenliteral ab. Fehlende Werte
können weiterhin zur Laufzeit einen Formatierungsfehler verursachen.`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` bigint`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'en'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// OK`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'two'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Der Vertrag funktioniert sowohl mit Nachrichtentexten als auch mit geparsten ASTs. Die optional
aktivierbare Regel `,n.jsx(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:n.jsx(r.code,{children:`formatjs/enforce-message-types`})}),`
generiert und aktualisiert den Typparameter für statische Zeichenketten mithilfe des ICU-Parsers.
TypeScript selbst prüft nicht, ob ein von Hand geschriebener Vertrag zur Nachricht passt.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`MessageValue`}),` beschreibt ein unformatiertes Argument, `,n.jsx(r.code,{children:`MessageTag`}),` einen Rich-Text-Callback.
Geben Sie bei komplexen Objekten den Ausgabetyp für `,n.jsx(r.code,{children:`format<T>`}),` oder `,n.jsx(r.code,{children:`formatToParts<T>`}),` an:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rich `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` result `,n.jsx(r.span,{className:`token operator`,children:`=`}),` rich`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`format`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Diese Verträge bilden auch die Grundlage für die typisierten Deskriptoren in `,n.jsx(r.code,{children:`@formatjs/intl`}),` und
React Intl. Die Framework-Integrationen stellen eigene Typen für komplexe Werte bereit. Der
gemeinsame Vertrag hängt weder von React noch von Nachrichtendeskriptoren ab.`]}),`
`,n.jsxs(r.p,{children:[`Anders als bei den Framework-Methoden geben Sie bei dieser Klasse `,n.jsx(r.code,{children:`Values`}),` für
`,n.jsx(r.code,{children:`IntlMessageFormat<Values>`}),` und den komplexen Ausgabetyp für `,n.jsx(r.code,{children:`format<RichOutput>`}),` oder
`,n.jsx(r.code,{children:`formatToParts<RichOutput>`}),` an. In den Leitfäden zur
`,n.jsx(r.a,{href:`/docs/intl#typisierte-nachrichtenargumente`,children:`Intl-Kernbibliothek`}),` und zu
`,n.jsx(r.a,{href:`/docs/react-intl/api#typisierte-nachrichtenargumente`,children:`React Intl`}),` finden Sie Informationen zu
`,n.jsx(r.code,{children:`formatMessage<Values, RichOutput>`}),` und `,n.jsx(r.code,{children:`$t<Values, RichOutput>`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Eigenschaften eines Vertrags können optional sein, z. B. `,n.jsx(r.code,{children:`{count?: number}`}),` oder
`,n.jsx(r.code,{children:`{b?: MessageTag}`}),`. Ihre Typen werden geprüft, wenn Sie die Eigenschaften angeben. Sind alle
Eigenschaften optional, können Sie das Argument für die Werte weglassen. Die ICU-Anforderungen
zur Laufzeit gelten weiterhin.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};