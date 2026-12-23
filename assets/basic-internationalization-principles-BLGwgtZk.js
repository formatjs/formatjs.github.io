import{n as e,t}from"./index-DCO4QAGT.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`was-ist-internationalisierung-und-warum-ist-sie-wichtig`,children:[`Was ist Internationalisierung und warum ist sie wichtig?`,(0,n.jsx)(r.a,{className:`header-link`,href:`#was-ist-internationalisierung-und-warum-ist-sie-wichtig`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Internationalisierte Software unterstützt die Sprachen und kulturellen Gepflogenheiten von Menschen auf der ganzen Welt. Das Web erreicht alle Teile der Welt. Internationalisierte Webanwendungen bieten Menschen überall ein hervorragendes Nutzungserlebnis.`}),`
`,(0,n.jsx)(r.p,{children:`Lokalisierte Software passt sich an eine bestimmte Sprache und Kultur an, indem sie Texte in die Sprache der Nutzer übersetzt und Daten entsprechend ihren Erwartungen formatiert. Eine Anwendung wird typischerweise für eine kleine Auswahl an Gebietsschemata lokalisiert.`}),`
`,(0,n.jsxs)(r.p,{children:[`Die `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402`,children:`ECMA-402-Spezifikation zur JavaScript-Internationalisierung`}),` bietet dazu einen hervorragenden Überblick.`]}),`
`,(0,n.jsxs)(r.h2,{id:`gebietsschemata-sprache-und-region`,children:[`Gebietsschemata: Sprache und Region`,(0,n.jsx)(r.a,{className:`header-link`,href:`#gebietsschemata-sprache-und-region`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ein „Gebietsschema“ bezeichnet die sprachlichen und kulturellen Erwartungen für eine Region. Es wird mithilfe eines „Gebietsschema-Codes“ dargestellt, der in `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),` definiert ist.`]}),`
`,(0,n.jsx)(r.p,{children:`Dieser Code besteht aus mehreren durch Bindestriche (-) getrennten Teilen. Der erste Teil ist eine kurze Zeichenkette für die Sprache. Der zweite, optionale Teil ist eine kurze Zeichenkette für die Region. Darüber hinaus können verschiedene Erweiterungen und Varianten angegeben werden.`}),`
`,(0,n.jsxs)(r.p,{children:[`Hinweise zur Auswahl der passenden Komponenten eines Gebietsschemas finden Sie im `,(0,n.jsx)(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`W3C-Artikel zur Wahl von Sprach-Tags`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Typischerweise werden Webanwendungen nur für die Sprache oder die Kombination aus Sprache und Region lokalisiert. Beispiele für solche Gebietsschema-Codes sind:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en`}),` für Englisch`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-US`}),` für Englisch, wie es in den Vereinigten Staaten gesprochen wird`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-GB`}),` für Englisch, wie es im Vereinigten Königreich gesprochen wird`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`es-AR`}),` für Spanisch, wie es in Argentinien gesprochen wird`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-001`}),` für Arabisch, wie es weltweit gesprochen wird`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-AE`}),` für Arabisch, wie es in den Vereinigten Arabischen Emiraten gesprochen wird`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Die meisten internationalisierten Anwendungen unterstützen nur eine kleine Liste von Gebietsschemata.`}),`
`,(0,n.jsxs)(r.h2,{id:`zeichenketten-übersetzen`,children:[`Zeichenketten übersetzen`,(0,n.jsx)(r.a,{className:`header-link`,href:`#zeichenketten-übersetzen`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Wahrscheinlich enthält Ihre Anwendung Texte in einer natürlichen Sprache wie Englisch oder Japanisch. Um weitere Gebietsschemata zu unterstützen, müssen Sie diese Zeichenketten übersetzen.`}),`
`,(0,n.jsx)(r.p,{children:`FormatJS stellt einen Mechanismus bereit, mit dem Sie die eigentliche Kernsoftware Ihrer Anwendung ohne speziellen Code für verschiedene Übersetzungen schreiben können. Die Besonderheiten jedes Gebietsschemas sind in Ihren übersetzten Zeichenketten und unseren Bibliotheken gekapselt.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` messages `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  en`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  fr`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Bonjour {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Wir verwenden die `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU-Nachrichtensyntax`}),`, die auch in `,(0,n.jsx)(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`, C, PHP und verschiedenen anderen Plattformen eingesetzt wird.`]}),`
`,(0,n.jsxs)(r.h2,{id:`übersetzte-zeichenketten-bündeln`,children:[`Übersetzte Zeichenketten bündeln`,(0,n.jsx)(r.a,{className:`header-link`,href:`#übersetzte-zeichenketten-bündeln`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Es ist üblich, Ihre Übersetzungen primär nach Gebietsschema zu organisieren, da Sie jeweils nur die Übersetzungen für das aktuelle Gebietsschema der Nutzer benötigen. Unsere Integrationen für Template- und Komponentenbibliotheken sind darauf ausgelegt, mit den Übersetzungen für ein einzelnes Gebietsschema zu arbeiten. Wenn Ihre Anwendung komplex ist, können Sie Ihre Übersetzungen weiter unterteilen, etwa nach Seite oder Bereich der Website.`}),`
`,(0,n.jsxs)(r.h2,{id:`struktur-des-codes`,children:[`Struktur des Codes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#struktur-des-codes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Die eigentliche Formatierung und Darstellung von Daten und übersetzten Zeichenketten erfolgt typischerweise in diesen Schritten:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Ermitteln Sie das Gebietsschema der Nutzer, wie im Leitfaden zu Laufzeitumgebungen beschrieben.`}),`
`,(0,n.jsxs)(r.li,{children:[`Richten Sie eine der FormatJS-Integrationen mit den folgenden Daten ein:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`dem aktuellen Gebietsschema der Nutzer`}),`
`,(0,n.jsx)(r.li,{children:`den übersetzten Zeichenketten für dieses Gebietsschema`}),`
`,(0,n.jsx)(r.li,{children:`optional benutzerdefinierten Formaten`}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.li,{children:`Rufen Sie die Template-Engine auf und übergeben Sie die zu formatierenden Daten.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Praktische Hinweise zum Verfassen übersetzungsfreundlicher Nachrichten finden Sie unter `,(0,n.jsx)(r.a,{href:`/docs/guides/best-practices`,children:`Best Practices`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};