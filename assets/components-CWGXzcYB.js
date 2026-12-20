import{n as e,t}from"./index-BXiimBuq.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`React Intl bietet eine Reihe von React-Komponenten, mit denen Sie deklarativ einen i18n-Kontext einrichten sowie Datumsangaben, Zahlen und Zeichenketten für die Darstellung in einer Web-Oberfläche formatieren können. Die Komponenten rendern React-Elemente auf Basis der imperativen `,(0,n.jsx)(r.a,{href:`api`,children:`API`}),` von React Intl.`]}),`
`,(0,n.jsxs)(r.h2,{id:`warum-komponenten`,children:[`Warum Komponenten?`,(0,n.jsx)(r.a,{className:`header-link`,href:`#warum-komponenten`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Abgesehen davon, dass sie eine idiomatische React-Integration der Internationalisierung in eine React-App bieten, haben die `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),`-Komponenten gegenüber der direkten Nutzung der imperativen API weitere Vorteile:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Sie rendern React-Elemente, die sich nahtlos mit anderen React-Komponenten kombinieren lassen.`}),`
`,(0,n.jsxs)(r.li,{children:[`Sie unterstützen Rich-Text-Formatierung für Zeichenketten und Nachrichten in `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Sie implementieren erweiterte Funktionen wie das automatische Aktualisieren über die Zeit in `,(0,n.jsx)(r.code,{children:`<FormattedRelativeTime>`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Sie stellen TypeScript-Typdefinitionen bereit.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`intlprovider`,children:[`IntlProvider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl nutzt das Provider-Muster, um einen i18n-Kontext auf einen Komponentenbaum zu begrenzen. Dadurch können Konfigurationen wie das aktuelle Gebietsschema und die Menge der übersetzten Zeichenketten/Nachrichten an der Wurzel eines Komponentenbaums bereitgestellt und den `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),`-Komponenten zugänglich gemacht werden. Dies entspricht demselben Konzept, das Flux-Frameworks wie `,(0,n.jsx)(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` verwenden, um innerhalb eines Komponentenbaums Zugriff auf einen Store bereitzustellen.`]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[`Alle Apps, die React Intl verwenden, müssen die Komponente `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` oder `,(0,n.jsx)(r.code,{children:`<RawIntlProvider>`}),` nutzen.`]})}),`
`,(0,n.jsx)(r.p,{children:`Diese Komponente dient dazu, den i18n-Kontext für einen Komponentenbaum einzurichten. Üblicherweise umschließt diese Komponente die Wurzelkomponente einer App, sodass sich die gesamte App im konfigurierten i18n-Kontext befindet. Folgende i18n-Konfigurations-Props können gesetzt werden:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`interface`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlConfig`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  formats`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` MessageFormatElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultFormats`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  textComponent`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ComponentType `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`keyof`}),` React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token constant`,children:`JSX`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntrinsicElements
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  wrapRichTextChunksInFragment`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`boolean`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultRichTextElements`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` FormatXMLElementFn`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),`React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ReactNode`,(0,n.jsx)(r.span,{className:`token operator`,children:`>>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`onError`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`err`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`void`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`locale-formats-and-messages`,children:[`locale, formats, and messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#locale-formats-and-messages`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Das aktuelle Gebietsschema des Nutzers, in dem die App gerendert werden soll. `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` und `,(0,n.jsx)(r.code,{children:`defaultFormats`}),` dienen dagegen als Fallback oder für die Entwicklung und stellen den Standard der App dar. Beachten Sie, dass es kein `,(0,n.jsx)(r.code,{children:`defaultMessages`}),` gibt, da jeder `,(0,n.jsx)(r.a,{href:`#nachrichtendeskriptor`,children:`Nachrichtendeskriptor`}),` eine eigene `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` bereitstellt.`]}),`
`,(0,n.jsxs)(r.h3,{id:`defaultlocale-and-defaultformats`,children:[`defaultLocale and defaultFormats`,(0,n.jsx)(r.a,{className:`header-link`,href:`#defaultlocale-and-defaultformats`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Standard-Gebietsschema und Standardformate für den Fall, dass eine Nachricht nicht übersetzt ist (in `,(0,n.jsx)(r.code,{children:`messages`}),` fehlt). `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` sollte das Gebietsschema sein, in dem die `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`-Werte deklariert sind, damit ein Satz in einem einheitlichen Gebietsschema stimmig bleibt. Ohne `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` oder bei falscher Einstellung kann es vorkommen, dass ein Satz auf Englisch erscheint, ein eingebettetes Datum oder eine Uhrzeit jedoch auf Spanisch formatiert wird.`]}),`
`,(0,n.jsxs)(r.h3,{id:`textcomponent`,children:[`textComponent`,(0,n.jsx)(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ermöglicht die Konfiguration des Standard-Wrappers für die `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),`-Komponenten von React Intl. Wenn nichts angegeben ist, wird `,(0,n.jsx)(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:(0,n.jsx)(r.code,{children:`<React.Fragment>`})}),` verwendet. Vor v3 wurde stattdessen `,(0,n.jsx)(r.code,{children:`span`}),` genutzt; weitere Informationen finden Sie im `,(0,n.jsx)(r.a,{href:`upgrade-guide-3.x`,children:`Migrationsleitfaden`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`onerror`,children:[`onError`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ermöglicht dem Nutzer die Angabe eines eigenen Fehler-Handlers. Standardmäßig werden Fehlermeldungen über `,(0,n.jsx)(r.code,{children:`console.error`}),` protokolliert, sofern `,(0,n.jsx)(r.code,{children:`NODE_ENV`}),` nicht auf `,(0,n.jsx)(r.code,{children:`production`}),` gesetzt ist.`]}),`
`,(0,n.jsxs)(r.h3,{id:`onwarn`,children:[`onWarn`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ermöglicht dem Nutzer die Angabe eines eigenen Warnungs-Handlers. Standardmäßig werden Warnmeldungen über `,(0,n.jsx)(r.code,{children:`console.warn`}),` protokolliert, sofern `,(0,n.jsx)(r.code,{children:`NODE_ENV`}),` nicht auf `,(0,n.jsx)(r.code,{children:`production`}),` gesetzt ist.`]}),`
`,(0,n.jsxs)(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,(0,n.jsx)(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Beim Formatieren von Rich-Text-Nachrichten hat die erzeugte Ausgabe den Typ `,(0,n.jsx)(r.code,{children:`Array<string | React.ReactElement>`}),`, was einen Fehler wegen fehlender Schlüssel auslöst. Diese Option umschließt die Ausgabe mit einem einzelnen `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`, um das zu unterdrücken.`]}),`
`,(0,n.jsxs)(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,(0,n.jsx)(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Eine Zuordnung von Tags zu Rich-Text-Formatierungsfunktionen. Dies bietet eine zentrale Möglichkeit, gängige Tags wie `,(0,n.jsx)(r.code,{children:`<b>`}),`, `,(0,n.jsx)(r.code,{children:`<p>`}),` ... zu formatieren oder ein bestimmtes Design-System in der Codebasis durchzusetzen (z. B. standardisierte `,(0,n.jsx)(r.code,{children:`<a>`}),` oder `,(0,n.jsx)(r.code,{children:`<button>`}),` ...). Weitere Hintergründe finden Sie unter `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Konfigurations-Props werden mit den komponentenspezifischen Props von `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` kombiniert:`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Schließlich `,(0,n.jsx)(r.em,{children:`müssen`}),` Kindelemente an `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` übergeben werden.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`App`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDate`})]}),`
`]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`year`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`numeric`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`month`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`long`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`day`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`numeric`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`weekday`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`long`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactDOM`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`render`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`locale`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token dom variable`,children:`navigator`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`language`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`App`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`importantDate`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1459913574887`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token dom variable`,children:`document`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`getElementById`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'container'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Angenommen, `,(0,n.jsx)(r.code,{children:`navigator.language`}),` ist `,(0,n.jsx)(r.code,{children:`"fr"`}),`:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Dies ist das zugrunde liegende `,(0,n.jsx)(r.code,{children:`React.Context.Provider`}),`-Objekt, das `,(0,n.jsx)(r.code,{children:`IntlProvider`}),` verwendet. Es kann in Verbindung mit `,(0,n.jsx)(r.code,{children:`createIntl`}),` genutzt werden:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// This is optional but highly recommended`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// since it prevents memory leak`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` cache `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntlCache`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fr-FR'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` cache`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Pass it to IntlProvider`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`foo`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddate`,children:[`FormattedDate`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddate`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Datums-/Zeit-, Parts- und Bereichskomponenten akzeptieren `,(0,n.jsx)(r.a,{href:`./api#temporal-eingaben`,children:`Temporal-Eingaben`}),`,
sofern der Laufzeit-Formatierer diese unterstützt.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die APIs `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdate`,children:(0,n.jsx)(r.code,{children:`formatDate`})}),` und `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` und verfügt über `,(0,n.jsx)(r.code,{children:`props`}),`, die den oben genannten `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` entsprechen.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Standardmäßig rendert `,(0,n.jsx)(r.code,{children:`<FormattedDate>`}),` das formatierte Datum in ein `,(0,n.jsx)(r.code,{children:`<React.Fragment>`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel mit Optionen:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Browser-Unterstützung`,children:(0,n.jsxs)(r.p,{children:[`Dies erfordert
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
das in älteren Browsern nicht verfügbar ist. Bitte verwenden Sie unser
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`, wenn Sie diese unterstützen
möchten.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente bietet über `,(0,n.jsx)(r.code,{children:`FormattedDate`}),` hinaus mehr Anpassungsmöglichkeiten, indem eine Children-Funktion Zugriff auf die einzelnen Bestandteile des formatierten Datums erhält. Die verfügbaren Bestandteile sind `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`hier`}),` aufgeführt.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDateParts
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
`,(0,n.jsxs)(r.h2,{id:`formattedtime`,children:[`FormattedTime`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedtime`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die APIs `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formattime`,children:(0,n.jsx)(r.code,{children:`formatTime`})}),` und `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` und verfügt über `,(0,n.jsx)(r.code,{children:`props`}),`, die den oben genannten `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` entsprechen, mit folgenden Standardwerten:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Standardmäßig rendert `,(0,n.jsx)(r.code,{children:`<FormattedTime>`}),` die formatierte Uhrzeit in ein `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Browser-Unterstützung`,children:(0,n.jsxs)(r.p,{children:[`Dies erfordert
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
das in älteren Browsern nicht verfügbar ist. Bitte verwenden Sie unser
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`, wenn Sie diese unterstützen
möchten.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente bietet über `,(0,n.jsx)(r.code,{children:`FormattedTime`}),` hinaus mehr Anpassungsmöglichkeiten, indem eine Children-Funktion Zugriff auf die einzelnen Bestandteile des formatierten Datums erhält. Die verfügbaren Bestandteile sind `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`hier`}),` aufgeführt.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedTimeParts value={new Date(1459832991883)}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedTimeParts>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddatetimerange`,children:[`FormattedDateTimeRange`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddatetimerange`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Browser-Unterstützung`,children:(0,n.jsxs)(r.p,{children:[`Dies erfordert die Stage-3-API
`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`,
die nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die APIs `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:(0,n.jsx)(r.code,{children:`formatDateTimeRange`})}),` und `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` und verfügt über `,(0,n.jsx)(r.code,{children:`props`}),`, die den oben genannten `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` entsprechen.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    from`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    to`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Standardmäßig rendert `,(0,n.jsx)(r.code,{children:`<FormattedDateTimeRange>`}),` die formatierte Zeitspanne in ein `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Browser-Unterstützung`,children:(0,n.jsxs)(r.p,{children:[`Dies erfordert
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`,
das nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:(0,n.jsx)(r.code,{children:`formatRelativeTime`})}),` und verfügt über `,(0,n.jsx)(r.code,{children:`props`}),`, die den folgenden Optionen für relative Zeitformatierung entsprechen:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  numeric`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'always'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'auto'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  style`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Prop-Typen:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    unit`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Unit`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Standardmäßig rendert `,(0,n.jsx)(r.code,{children:`<FormattedRelativeTime>`}),` die formatierte relative Zeit in ein `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,(0,n.jsx)(i,{type:`info`,title:`Maximales Intervall`,children:(0,n.jsxs)(r.p,{children:[`Sie können das maximale Intervall, in dem die Komponente neu gerendert wird,
über `,(0,n.jsx)(r.code,{children:`updateIntervalInSeconds`}),` anpassen. Ein als falsch ausgewerteter Wert
deaktiviert die automatische Aktualisierung. Die Aktualisierung ist
intelligent und plant die nächste Aktualisierung für den nächsten
`,(0,n.jsx)(r.em,{children:`interessanten Zeitpunkt`}),`.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ein `,(0,n.jsx)(r.em,{children:`interessanter Zeitpunkt`}),` ist definiert als der nächste ganzzahlige `,(0,n.jsx)(r.code,{children:`value`}),` für die jeweilige `,(0,n.jsx)(r.code,{children:`unit`}),`. Zum Beispiel:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Die Komponente rendert zunächst `,(0,n.jsx)(r.code,{children:`59 seconds ago`}),` und nach 1 Sekunde `,(0,n.jsx)(r.code,{children:`1 minute ago`}),`. Erst nach einer weiteren vollen Minute rendert sie `,(0,n.jsx)(r.code,{children:`2 minutes ago`}),`. Es wird nicht versucht, `,(0,n.jsx)(r.code,{children:`1.2 minutes ago`}),` zu rendern.`]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Einschränkung`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`updateIntervalInSeconds`}),` kann nicht für eine `,(0,n.jsx)(r.code,{children:`unit`}),` aktiviert werden, die
länger als `,(0,n.jsx)(r.code,{children:`hour`}),` ist (also nicht für `,(0,n.jsx)(r.code,{children:`day`}),`, `,(0,n.jsx)(r.code,{children:`week`}),`, `,(0,n.jsx)(r.code,{children:`quarter`}),`, `,(0,n.jsx)(r.code,{children:`year`}),`). Das
liegt vor allem daran, dass es nicht sinnvoll ist, ein Timeout in Tagen
(`,(0,n.jsx)(r.code,{children:`day`}),`) zu planen, und die Anzahl der `,(0,n.jsx)(r.code,{children:`ms`}),` in einem Tag größer ist als das
maximale Timeout, das `,(0,n.jsx)(r.code,{children:`setTimeout`}),` akzeptiert.`]})}),`
`,(0,n.jsxs)(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die APIs `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatnumber`,children:(0,n.jsx)(r.code,{children:`formatNumber`})}),` und `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` und verfügt über `,(0,n.jsx)(r.code,{children:`props`}),`, die `,(0,n.jsx)(r.code,{children:`Intl.NumberFormatOptions`}),` entsprechen.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Standardmäßig rendert `,(0,n.jsx)(r.code,{children:`<FormattedNumber>`}),` die formatierte Zahl in ein `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel für die Formatierung von Währungswerten`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`Zahlen mit `,(0,n.jsx)(r.code,{children:`unit`}),` formatieren`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Derzeit ist dies Teil von ES2020 `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),`.
Wir stellen `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`hier`}),` ein Polyfill bereit, und die Typen von `,(0,n.jsx)(r.code,{children:`react-intl`}),` erlauben die Übergabe
einer `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat#unterst%C3%BCtzte-einheiten`,children:`zugelassenen Einheit`}),`. Zum Beispiel:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  style="unit"
  unit="kilobyte"
  unitDisplay="narrow"
/>
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  unit="fahrenheit"
  unitDisplay="long"
  style="unit"
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattednumberparts`,children:[`FormattedNumberParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattednumberparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Browser-Unterstützung`,children:(0,n.jsxs)(r.p,{children:[`Dies erfordert
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`,
das in älteren Browsern nicht verfügbar ist. Bitte verwenden Sie unser
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Polyfill`}),`, wenn Sie diese unterstützen
möchten.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente bietet über `,(0,n.jsx)(r.code,{children:`FormattedNumber`}),` hinaus mehr Anpassungsmöglichkeiten, indem eine Children-Funktion Zugriff auf die einzelnen Bestandteile der formatierten Zahl erhält. Die verfügbaren Bestandteile sind `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`hier`}),` aufgeführt.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumberParts value={1000}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedNumberParts>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedplural`,children:[`FormattedPlural`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedplural`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatplural`,children:(0,n.jsx)(r.code,{children:`formatPlural`})}),` sowie `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:(0,n.jsx)(r.code,{children:`Intl.PluralRules`})}),` und verfügt über `,(0,n.jsx)(r.code,{children:`props`}),`, die `,(0,n.jsx)(r.code,{children:`Intl.PluralRulesOptions`}),` entsprechen.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` PluralFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    other`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    zero`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    one`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    two`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    few`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    many`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedPlural`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Standardmäßig wählt `,(0,n.jsx)(r.code,{children:`<FormattedPlural>`}),` eine `,(0,n.jsx)(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`Pluralkategorie`}),` (`,(0,n.jsx)(r.code,{children:`zero`}),`, `,(0,n.jsx)(r.code,{children:`one`}),`, `,(0,n.jsx)(r.code,{children:`two`}),`, `,(0,n.jsx)(r.code,{children:`few`}),`, `,(0,n.jsx)(r.code,{children:`many`}),` oder `,(0,n.jsx)(r.code,{children:`other`}),`) aus und rendert das zugehörige React-Element in ein `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen) oder eine Funktion als Kind übergeben.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedlist`,children:[`FormattedList`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Browser-Unterstützung`,children:(0,n.jsxs)(r.p,{children:[`Dies erfordert
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
das nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatlist`,children:(0,n.jsx)(r.code,{children:`formatList`})}),` und `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Ihre Props entsprechen `,(0,n.jsx)(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`React`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsxs)(r.p,{children:[`Wenn das Gebietsschema `,(0,n.jsx)(r.code,{children:`en`}),` ist:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Browser-Unterstützung`,children:(0,n.jsxs)(r.p,{children:[`Dies erfordert
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
das nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#intlshape`,children:(0,n.jsx)(r.code,{children:`formatListToParts`})}),` und `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Ihre Props entsprechen `,(0,n.jsx)(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunks`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Array`}),(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`React`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsxs)(r.p,{children:[`Wenn das Gebietsschema `,(0,n.jsx)(r.code,{children:`en`}),` ist:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedListParts type="conjunction" value={['Me', 'myself', 'I']}>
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
`,(0,n.jsxs)(r.h2,{id:`formatteddisplayname`,children:[`FormattedDisplayName`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddisplayname`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`Browser-Unterstützung`,children:(0,n.jsxs)(r.p,{children:[`Dies erfordert
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`,
das nur eingeschränkte Browser-Unterstützung hat. Bitte verwenden Sie unser
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Polyfill`}),`, wenn Sie diese Browser
unterstützen möchten.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:(0,n.jsx)(r.code,{children:`formatDisplayName`})}),` und `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:(0,n.jsx)(r.code,{children:`Intl.DisplayNames`})}),`
und verfügt über `,(0,n.jsx)(r.code,{children:`props`}),`, die `,(0,n.jsx)(r.code,{children:`DisplayNameOptions`}),` entsprechen. Möglicherweise benötigen Sie ein `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Polyfill`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsxs)(r.p,{children:[`Wenn das Gebietsschema `,(0,n.jsx)(r.code,{children:`en`}),` ist:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Diese Komponente verwendet die API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatmessage`,children:(0,n.jsx)(r.code,{children:`formatMessage`})}),` und verfügt über `,(0,n.jsx)(r.code,{children:`props`}),`, die einem `,(0,n.jsx)(r.a,{href:`#nachrichtendeskriptor`,children:`Nachrichtendeskriptor`}),` entsprechen.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    values`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` object`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    tagName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunks`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`nachrichtensyntax`,children:[`Nachrichtensyntax`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichtensyntax`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Die Formatierung von Zeichenketten/Nachrichten ist eine zentrale Funktion von React Intl und baut auf `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU Message Formatting`}),` unter Verwendung der `,(0,n.jsx)(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`ICU-Nachrichtensyntax`}),` auf. Mit dieser Nachrichtensyntax lassen sich sowohl einfache als auch komplexe Nachrichten definieren, übersetzen und zur Laufzeit formatieren.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Einfache Nachricht:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Komplexe Nachricht:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    =0 {no items}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    one {# item}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    other {# items}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Siehe:`}),` Den `,(0,n.jsx)(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`Leitfaden zur Nachrichtensyntax`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`nachrichtendeskriptor`,children:[`Nachrichtendeskriptor`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nachrichtendeskriptor`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl nutzt das Konzept des Nachrichtendeskriptors (Message Descriptor), um die Standardnachrichten/-zeichenketten Ihrer App zu definieren. `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` verfügt über Props, die einem Nachrichtendeskriptor entsprechen. Nachrichtendeskriptoren eignen sich hervorragend dafür, die nötigen Daten für die Übersetzung der Zeichenketten/Nachrichten bereitzustellen, und enthalten die folgenden Eigenschaften:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`id`}),`:`]}),` Ein eindeutiger, stabiler Bezeichner für die Nachricht`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`description`}),`:`]}),` Kontext für den Übersetzer zur Verwendung in der Benutzeroberfläche`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`defaultMessage`}),`:`]}),` Die Standardnachricht (wahrscheinlich auf Englisch)`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  id`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  description`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(i,{type:`info`,title:`Nachrichtendeskriptoren kompilieren`,children:(0,n.jsxs)(r.p,{children:[`Die Pakete `,(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),` und
`,(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),` können verwendet
werden, um Nachrichtendeskriptoren in JavaScript-Quelldateien zur
Performance-Steigerung in einen AST zu kompilieren.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`fallbacks-bei-der-nachrichtenformatierung`,children:[`Fallbacks bei der Nachrichtenformatierung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fallbacks-bei-der-nachrichtenformatierung`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Die APIs zur Nachrichtenformatierung bieten umfangreiche Fallbacks für häufige Fehlerfälle beim Formatieren; zumindest sollte immer eine nicht leere Zeichenkette zurückgegeben werden. Der Fallback-Algorithmus bei der Nachrichtenformatierung lautet wie folgt:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Nachschlagen und Formatieren der übersetzten Nachricht unter `,(0,n.jsx)(r.code,{children:`id`}),`, die an `,(0,n.jsx)(r.a,{href:`#intlprovider`,children:(0,n.jsx)(r.code,{children:`<IntlProvider>`})}),` übergeben wurde.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Fallback auf das Formatieren von `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Fallback auf den Quelltext der übersetzten Nachricht unter `,(0,n.jsx)(r.code,{children:`id`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Fallback auf den Quelltext von `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Fallback auf die wörtliche Nachrichten-`,(0,n.jsx)(r.code,{children:`id`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`verwendung`,children:[`Verwendung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#verwendung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Standardmäßig rendert `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` die formatierte Zeichenkette in ein `,(0,n.jsx)(r.code,{children:`<React.Fragment>`}),`. Wenn Sie das Rendering anpassen möchten, können Sie die Komponente entweder in ein anderes React-Element einbetten (empfohlen), einen anderen `,(0,n.jsx)(r.code,{children:`tagName`}),` angeben (z. B. `,(0,n.jsx)(r.code,{children:`'div'`}),`) oder eine Funktion als Kind übergeben.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Beispiel:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Beispiel:`}),` Funktion als Kind`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,(0,n.jsx)(i,{type:`info`,title:`Einfache Nachricht`,children:(0,n.jsxs)(r.p,{children:[`Nachrichten können einfache Zeichenketten `,(0,n.jsx)(r.em,{children:`ohne`}),` Platzhalter sein, und das ist
die häufigste Art von Nachricht. Dieser Fall ist stark optimiert, profitiert
aber dennoch vom
`,(0,n.jsx)(r.a,{href:`#fallbacks-bei-der-nachrichtenformatierung`,children:`Fallback-Verfahren`}),`.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`rich-text-formatierung`,children:[`Rich-Text-Formatierung`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rich-text-formatierung`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Bei typisierten Deskriptoren leitet ein `,(0,n.jsx)(r.code,{children:`MessageTag`}),`-Vertrag den Callback-Parameter als
`,(0,n.jsx)(r.code,{children:`React.ReactNode[]`}),` ab; eine manuelle Typannotation am Callback ist nicht erforderlich:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` greeting `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'greeting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello <b>world</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`Greeting`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsxs)(r.span,{className:`token spread`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`greeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`values`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` unterstützt außerdem Rich-Text-Formatierung, indem ein XML-Tag in der Nachricht angegeben und dieses Tag in der `,(0,n.jsx)(r.code,{children:`values`}),`-Prop aufgelöst wird. Hier ein Beispiel:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, <b>Eric</b> {icon}"
  values={{
    b: chunks => <b>{chunks}</b>,
    icon: <svg />,
  }}
/>
`})}),`
`,(0,n.jsx)(r.p,{children:`Durch das Einbetten von XML-Tags möchten wir sicherstellen, dass Kontextinformationen nicht verloren gehen, wenn ein Teil der Zeichenkette gestylt werden muss. In einem komplexeren Beispiel wie:`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        class="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong class="important">{chunks}</strong>,
  }}
/>
`})}),`
`,(0,n.jsxs)(r.h3,{id:`funktion-als-kind`,children:[`Funktion als Kind`,(0,n.jsx)(r.a,{className:`header-link`,href:`#funktion-als-kind`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Da die Rich-Text-Formatierung das Einbetten eines `,(0,n.jsx)(r.code,{children:`ReactElement`}),` ermöglicht, erhält die Funktion beim Einsatz als Kind die formatierten Nachrichten-Chunks als einzelnen Parameter.`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        class="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong class="important">{chunks}</strong>,
  }}
>
  {chunks => <h2>{chunks}</h2>}
</FormattedMessage>
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Der gesamte Rich Text wird zusammen übersetzt, was zu einer höheren Übersetzungsqualität führt. Dies schafft zudem Funktionsparität mit anderen Übersetzungsbibliotheken wie `,(0,n.jsx)(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),` von Mozilla (mit dem `,(0,n.jsx)(r.code,{children:`overlays`}),`-Konzept).`]}),`
`,(0,n.jsxs)(r.p,{children:[`Eine Erweiterung dieses Ansatzes ermöglicht es Nutzern außerdem, perspektivisch weitere Rich-Text-Formate wie `,(0,n.jsx)(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),` zu verwenden.`]}),`
`,(0,n.jsxs)(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Rendert eine Zeitdauer mit `,(0,n.jsx)(r.a,{href:`./api#formatduration`,children:(0,n.jsx)(r.code,{children:`formatDuration`})}),`. Der Wert in `,(0,n.jsx)(r.code,{children:`value`}),`
ist ein Objekt mit Dauereinheiten. Formatierungsoptionen können als Props übergeben
oder über `,(0,n.jsx)(r.code,{children:`format`}),` aus `,(0,n.jsx)(r.code,{children:`formats.duration`}),` des Providers ausgewählt werden.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token string`,children:`"en"`}),` formats`,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`clock`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`style`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`hours`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`format`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`clock`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` seconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`42`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsxs)(r.span,{className:`token special-attr`,children:[(0,n.jsx)(r.span,{className:`token attr-name`,children:`style`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),(0,n.jsx)(r.span,{className:`token value css language-css`,children:`long`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ohne Render-Funktion verwendet die Komponente die `,(0,n.jsx)(r.code,{children:`textComponent`}),` des Providers
(oder ein React-Fragment). Sie aktualisiert sich, wenn sich das Gebietsschema oder die Formate ändern.
Native Unterstützung für `,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),` oder das
`,(0,n.jsxs)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-durationformat`}),`-Polyfill`]}),`
ist erforderlich.`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ruft `,(0,n.jsx)(r.a,{href:`./api#formatdurationtoparts`,children:(0,n.jsx)(r.code,{children:`formatDurationToParts`})}),` mit denselben Props
wie `,(0,n.jsx)(r.code,{children:`FormattedDuration`}),` auf. Eine Funktion als Kind ist erforderlich und erhält
lokalisierte Bestandteile einschließlich Metadaten zu den Dauereinheiten für numerische Bestandteile.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` seconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`42`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsxs)(r.span,{className:`token special-attr`,children:[(0,n.jsx)(r.span,{className:`token attr-name`,children:`style`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),(0,n.jsx)(r.span,{className:`token value css language-css`,children:`long`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parts `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`span`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`      `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`map`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` index`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`===`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'integer'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`b`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`key`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`index`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`value`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`b`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`value`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`span`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};