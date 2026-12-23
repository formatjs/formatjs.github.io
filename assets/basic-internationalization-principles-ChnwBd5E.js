import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`was-ist-internationalisierung-und-warum-ist-sie-wichtig`,children:[`Was ist Internationalisierung und warum ist sie wichtig?`,n.jsx(r.a,{className:`header-link`,href:`#was-ist-internationalisierung-und-warum-ist-sie-wichtig`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Internationalisierte Software unterstützt die Sprachen und kulturellen Gepflogenheiten von Menschen auf der ganzen Welt. Das Web erreicht alle Teile der Welt. Internationalisierte Webanwendungen bieten Menschen überall ein hervorragendes Nutzungserlebnis.`}),`
`,n.jsx(r.p,{children:`Lokalisierte Software passt sich an eine bestimmte Sprache und Kultur an, indem sie Texte in die Sprache der Nutzer übersetzt und Daten entsprechend ihren Erwartungen formatiert. Eine Anwendung wird typischerweise für eine kleine Auswahl an Gebietsschemata lokalisiert.`}),`
`,n.jsxs(r.p,{children:[`Die `,n.jsx(r.a,{href:`https://github.com/tc39/ecma402`,children:`ECMA-402-Spezifikation zur JavaScript-Internationalisierung`}),` bietet dazu einen hervorragenden Überblick.`]}),`
`,n.jsxs(r.h2,{id:`gebietsschemata-sprache-und-region`,children:[`Gebietsschemata: Sprache und Region`,n.jsx(r.a,{className:`header-link`,href:`#gebietsschemata-sprache-und-region`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ein „Gebietsschema“ bezeichnet die sprachlichen und kulturellen Erwartungen für eine Region. Es wird mithilfe eines „Gebietsschema-Codes“ dargestellt, der in `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),` definiert ist.`]}),`
`,n.jsx(r.p,{children:`Dieser Code besteht aus mehreren durch Bindestriche (-) getrennten Teilen. Der erste Teil ist eine kurze Zeichenkette für die Sprache. Der zweite, optionale Teil ist eine kurze Zeichenkette für die Region. Darüber hinaus können verschiedene Erweiterungen und Varianten angegeben werden.`}),`
`,n.jsxs(r.p,{children:[`Hinweise zur Auswahl der passenden Komponenten eines Gebietsschemas finden Sie im `,n.jsx(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`W3C-Artikel zur Wahl von Sprach-Tags`}),`.`]}),`
`,n.jsx(r.p,{children:`Typischerweise werden Webanwendungen nur für die Sprache oder die Kombination aus Sprache und Region lokalisiert. Beispiele für solche Gebietsschema-Codes sind:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en`}),` für Englisch`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en-US`}),` für Englisch, wie es in den Vereinigten Staaten gesprochen wird`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en-GB`}),` für Englisch, wie es im Vereinigten Königreich gesprochen wird`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`es-AR`}),` für Spanisch, wie es in Argentinien gesprochen wird`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ar-001`}),` für Arabisch, wie es weltweit gesprochen wird`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ar-AE`}),` für Arabisch, wie es in den Vereinigten Arabischen Emiraten gesprochen wird`]}),`
`]}),`
`,n.jsx(r.p,{children:`Die meisten internationalisierten Anwendungen unterstützen nur eine kleine Liste von Gebietsschemata.`}),`
`,n.jsxs(r.h2,{id:`zeichenketten-übersetzen`,children:[`Zeichenketten übersetzen`,n.jsx(r.a,{className:`header-link`,href:`#zeichenketten-übersetzen`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Wahrscheinlich enthält Ihre Anwendung Texte in einer natürlichen Sprache wie Englisch oder Japanisch. Um weitere Gebietsschemata zu unterstützen, müssen Sie diese Zeichenketten übersetzen.`}),`
`,n.jsx(r.p,{children:`FormatJS stellt einen Mechanismus bereit, mit dem Sie die eigentliche Kernsoftware Ihrer Anwendung ohne speziellen Code für verschiedene Übersetzungen schreiben können. Die Besonderheiten jedes Gebietsschemas sind in Ihren übersetzten Zeichenketten und unseren Bibliotheken gekapselt.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` messages `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  en`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  fr`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Bonjour {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Wir verwenden die `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtensyntax`}),`, die auch in `,n.jsx(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`, C, PHP und verschiedenen anderen Plattformen eingesetzt wird.`]}),`
`,n.jsxs(r.h2,{id:`übersetzte-zeichenketten-bündeln`,children:[`Übersetzte Zeichenketten bündeln`,n.jsx(r.a,{className:`header-link`,href:`#übersetzte-zeichenketten-bündeln`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Es ist üblich, Ihre Übersetzungen primär nach Gebietsschema zu organisieren, da Sie jeweils nur die Übersetzungen für das aktuelle Gebietsschema der Nutzer benötigen. Unsere Integrationen für Template- und Komponentenbibliotheken sind darauf ausgelegt, mit den Übersetzungen für ein einzelnes Gebietsschema zu arbeiten. Wenn Ihre Anwendung komplex ist, können Sie Ihre Übersetzungen weiter unterteilen, etwa nach Seite oder Bereich der Website.`}),`
`,n.jsxs(r.h2,{id:`struktur-des-codes`,children:[`Struktur des Codes`,n.jsx(r.a,{className:`header-link`,href:`#struktur-des-codes`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Die eigentliche Formatierung und Darstellung von Daten und übersetzten Zeichenketten erfolgt typischerweise in diesen Schritten:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Ermitteln Sie das Gebietsschema der Nutzer, wie im Leitfaden zu Laufzeitumgebungen beschrieben.`}),`
`,n.jsxs(r.li,{children:[`Richten Sie eine der FormatJS-Integrationen mit den folgenden Daten ein:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`dem aktuellen Gebietsschema der Nutzer`}),`
`,n.jsx(r.li,{children:`den übersetzten Zeichenketten für dieses Gebietsschema`}),`
`,n.jsx(r.li,{children:`optional benutzerdefinierten Formaten`}),`
`]}),`
`]}),`
`,n.jsx(r.li,{children:`Rufen Sie die Template-Engine auf und übergeben Sie die zu formatierenden Daten.`}),`
`]}),`
`,n.jsxs(r.p,{children:[`Praktische Hinweise zum Verfassen übersetzungsfreundlicher Nachrichten finden Sie unter `,n.jsx(r.a,{href:`/docs/guides/best-practices`,children:`Best Practices`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};