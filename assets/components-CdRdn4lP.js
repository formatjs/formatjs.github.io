import{n as e,t}from"./index-CBToyNcf.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`React Intl bietet eine Reihe von React-Komponenten, mit denen Sie deklarativ einen i18n-Kontext einrichten sowie Datumsangaben, Zahlen und Zeichenketten für die Darstellung in einer Web-Oberfläche formatieren können. Die Komponenten rendern React-Elemente auf Basis der imperativen `,n.jsx(r.a,{href:`api`,children:`API`}),` von React Intl.`]}),`
`,n.jsxs(r.h2,{id:`warum-komponenten`,children:[`Warum Komponenten?`,n.jsx(r.a,{className:`header-link`,href:`#warum-komponenten`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Abgesehen davon, dass sie eine idiomatische React-Integration der Internationalisierung in eine React-App bieten, haben die `,n.jsx(r.code,{children:`<Formatted*>`}),`-Komponenten gegenüber der direkten Nutzung der imperativen API weitere Vorteile:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Sie rendern React-Elemente, die sich nahtlos mit anderen React-Komponenten kombinieren lassen.`}),`
`,n.jsxs(r.li,{children:[`Sie unterstützen Rich-Text-Formatierung für Zeichenketten und Nachrichten in `,n.jsx(r.code,{children:`<FormattedMessage>`}),`.`]}),`
`,n.jsxs(r.li,{children:[`Sie implementieren erweiterte Funktionen wie das automatische Aktualisieren über die Zeit in `,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),`.`]}),`
`,n.jsx(r.li,{children:`Sie stellen TypeScript-Typdefinitionen bereit.`}),`
`]}),`
`,n.jsxs(r.h2,{id:`intlprovider`,children:[`IntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl nutzt das Provider-Muster, um einen i18n-Kontext auf einen Komponentenbaum zu begrenzen. Dadurch können Konfigurationen wie das aktuelle Gebietsschema und die Menge der übersetzten Zeichenketten/Nachrichten an der Wurzel eines Komponentenbaums bereitgestellt und den `,n.jsx(r.code,{children:`<Formatted*>`}),`-Komponenten zugänglich gemacht werden. Dies entspricht demselben Konzept, das Flux-Frameworks wie `,n.jsx(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` verwenden, um innerhalb eines Komponentenbaums Zugriff auf einen Store bereitzustellen.`]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[`Alle Apps, die React Intl verwenden, müssen die Komponente `,n.jsx(r.code,{children:`<IntlProvider>`}),` oder `,n.jsx(r.code,{children:`<RawIntlProvider>`}),` nutzen.`]})}),`
`,n.jsx(r.p,{children:`Diese Komponente dient dazu, den i18n-Kontext für einen Komponentenbaum einzurichten. Üblicherweise umschließt diese Komponente die Wurzelkomponente einer App, sodass sich die gesamte App im konfigurierten i18n-Kontext befindet. Folgende i18n-Konfigurations-Props können gesetzt werden:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formats`,n.jsx(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` MessageFormatElement`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultFormats`,n.jsx(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  textComponent`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ComponentType `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token keyword`,children:`keyof`}),` React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token constant`,children:`JSX`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntrinsicElements
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  wrapRichTextChunksInFragment`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`boolean`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultRichTextElements`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` FormatXMLElementFn`,n.jsx(r.span,{className:`token operator`,children:`<`}),`React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ReactNode`,n.jsx(r.span,{className:`token operator`,children:`>>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`onError`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`err`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token keyword`,children:`void`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`locale-formats-and-messages`,children:[`locale, formats, and messages`,n.jsx(r.a,{className:`header-link`,href:`#locale-formats-and-messages`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Das aktuelle Gebietsschema des Nutzers, in dem die App gerendert werden soll. `,n.jsx(r.code,{children:`defaultLocale`}),` und `,n.jsx(r.code,{children:`defaultFormats`}),` dienen dagegen als Fallback oder für die Entwicklung und stellen den Standard der App dar. Beachten Sie, dass es kein `,n.jsx(r.code,{children:`defaultMessages`}),` gibt, da jeder `,n.jsx(r.a,{href:`#nachrichtendeskriptor`,children:`Nachrichtendeskriptor`}),` eine eigene `,n.jsx(r.code,{children:`defaultMessage`}),` bereitstellt.`]}),`
`,n.jsxs(r.h3,{id:`defaultlocale-and-defaultformats`,children:[`defaultLocale and defaultFormats`,n.jsx(r.a,{className:`header-link`,href:`#defaultlocale-and-defaultformats`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Standard-Gebietsschema und Standardformate für den Fall, dass eine Nachricht nicht übersetzt ist (in `,n.jsx(r.code,{children:`messages`}),` fehlt). `,n.jsx(r.code,{children:`defaultLocale`}),` sollte das Gebietsschema sein, in dem die `,n.jsx(r.code,{children:`defaultMessage`}),`-Werte deklariert sind, damit ein Satz in einem einheitlichen Gebietsschema stimmig bleibt. Ohne `,n.jsx(r.code,{children:`defaultLocale`}),` oder bei falscher Einstellung kann es vorkommen, dass ein Satz auf Englisch erscheint, ein eingebettetes Datum oder eine Uhrzeit jedoch auf Spanisch formatiert wird.`]}),`
`,n.jsxs(r.h3,{id:`textcomponent`,children:[`textComponent`,n.jsx(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ermöglicht die Konfiguration des Standard-Wrappers für die `,n.jsx(r.code,{children:`<Formatted*>`}),`-Komponenten von React Intl. Wenn nichts angegeben ist, wird `,n.jsx(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:n.jsx(r.code,{children:`<React.Fragment>`})}),` verwendet. Vor v3 wurde stattdessen `,n.jsx(r.code,{children:`span`}),` genutzt; weitere Informationen finden Sie im `,n.jsx(r.a,{href:`upgrade-guide-3.x`,children:`Migrationsleitfaden`}),`.`]}),`
`,n.jsxs(r.h3,{id:`onerror`,children:[`onError`,n.jsx(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ermöglicht dem Nutzer die Angabe eines eigenen Fehler-Handlers. Standardmäßig werden Fehlermeldungen über `,n.jsx(r.code,{children:`console.error`}),` protokolliert, sofern `,n.jsx(r.code,{children:`NODE_ENV`}),` nicht auf `,n.jsx(r.code,{children:`production`}),` gesetzt ist.`]}),`
`,n.jsxs(r.h3,{id:`onwarn`,children:[`onWarn`,n.jsx(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ermöglicht dem Nutzer die Angabe eines eigenen Warnungs-Handlers. Standardmäßig werden Warnmeldungen über `,n.jsx(r.code,{children:`console.warn`}),` protokolliert, sofern `,n.jsx(r.code,{children:`NODE_ENV`}),` nicht auf `,n.jsx(r.code,{children:`production`}),` gesetzt ist.`]}),`
`,n.jsxs(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,n.jsx(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Beim Formatieren von Rich-Text-Nachrichten hat die erzeugte Ausgabe den Typ `,n.jsx(r.code,{children:`Array<string | React.ReactElement>`}),`, was einen Fehler wegen fehlender Schlüssel auslöst. Diese Option umschließt die Ausgabe mit einem einzelnen `,n.jsx(r.code,{children:`React.Fragment`}),`, um das zu unterdrücken.`]}),`
`,n.jsxs(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,n.jsx(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Eine Zuordnung von Tags zu Rich-Text-Formatierungsfunktionen. Dies bietet eine zentrale Möglichkeit, gängige Tags wie `,n.jsx(r.code,{children:`<b>`}),`, `,n.jsx(r.code,{children:`<p>`}),` ... zu formatieren oder ein bestimmtes Design-System in der Codebasis durchzusetzen (z. B. standardisierte `,n.jsx(r.code,{children:`<a>`}),` oder `,n.jsx(r.code,{children:`<button>`}),` ...). Weitere Hintergründe finden Sie unter `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Diese Konfigurations-Props werden mit den komponentenspezifischen Props von `,n.jsx(r.code,{children:`<IntlProvider>`}),` kombiniert:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Schließlich `,n.jsx(r.em,{children:`müssen`}),` Kindelemente an `,n.jsx(r.code,{children:`<IntlProvider>`}),` übergeben werden.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`createRoot`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-dom/client'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`App`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDate`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`year`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`numeric`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`month`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`long`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`day`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`numeric`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`weekday`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`long`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`createRoot`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token dom variable`,children:`document`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getElementById`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'container'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`!`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`render`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`locale`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token dom variable`,children:`navigator`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`App`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`importantDate`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1459913574887`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Angenommen, `,n.jsx(r.code,{children:`navigator.language`}),` ist `,n.jsx(r.code,{children:`"fr"`}),`:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Dies ist das zugrunde liegende `,n.jsx(r.code,{children:`React.Context.Provider`}),`-Objekt, das `,n.jsx(r.code,{children:`IntlProvider`}),` verwendet. Es kann in Verbindung mit `,n.jsx(r.code,{children:`createIntl`}),` genutzt werden:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// This is optional but highly recommended`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// since it prevents memory leak`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` cache `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntlCache`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'fr-FR'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` cache`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Pass it to IntlProvider`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`foo`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`formatteddate`,children:[`FormattedDate`,n.jsx(r.a,{className:`header-link`,href:`#formatteddate`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Datums-/Zeit-, Parts- und Bereichskomponenten akzeptieren `,n.jsx(r.a,{href:`./api#temporal-eingaben`,children:`Temporal-Eingaben`}),`,
sofern der Laufzeit-Formatierer diese unterstützt.`]}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die APIs `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdate`,children:n.jsx(r.code,{children:`formatDate`})}),` und `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` und verfügt über `,n.jsx(r.code,{children:`props`}),`, die den oben genannten `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` entsprechen.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Standardmäßig rendert `,n.jsx(r.code,{children:`<FormattedDate>`}),` das formatierte Datum in ein `,n.jsx(r.code,{children:`<React.Fragment>`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel mit Optionen:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Dies erfordert
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
das in älteren Browsern nicht verfügbar ist. Bitte verwenden Sie unser
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`, wenn Sie diese unterstützen
möchten.`]})}),`
`,n.jsxs(r.p,{children:[`Diese Komponente bietet über `,n.jsx(r.code,{children:`FormattedDate`}),` hinaus mehr Anpassungsmöglichkeiten, indem eine Children-Funktion Zugriff auf die einzelnen Bestandteile des formatierten Datums erhält. Die verfügbaren Bestandteile sind `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`hier`}),` aufgeführt.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateParts
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedDateParts>
`})}),`
`,n.jsxs(r.h2,{id:`formattedtime`,children:[`FormattedTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedtime`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die APIs `,n.jsx(r.a,{href:`/docs/react-intl/api#formattime`,children:n.jsx(r.code,{children:`formatTime`})}),` und `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` und verfügt über `,n.jsx(r.code,{children:`props`}),`, die den oben genannten `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` entsprechen, mit folgenden Standardwerten:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Standardmäßig rendert `,n.jsx(r.code,{children:`<FormattedTime>`}),` die formatierte Uhrzeit in ein `,n.jsx(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Dies erfordert
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
das in älteren Browsern nicht verfügbar ist. Bitte verwenden Sie unser
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`, wenn Sie diese unterstützen
möchten.`]})}),`
`,n.jsxs(r.p,{children:[`Diese Komponente bietet über `,n.jsx(r.code,{children:`FormattedTime`}),` hinaus mehr Anpassungsmöglichkeiten, indem eine Children-Funktion Zugriff auf die einzelnen Bestandteile des formatierten Datums erhält. Die verfügbaren Bestandteile sind `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`hier`}),` aufgeführt.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTimeParts value={new Date(1459832991883)}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedTimeParts>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddatetimerange`,children:[`FormattedDateTimeRange`,n.jsx(r.a,{className:`header-link`,href:`#formatteddatetimerange`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Dies erfordert die Stage-3-API
`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`,
die nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die APIs `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:n.jsx(r.code,{children:`formatDateTimeRange`})}),` und `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` und verfügt über `,n.jsx(r.code,{children:`props`}),`, die den oben genannten `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` entsprechen.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    from`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    to`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Standardmäßig rendert `,n.jsx(r.code,{children:`<FormattedDateTimeRange>`}),` die formatierte Zeitspanne in ein `,n.jsx(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Dies erfordert
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`,
das nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die API `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),` und verfügt über `,n.jsx(r.code,{children:`props`}),`, die den folgenden Optionen für relative Zeitformatierung entsprechen:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  numeric`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'always'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'auto'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  style`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Prop-Typen:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    unit`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Unit`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Standardmäßig rendert `,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),` die formatierte relative Zeit in ein `,n.jsx(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,n.jsx(i,{type:`info`,title:`Maximales Intervall`,children:n.jsxs(r.p,{children:[`Sie können das maximale Intervall, in dem die Komponente neu gerendert wird,
über `,n.jsx(r.code,{children:`updateIntervalInSeconds`}),` anpassen. Ein als falsch ausgewerteter Wert
deaktiviert die automatische Aktualisierung. Die Aktualisierung ist
intelligent und plant die nächste Aktualisierung für den nächsten
`,n.jsx(r.em,{children:`interessanten Zeitpunkt`}),`.`]})}),`
`,n.jsxs(r.p,{children:[`Ein `,n.jsx(r.em,{children:`interessanter Zeitpunkt`}),` ist definiert als der nächste ganzzahlige `,n.jsx(r.code,{children:`value`}),` für die jeweilige `,n.jsx(r.code,{children:`unit`}),`. Zum Beispiel:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,n.jsxs(r.p,{children:[`Die Komponente rendert zunächst `,n.jsx(r.code,{children:`59 seconds ago`}),` und nach 1 Sekunde `,n.jsx(r.code,{children:`1 minute ago`}),`. Erst nach einer weiteren vollen Minute rendert sie `,n.jsx(r.code,{children:`2 minutes ago`}),`. Es wird nicht versucht, `,n.jsx(r.code,{children:`1.2 minutes ago`}),` zu rendern.`]}),`
`,n.jsx(i,{type:`caution`,title:`Einschränkung`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`updateIntervalInSeconds`}),` kann nicht für eine `,n.jsx(r.code,{children:`unit`}),` aktiviert werden, die
länger als `,n.jsx(r.code,{children:`hour`}),` ist (also nicht für `,n.jsx(r.code,{children:`day`}),`, `,n.jsx(r.code,{children:`week`}),`, `,n.jsx(r.code,{children:`quarter`}),`, `,n.jsx(r.code,{children:`year`}),`). Das
liegt vor allem daran, dass es nicht sinnvoll ist, ein Timeout in Tagen
(`,n.jsx(r.code,{children:`day`}),`) zu planen, und die Anzahl der `,n.jsx(r.code,{children:`ms`}),` in einem Tag größer ist als das
maximale Timeout, das `,n.jsx(r.code,{children:`setTimeout`}),` akzeptiert.`]})}),`
`,n.jsxs(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,n.jsx(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die APIs `,n.jsx(r.a,{href:`/docs/react-intl/api#formatnumber`,children:n.jsx(r.code,{children:`formatNumber`})}),` und `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` und verfügt über `,n.jsx(r.code,{children:`props`}),`, die `,n.jsx(r.code,{children:`Intl.NumberFormatOptions`}),` entsprechen.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Standardmäßig rendert `,n.jsx(r.code,{children:`<FormattedNumber>`}),` die formatierte Zahl in ein `,n.jsx(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel für die Formatierung von Währungswerten`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`Zahlen mit `,n.jsx(r.code,{children:`unit`}),` formatieren`]})}),`
`,n.jsxs(r.p,{children:[`Derzeit ist dies Teil von ES2020 `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),`.
Wir stellen `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`hier`}),` ein Polyfill bereit, und die Typen von `,n.jsx(r.code,{children:`react-intl`}),` erlauben die Übergabe
einer `,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat#unterst%C3%BCtzte-einheiten`,children:`zugelassenen Einheit`}),`. Zum Beispiel:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  style="unit"
  unit="kilobyte"
  unitDisplay="narrow"
/>
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  unit="fahrenheit"
  unitDisplay="long"
  style="unit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattednumberparts`,children:[`FormattedNumberParts`,n.jsx(r.a,{className:`header-link`,href:`#formattednumberparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Dies erfordert
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`,
das in älteren Browsern nicht verfügbar ist. Bitte verwenden Sie unser
`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Polyfill`}),`, wenn Sie diese unterstützen
möchten.`]})}),`
`,n.jsxs(r.p,{children:[`Diese Komponente bietet über `,n.jsx(r.code,{children:`FormattedNumber`}),` hinaus mehr Anpassungsmöglichkeiten, indem eine Children-Funktion Zugriff auf die einzelnen Bestandteile der formatierten Zahl erhält. Die verfügbaren Bestandteile sind `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`hier`}),` aufgeführt.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumberParts value={1000}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedNumberParts>
`})}),`
`,n.jsxs(r.h2,{id:`formattedplural`,children:[`FormattedPlural`,n.jsx(r.a,{className:`header-link`,href:`#formattedplural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die API `,n.jsx(r.a,{href:`/docs/react-intl/api#formatplural`,children:n.jsx(r.code,{children:`formatPlural`})}),` sowie `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),` und verfügt über `,n.jsx(r.code,{children:`props`}),`, die `,n.jsx(r.code,{children:`Intl.PluralRulesOptions`}),` entsprechen.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` PluralFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    other`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    zero`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    one`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    two`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    few`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    many`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedPlural`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Standardmäßig wählt `,n.jsx(r.code,{children:`<FormattedPlural>`}),` eine `,n.jsx(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`Pluralkategorie`}),` (`,n.jsx(r.code,{children:`zero`}),`, `,n.jsx(r.code,{children:`one`}),`, `,n.jsx(r.code,{children:`two`}),`, `,n.jsx(r.code,{children:`few`}),`, `,n.jsx(r.code,{children:`many`}),` oder `,n.jsx(r.code,{children:`other`}),`) aus und rendert das zugehörige React-Element in ein `,n.jsx(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlist`,children:[`FormattedList`,n.jsx(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Dies erfordert
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
das nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die API `,n.jsx(r.a,{href:`/docs/react-intl/api#formatlist`,children:n.jsx(r.code,{children:`formatList`})}),` und `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Ihre Props entsprechen `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsxs(r.p,{children:[`Wenn das Gebietsschema `,n.jsx(r.code,{children:`en`}),` ist:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Dies erfordert
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
das nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die API `,n.jsx(r.a,{href:`/docs/react-intl/api#intlshape`,children:n.jsx(r.code,{children:`formatListToParts`})}),` und `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Ihre Props entsprechen `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Array`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsxs(r.p,{children:[`Wenn das Gebietsschema `,n.jsx(r.code,{children:`en`}),` ist:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedListParts type="conjunction" value={['Me', 'myself', 'I']}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
      {parts[3].value}
      <small>{parts[4].value}</small>
    </>
  )}
</FormattedListParts>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddisplayname`,children:[`FormattedDisplayName`,n.jsx(r.a,{className:`header-link`,href:`#formatteddisplayname`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`Browser-Unterstützung`,children:n.jsxs(r.p,{children:[`Dies erfordert
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`,
das nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),` und `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:n.jsx(r.code,{children:`Intl.DisplayNames`})}),`
und verfügt über `,n.jsx(r.code,{children:`props`}),`, die `,n.jsx(r.code,{children:`DisplayNameOptions`}),` entsprechen. Möglicherweise benötigen Sie ein `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Polyfill`}),`.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsxs(r.p,{children:[`Wenn das Gebietsschema `,n.jsx(r.code,{children:`en`}),` ist:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,n.jsx(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Diese Komponente verwendet die API `,n.jsx(r.a,{href:`/docs/react-intl/api#formatmessage`,children:n.jsx(r.code,{children:`formatMessage`})}),` und verfügt über `,n.jsx(r.code,{children:`props`}),`, die einem `,n.jsx(r.a,{href:`#nachrichtendeskriptor`,children:`Nachrichtendeskriptor`}),` entsprechen.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Props:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    values`,n.jsx(r.span,{className:`token operator`,children:`:`}),` object`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    tagName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`nachrichtensyntax`,children:[`Nachrichtensyntax`,n.jsx(r.a,{className:`header-link`,href:`#nachrichtensyntax`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Die Formatierung von Zeichenketten/Nachrichten ist eine zentrale Funktion von React Intl und baut auf `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU Message Formatting`}),` unter Verwendung der `,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`ICU-Nachrichtensyntax`}),` auf. Mit dieser Nachrichtensyntax lassen sich sowohl einfache als auch komplexe Nachrichten definieren, übersetzen und zur Laufzeit formatieren.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Einfache Nachricht:`})}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Komplexe Nachricht:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),n.jsx(r.span,{className:`code-line`,children:`    =0 {no items}
`}),n.jsx(r.span,{className:`code-line`,children:`    one {# item}
`}),n.jsx(r.span,{className:`code-line`,children:`    other {# items}
`}),n.jsx(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Siehe:`}),` Den `,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`Leitfaden zur Nachrichtensyntax`}),`.`]}),`
`,n.jsxs(r.h3,{id:`nachrichtendeskriptor`,children:[`Nachrichtendeskriptor`,n.jsx(r.a,{className:`header-link`,href:`#nachrichtendeskriptor`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl nutzt das Konzept des Nachrichtendeskriptors (Message Descriptor), um die Standardnachrichten/-zeichenketten Ihrer App zu definieren. `,n.jsx(r.code,{children:`<FormattedMessage>`}),` verfügt über Props, die einem Nachrichtendeskriptor entsprechen. Nachrichtendeskriptoren eignen sich hervorragend dafür, die nötigen Daten für die Übersetzung der Zeichenketten/Nachrichten bereitzustellen, und enthalten die folgenden Eigenschaften:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`id`}),`:`]}),` Ein eindeutiger, stabiler Bezeichner für die Nachricht`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`description`}),`:`]}),` Kontext für den Übersetzer zur Verwendung in der Benutzeroberfläche`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`defaultMessage`}),`:`]}),` Die Standardnachricht (wahrscheinlich auf Englisch)`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  id`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  description`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(i,{type:`info`,title:`Nachrichtendeskriptoren kompilieren`,children:n.jsxs(r.p,{children:[`Die Pakete `,n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),` und
`,n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),` können verwendet
werden, um Nachrichtendeskriptoren in JavaScript-Quelldateien zur
Performance-Steigerung in einen AST zu kompilieren.`]})}),`
`,n.jsxs(r.h3,{id:`fallbacks-bei-der-nachrichtenformatierung`,children:[`Fallbacks bei der Nachrichtenformatierung`,n.jsx(r.a,{className:`header-link`,href:`#fallbacks-bei-der-nachrichtenformatierung`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Die APIs zur Nachrichtenformatierung bieten umfangreiche Fallbacks für häufige Fehlerfälle beim Formatieren; zumindest sollte immer eine nicht leere Zeichenkette zurückgegeben werden. Der Fallback-Algorithmus bei der Nachrichtenformatierung lautet wie folgt:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`Nachschlagen und Formatieren der übersetzten Nachricht unter `,n.jsx(r.code,{children:`id`}),`, die an `,n.jsx(r.a,{href:`#intlprovider`,children:n.jsx(r.code,{children:`<IntlProvider>`})}),` übergeben wurde.`]}),`
`,n.jsxs(r.li,{children:[`Fallback auf das Formatieren von `,n.jsx(r.code,{children:`defaultMessage`}),`.`]}),`
`,n.jsxs(r.li,{children:[`Fallback auf den Quelltext der übersetzten Nachricht unter `,n.jsx(r.code,{children:`id`}),`.`]}),`
`,n.jsxs(r.li,{children:[`Fallback auf den Quelltext von `,n.jsx(r.code,{children:`defaultMessage`}),`.`]}),`
`,n.jsxs(r.li,{children:[`Fallback auf die wörtliche Nachrichten-`,n.jsx(r.code,{children:`id`}),`.`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`verwendung`,children:[`Verwendung`,n.jsx(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Standardmäßig rendert `,n.jsx(r.code,{children:`<FormattedMessage>`}),` die formatierte Zeichenkette in ein `,n.jsx(r.code,{children:`<React.Fragment>`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen), einen anderen `,n.jsx(r.code,{children:`tagName`}),` angeben (z. B. `,n.jsx(r.code,{children:`'div'`}),`) oder eine Funktion als Kind übergeben.`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Beispiel:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`Beispiel:`}),` Funktion als Kind`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,n.jsx(i,{type:`info`,title:`Einfache Nachricht`,children:n.jsxs(r.p,{children:[`Nachrichten können einfache Zeichenketten `,n.jsx(r.em,{children:`ohne`}),` Platzhalter sein, und das ist
die häufigste Art von Nachricht. Dieser Fall ist stark optimiert, profitiert
aber dennoch vom
`,n.jsx(r.a,{href:`#fallbacks-bei-der-nachrichtenformatierung`,children:`Fallback-Verfahren`}),`.`]})}),`
`,n.jsxs(r.h3,{id:`rich-text-formatierung`,children:[`Rich-Text-Formatierung`,n.jsx(r.a,{className:`header-link`,href:`#rich-text-formatierung`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Bei typisierten Deskriptoren leitet ein `,n.jsx(r.code,{children:`MessageTag`}),`-Vertrag den Callback-Parameter als
`,n.jsx(r.code,{children:`React.ReactNode[]`}),` ab; eine manuelle Typannotation am Callback ist nicht erforderlich:`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` greeting `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'greeting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello <b>world</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`Greeting`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsxs(r.span,{className:`token spread`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`greeting`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`values`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`<FormattedMessage>`}),` unterstützt außerdem Rich-Text-Formatierung, indem ein XML-Tag in der Nachricht angegeben und dieses Tag in der `,n.jsx(r.code,{children:`values`}),`-Prop aufgelöst wird. Hier ein Beispiel:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, <b>Eric</b> {icon}"
  values={{
    b: chunks => <b>{chunks}</b>,
    icon: <svg />,
  }}
/>
`})}),`
`,n.jsx(r.p,{children:`Durch das Einbetten von XML-Tags möchten wir sicherstellen, dass Kontextinformationen nicht verloren gehen, wenn ein Teil der Zeichenkette gestylt werden muss. In einem komplexeren Beispiel wie:`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        className="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong className="important">{chunks}</strong>,
  }}
/>
`})}),`
`,n.jsxs(r.h3,{id:`funktion-als-kind`,children:[`Funktion als Kind`,n.jsx(r.a,{className:`header-link`,href:`#funktion-als-kind`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Da die Rich-Text-Formatierung das Einbetten eines `,n.jsx(r.code,{children:`ReactElement`}),` ermöglicht, erhält die Funktion beim Einsatz als Kind die formatierten Nachrichten-Chunks als einzelnen Parameter.`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        className="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong className="important">{chunks}</strong>,
  }}
>
  {chunks => <h2>{chunks}</h2>}
</FormattedMessage>
`})}),`
`,n.jsxs(r.p,{children:[`Der gesamte Rich Text wird zusammen übersetzt, was zu einer höheren Übersetzungsqualität führt. Dies schafft zudem Funktionsparität mit anderen Übersetzungsbibliotheken wie `,n.jsx(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),` von Mozilla (mit dem `,n.jsx(r.code,{children:`overlays`}),`-Konzept).`]}),`
`,n.jsxs(r.p,{children:[`Eine Erweiterung dieses Ansatzes ermöglicht es Nutzern außerdem, perspektivisch weitere Rich-Text-Formate wie `,n.jsx(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),` zu verwenden.`]}),`
`,n.jsxs(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,n.jsx(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Rendert eine Zeitdauer mit `,n.jsx(r.a,{href:`./api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`. Der Wert in `,n.jsx(r.code,{children:`value`}),`
ist ein Objekt mit Dauereinheiten. Formatierungsoptionen können als Props übergeben
oder über `,n.jsx(r.code,{children:`format`}),` aus `,n.jsx(r.code,{children:`formats.duration`}),` des Providers ausgewählt werden.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token string`,children:`"en"`}),` formats`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`clock`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`format`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`clock`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Ohne Render-Funktion verwendet die Komponente die `,n.jsx(r.code,{children:`textComponent`}),` des Providers
(oder ein React-Fragment). Sie aktualisiert sich, wenn sich das Gebietsschema oder die Formate ändern.
Native Unterstützung für `,n.jsx(r.code,{children:`Intl.DurationFormat`}),` oder das
`,n.jsxs(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[n.jsx(r.code,{children:`@formatjs/intl-durationformat`}),`-Polyfill`]}),`
ist erforderlich.`]}),`
`,n.jsxs(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Ruft `,n.jsx(r.a,{href:`./api#formatdurationtoparts`,children:n.jsx(r.code,{children:`formatDurationToParts`})}),` mit denselben Props
wie `,n.jsx(r.code,{children:`FormattedDuration`}),` auf. Eine Funktion als Kind ist erforderlich und erhält
lokalisierte Bestandteile einschließlich Metadaten zu den Dauereinheiten für numerische Bestandteile.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parts `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parts`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`map`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`part`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` index`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`type`}),` `,n.jsx(r.span,{className:`token operator`,children:`===`}),` `,n.jsx(r.span,{className:`token string`,children:`'integer'`}),` `,n.jsx(r.span,{className:`token operator`,children:`?`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`b`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`key`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`index`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`value`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),` `,n.jsx(r.span,{className:`token operator`,children:`:`}),` part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`value`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};