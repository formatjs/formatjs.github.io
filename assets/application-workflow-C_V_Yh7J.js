import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Während Ihnen unsere `,n.jsx(r.a,{href:`/docs/getting-started/installation`,children:`Installationsanleitung`}),` beim Einstieg hilft, gibt Ihnen dieser Leitfaden einen Überblick darüber, wie Ihr täglicher Übersetzungs-Workflow aussehen kann.`]}),`
`,n.jsx(r.p,{children:`Es gibt 2 Arten von Übersetzungstools und -diensten:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Tools, die lokal auf Ihrem Computer laufen – genau wie Ihre IDE.`}),`
`,n.jsx(r.li,{children:`Cloudbasierte Übersetzungsdienste, bei denen Sie Ihre Übersetzungsdateien hochladen müssen. Diese erfordern eine Übersetzungs-Pipeline mit einem komplexen Workflow.`}),`
`]}),`
`,n.jsx(r.p,{children:`Dieser Leitfaden vermittelt Ihnen eine Vorstellung davon, wie Sie mit beiden Arten von Tools arbeiten können.`}),`
`,n.jsxs(r.h2,{id:`einfacher-anwendungs-workflow-mit-einem-lokalen-übersetzungstool`,children:[`Einfacher Anwendungs-Workflow mit einem lokalen Übersetzungstool`,n.jsx(r.a,{className:`header-link`,href:`#einfacher-anwendungs-workflow-mit-einem-lokalen-übersetzungstool`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- extracted
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- de.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`Die extrahierten Übersetzungsdateien befinden sich im Ordner `,n.jsx(r.code,{children:`extracted`}),`, da sie eine andere interne Struktur haben (sie enthalten zum Beispiel zusätzliche Informationen wie Kommentare). Die während des Übersetzungsprozesses erzeugten Übersetzungsdateien werden im Ordner `,n.jsx(r.code,{children:`lang`}),` gespeichert.`]}),`
`,n.jsxs(r.h3,{id:`der-workflow`,children:[`Der Workflow`,n.jsx(r.a,{className:`header-link`,href:`#der-workflow`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Der Workflow sieht wie folgt aus:`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/simple-workflow.svg`,alt:`Pipeline`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Extraktion`}),`: Dieser Schritt fasst alle `,n.jsx(r.code,{children:`defaultMessage`}),`-Einträge Ihrer Anwendung zusammen mit `,n.jsx(r.code,{children:`description`}),` in einer einzigen JSON-Datei zusammen, die bereit zur Übersetzung ist.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Bearbeitung`}),`: Bearbeiten Sie die Übersetzungen und speichern Sie, wenn Sie fertig sind.`]}),`
`,n.jsx(r.li,{children:`Die Änderungen erscheinen sofort in Ihrem Build.`}),`
`]}),`
`,n.jsxs(r.h2,{id:`komplexer-anwendungs-workflow-mit-einem-cloudbasierten-übersetzungsdienst`,children:[`Komplexer Anwendungs-Workflow mit einem cloudbasierten Übersetzungsdienst`,n.jsx(r.a,{className:`header-link`,href:`#komplexer-anwendungs-workflow-mit-einem-cloudbasierten-übersetzungsdienst`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`projektstruktur`,children:[`Projektstruktur`,n.jsx(r.a,{className:`header-link`,href:`#projektstruktur`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Ein minimales i18n-freundliches Projekt kann die folgende Struktur haben:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`Dabei ist der Ordner `,n.jsx(r.code,{children:`lang`}),` der Speicherort für die zusammengefasste Textdatei Ihrer Anwendung. Eine Integration mit einem externen Übersetzungsanbieter kann die Datei `,n.jsx(r.code,{children:`en-US.json`}),` verarbeiten und entsprechend `,n.jsx(r.code,{children:`fr.json`}),` oder weitere Gebietsschema-Dateien erzeugen.`]}),`
`,n.jsxs(r.h3,{id:`pipeline`,children:[`Pipeline`,n.jsx(r.a,{className:`header-link`,href:`#pipeline`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Eine allgemeine Übersetzungs-Pipeline sieht ungefähr so aus:`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/workflow.svg`,alt:`Pipeline`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Extraktion`}),`: Dieser Schritt fasst alle `,n.jsx(r.code,{children:`defaultMessage`}),`-Einträge Ihrer Anwendung zusammen mit `,n.jsx(r.code,{children:`description`}),` in einer einzigen JSON-Datei zusammen, die bereit zur Übersetzung ist.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Nachrichten hochladen`}),`: Dieser Schritt lädt die JSON-Datei zu Ihrem Übersetzungsanbieter hoch.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Übersetzungen herunterladen`}),`: Dieser Schritt fragt Ihren Übersetzungsanbieter entweder regelmäßig ab oder bindet sich über Hooks an Ihren Anbieter an, um die übersetzten Nachrichten für die von Ihnen konfigurierten Gebietsschemata herunterzuladen.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Commit`}),`: Dieser Schritt überträgt die übersetzten Nachrichten zurück in die Codebasis.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`wo-formatjs-ins-spiel-kommt`,children:[`Wo formatjs ins Spiel kommt`,n.jsx(r.a,{className:`header-link`,href:`#wo-formatjs-ins-spiel-kommt`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Das Ziel dieses Projekts besteht nicht darin, eine Lösung für die gesamte Pipeline bereitzustellen, sondern die Developer Experience durch Tools und Best Practices zu verbessern, sodass Entwickler i18n von Anfang an mitdenken. Dazu gehören:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Deklarieren von i18n-freundlichen Nachrichten`}),`
`,n.jsx(r.li,{children:`Ein Linter, der solche Nachrichten durchsetzt`}),`
`,n.jsx(r.li,{children:`Eine CLI für Extraktion und Kompilierung`}),`
`,n.jsx(r.li,{children:`Polyfills für stabile i18n-Laufzeitumgebungen`}),`
`,n.jsx(r.li,{children:`Ein Bundler-Plugin zum Kompilieren von TypeScript/JavaScript`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};