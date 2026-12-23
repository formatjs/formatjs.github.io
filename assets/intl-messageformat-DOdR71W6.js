import{n as e,t}from"./index-CAI406yJ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`Formatiert ICU-Nachrichtentexte mit Platzhaltern für Zahlen, Datumsangaben, Pluralformen und Auswahlmöglichkeiten, um lokalisierte Nachrichten zu erzeugen.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat minzipped size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`überblick`,children:[`Überblick`,(0,n.jsx)(r.a,{className:`header-link`,href:`#überblick`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`ziele`,children:[`Ziele`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ziele`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Mit diesem Paket können Sie die Nachrichtentexte Ihrer JavaScript-App verwalten und für die Benutzer Ihrer App als lokalisierte Zeichenketten formatieren. Sie können das Paket im Browser und mit Node.js auf dem Server verwenden.`}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Implementierung basiert auf dem `,(0,n.jsx)(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`Strawman-Vorschlag`}),`, weicht aber in einigen Punkten davon ab.`]}),`
`,(0,n.jsx)(i,{type:`info`,title:`Künftige Änderungen`,children:(0,n.jsxs)(r.p,{children:[`Die API von `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` kann sich ändern, um mit ECMA-402 im Einklang
zu bleiben. Das Paket wird sich jedoch an `,(0,n.jsx)(r.a,{href:`http://semver.org/`,children:`SemVer`}),` halten.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`funktionsweise`,children:[`Funktionsweise`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funktionsweise`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Sie übergeben dem Konstruktor die Nachricht als `,(0,n.jsx)(r.code,{children:`String`}),` oder als `,(0,n.jsx)(r.a,{href:`/docs/icu-messageformat-parser`,children:`bereits geparstes AST-Objekt`}),`.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` locales`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`formats`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`Die Zeichenkette `,(0,n.jsx)(r.code,{children:`message`}),` wird geparst und intern in einer kompilierten Form gespeichert. Diese ist darauf optimiert, dass die Methode `,(0,n.jsx)(r.code,{children:`format()`}),` die formatierte Zeichenkette für die Anzeige erzeugen kann.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` output `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` msg`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`values`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`typischer-anwendungsfall`,children:[`Typischer Anwendungsfall`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typischer-anwendungsfall`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Ein sehr häufiger Anwendungsfall ist das Formatieren von Nachrichten, die Zahlen mit Bezeichnungen im Plural enthalten. Mit diesem Paket stellen Sie sicher, dass die Zeichenkette für das jeweilige Gebietsschema richtig formatiert wird, zum Beispiel:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsxs)(r.h3,{id:`nachrichtensyntax`,children:[`Nachrichtensyntax`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichtensyntax`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Nachrichtensyntax dieses Pakets ist nicht proprietär. Sie ist ein verbreiteter Standard, der über Programmiersprachen hinweg funktioniert und professionellen Übersetzern vertraut ist. Das Paket verwendet die `,(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtensyntax`})}),` und unterstützt alle `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR-Sprachen`}),`, für die Pluralregeln definiert sind.`]}),`
`,(0,n.jsxs)(r.h3,{id:`funktionen`,children:[`Funktionen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funktionen`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Verwendet Branchenstandards: `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtensyntax`}),` und `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR-Gebietsschemadaten`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Unterstützt die Nachrichtenargumente `,(0,n.jsx)(r.strong,{children:`plural`}),`, `,(0,n.jsx)(r.strong,{children:`select`}),` und `,(0,n.jsx)(r.strong,{children:`selectordinal`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Formatiert Zahlen in Nachrichten mit `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` und Datums- und Zeitangaben mit `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Ist für wiederholte Aufrufe einer `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`-Instanz über deren Methode `,(0,n.jsx)(r.code,{children:`format()`}),` optimiert.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`Unterstützt benutzerdefinierte Formatstile und -optionen.`}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Unterstützt Escape-Sequenzen für Zeichen der Nachrichtensyntax. So ergibt `,(0,n.jsx)(r.code,{children:`"'{foo}'"`}),` in der formatierten Ausgabe `,(0,n.jsx)(r.code,{children:`"{foo}"`}),`, statt als Argument `,(0,n.jsx)(r.code,{children:`foo`}),` interpretiert zu werden.`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`abhängigkeit-von-einer-modernen-intl-implementierung`,children:[`Abhängigkeit von einer modernen `,(0,n.jsx)(r.code,{children:`Intl`}),`-Implementierung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#abhängigkeit-von-einer-modernen-intl-implementierung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Dieses Paket setzt voraus, dass das globale Objekt `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:(0,n.jsx)(r.code,{children:`Intl`})}),` in der Laufzeitumgebung vorhanden ist. `,(0,n.jsx)(r.code,{children:`Intl`}),` ist in allen modernen Browsern und in Node (mit vollständigem ICU) verfügbar. Wir verwenden folgende `,(0,n.jsx)(r.code,{children:`Intl`}),`-Methoden:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` zur Zahlenformatierung (Polyfill: `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` zur Datums- und Uhrzeitformatierung (Polyfill: `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),` zur Formatierung von Pluralformen und Ordnungszahlen (Polyfill: `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`intl-messageformat-im-browser-laden`,children:[`Intl MessageFormat im Browser laden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intl-messageformat-im-browser-laden`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`Das Skript definiert die globale Variable `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),`, die die Exporte des Pakets enthält, sodass Sie den Konstruktor über `,(0,n.jsx)(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),` aufrufen:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`,children:`
`})})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`name`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Ada'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`})}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`intl-messageformat-in-nodejs-laden`,children:[`Intl MessageFormat in Node.js laden`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intl-messageformat-in-nodejs-laden`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`HINWEIS: Ihre Node-Version muss `,(0,n.jsx)(r.a,{href:`https://nodejs.org/api/intl.html`,children:`vollständige ICU-Unterstützung`}),` bieten.`]})}),`
`,(0,n.jsxs)(r.h2,{id:`öffentliche-api`,children:[`Öffentliche API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#öffentliche-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`konstruktor-intlmessageformat`,children:[`Konstruktor `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#konstruktor-intlmessageformat`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Erstellen Sie mit dem Konstruktor `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` eine Nachricht zur Formatierung. Der Konstruktor nimmt vier Parameter entgegen:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`message: string | AST`})}),` – Nachricht als Zeichenkette (oder bereits geparster AST), die als Formatierungsmuster dient.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`locales: string | string[]`})}),` – Eine Zeichenkette mit einem BCP-47-Sprachtag oder ein Array solcher Zeichenketten. Wenn Sie kein Gebietsschema angeben, wird das Standardgebietsschema verwendet. Bei einem Array von Gebietsschemata werden jeder Eintrag und seine übergeordneten Gebietsschemata geprüft. Zurückgegeben wird das erste Gebietsschema, für das Daten registriert sind. `,(0,n.jsxs)(r.strong,{children:[`Weitere Informationen finden Sie unter `,(0,n.jsx)(r.a,{href:`#aufl%C3%B6sung-des-gebietsschemas`,children:`Auflösung des Gebietsschemas`}),`.`]})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formats?: object`})}),` – Optionales Objekt mit benutzerdefinierten Optionen für Formatstile.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` – Zusätzliche, optionale Einstellungen.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`formatters`}),`: Zuordnung mit zwischengespeicherten Formatierern zur Verbesserung der Performance.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ignoreTag`}),`: Legt fest, ob HTML-/XML-Tags als Zeichenkettenliterale behandelt werden, statt sie als Tag-Token zu parsen. Bei `,(0,n.jsx)(r.code,{children:`false`}),` sind nur einfache Tags ohne Attribute zulässig.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'My name is {name}.'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`auflösung-des-gebietsschemas`,children:[`Auflösung des Gebietsschemas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#auflösung-des-gebietsschemas`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` ermittelt mit `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),` anhand des an den Konstruktor übergebenen Werts von `,(0,n.jsx)(r.code,{children:`locales`}),`, welche Gebietsschemadaten verwendet werden. Das Ergebnis dieser Auflösung können Sie durch Aufruf der Prototypmethode `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` abfragen.`]}),`
`,(0,n.jsxs)(r.h3,{id:`methode-resolvedoptions`,children:[`Methode `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#methode-resolvedoptions`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Methode gibt ein Objekt mit den beim Erstellen der Instanz ermittelten Optionswerten zurück. Derzeit enthält es nur die Eigenschaft `,(0,n.jsx)(r.code,{children:`locale`}),`. Ein Beispiel:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Beachten Sie, dass das Gebietsschema vollständig in Kleinbuchstaben angegeben wurde (`,(0,n.jsx)(r.code,{children:`"en-us"`}),`), bei der Auflösung aber zu `,(0,n.jsx)(r.code,{children:`"en-US"`}),` normalisiert wurde.`]}),`
`,(0,n.jsxs)(r.h3,{id:`methode-formatvalues`,children:[`Methode `,(0,n.jsx)(r.code,{children:`format(values)`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#methode-formatvalues`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Nach dem Erstellen der Nachricht formatieren Sie diese, indem Sie die Methode `,(0,n.jsx)(r.code,{children:`format()`}),` der Instanz aufrufen und eine Sammlung von Werten als `,(0,n.jsx)(r.code,{children:`values`}),` übergeben:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,(0,n.jsx)(i,{type:`danger`,title:`Platzhalter`,children:(0,n.jsxs)(r.p,{children:[`Für jedes Argument im Nachrichtenmuster, mit dem die Instanz erstellt wurde,
`,(0,n.jsx)(r.strong,{children:`müssen`}),` Sie einen Wert angeben.`]})}),`
`,(0,n.jsxs)(r.h4,{id:`unterstützung-für-rich-text`,children:[`Unterstützung für Rich Text`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unterstützung-für-rich-text`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Wir unterstützen eingebettete XML-Tags in Nachrichten, z. B. `,(0,n.jsx)(r.code,{children:`this is a <b>strong</b> tag`}),`. Damit soll nicht beliebiges HTML eingebettet werden können. Vielmehr lassen sich bestimmte Textabschnitte markieren, um Übersetzern mehr Kontext zu bieten. Daher gelten folgende Einschränkungen:`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Attribute am HTML-Tag werden ebenfalls ignoriert.`}),`
`,(0,n.jsxs)(r.li,{children:[`Selbstschließende Tags werden als Zeichenkettenliterale behandelt und nicht als Tags unterstützt. Verwenden Sie stattdessen normale ICU-Platzhalter wie `,(0,n.jsx)(r.code,{children:`{placeholder}`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Für alle angegebenen Tags muss ein entsprechender Wert vorhanden sein. Fehlt er, wird ein Fehler ausgelöst, zum Beispiel:`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,(0,n.jsxs)(r.ol,{start:`4`,children:[`
`,(0,n.jsx)(r.li,{children:`XML-/HTML-Tags werden wie andere ICU-Konstrukte mit einem Apostroph maskiert. Hier einige Beispiele:`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,(0,n.jsxs)(r.ol,{start:`5`,children:[`
`,(0,n.jsx)(r.li,{children:`Eingebettete gültige HTML-Tags sind derzeit ein Grenzfall, da wir die HTML-/XHTML-/XML-Spezifikationen nicht vollständig unterstützen.`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`methode-getast`,children:[`Methode `,(0,n.jsx)(r.code,{children:`getAst`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#methode-getast`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Gibt den AST zurück, der der kompilierten Nachricht zugrunde liegt.`}),`
`,(0,n.jsxs)(r.h3,{id:`datums--zeit--und-zahlenskelette`,children:[`Datums-, Zeit- und Zahlenskelette`,(0,n.jsx)(r.a,{className:`header-link`,href:`#datums--zeit--und-zahlenskelette`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Zur weiteren Anpassung von Formaten unterstützen wir ICU-Zahlenskelette und einen Teil der Datums- und Zeitskelette.`}),`
`,(0,n.jsxs)(r.h4,{id:`zahlenskelette`,children:[`Zahlenskelette`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zahlenskelette`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Beispiel:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Eine vollständige Übersicht über die Optionen und die Syntax finden Sie `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`hier`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`datums--und-zeitskelette`,children:[`Datums- und Zeitskelette`,(0,n.jsx)(r.a,{className:`header-link`,href:`#datums--und-zeitskelette`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ICU bietet `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`zahlreiche Muster`}),` zur Anpassung von Datums- und Uhrzeitformaten. Nicht alle sind über die Intl-API von ECMA402 verfügbar. Daher unterstützt unser Parser nur folgende Muster:`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Symbol`}),(0,n.jsx)(r.th,{children:`Bedeutung`}),(0,n.jsx)(r.th,{children:`Hinweise`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`Bezeichnung der Ära`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`Jahr`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`Monat im Jahr`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`Monat im Jahr (allein stehend)`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`Tag im Monat`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`Wochentag`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`Lokaler Wochentag`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`e..eee`}),` wird nicht unterstützt`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`Lokaler Wochentag (allein stehend)`}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`c..ccc`}),` wird nicht unterstützt`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`AM/PM-Kennzeichnung`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`Stunde [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`Stunde [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`Stunde [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`Stunde [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`Minute`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`Sekunde`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`Zeitzone`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`Beispiel:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,(0,n.jsxs)(r.h2,{id:`erweiterte-verwendung`,children:[`Erweiterte Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#erweiterte-verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`ast-übergeben`,children:[`AST übergeben`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ast-übergeben`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Sie können einen bereits geparsten AST wie folgt an IntlMessageFormat übergeben:`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Da sich der `,(0,n.jsx)(r.code,{children:`AST`}),` zwischenspeichern lässt, verbessert dies die Performance etwa bei SSR oder auf Plattformen, die Vorabladen oder Vorkompilieren unterstützen.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Wenn alle Nachrichten als ASTs vorliegen, richten Sie für `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser`}),` einen Alias auf `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` ein, um den Parser auszuschließen. Siehe `,(0,n.jsx)(r.a,{href:`/docs/guides/advanced-usage#react-intl-ohne-parser`,children:`Bundler-Konfiguration`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`formatierer`,children:[`Formatierer`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatierer`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei komplexen Nachrichten kann die Initialisierung der `,(0,n.jsx)(r.code,{children:`Intl.*`}),`-Konstruktoren aufwendig sein. Daher können Sie über `,(0,n.jsx)(r.code,{children:`formatters`}),` zwischengespeicherte Instanzen dieser `,(0,n.jsx)(r.code,{children:`Intl`}),`-Objekte bereitstellen. In Kombination mit der `,(0,n.jsx)(r.a,{href:`#ast-%C3%BCbergeben`,children:`Übergabe eines AST`}),` und `,(0,n.jsx)(r.code,{children:`fast-memoize`}),` kann dies laut dem folgenden Benchmark die Verarbeitung um den Faktor 30 beschleunigen.`]}),`
`,(0,n.jsx)(r.p,{children:`Beispiel:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatters `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getNumberFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getPluralRules`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`PluralRules`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello {number, number}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`undefined`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  formatters`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`benchmark`,children:[`Benchmark`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benchmark`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`typisierte-argumentverträge`,children:[`Typisierte Argumentverträge`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typisierte-argumentverträge`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Die typisierten APIs erfordern TypeScript 5.4 oder neuer.`}),`
`,(0,n.jsxs)(r.p,{children:[`Übergeben Sie einen Argumentvertrag als Typparameter der Klasse, um `,(0,n.jsx)(r.code,{children:`format`}),` und `,(0,n.jsx)(r.code,{children:`formatToParts`}),`
zu prüfen. Ohne Typparameter bleibt die bisherige großzügige API erhalten: TypeScript leitet
weder die erforderlichen Argumente noch deren Typen aus dem Nachrichtenliteral ab. Fehlende Werte
können weiterhin zur Laufzeit einen Formatierungsfehler verursachen.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` bigint`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// OK`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'two'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Der Vertrag funktioniert sowohl mit Nachrichtentexten als auch mit geparsten ASTs. Die optional
aktivierbare Regel `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:(0,n.jsx)(r.code,{children:`formatjs/enforce-message-types`})}),`
generiert und aktualisiert den Typparameter für statische Zeichenketten mithilfe des ICU-Parsers.
TypeScript selbst prüft nicht, ob ein von Hand geschriebener Vertrag zur Nachricht passt.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`MessageValue`}),` beschreibt ein unformatiertes Argument, `,(0,n.jsx)(r.code,{children:`MessageTag`}),` einen Rich-Text-Callback.
Geben Sie bei komplexen Objekten den Ausgabetyp für `,(0,n.jsx)(r.code,{children:`format<T>`}),` oder `,(0,n.jsx)(r.code,{children:`formatToParts<T>`}),` an:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rich `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` result `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` rich`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Verträge bilden auch die Grundlage für die typisierten Deskriptoren in `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` und
React Intl. Die Framework-Integrationen stellen eigene Typen für komplexe Werte bereit. Der
gemeinsame Vertrag hängt weder von React noch von Nachrichtendeskriptoren ab.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Anders als bei den Framework-Methoden geben Sie bei dieser Klasse `,(0,n.jsx)(r.code,{children:`Values`}),` für
`,(0,n.jsx)(r.code,{children:`IntlMessageFormat<Values>`}),` und den komplexen Ausgabetyp für `,(0,n.jsx)(r.code,{children:`format<RichOutput>`}),` oder
`,(0,n.jsx)(r.code,{children:`formatToParts<RichOutput>`}),` an. In den Leitfäden zur
`,(0,n.jsx)(r.a,{href:`/docs/intl#typisierte-nachrichtenargumente`,children:`Intl-Kernbibliothek`}),` und zu
`,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#typisierte-nachrichtenargumente`,children:`React Intl`}),` finden Sie Informationen zu
`,(0,n.jsx)(r.code,{children:`formatMessage<Values, RichOutput>`}),` und `,(0,n.jsx)(r.code,{children:`$t<Values, RichOutput>`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Eigenschaften eines Vertrags können optional sein, z. B. `,(0,n.jsx)(r.code,{children:`{count?: number}`}),` oder
`,(0,n.jsx)(r.code,{children:`{b?: MessageTag}`}),`. Ihre Typen werden geprüft, wenn Sie die Eigenschaften angeben. Sind alle
Eigenschaften optional, können Sie das Argument für die Werte weglassen. Die ICU-Anforderungen
zur Laufzeit gelten weiterhin.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};