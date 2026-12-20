import{n as e,t}from"./index-DwAXQXSD.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Si notre guide d'`,(0,n.jsx)(r.a,{href:`/docs/getting-started/installation`,children:`Installation`}),` vous aide à démarrer, ce guide vous donne un aperçu de ce à quoi peut ressembler votre workflow de traduction au quotidien.`]}),`
`,(0,n.jsx)(r.p,{children:`Il existe 2 types d'outils et de services de traduction :`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Des outils qui fonctionnent localement sur votre ordinateur, tout comme votre IDE.`}),`
`,(0,n.jsx)(r.li,{children:`Des services de traduction dans le cloud qui nécessitent de téléverser vos fichiers de traduction. Ceux-ci demandent un pipeline de traduction avec un workflow complexe.`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Ce guide vous donnera une idée de la manière de travailler avec ces deux types d'outils.`}),`
`,(0,n.jsxs)(r.h2,{id:`workflow-dapplication-simple-avec-un-outil-de-traduction-local`,children:[`Workflow d'application simple avec un outil de traduction local`,(0,n.jsx)(r.a,{className:`header-link`,href:`#workflow-dapplication-simple-avec-un-outil-de-traduction-local`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- extracted
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- de.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Les fichiers de traduction extraits se trouvent dans le dossier `,(0,n.jsx)(r.code,{children:`extracted`}),`, car ils ont une structure interne différente (par exemple, ils contiennent des informations supplémentaires telles que des commentaires). Les fichiers de traduction produits pendant le processus de traduction sont stockés dans le dossier `,(0,n.jsx)(r.code,{children:`lang`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`le-workflow`,children:[`Le workflow`,(0,n.jsx)(r.a,{className:`header-link`,href:`#le-workflow`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Le workflow ressemble à ceci :`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/simple-workflow.svg`,alt:`Pipeline de traduction`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Extraction`}),` : cette étape regroupe tous les `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` de votre application dans un seul fichier JSON accompagné de `,(0,n.jsx)(r.code,{children:`description`}),`, prêt à être traduit.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Édition`}),` : modifiez les traductions et enregistrez une fois terminé.`]}),`
`,(0,n.jsx)(r.li,{children:`Les modifications apparaissent immédiatement dans votre build.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`workflow-dapplication-complexe-avec-un-service-de-traduction-dans-le-cloud`,children:[`Workflow d'application complexe avec un service de traduction dans le cloud`,(0,n.jsx)(r.a,{className:`header-link`,href:`#workflow-dapplication-complexe-avec-un-service-de-traduction-dans-le-cloud`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`structure-du-projet`,children:[`Structure du projet`,(0,n.jsx)(r.a,{className:`header-link`,href:`#structure-du-projet`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Un projet minimal adapté à l'i18n peut avoir la structure suivante :`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`où le dossier `,(0,n.jsx)(r.code,{children:`lang`}),` contient le fichier de chaînes regroupées de votre application. L'intégration avec un prestataire de traduction tiers peut consommer le fichier `,(0,n.jsx)(r.code,{children:`en-US.json`}),` et produire `,(0,n.jsx)(r.code,{children:`fr.json`}),` ou d'autres fichiers de locale en conséquence.`]}),`
`,(0,n.jsxs)(r.h3,{id:`pipeline`,children:[`Pipeline`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pipeline`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Un pipeline de traduction générique ressemble à ceci :`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/workflow.svg`,alt:`Pipeline de traduction`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Extraction`}),` : cette étape regroupe tous les `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` de votre application dans un seul fichier JSON accompagné de `,(0,n.jsx)(r.code,{children:`description`}),`, prêt à être traduit.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Envoi des messages`}),` : cette étape téléverse le fichier JSON vers votre prestataire de traduction.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Téléchargement des traductions`}),` : cette étape interroge périodiquement votre prestataire de traduction ou s'y connecte via un webhook pour télécharger les messages traduits dans l'ensemble des locales que vous avez configurées.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Commit`}),` : cette étape enregistre les messages traduits dans le dépôt de code.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`le-rôle-de-formatjs`,children:[`Le rôle de formatjs`,(0,n.jsx)(r.a,{className:`header-link`,href:`#le-rôle-de-formatjs`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`L'objectif de ce projet n'est pas de fournir une solution pour l'ensemble du pipeline, mais plutôt de se concentrer sur l'expérience développeur grâce à des outils et de bonnes pratiques afin de sensibiliser les développeurs à l'i18n. Cela comprend :`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`La déclaration de messages adaptés à l'i18n`}),`
`,(0,n.jsx)(r.li,{children:`Un linter qui fait respecter ces règles de messages`}),`
`,(0,n.jsx)(r.li,{children:`Une CLI pour l'extraction et la compilation`}),`
`,(0,n.jsx)(r.li,{children:`Des polyfills pour des environnements d'exécution i18n stables`}),`
`,(0,n.jsx)(r.li,{children:`Un plugin de bundler pour compiler TypeScript/JavaScript`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};