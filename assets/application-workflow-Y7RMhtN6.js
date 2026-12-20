import{n as e,t}from"./index-BYhftKF9.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Embora o nosso guia de `,(0,n.jsx)(r.a,{href:`/docs/getting-started/installation`,children:`Instalação`}),` ajude você a começar, este guia oferece uma visão geral de como pode ser o seu fluxo de trabalho diário de tradução.`]}),`
`,(0,n.jsx)(r.p,{children:`Existem 2 tipos de ferramentas e serviços de tradução:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`Ferramentas que funcionam localmente no seu computador, assim como a sua IDE.`}),`
`,(0,n.jsx)(r.li,{children:`Serviços de tradução em nuvem que exigem o envio dos seus arquivos de tradução. Eles exigem um pipeline de tradução com um fluxo de trabalho complexo.`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Este guia vai dar a você uma ideia de como trabalhar com ambos os tipos de ferramentas.`}),`
`,(0,n.jsxs)(r.h2,{id:`fluxo-de-trabalho-simples-de-aplicação-com-uma-ferramenta-de-tradução-local`,children:[`Fluxo de trabalho simples de aplicação com uma ferramenta de tradução local`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fluxo-de-trabalho-simples-de-aplicação-com-uma-ferramenta-de-tradução-local`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.p,{children:[`Os arquivos de tradução extraídos ficam na pasta `,(0,n.jsx)(r.code,{children:`extracted`}),`, pois têm uma estrutura interna diferente (por exemplo, contêm informações adicionais como comentários). Os arquivos de tradução gerados durante o processo de tradução são armazenados na pasta `,(0,n.jsx)(r.code,{children:`lang`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`o-fluxo-de-trabalho`,children:[`O fluxo de trabalho`,(0,n.jsx)(r.a,{className:`header-link`,href:`#o-fluxo-de-trabalho`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`O fluxo de trabalho funciona assim:`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/simple-workflow.svg`,alt:`Pipeline`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Extração`}),`: Esta etapa agrupa todas as `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` da sua aplicação em um único arquivo JSON junto com `,(0,n.jsx)(r.code,{children:`description`}),`, pronto para ser traduzido.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Edição`}),`: Edite as traduções e salve quando terminar.`]}),`
`,(0,n.jsx)(r.li,{children:`As alterações aparecem imediatamente no seu build.`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`fluxo-de-trabalho-complexo-de-aplicação-com-um-serviço-de-tradução-em-nuvem`,children:[`Fluxo de trabalho complexo de aplicação com um serviço de tradução em nuvem`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fluxo-de-trabalho-complexo-de-aplicação-com-um-serviço-de-tradução-em-nuvem`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`estrutura-do-projeto`,children:[`Estrutura do projeto`,(0,n.jsx)(r.a,{className:`header-link`,href:`#estrutura-do-projeto`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Um projeto mínimo preparado para i18n pode ter a seguinte estrutura:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`onde a pasta `,(0,n.jsx)(r.code,{children:`lang`}),` é o local em que fica o arquivo com as strings agrupadas da sua aplicação. A integração com um fornecedor de tradução terceirizado pode consumir o arquivo `,(0,n.jsx)(r.code,{children:`en-US.json`}),` e gerar `,(0,n.jsx)(r.code,{children:`fr.json`}),` ou outros arquivos de localidade de acordo.`]}),`
`,(0,n.jsxs)(r.h3,{id:`pipeline`,children:[`Pipeline`,(0,n.jsx)(r.a,{className:`header-link`,href:`#pipeline`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Um pipeline de tradução genérico funciona de maneira semelhante a esta:`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/workflow.svg`,alt:`Pipeline`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Extração`}),`: Esta etapa agrupa todas as `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` da sua aplicação em um único arquivo JSON junto com `,(0,n.jsx)(r.code,{children:`description`}),`, pronto para ser traduzido.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Envio das mensagens`}),`: Esta etapa faz upload do arquivo JSON para o seu fornecedor de tradução.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Download das traduções`}),`: Esta etapa consulta periodicamente o seu fornecedor de tradução ou se integra via webhook para baixar as mensagens traduzidas no conjunto de localidades que você configurou.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Commit`}),`: Esta etapa envia as mensagens traduzidas de volta para a base de código.`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`onde-o-formatjs-entra`,children:[`Onde o formatjs entra`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onde-o-formatjs-entra`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`O objetivo deste projeto não é fornecer uma solução para todo o pipeline, mas sim focar na experiência de desenvolvimento por meio de ferramentas e boas práticas para que desenvolvedores tenham atenção à i18n. Isso inclui:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Declarar mensagens preparadas para i18n`}),`
`,(0,n.jsx)(r.li,{children:`Linter que impõe o uso adequado dessas mensagens`}),`
`,(0,n.jsx)(r.li,{children:`CLI para extração e compilação`}),`
`,(0,n.jsx)(r.li,{children:`Polyfills para ambientes de execução de i18n estáveis`}),`
`,(0,n.jsx)(r.li,{children:`Plugin de bundler para compilar TypeScript/JavaScript`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};