import{n as e,t}from"./index-BHo0W3qe.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:`temporal`,children:[`Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/temporal`}),` fournit en JavaScript les huit types de valeurs de Temporal, `,(0,n.jsx)(r.code,{children:`Now`}),` et 16
calendriers.`]}),`
`,(0,n.jsxs)(r.h2,{id:`installation`,children:[`Installation`,(0,n.jsx)(r.a,{className:`header-link`,href:`#installation`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`install`}),` @formatjs/temporal
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`Pour les applications React Native sous Hermes (0.76+ avec la nouvelle architecture), utilisez plutôt
le paquet enveloppe natif `,(0,n.jsx)(r.code,{children:`@formatjs/react-native-hermes-temporal`}),`, adossé à Rust ; consultez le
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`guide Hermes Intl et Temporal`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Importez l'espace de noms sans modifier les objets globaux :`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` meeting `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ZonedDateTime`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`from`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'2020-03-07T12:00-05:00[America/New_York]'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`meeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`add`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`days`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '2020-03-08T12:00:00-04:00[America/New_York]'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`meeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`add`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`hours`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`24`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '2020-03-08T13:00:00-04:00[America/New_York]'`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`Un jour calendaire peut durer plus ou moins de 24 heures lorsque le décalage horaire change.`}),`
`,(0,n.jsxs)(r.h2,{id:`choisir-un-point-dentrée`,children:[`Choisir un point d'entrée`,(0,n.jsx)(r.a,{className:`header-link`,href:`#choisir-un-point-dentrée`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Point d'entrée`}),(0,n.jsx)(r.th,{children:`À utiliser pour`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal`})}),(0,n.jsx)(r.td,{children:`Espace de noms isolé utilisant les données Intl installées`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/polyfill.js`})}),(0,n.jsx)(r.td,{children:`Installation globale lorsque l'API Temporal de l'hôte est absente ou incomplète`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/polyfill-force.js`})}),(0,n.jsx)(r.td,{children:`Installation globale inconditionnelle`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/standalone.js`})}),(0,n.jsx)(r.td,{children:`Espace de noms isolé avec les données de calendriers et de fuseaux horaires intégrées`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Les points d'entrée d'installation fournissent également `,(0,n.jsx)(r.code,{children:`Date.prototype.toTemporalInstant`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`données-de-calendriers-et-de-fuseaux-horaires`,children:[`Données de calendriers et de fuseaux horaires`,(0,n.jsx)(r.a,{className:`header-link`,href:`#données-de-calendriers-et-de-fuseaux-horaires`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Chargez les éventuels polyfills Intl et leurs données `,(0,n.jsx)(r.strong,{children:`avant d'importer Temporal`}),`. Le
point d'entrée par défaut capture le DateTimeFormat installé pour les fuseaux horaires nommés et
les données Umm al-Qura. UTC et les décalages numériques fonctionnent sans Intl.`]}),`
`,(0,n.jsx)(r.p,{children:`Comme l'Intl natif fournit les décalages, le point d'entrée par défaut les échantillonne pour trouver
les transitions. Des changements très rapprochés peuvent échapper à la détection si les décalages aux deux
extrémités d'un intervalle d'échantillonnage sont identiques. Utilisez standalone pour disposer de l'historique IANA intégré et
des règles récurrentes au-delà de 2100. Mettez à jour le paquet lorsque ces règles changent.`}),`
`,(0,n.jsx)(r.p,{children:`Les calendriers chinois et dangi utilisent des données ICU4X compactes pour 1900–2102 et une approximation
arithmétique en dehors de cette plage. Le point d'entrée par défaut utilise les données Umm al-Qura de l'hôte
pour les années AH 1300–1600, avec l'arithmétique civile en dehors de cette plage.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Temporal.Now`}),` utilise le fuseau horaire du système. Sans DateTimeFormat, il utilise
le décalage actuel fourni par `,(0,n.jsx)(r.code,{children:`Date`}),`. Une recherche échouée ou un identifiant inutilisable entraîne un repli
sur UTC. Si une horloge configurée lève une exception, Now utilise l'horloge murale du runtime.
Les arguments de fuseau horaire explicitement invalides lèvent toujours une exception.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Les totaux de Duration en unités calendaires valident les deux bornes de l'interpolation. À proximité des limites
de dates, un résultat exact ou un total zoné nul peut tout de même lever une `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatage-selon-la-locale`,children:[`Formatage selon la locale`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatage-selon-la-locale`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`PlainDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`from`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'2026-11-17'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toLocaleString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  dateStyle`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// 'November 17, 2026'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Les valeurs de date et d'heure utilisent `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`DateTimeFormat`}),`.
Duration utilise `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`DurationFormat`}),`. Si le
formateur n'est pas disponible, `,(0,n.jsx)(r.code,{children:`toLocaleString()`}),` renvoie une représentation ISO.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Créez les formateurs après l'installation globale de Temporal. Pour utiliser un espace de noms
isolé avec les formateurs FormatJS, enregistrez-le avec
`,(0,n.jsx)(r.code,{children:`DateTimeFormat.__addTemporalNamespace(Temporal)`}),` ou
`,(0,n.jsx)(r.code,{children:`DurationFormat.__addTemporalNamespace(Temporal)`}),` sur la classe FormatJS utilisée.`]}),`
`,(0,n.jsxs)(r.h2,{id:`hermes-et-rust`,children:[`Hermes et Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#hermes-et-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Utilisez TypeScript sur Hermes, ou recompilez votre application avec le
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`SDK Hermes natif`}),` pour bénéficier de Temporal adossé à Rust.
Pour les applications Rust natives, consultez `,(0,n.jsx)(r.a,{href:`/docs/rust/temporal`,children:`Temporal pour Rust`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`conformité-et-vérification`,children:[`Conformité et vérification`,(0,n.jsx)(r.a,{className:`header-link`,href:`#conformité-et-vérification`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Test262 couvre le comportement JavaScript sur Node.js et Hermes. Des fixtures ICU
indépendantes couvrent l'arithmétique calendaire, les décalages, les transitions, l'arrondi et le
formatage. Les fixtures de calendriers vérifient des plages de référence précises.
Le `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/015-temporal.md`,children:`guide d'implémentation`}),`
renvoie vers les profils de test, les exclusions documentées liées aux versions des données et les limites des fournisseurs.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};