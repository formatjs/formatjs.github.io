import{n as e,t}from"./index-DOCHo_-W.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`React Intl propose un ensemble de composants React qui offrent une manière déclarative de mettre en place un contexte i18n et de formater des dates, des nombres et des chaînes à afficher dans une interface web. Ces composants rendent des éléments React en s'appuyant sur l'`,(0,n.jsx)(r.a,{href:`api`,children:`API`}),` impérative de React Intl.`]}),`
`,(0,n.jsxs)(r.h2,{id:`pourquoi-des-composants-`,children:[`Pourquoi des composants ?`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pourquoi-des-composants-`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Au-delà d'une manière idiomatique d'intégrer l'internationalisation dans une application React, les composants `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),` présentent des avantages par rapport à l'utilisation systématique de l'API impérative :`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Ils rendent des éléments React qui se combinent naturellement avec d'autres composants React.`}),`
`,(0,n.jsxs)(r.li,{children:[`Ils prennent en charge le formatage de chaînes et de messages en texte enrichi dans `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Ils implémentent des fonctionnalités avancées comme la mise à jour au fil du temps de `,(0,n.jsx)(r.code,{children:`<FormattedRelativeTime>`}),`.`]}),`
`,(0,n.jsx)(r.li,{children:`Ils fournissent des définitions de types TypeScript.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`intlprovider`,children:[`IntlProvider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl utilise le patron provider pour limiter un contexte i18n à un arbre de composants. Cela permet de fournir une configuration, comme la locale courante et l'ensemble des chaînes et messages traduits, à la racine d'un arbre de composants et de la rendre disponible pour les composants `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),`. C'est le même principe que celui utilisé par les frameworks Flux comme `,(0,n.jsx)(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` pour donner accès à un store au sein d'un arbre de composants.`]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[`Toutes les applications utilisant React Intl doivent utiliser le composant `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` ou `,(0,n.jsx)(r.code,{children:`<RawIntlProvider>`}),`.`]})}),`
`,(0,n.jsx)(r.p,{children:`Ce composant sert à mettre en place le contexte i18n d'un arbre. En général, il enveloppe le composant racine d'une application, afin que toute l'application se trouve dans le contexte i18n configuré. Voici les props de configuration i18n qui peuvent être définies :`}),`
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
`,(0,n.jsxs)(r.h3,{id:`locale-formats-et-messages`,children:[`locale, formats et messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#locale-formats-et-messages`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`La locale courante de l'utilisateur, c'est-à-dire celle dans laquelle l'application doit être rendue. `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` et `,(0,n.jsx)(r.code,{children:`defaultFormats`}),`, eux, servent de valeurs de repli ou pendant le développement, et représentent les valeurs par défaut de l'application. Notez qu'il n'existe pas de `,(0,n.jsx)(r.code,{children:`defaultMessages`}),` : en effet, chaque `,(0,n.jsx)(r.a,{href:`#descripteur-de-message`,children:`descripteur de message`}),` fournit un `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`defaultlocale-et-defaultformats`,children:[`defaultLocale et defaultFormats`,(0,n.jsx)(r.a,{className:`header-link`,href:`#defaultlocale-et-defaultformats`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Locale et formats par défaut utilisés lorsqu'un message n'est pas traduit (absent de `,(0,n.jsx)(r.code,{children:`messages`}),`). `,(0,n.jsx)(r.code,{children:`defaultLocale`}),` doit être la locale dans laquelle les `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` sont déclarés, afin qu'une phrase reste cohérente dans une seule locale. Sans `,(0,n.jsx)(r.code,{children:`defaultLocale`}),`, ou si elle est mal définie, vous risquez de vous retrouver avec une phrase en anglais dont la date ou l'heure intégrée est en espagnol.`]}),`
`,(0,n.jsxs)(r.h3,{id:`textcomponent`,children:[`textComponent`,(0,n.jsx)(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Permet de configurer l'élément enveloppe par défaut des composants `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),` de React Intl. S'il n'est pas spécifié, `,(0,n.jsx)(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:(0,n.jsx)(r.code,{children:`<React.Fragment>`})}),` est utilisé. Avant la V3, c'était `,(0,n.jsx)(r.code,{children:`span`}),` qui était utilisé ; consultez le `,(0,n.jsx)(r.a,{href:`upgrade-guide-3.x`,children:`guide de migration`}),` pour plus d'informations.`]}),`
`,(0,n.jsxs)(r.h3,{id:`onerror`,children:[`onError`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Permet de fournir un gestionnaire d'erreurs personnalisé. Par défaut, les messages d'erreur sont journalisés avec `,(0,n.jsx)(r.code,{children:`console.error`}),` si `,(0,n.jsx)(r.code,{children:`NODE_ENV`}),` n'est pas défini à `,(0,n.jsx)(r.code,{children:`production`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`onwarn`,children:[`onWarn`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Permet de fournir un gestionnaire d'avertissements personnalisé. Par défaut, les messages d'avertissement sont journalisés avec `,(0,n.jsx)(r.code,{children:`console.warn`}),` si `,(0,n.jsx)(r.code,{children:`NODE_ENV`}),` n'est pas défini à `,(0,n.jsx)(r.code,{children:`production`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,(0,n.jsx)(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Lors du formatage d'un message en texte enrichi, le résultat produit est de type `,(0,n.jsx)(r.code,{children:`Array<string | React.ReactElement>`}),`, ce qui déclenche une erreur de clé. Cette option enveloppe le résultat dans un unique `,(0,n.jsx)(r.code,{children:`React.Fragment`}),` pour l'éviter.`]}),`
`,(0,n.jsxs)(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,(0,n.jsx)(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Un objet associant chaque balise à une fonction de formatage de texte enrichi. Il permet de centraliser le formatage des balises courantes comme `,(0,n.jsx)(r.code,{children:`<b>`}),`, `,(0,n.jsx)(r.code,{children:`<p>`}),`... ou d'imposer un certain Design System dans le code (par exemple des `,(0,n.jsx)(r.code,{children:`<a>`}),` ou `,(0,n.jsx)(r.code,{children:`<button>`}),` standardisés...). Consultez `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),` pour plus de contexte.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Ces props de configuration s'ajoutent aux props propres au composant `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` :`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Enfin, des éléments enfants `,(0,n.jsx)(r.em,{children:`doivent`}),` être fournis à `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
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
`,(0,n.jsxs)(r.p,{children:[`En supposant que `,(0,n.jsx)(r.code,{children:`navigator.language`}),` vaut `,(0,n.jsx)(r.code,{children:`"fr"`}),` :`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Il s'agit de l'objet `,(0,n.jsx)(r.code,{children:`React.Context.Provider`}),` sous-jacent utilisé par `,(0,n.jsx)(r.code,{children:`IntlProvider`}),`. Il peut être utilisé conjointement avec `,(0,n.jsx)(r.code,{children:`createIntl`}),` :`]}),`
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
`,(0,n.jsxs)(r.p,{children:[`Les composants de date et d'heure, de parties et de plages acceptent les `,(0,n.jsx)(r.a,{href:`./api#entr%C3%A9es-temporal`,children:`entrées Temporal`}),`
lorsque le formateur du runtime les prend en charge.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise les API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdate`,children:(0,n.jsx)(r.code,{children:`formatDate`})}),` et `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),`, et ses `,(0,n.jsx)(r.code,{children:`props`}),` correspondent aux `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` indiquées ci-dessus.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Par défaut, `,(0,n.jsx)(r.code,{children:`<FormattedDate>`}),` rend la date formatée dans un `,(0,n.jsx)(r.code,{children:`<React.Fragment>`}),`. Si vous devez personnaliser le rendu, vous pouvez soit l'envelopper dans un autre élément React (recommandé), soit passer une fonction comme enfant.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple avec options :`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`prise en charge des navigateurs`,children:(0,n.jsxs)(r.p,{children:[`Ce composant nécessite
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
qui n'est pas disponible dans les navigateurs plus anciens. Utilisez notre
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` si vous prévoyez de les
prendre en charge.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant offre davantage de personnalisation que `,(0,n.jsx)(r.code,{children:`FormattedDate`}),` en donnant à la fonction enfant accès aux parties sous-jacentes de la date formatée. Les parties disponibles sont listées `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`ici`})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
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
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise les API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formattime`,children:(0,n.jsx)(r.code,{children:`formatTime`})}),` et `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),`, et ses `,(0,n.jsx)(r.code,{children:`props`}),` correspondent aux `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` indiquées ci-dessus, avec les valeurs par défaut suivantes :`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Par défaut, `,(0,n.jsx)(r.code,{children:`<FormattedTime>`}),` rend l'heure formatée dans un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si vous devez personnaliser le rendu, vous pouvez soit l'envelopper dans un autre élément React (recommandé), soit passer une fonction comme enfant.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`prise en charge des navigateurs`,children:(0,n.jsxs)(r.p,{children:[`Ce composant nécessite
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`,
qui n'est pas disponible dans les navigateurs plus anciens. Utilisez notre
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` si vous prévoyez de les
prendre en charge.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant offre davantage de personnalisation que `,(0,n.jsx)(r.code,{children:`FormattedTime`}),` en donnant à la fonction enfant accès aux parties sous-jacentes de la date formatée. Les parties disponibles sont listées `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`ici`})]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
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
`,(0,n.jsx)(i,{type:`caution`,title:`prise en charge des navigateurs`,children:(0,n.jsxs)(r.p,{children:[`Ce composant nécessite l'API de stage 3
`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`,
dont la prise en charge par les navigateurs est limitée. Utilisez notre
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`polyfill`}),` si vous prévoyez de les
prendre en charge.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise les API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:(0,n.jsx)(r.code,{children:`formatDateTimeRange`})}),` et `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),`, et ses `,(0,n.jsx)(r.code,{children:`props`}),` correspondent aux `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` indiquées ci-dessus`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    from`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    to`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Par défaut, `,(0,n.jsx)(r.code,{children:`<FormattedDateTimeRange>`}),` rend l'heure formatée dans un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si vous devez personnaliser le rendu, vous pouvez soit l'envelopper dans un autre élément React (recommandé), soit passer une fonction comme enfant.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`prise en charge des navigateurs`,children:(0,n.jsxs)(r.p,{children:[`Ce composant nécessite
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`,
dont la prise en charge par les navigateurs est limitée. Utilisez notre
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`polyfill`}),` si vous prévoyez de les
prendre en charge.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise l'API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:(0,n.jsx)(r.code,{children:`formatRelativeTime`})}),`, et ses `,(0,n.jsx)(r.code,{children:`props`}),` correspondent aux options de formatage relatif suivantes :`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  numeric`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'always'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'auto'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  style`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Types des props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    unit`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Unit`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Par défaut, `,(0,n.jsx)(r.code,{children:`<FormattedRelativeTime>`}),` rend le temps relatif formaté dans un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si vous devez personnaliser le rendu, vous pouvez soit l'envelopper dans un autre élément React (recommandé), soit passer une fonction comme enfant.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,(0,n.jsx)(i,{type:`info`,title:`intervalle maximal`,children:(0,n.jsxs)(r.p,{children:[`Vous pouvez ajuster l'intervalle maximal au bout duquel le composant effectue
un nouveau rendu en définissant `,(0,n.jsx)(r.code,{children:`updateIntervalInSeconds`}),`. Une valeur falsy
désactive la mise à jour automatique. La mise à jour est intelligente : elle
planifie la prochaine mise à jour au prochain `,(0,n.jsx)(r.em,{children:`moment intéressant`}),`.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Un `,(0,n.jsx)(r.em,{children:`moment intéressant`}),` correspond à la prochaine `,(0,n.jsx)(r.code,{children:`value`}),` non fractionnaire pour cette `,(0,n.jsx)(r.code,{children:`unit`}),`. Par exemple :`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant affiche d'abord `,(0,n.jsx)(r.code,{children:`59 seconds ago`}),`, puis au bout d'une seconde `,(0,n.jsx)(r.code,{children:`1 minute ago`}),`, et n'effectue plus de nouveau rendu avant qu'une minute complète se soit écoulée, où il affichera `,(0,n.jsx)(r.code,{children:`2 minutes ago`}),`. Il n'essaiera jamais d'afficher `,(0,n.jsx)(r.code,{children:`1.2 minutes ago`}),`.`]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`limitation`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`updateIntervalInSeconds`}),` ne peut pas être activé pour une `,(0,n.jsx)(r.code,{children:`unit`}),` plus longue
que `,(0,n.jsx)(r.code,{children:`hour`}),` (donc pas pour `,(0,n.jsx)(r.code,{children:`day`}),`, `,(0,n.jsx)(r.code,{children:`week`}),`, `,(0,n.jsx)(r.code,{children:`quarter`}),`, `,(0,n.jsx)(r.code,{children:`year`}),`). C'est
principalement parce qu'il n'est pas pertinent de planifier un délai en
`,(0,n.jsx)(r.code,{children:`day`}),`s, et que le nombre de `,(0,n.jsx)(r.code,{children:`ms`}),` dans une journée dépasse le délai maximal
accepté par `,(0,n.jsx)(r.code,{children:`setTimeout`}),`.`]})}),`
`,(0,n.jsxs)(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise les API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatnumber`,children:(0,n.jsx)(r.code,{children:`formatNumber`})}),` et `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),`, et ses `,(0,n.jsx)(r.code,{children:`props`}),` correspondent à `,(0,n.jsx)(r.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Par défaut, `,(0,n.jsx)(r.code,{children:`<FormattedNumber>`}),` rend le nombre formaté dans un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si vous devez personnaliser le rendu, vous pouvez soit l'envelopper dans un autre élément React (recommandé), soit passer une fonction comme enfant.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple de formatage de valeurs monétaires`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`Formater un nombre avec `,(0,n.jsx)(r.code,{children:`unit`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Cette fonctionnalité fait actuellement partie de `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),` d'ES2020.
Nous fournissons un polyfill `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`ici`}),`, et les types de `,(0,n.jsx)(r.code,{children:`react-intl`}),` permettent de passer
une `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat#unit%C3%A9s-prises-en-charge`,children:`unité autorisée`}),`. Par exemple :`]}),`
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
`,(0,n.jsx)(i,{type:`caution`,title:`prise en charge des navigateurs`,children:(0,n.jsxs)(r.p,{children:[`Ce composant nécessite
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`,
qui n'est pas disponible dans les navigateurs plus anciens. Utilisez notre
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`polyfill`}),` si vous prévoyez de les prendre
en charge.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant offre davantage de personnalisation que `,(0,n.jsx)(r.code,{children:`FormattedNumber`}),` en donnant à la fonction enfant accès aux parties sous-jacentes du nombre formaté. Les parties disponibles sont listées `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`ici`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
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
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise l'API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatplural`,children:(0,n.jsx)(r.code,{children:`formatPlural`})}),` et `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:(0,n.jsx)(r.code,{children:`Intl.PluralRules`})}),`, et ses `,(0,n.jsx)(r.code,{children:`props`}),` correspondent à `,(0,n.jsx)(r.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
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
`,(0,n.jsxs)(r.p,{children:[`Par défaut, `,(0,n.jsx)(r.code,{children:`<FormattedPlural>`}),` sélectionne une `,(0,n.jsx)(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`catégorie de pluriel`}),` (`,(0,n.jsx)(r.code,{children:`zero`}),`, `,(0,n.jsx)(r.code,{children:`one`}),`, `,(0,n.jsx)(r.code,{children:`two`}),`, `,(0,n.jsx)(r.code,{children:`few`}),`, `,(0,n.jsx)(r.code,{children:`many`}),` ou `,(0,n.jsx)(r.code,{children:`other`}),`) et rend l'élément React correspondant dans un `,(0,n.jsx)(r.code,{children:`React.Fragment`}),`. Si vous devez personnaliser le rendu, vous pouvez soit l'envelopper dans un autre élément React (recommandé), soit passer une fonction comme enfant.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedlist`,children:[`FormattedList`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`prise en charge des navigateurs`,children:(0,n.jsxs)(r.p,{children:[`Ce composant nécessite
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
dont la prise en charge par les navigateurs est limitée. Utilisez notre
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`polyfill`}),` si vous prévoyez de les prendre en
charge.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise l'API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatlist`,children:(0,n.jsx)(r.code,{children:`formatList`})}),` et `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Ses props correspondent à `,(0,n.jsx)(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`React`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsxs)(r.p,{children:[`Lorsque la locale est `,(0,n.jsx)(r.code,{children:`en`}),` :`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`prise en charge des navigateurs`,children:(0,n.jsxs)(r.p,{children:[`Ce composant nécessite
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`,
dont la prise en charge par les navigateurs est limitée. Utilisez notre
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`polyfill`}),` si vous prévoyez de les prendre en
charge.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise l'API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#intlshape`,children:(0,n.jsx)(r.code,{children:`formatListToParts`})}),` et `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`. Ses props correspondent à `,(0,n.jsx)(r.code,{children:`Intl.ListFormatOptions`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunks`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Array`}),(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`React`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsxs)(r.p,{children:[`Lorsque la locale est `,(0,n.jsx)(r.code,{children:`en`}),` :`]}),`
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
`,(0,n.jsx)(i,{type:`caution`,title:`prise en charge des navigateurs`,children:(0,n.jsxs)(r.p,{children:[`Ce composant nécessite
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`,
dont la prise en charge par les navigateurs est limitée. Utilisez notre
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`polyfill`}),` si vous prévoyez de les prendre
en charge.`]})}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:(0,n.jsx)(r.code,{children:`formatDisplayName`})}),` et `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:(0,n.jsx)(r.code,{children:`Intl.DisplayNames`})}),`,
et ses `,(0,n.jsx)(r.code,{children:`props`}),` correspondent à `,(0,n.jsx)(r.code,{children:`DisplayNameOptions`}),`. Vous aurez peut-être besoin d'un `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`polyfill`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsxs)(r.p,{children:[`Lorsque la locale est `,(0,n.jsx)(r.code,{children:`en`}),` :`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Ce composant utilise l'API `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatmessage`,children:(0,n.jsx)(r.code,{children:`formatMessage`})}),`, et ses `,(0,n.jsx)(r.code,{children:`props`}),` correspondent à un `,(0,n.jsx)(r.a,{href:`#descripteur-de-message`,children:`descripteur de message`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Props :`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    values`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` object`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    tagName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunks`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`syntaxe-des-messages`,children:[`Syntaxe des messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#syntaxe-des-messages`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Le formatage de chaînes et de messages est une fonctionnalité essentielle de React Intl ; il s'appuie sur `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU Message Formatting`}),` en utilisant la `,(0,n.jsx)(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`syntaxe des messages ICU`}),`. Cette syntaxe permet de définir des messages simples comme complexes, de les traduire, puis de les formater à l'exécution.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Message simple :`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Message complexe :`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    =0 {no items}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    one {# item}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    other {# items}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Voir :`}),` le `,(0,n.jsx)(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`guide de la syntaxe des messages`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`descripteur-de-message`,children:[`Descripteur de message`,(0,n.jsx)(r.a,{className:`header-link`,href:`#descripteur-de-message`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl repose sur la notion de descripteur de message, qui sert à définir les messages et chaînes par défaut de votre application. Les props de `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` correspondent à un descripteur de message. Les descripteurs de message se prêtent très bien à la fourniture des données nécessaires à la traduction des chaînes et messages ; ils contiennent les propriétés suivantes :`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`id`}),` :`]}),` un identifiant unique et stable pour le message`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`description`}),` :`]}),` du contexte destiné au traducteur sur la manière dont le message est utilisé dans l'interface`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`defaultMessage`}),` :`]}),` le message par défaut (probablement en anglais)`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  id`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  description`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(i,{type:`info`,title:`compiler les descripteurs de message`,children:(0,n.jsxs)(r.p,{children:[`Les paquets `,(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),` et
`,(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),` permettent de
compiler en AST les descripteurs de message définis dans les fichiers source
JavaScript, pour de meilleures performances.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`replis-lors-du-formatage-des-messages`,children:[`Replis lors du formatage des messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#replis-lors-du-formatage-des-messages`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Les API de formatage des messages font tout leur possible pour fournir des solutions de repli dans les situations courantes où le formatage échoue ; au minimum, une chaîne non vide doit toujours être renvoyée. Voici l'algorithme de repli du formatage des messages :`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Rechercher et formater le message traduit correspondant à l'`,(0,n.jsx)(r.code,{children:`id`}),`, passé à `,(0,n.jsx)(r.a,{href:`#intlprovider`,children:(0,n.jsx)(r.code,{children:`<IntlProvider>`})}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Se replier sur le formatage du `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Se replier sur la source du message traduit correspondant à l'`,(0,n.jsx)(r.code,{children:`id`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Se replier sur la source du `,(0,n.jsx)(r.code,{children:`defaultMessage`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Se replier sur l'`,(0,n.jsx)(r.code,{children:`id`}),` littéral du message.`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`utilisation`,children:[`Utilisation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#utilisation`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Par défaut, `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` rend la chaîne formatée dans un `,(0,n.jsx)(r.code,{children:`<React.Fragment>`}),`. Si vous devez personnaliser le rendu, vous pouvez l'envelopper dans un autre élément React (recommandé), spécifier un autre `,(0,n.jsx)(r.code,{children:`tagName`}),` (par exemple `,(0,n.jsx)(r.code,{children:`'div'`}),`) ou passer une fonction comme enfant.`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`Exemple :`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`Exemple :`}),` fonction comme enfant`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,(0,n.jsx)(i,{type:`info`,title:`message simple`,children:(0,n.jsxs)(r.p,{children:[`Les messages peuvent être de simples chaînes `,(0,n.jsx)(r.em,{children:`sans`}),` espaces réservés ; c'est
d'ailleurs le type de message le plus courant. Ce cas est fortement optimisé,
tout en bénéficiant de la `,(0,n.jsx)(r.a,{href:`#replis-lors-du-formatage-des-messages`,children:`procédure de
repli`}),`.`]})}),`
`,(0,n.jsxs)(r.h3,{id:`formatage-de-texte-enrichi`,children:[`Formatage de texte enrichi`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatage-de-texte-enrichi`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Pour les descripteurs typés, un contrat `,(0,n.jsx)(r.code,{children:`MessageTag`}),` infère le paramètre du callback comme
`,(0,n.jsx)(r.code,{children:`React.ReactNode[]`}),` ; aucune annotation du callback n'est nécessaire :`]}),`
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
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` prend également en charge le formatage de texte enrichi : il suffit d'indiquer une balise XML dans le message et de résoudre cette balise dans la prop `,(0,n.jsx)(r.code,{children:`values`}),`. Voici un exemple :`]}),`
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
`,(0,n.jsx)(r.p,{children:`En permettant d'intégrer des balises XML, nous voulons nous assurer que les informations de contexte ne sont pas perdues lorsque vous devez styliser une partie de la chaîne. Dans un exemple plus complexe comme :`}),`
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
`,(0,n.jsxs)(r.h3,{id:`fonction-comme-enfant`,children:[`Fonction comme enfant`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fonction-comme-enfant`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Comme le formatage de texte enrichi permet d'intégrer des `,(0,n.jsx)(r.code,{children:`ReactElement`}),`, dans le cas d'une fonction comme enfant, celle-ci reçoit les fragments du message formaté en un seul paramètre.`]}),`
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
`,(0,n.jsxs)(r.p,{children:[`Tout le texte enrichi est traduit d'un seul tenant, ce qui donne un résultat de meilleure qualité. Cela offre aussi la parité fonctionnelle avec d'autres bibliothèques de traduction, comme `,(0,n.jsx)(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),` de Mozilla (avec le concept d'`,(0,n.jsx)(r.code,{children:`overlays`}),`).`]}),`
`,(0,n.jsxs)(r.p,{children:[`Étendre ce mécanisme permet aussi, potentiellement, d'utiliser d'autres formats de texte enrichi, comme `,(0,n.jsx)(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Rend une durée à l'aide de `,(0,n.jsx)(r.a,{href:`./api#formatduration`,children:(0,n.jsx)(r.code,{children:`formatDuration`})}),`. Sa `,(0,n.jsx)(r.code,{children:`value`}),`
est un objet contenant des unités de durée. Les options de formatage peuvent être fournies en
props ou sélectionnées via `,(0,n.jsx)(r.code,{children:`format`}),` parmi les `,(0,n.jsx)(r.code,{children:`formats.duration`}),` du fournisseur.`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token string`,children:`"en"`}),` formats`,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`clock`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`style`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`hours`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`format`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`clock`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` seconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`42`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsxs)(r.span,{className:`token special-attr`,children:[(0,n.jsx)(r.span,{className:`token attr-name`,children:`style`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),(0,n.jsx)(r.span,{className:`token value css language-css`,children:`long`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Sans fonction de rendu, le composant utilise le `,(0,n.jsx)(r.code,{children:`textComponent`}),` du fournisseur
(ou un fragment React). Il se met à jour lorsque la locale ou les formats changent.
La prise en charge native d'`,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),` ou le
`,(0,n.jsxs)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[`polyfill `,(0,n.jsx)(r.code,{children:`@formatjs/intl-durationformat`})]}),`
est requis.`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Appelle `,(0,n.jsx)(r.a,{href:`./api#formatdurationtoparts`,children:(0,n.jsx)(r.code,{children:`formatDurationToParts`})}),` avec les mêmes props
que `,(0,n.jsx)(r.code,{children:`FormattedDuration`}),`. Un enfant de type fonction est obligatoire ; il reçoit les
parties localisées, y compris les métadonnées d'unité de durée des parties numériques.`]}),`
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