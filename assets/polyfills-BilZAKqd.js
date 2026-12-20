import{n as e,t}from"./index-awfBsjAX.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`L'un de nos objectifs est de donner aux développeurs accès aux API Intl ECMA-402 les plus récentes. C'est pourquoi la suite FormatJS propose également plusieurs polyfills de grande qualité, entièrement testés à l'aide de la `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`suite officielle de tests de conformité ECMAScript`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Notre liste actuelle de polyfills comprend :`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),` pour les dates, les heures, les calendriers et les fuseaux horaires`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/polyfills.svg`,alt:`Hiérarchie des polyfills`})}),`
`,(0,n.jsxs)(r.h1,{id:`données-de-locale`,children:[`Données de locale`,(0,n.jsx)(r.a,{className:`header-link`,href:`#données-de-locale`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Les données des polyfills utilisent `,(0,n.jsx)(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),`.
DateTimeFormat, NumberFormat, DisplayNames, ListFormat et RelativeTimeFormat
fournissent 657 fichiers de données de locale. Par rapport à CLDR 48.2, cinq locales ont été ajoutées
et 114 supprimées en amont ; les imports de locales supprimées, comme `,(0,n.jsx)(r.code,{children:`locale-data/aa`}),`,
ne sont plus disponibles. Vérifiez les fichiers de données de locale disponibles lors d'une mise à niveau.
Les noms localisés et les motifs de formatage peuvent également changer d'une version de CLDR à l'autre.`]}),`
`,(0,n.jsx)(r.p,{children:`Les scripts de locale enregistrent leurs données immédiatement si le polyfill est déjà installé,
ou les mettent en attente jusqu'à son installation. Chaque script n'inclut sa charge utile qu'une seule fois et
limite la portée de ses variables temporaires, de sorte que plusieurs scripts de locale peuvent être chargés ensemble.`}),`
`,(0,n.jsxs)(r.h1,{id:`entrées-numériques`,children:[`Entrées numériques`,(0,n.jsx)(r.a,{className:`header-link`,href:`#entrées-numériques`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat, RelativeTimeFormat, les champs de durée et les options numériques utilisent
la conversion Number d'ECMAScript et rejettent les entrées BigInt. Les valeurs formatées par NumberFormat et
PluralRules prennent en charge BigInt grâce à leur conversion distincte en
valeur mathématique.`}),`
`,(0,n.jsxs)(r.h1,{id:`intégration-avec-polyfill-fastlyio`,children:[`Intégration avec polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intégration-avec-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Pour les cas d'usage simples, nous recommandons d'utiliser `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` ou `,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),` pour générer un bundle de polyfills, car ces outils résolvent automatiquement pour vous les dépendances ci-dessus.`]}),`
`,(0,n.jsxs)(r.h2,{id:`tests-de-conformité`,children:[`Tests de conformité`,(0,n.jsx)(r.a,{className:`header-link`,href:`#tests-de-conformité`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Le dépôt exécute Test262 avec chaque polyfill installé individuellement, ainsi
qu'avec les douze installés ensemble. Les tests combinés couvrent des interactions
qu'un test isolé pourrait sinon déléguer aux implémentations natives d'Intl.`}),`
`,(0,n.jsxs)(r.p,{children:[`Exécutez `,(0,n.jsx)(r.code,{children:`bazel test //tools/test262:combined`}),` pour les contrôles de non-régression combinés.
Une base d'échecs revue ne constitue pas une conformité totale ; utilisez la cible
`,(0,n.jsx)(r.code,{children:`test262-strict`}),` d'un paquet ou `,(0,n.jsx)(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),` pour une
vérification sans aucun échec. Les décomptes et les échecs restants sont suivis dans
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:(0,n.jsx)(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Les suites combinées utilisent quatre workers de harnais avec des réservations de CPU correspondantes. Cela
permet d'exécuter la suite complète dans les limites de temps de la CI tout en préservant l'isolation
des processus pour chaque test et la sélection complète des tests.`}),`
`,(0,n.jsx)(r.p,{children:`Les préludes Test262 chargent des fixtures de locales partagées pour les métadonnées de locales en amont,
y compris les dépendances utilisées lorsque tous les polyfills sont installés ensemble.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};