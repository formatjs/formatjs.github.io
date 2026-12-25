import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Embora o nosso guia de `,n.jsx(r.a,{href:`/docs/getting-started/installation`,children:`Instalação`}),` ajude você a começar, este guia oferece uma visão geral de como pode ser o seu fluxo de trabalho diário de tradução.`]}),`
`,n.jsx(r.p,{children:`Existem 2 tipos de ferramentas e serviços de tradução:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`Ferramentas que funcionam localmente no seu computador, assim como a sua IDE.`}),`
`,n.jsx(r.li,{children:`Serviços de tradução em nuvem que exigem o envio dos seus arquivos de tradução. Eles exigem um pipeline de tradução com um fluxo de trabalho complexo.`}),`
`]}),`
`,n.jsx(r.p,{children:`Este guia vai dar a você uma ideia de como trabalhar com ambos os tipos de ferramentas.`}),`
`,n.jsxs(r.h2,{id:`fluxo-de-trabalho-simples-de-aplicação-com-uma-ferramenta-de-tradução-local`,children:[`Fluxo de trabalho simples de aplicação com uma ferramenta de tradução local`,n.jsx(r.a,{className:`header-link`,href:`#fluxo-de-trabalho-simples-de-aplicação-com-uma-ferramenta-de-tradução-local`,children:`#`})]}),`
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
`,n.jsxs(r.p,{children:[`Os arquivos de tradução extraídos ficam na pasta `,n.jsx(r.code,{children:`extracted`}),`, pois têm uma estrutura interna diferente (por exemplo, contêm informações adicionais como comentários). Os arquivos de tradução gerados durante o processo de tradução são armazenados na pasta `,n.jsx(r.code,{children:`lang`}),`.`]}),`
`,n.jsxs(r.h3,{id:`o-fluxo-de-trabalho`,children:[`O fluxo de trabalho`,n.jsx(r.a,{className:`header-link`,href:`#o-fluxo-de-trabalho`,children:`#`})]}),`
`,n.jsx(r.p,{children:`O fluxo de trabalho funciona assim:`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/simple-workflow.svg`,alt:`Pipeline`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Extração`}),`: Esta etapa agrupa todas as `,n.jsx(r.code,{children:`defaultMessage`}),` da sua aplicação em um único arquivo JSON junto com `,n.jsx(r.code,{children:`description`}),`, pronto para ser traduzido.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Edição`}),`: Edite as traduções e salve quando terminar.`]}),`
`,n.jsx(r.li,{children:`As alterações aparecem imediatamente no seu build.`}),`
`]}),`
`,n.jsxs(r.h2,{id:`fluxo-de-trabalho-complexo-de-aplicação-com-um-serviço-de-tradução-em-nuvem`,children:[`Fluxo de trabalho complexo de aplicação com um serviço de tradução em nuvem`,n.jsx(r.a,{className:`header-link`,href:`#fluxo-de-trabalho-complexo-de-aplicação-com-um-serviço-de-tradução-em-nuvem`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`estrutura-do-projeto`,children:[`Estrutura do projeto`,n.jsx(r.a,{className:`header-link`,href:`#estrutura-do-projeto`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Um projeto mínimo preparado para i18n pode ter a seguinte estrutura:`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`onde a pasta `,n.jsx(r.code,{children:`lang`}),` é o local em que fica o arquivo com as strings agrupadas da sua aplicação. A integração com um fornecedor de tradução terceirizado pode consumir o arquivo `,n.jsx(r.code,{children:`en-US.json`}),` e gerar `,n.jsx(r.code,{children:`fr.json`}),` ou outros arquivos de localidade de acordo.`]}),`
`,n.jsxs(r.h3,{id:`pipeline`,children:[`Pipeline`,n.jsx(r.a,{className:`header-link`,href:`#pipeline`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Um pipeline de tradução genérico funciona de maneira semelhante a esta:`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/workflow.svg`,alt:`Pipeline`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Extração`}),`: Esta etapa agrupa todas as `,n.jsx(r.code,{children:`defaultMessage`}),` da sua aplicação em um único arquivo JSON junto com `,n.jsx(r.code,{children:`description`}),`, pronto para ser traduzido.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Envio das mensagens`}),`: Esta etapa faz upload do arquivo JSON para o seu fornecedor de tradução.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Download das traduções`}),`: Esta etapa consulta periodicamente o seu fornecedor de tradução ou se integra via webhook para baixar as mensagens traduzidas no conjunto de localidades que você configurou.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Commit`}),`: Esta etapa envia as mensagens traduzidas de volta para a base de código.`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`onde-o-formatjs-entra`,children:[`Onde o formatjs entra`,n.jsx(r.a,{className:`header-link`,href:`#onde-o-formatjs-entra`,children:`#`})]}),`
`,n.jsx(r.p,{children:`O objetivo deste projeto não é fornecer uma solução para todo o pipeline, mas sim focar na experiência de desenvolvimento por meio de ferramentas e boas práticas para que desenvolvedores tenham atenção à i18n. Isso inclui:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Declarar mensagens preparadas para i18n`}),`
`,n.jsx(r.li,{children:`Linter que impõe o uso adequado dessas mensagens`}),`
`,n.jsx(r.li,{children:`CLI para extração e compilação`}),`
`,n.jsx(r.li,{children:`Polyfills para ambientes de execução de i18n estáveis`}),`
`,n.jsx(r.li,{children:`Plugin de bundler para compilar TypeScript/JavaScript`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};