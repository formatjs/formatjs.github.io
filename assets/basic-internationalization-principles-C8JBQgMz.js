import{n as e,t}from"./index-CP3Ic-jn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`quest-ce-que-linternationalisation-et-pourquoi-est-ce-important-`,children:[`Qu'est-ce que l'internationalisation et pourquoi est-ce important ?`,(0,n.jsx)(r.a,{className:`header-link`,href:`#quest-ce-que-linternationalisation-et-pourquoi-est-ce-important-`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Un logiciel internationalisé prend en charge les langues et les usages culturels des personnes du monde entier. Le Web touche toutes les régions du globe. Les applications web internationalisées offrent une excellente expérience utilisateur à tous, où qu'ils se trouvent.`}),`
`,(0,n.jsx)(r.p,{children:`Un logiciel localisé s'adapte à une langue et à une culture précises : il traduit le texte dans la langue de l'utilisateur et formate les données conformément à ses attentes. Une application est généralement localisée pour un petit ensemble de locales.`}),`
`,(0,n.jsxs)(r.p,{children:[`La `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402`,children:`spécification d'internationalisation JavaScript ECMA-402`}),` en propose une excellente vue d'ensemble.`]}),`
`,(0,n.jsxs)(r.h2,{id:`locales--langue-et-région`,children:[`Locales : langue et région`,(0,n.jsx)(r.a,{className:`header-link`,href:`#locales--langue-et-région`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Une « locale » désigne les attentes linguistiques et culturelles propres à une région. Elle est représentée par un « code de locale » défini dans `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Ce code se compose de plusieurs parties séparées par des traits d'union (-). La première partie est une courte chaîne représentant la langue. La deuxième partie, facultative, est une courte chaîne représentant la région. Diverses extensions et variantes peuvent en outre être spécifiées.`}),`
`,(0,n.jsxs)(r.p,{children:[`Pour savoir comment choisir les bons composants de locale, consultez l'`,(0,n.jsx)(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`article du W3C sur le choix des étiquettes de langue`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`En général, les applications web sont localisées uniquement par langue ou par combinaison langue-région. Voici des exemples de tels codes de locale :`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en`}),` pour l'anglais`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-US`}),` pour l'anglais tel qu'il est parlé aux États-Unis`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-GB`}),` pour l'anglais tel qu'il est parlé au Royaume-Uni`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`es-AR`}),` pour l'espagnol tel qu'il est parlé en Argentine`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-001`}),` pour l'arabe tel qu'il est parlé dans le monde entier`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-AE`}),` pour l'arabe tel qu'il est parlé aux Émirats arabes unis`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`La plupart des applications internationalisées ne prennent en charge qu'une courte liste de locales.`}),`
`,(0,n.jsxs)(r.h2,{id:`traduire-les-chaînes`,children:[`Traduire les chaînes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#traduire-les-chaînes`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Votre application contient probablement du texte rédigé dans une langue naturelle, comme l'anglais ou le japonais. Pour prendre en charge d'autres locales, vous devrez traduire ces chaînes.`}),`
`,(0,n.jsx)(r.p,{children:`FormatJS fournit un mécanisme qui vous permet d'écrire le cœur « logiciel » de votre application sans code spécifique pour les différentes traductions. Les particularités de chaque locale sont encapsulées dans vos chaînes traduites et dans nos bibliothèques.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` messages `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  en`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  fr`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Bonjour {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Nous utilisons la `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`syntaxe ICU Message`}),`, également employée en `,(0,n.jsx)(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`, en C, en PHP et sur diverses autres plateformes.`]}),`
`,(0,n.jsxs)(r.h2,{id:`regrouper-les-chaînes-traduites`,children:[`Regrouper les chaînes traduites`,(0,n.jsx)(r.a,{className:`header-link`,href:`#regrouper-les-chaînes-traduites`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Il est courant d'organiser ses traductions avant tout par locale, car seules les traductions de la locale courante de l'utilisateur sont nécessaires. Nos intégrations avec les moteurs de templates et les bibliothèques de composants sont conçues pour fonctionner avec les traductions d'une seule locale. Si votre application est complexe, vous pouvez subdiviser davantage vos traductions, par exemple par page ou par section du site.`}),`
`,(0,n.jsxs)(r.h2,{id:`structure-du-code`,children:[`Structure du code`,(0,n.jsx)(r.a,{className:`header-link`,href:`#structure-du-code`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Le formatage et la présentation effectifs des données et des chaînes traduites suivent généralement ces étapes :`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Déterminer la locale de l'utilisateur, comme décrit dans le guide des environnements d'exécution.`}),`
`,(0,n.jsxs)(r.li,{children:[`Configurer l'une des intégrations de FormatJS avec les données suivantes :`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`la locale courante de l'utilisateur`}),`
`,(0,n.jsx)(r.li,{children:`les chaînes traduites pour cette locale`}),`
`,(0,n.jsx)(r.li,{children:`éventuellement, des formats personnalisés`}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.li,{children:`Appeler le moteur de templates en lui passant les données à formater.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Pour des conseils pratiques sur la rédaction de messages faciles à traduire, consultez `,(0,n.jsx)(r.a,{href:`/docs/guides/best-practices`,children:`Bonnes pratiques d'internationalisation`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};